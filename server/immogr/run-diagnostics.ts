import { mkdir, readFile, readdir, rename, writeFile, unlink, rm } from 'node:fs/promises';
import path from 'node:path';

export type ImmoGRRunSnapshot = {
 schemaVersion:1; runId:string; localityId:string; localityName:string; buildCommit:string|null;
 startedAt:string; completedAt:string;
 request:{concurrency:number;timeoutMs:number;maxPages:number;seedCount:number;resumedFromRunId?:string|null};
 seeds:Array<{label:string;url:string;sourceId:string;format:'html'|'pdf'}>;
 summary:Record<string,number>; cards:unknown[]; observations:unknown[];
 propertyCandidates?:unknown[]; publicContactCandidates?:unknown[];
 pendingUrls?:Array<{url:string;label:string;sourceId:string;format:'html'|'pdf'}>;
 benchmarkComparison?:unknown; accumulatedCards?:unknown[]; visitedUrls?:string[]; seedRefreshAt?:string;
 flags:{qualificationApplied:false;legacySearchInvoked:false;benchmarkTargetsUsedForSearch:false};
};

export const IMMOGR_ARCHIVE_POLICY = Object.freeze({
 retainRuns:10,
 maxPagesPerRun:160,
 maxPendingUrls:200,
 maxVisitedUrls:200,
 maxAccumulatedCards:500,
 maxCardsPerRun:160,
 maxObservationsPerRun:160,
 maxDiagnosticLogBytes:128*1024,
 maxCardExcerptChars:520,
 maxCardSourceUrls:20,
});
const RETAIN_RUNS=IMMOGR_ARCHIVE_POLICY.retainRuns;
function dataDir(){return path.resolve(process.env.IMMOGR_DATA_DIR||path.join(process.cwd(),'data','immogr'));}
async function atomicWrite(file:string,data:string){const tmp=file+'.tmp-'+process.pid+'-'+Date.now();await writeFile(tmp,data,{encoding:'utf8',mode:0o600});await rename(tmp,file);}
function boundedString(value:unknown,max:number){return String(value??'').slice(0,max);}
function compactCard(value:any){
 if(!value||typeof value!=='object')return value;
 const card={...value};
 if(typeof card.title==='string')card.title=card.title.slice(0,300);
 if(typeof card.excerpt==='string')card.excerpt=card.excerpt.slice(0,IMMOGR_ARCHIVE_POLICY.maxCardExcerptChars);
 if(Array.isArray(card.sourceUrls))card.sourceUrls=[...new Set(card.sourceUrls.filter((v:any)=>typeof v==='string').map((v:string)=>v.slice(0,2048)))].slice(-IMMOGR_ARCHIVE_POLICY.maxCardSourceUrls);
 if(typeof card.url==='string')card.url=card.url.slice(0,2048);
 if(typeof card.id==='string')card.id=card.id.slice(0,2048);
 return card;
}
function compactObservation(value:any){
 if(!value||typeof value!=='object')return null;
 // Explicit allowlist: fetched page text, HTML, PDF bytes and unknown payload fields can never enter an archive.
 return {
  requestedUrl:boundedString(value.requestedUrl,2048),
  ...(value.finalUrl?{finalUrl:boundedString(value.finalUrl,2048)}:{}),
  sourceId:boundedString(value.sourceId,120),label:boundedString(value.label,240),
  status:['retrieved','failed','unsupported'].includes(value.status)?value.status:'unknown',
  ...(value.reason?{reason:boundedString(value.reason,240)}:{}),
  ...(Number.isFinite(value.httpStatus)?{httpStatus:value.httpStatus}:{}),
  ...(value.pageTitle?{pageTitle:boundedString(value.pageTitle,240)}:{}),
  ...(Number.isFinite(value.textLength)?{textLength:value.textLength}:{}),
  ...(Number.isFinite(value.discoveredDetailUrls)?{discoveredDetailUrls:value.discoveredDetailUrls}:{}),
  ...(typeof value.cardCreated==='boolean'?{cardCreated:value.cardCreated}:{}),
  ...(value.observedAt?{observedAt:boundedString(value.observedAt,40)}:{}),
  ...(Number.isFinite(value.documentPageCount)?{documentPageCount:value.documentPageCount}:{}),
  ...(Number.isFinite(value.extractedEntryCount)?{extractedEntryCount:value.extractedEntryCount}:{}),
  ...(value.coverageStatus?{coverageStatus:boundedString(value.coverageStatus,40)}:{})
 };
}
function compactQueueItem(value:any){
 if(!value||typeof value!=='object'||typeof value.url!=='string')return null;
 return {url:value.url.slice(0,2048),label:boundedString(value.label,240),sourceId:boundedString(value.sourceId,120),format:value.format==='pdf'?'pdf':'html'};
}
function compactSnapshot(input:ImmoGRRunSnapshot):ImmoGRRunSnapshot{
 const snapshot:any={...input};
 snapshot.cards=(Array.isArray(input.cards)?input.cards:[]).slice(0,IMMOGR_ARCHIVE_POLICY.maxCardsPerRun).map(compactCard);
 snapshot.accumulatedCards=(Array.isArray(input.accumulatedCards)?input.accumulatedCards:[]).slice(-IMMOGR_ARCHIVE_POLICY.maxAccumulatedCards).map(compactCard);
 snapshot.observations=(Array.isArray(input.observations)?input.observations:[]).slice(-IMMOGR_ARCHIVE_POLICY.maxObservationsPerRun).map(compactObservation).filter(Boolean);
 snapshot.pendingUrls=(Array.isArray(input.pendingUrls)?input.pendingUrls:[]).slice(0,IMMOGR_ARCHIVE_POLICY.maxPendingUrls).map(compactQueueItem).filter(Boolean);
 snapshot.visitedUrls=(Array.isArray(input.visitedUrls)?input.visitedUrls:[]).filter((v:any)=>typeof v==='string').map((v:string)=>v.slice(0,2048)).slice(-IMMOGR_ARCHIVE_POLICY.maxVisitedUrls);
 snapshot.seeds=(Array.isArray(input.seeds)?input.seeds:[]).slice(0,100).map(seed=>({...seed,label:boundedString(seed.label,240),url:boundedString(seed.url,2048),sourceId:boundedString(seed.sourceId,120)}));
 if(Array.isArray(input.propertyCandidates))snapshot.propertyCandidates=input.propertyCandidates.slice(0,IMMOGR_ARCHIVE_POLICY.maxCardsPerRun);
 if(Array.isArray(input.publicContactCandidates))snapshot.publicContactCandidates=input.publicContactCandidates.slice(0,IMMOGR_ARCHIVE_POLICY.maxCardsPerRun*4);
 return snapshot;
}
function diagnosticLog(snapshot:ImmoGRRunSnapshot){
 const header=['ImmoGR source-first search diagnostic log','Run: '+snapshot.runId,'Locality: '+snapshot.localityName+' ('+snapshot.localityId+')','Started: '+snapshot.startedAt,'Completed: '+snapshot.completedAt,'Commit: '+(snapshot.buildCommit||'unknown'),'Summary: '+JSON.stringify(snapshot.summary),'Cards: '+snapshot.cards.length,'URL observations: '+snapshot.observations.length,'Pending URLs (count only): '+(snapshot.pendingUrls?.length||0),'Resumed from: '+(snapshot.request.resumedFromRunId||'none'),'','URL diagnostics:'];
 const lines=[...header];let bytes=Buffer.byteLength(lines.join('\n')+'\n');let truncated=0;
 for(const item of snapshot.observations as any[]){
  const line=JSON.stringify({url:item.requestedUrl,finalUrl:item.finalUrl,sourceId:item.sourceId,label:item.label,status:item.status,reason:item.reason,httpStatus:item.httpStatus,pageTitle:item.pageTitle,textLength:item.textLength,discoveredDetailUrls:item.discoveredDetailUrls,cardCreated:item.cardCreated,observedAt:item.observedAt,documentPageCount:item.documentPageCount,extractedEntryCount:item.extractedEntryCount,coverageStatus:item.coverageStatus});
  const size=Buffer.byteLength(line+'\n');if(bytes+size>IMMOGR_ARCHIVE_POLICY.maxDiagnosticLogBytes){truncated++;continue;}lines.push(line);bytes+=size;
 }
 if(truncated)lines.push('Diagnostic URL entries omitted by '+IMMOGR_ARCHIVE_POLICY.maxDiagnosticLogBytes+' byte log limit: '+truncated);
 return lines.join('\n')+'\n';
}
function runFolderName(snapshot:ImmoGRRunSnapshot){const stamp=snapshot.completedAt.replace(/[-:]/g,'').split('.')[0];return stamp+'_'+snapshot.runId.replace(/[^a-zA-Z0-9_-]/g,'_');}
async function writeRunFolder(runDir:string,snapshot:ImmoGRRunSnapshot){
 const compact=compactSnapshot(snapshot),folder=path.join(runDir,runFolderName(compact)),stage=folder+'.tmp-'+process.pid+'-'+Date.now();
 await mkdir(stage,{recursive:false,mode:0o700});
 try{await atomicWrite(path.join(stage,'result.json'),JSON.stringify(compact,null,2)+'\n');await atomicWrite(path.join(stage,'diagnostic.log'),diagnosticLog(compact));await rm(folder,{recursive:true,force:true});await rename(stage,folder);}catch(error){await rm(stage,{recursive:true,force:true});throw error;}
 return folder;
}
export async function persistImmoGRRun(snapshot:ImmoGRRunSnapshot,root=dataDir()){
 const compact=compactSnapshot(snapshot),runDir=path.join(root,'runs');await mkdir(runDir,{recursive:true,mode:0o700});
 const folder=await writeRunFolder(runDir,compact);
 for(const alias of ['latest-run.json','latest-run.log'])await rm(path.join(root,alias),{force:true});
 // Compact every retained pre-existing archive too, so the active data tree cannot keep old page bodies.
 const legacyEntries=await readdir(runDir,{withFileTypes:true});
 for(const entry of legacyEntries.filter(e=>e.isDirectory()&&!e.name.includes('.tmp-'))){
  if(path.resolve(path.join(runDir,entry.name))===path.resolve(folder))continue;
  const resultPath=path.join(runDir,entry.name,'result.json');
  try{const old=compactSnapshot(JSON.parse(await readFile(resultPath,'utf8')) as ImmoGRRunSnapshot);await atomicWrite(resultPath,JSON.stringify(old,null,2)+'\n');await atomicWrite(path.join(runDir,entry.name,'diagnostic.log'),diagnosticLog(old));}catch{/* incomplete archives are removed by the retention pass */}
 }
 // Migrate legacy flat JSON archives into the same result+diagnostic folder shape.
 for(const legacy of legacyEntries.filter(e=>e.isFile()&&/^[-\w]+\.json$/.test(e.name))){
  const legacyPath=path.join(runDir,legacy.name);
  try{const old=compactSnapshot(JSON.parse(await readFile(legacyPath,'utf8')) as ImmoGRRunSnapshot);if(old?.runId&&old?.completedAt){const oldFolder=path.join(runDir,runFolderName(old));await mkdir(oldFolder,{recursive:true,mode:0o700});await atomicWrite(path.join(oldFolder,'result.json'),JSON.stringify(old,null,2)+'\n');await atomicWrite(path.join(oldFolder,'diagnostic.log'),diagnosticLog(old));}await unlink(legacyPath);}catch{/* keep malformed legacy files out of run retention */}
 }
 const entries=await readdir(runDir,{withFileTypes:true}),dirs=entries.filter(e=>e.isDirectory()&&!e.name.includes('.tmp-')).map(e=>e.name).sort().reverse();
 for(const stale of dirs.slice(RETAIN_RUNS))await rm(path.join(runDir,stale),{recursive:true,force:true});
 return {archivePath:path.join(folder,'result.json'),logPath:path.join(folder,'diagnostic.log'),archiveDirectory:folder};
}
export type GitHubDiagnosticsResult={saved:boolean;commitSha?:string;branch?:string;paths?:string[];reason?:string};
export async function persistImmoGRRunToGitHub(snapshot:ImmoGRRunSnapshot,options:{token?:string;repository?:string;branch?:string;fetchImpl?:typeof fetch}={}):Promise<GitHubDiagnosticsResult>{
 const token=options.token??process.env.IMMOGR_GITHUB_TOKEN;if(!token)return {saved:false,reason:'IMMOGR_GITHUB_TOKEN is not configured'};
 const repository=options.repository||process.env.IMMOGR_GITHUB_REPOSITORY||'ecooorg/bf',configuredBranch=options.branch??process.env.IMMOGR_GITHUB_BRANCH,branch=configuredBranch&&configuredBranch!=='main'?configuredBranch:'immogr-data';
 if(!/^[\w.-]+\/[\w.-]+$/.test(repository)||!/^[-\w./]+$/.test(branch)||branch.includes('..'))return {saved:false,reason:'invalid repository or branch configuration'};
 const fetchImpl=options.fetchImpl||fetch,api='https://api.github.com/repos/'+repository,headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
 async function request(url:string,method='GET',body?:unknown){const response=await fetchImpl(url,{method,headers:{...headers,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});if(!response.ok){const text=(await response.text()).slice(0,300);throw new Error('GitHub API '+method+' '+response.status+': '+text);}return response.json() as Promise<any>;}
 const compact=compactSnapshot(snapshot),currentFolder=runFolderName(compact),basePath='data/immogr/runs',currentPath=basePath+'/'+currentFolder,state={schemaVersion:1,localityId:compact.localityId,localityName:compact.localityName,lastRunId:compact.runId,updatedAt:compact.completedAt,accumulatedCards:compact.accumulatedCards||compact.cards,pendingUrls:compact.pendingUrls||[],visitedUrls:compact.visitedUrls||[],seedRefreshAt:compact.seedRefreshAt||compact.completedAt};
 try{
  const ref=await request(api+'/git/ref/heads/'+encodeURIComponent(branch).replace(/%2F/g,'/')),parentSha=ref.object.sha,base=await request(api+'/git/commits/'+parentSha),existing=await request(api+'/git/trees/'+base.tree.sha+'?recursive=1'),treeItems=existing.tree||[];
  const archiveIds=new Set<string>();
  for(const item of treeItems){const match=String(item.path||'').match(/^data\\/immogr\\/runs\\/([^/]+)\\/result\\.json$/);if(match)archiveIds.add(match[1]);}
  archiveIds.add(currentFolder);
  const keepIds=[...archiveIds].sort().reverse().slice(0,RETAIN_RUNS),keepSet=new Set(keepIds);
  const resultByFolder=new Map<string,any>();
  // Read and compact the retained previous result blobs before rewriting the current data tree.
  for(const folder of keepIds.filter(id=>id!==currentFolder)){
   const item=treeItems.find((entry:any)=>entry.path===basePath+'/'+folder+'/result.json');
   if(!item)continue;
   try{const blob=await request(api+'/git/blobs/'+item.sha),old=compactSnapshot(JSON.parse(Buffer.from(String(blob.content||''),'base64').toString('utf8')) as ImmoGRRunSnapshot);resultByFolder.set(folder,old);}catch{/* invalid old archive is omitted rather than copied forward */}
  }
  const writes:Array<{path:string;content:string}>=[
   {path:currentPath+'/result.json',content:JSON.stringify(compact,null,2)+'\n'},
   {path:currentPath+'/diagnostic.log',content:diagnosticLog(compact)},
   ...[...resultByFolder.entries()].flatMap(([folder,old])=>[{path:basePath+'/'+folder+'/result.json',content:JSON.stringify(old,null,2)+'\n'},{path:basePath+'/'+folder+'/diagnostic.log',content:diagnosticLog(old)}]),
   {path:'data/immogr/state/'+compact.localityId+'.json',content:JSON.stringify(state,null,2)+'\n'}
  ];
  const deletePaths=treeItems.filter((item:any)=>{
   const pathName=String(item.path||'');
   if(pathName==='data/immogr/latest-run.json'||pathName==='data/immogr/latest-run.log')return true;
   if(/^data\/immogr\/runs\/[^/]+\.json$/.test(pathName))return true;
   const match=pathName.match(/^data\/immogr\/runs\/([^/]+)\//);if(!match)return false;
   if(!keepSet.has(match[1]))return true;
   return !writes.some(file=>file.path===pathName);
  }).map((item:any)=>({path:item.path,mode:item.mode||'100644',type:item.type||'blob',sha:null}));
  const blobs=await Promise.all(writes.map(file=>request(api+'/git/blobs','POST',{content:file.content,encoding:'utf-8'})));
  const tree=await request(api+'/git/trees','POST',{base_tree:base.tree.sha,tree:[...writes.map((file,i)=>({path:file.path,mode:'100644',type:'blob',sha:blobs[i].sha})),...deletePaths]});
  const commit=await request(api+'/git/commits','POST',{message:'ImmoGR: enforce compact last-10 run archive policy',tree:tree.sha,parents:[parentSha]});
  await request(api+'/git/refs/heads/'+encodeURIComponent(branch).replace(/%2F/g,'/'),'PATCH',{sha:commit.sha,force:false});
  return {saved:true,commitSha:commit.sha,branch,paths:writes.map(file=>file.path)};
 }catch(error){return {saved:false,reason:String((error as Error)?.message||error).slice(0,240)};}
}
export async function readLatestImmoGRRun(root=dataDir()):Promise<ImmoGRRunSnapshot|null>{
 try{const runDir=path.join(root,'runs'),entries=await readdir(runDir,{withFileTypes:true}),dirs=entries.filter(e=>e.isDirectory()&&!e.name.includes('.tmp-')).map(e=>e.name).sort().reverse();for(const dir of dirs){try{return JSON.parse(await readFile(path.join(runDir,dir,'result.json'),'utf8')) as ImmoGRRunSnapshot;}catch{/* skip incomplete archive */}}return null;}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return null;throw e;}
}
/** Read the newest durable run from the non-deploying GitHub data branch. */
export async function readLatestImmoGRRunFromGitHub(options:{token?:string;repository?:string;branch?:string;fetchImpl?:typeof fetch}={}):Promise<ImmoGRRunSnapshot|null>{
 const token=options.token??process.env.IMMOGR_GITHUB_TOKEN;if(!token)return null;
 const repository=options.repository||process.env.IMMOGR_GITHUB_REPOSITORY||'ecooorg/bf',configuredBranch=options.branch??process.env.IMMOGR_GITHUB_BRANCH,branch=configuredBranch&&configuredBranch!=='main'?configuredBranch:'immogr-data';
 const fetchImpl=options.fetchImpl||fetch,api='https://api.github.com/repos/'+repository,headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
 try{const ref=await fetchImpl(api+'/git/ref/heads/'+encodeURIComponent(branch).replace(/%2F/g,'/'),{headers});if(!ref.ok)return null;const refData=await ref.json() as any;const commit=await fetchImpl(api+'/git/commits/'+refData.object.sha,{headers});if(!commit.ok)return null;const commitData=await commit.json() as any;const tree=await fetchImpl(api+'/git/trees/'+commitData.tree.sha+'?recursive=1',{headers});if(!tree.ok)return null;const treeData=await tree.json() as any;const candidates=(treeData.tree||[]).filter((item:any)=>/^data\/immogr\/runs\/[^/]+\/result\.json$/.test(String(item.path||''))).sort((a:any,b:any)=>String(b.path).localeCompare(String(a.path)));for(const item of candidates){const blob=await fetchImpl(api+'/git/blobs/'+item.sha,{headers});if(!blob.ok)continue;const data=await blob.json() as any;const encoded=String(data.content||'');if(encoded)return JSON.parse(Buffer.from(encoded,'base64').toString('utf8')) as ImmoGRRunSnapshot;}return null;}catch{return null;}
}
