import { mkdir, readFile, readdir, rename, writeFile, unlink, rm } from 'node:fs/promises';
import path from 'node:path';
export type ImmoGRRunSnapshot = {schemaVersion:1;runId:string;localityId:string;localityName:string;buildCommit:string|null;startedAt:string;completedAt:string;request:{concurrency:number;timeoutMs:number;maxPages:number;seedCount:number;resumedFromRunId?:string|null};seeds:Array<{label:string;url:string;sourceId:string;format:'html'|'pdf'}>;summary:Record<string,number>;cards:unknown[];observations:unknown[];pendingUrls?:Array<{url:string;label:string;sourceId:string;format:'html'|'pdf'}>;benchmarkComparison?:unknown;accumulatedCards?:unknown[];visitedUrls?:string[];seedRefreshAt?:string;flags:{qualificationApplied:false;legacySearchInvoked:false;benchmarkTargetsUsedForSearch:false}};
const RETAIN_RUNS=30;
function dataDir(){return path.resolve(process.env.IMMOGR_DATA_DIR||path.join(process.cwd(),'data','immogr'));}
async function atomicWrite(file:string,data:string){const tmp=file+'.tmp-'+process.pid+'-'+Date.now();await writeFile(tmp,data,{encoding:'utf8',mode:0o600});await rename(tmp,file);}
function diagnosticLog(snapshot:ImmoGRRunSnapshot,json:string){return ['ImmoGR source-first search diagnostic log','Run: '+snapshot.runId,'Locality: '+snapshot.localityName+' ('+snapshot.localityId+')','Started: '+snapshot.startedAt,'Completed: '+snapshot.completedAt,'Commit: '+(snapshot.buildCommit||'unknown'),'Summary: '+JSON.stringify(snapshot.summary),'Cards: '+snapshot.cards.length,'URL observations: '+snapshot.observations.length,'Pending URLs: '+(snapshot.pendingUrls?.length||0),'Resumed from: '+(snapshot.request.resumedFromRunId||'none'),'','Full snapshot follows:',json].join('\n');}
function runFolderName(snapshot:ImmoGRRunSnapshot){const stamp=snapshot.completedAt.replace(/[-:]/g,'').split('.')[0];return stamp+'_'+snapshot.runId.replace(/[^a-zA-Z0-9_-]/g,'_');}
export async function persistImmoGRRun(snapshot:ImmoGRRunSnapshot,root=dataDir()){
 const json=JSON.stringify(snapshot,null,2)+'\n',log=diagnosticLog(snapshot,json),runDir=path.join(root,'runs'),folder=path.join(runDir,runFolderName(snapshot));
 await mkdir(runDir,{recursive:true,mode:0o700});
 // Write an entire run into a staging directory, then rename it atomically. Never overwrite an existing run.
 const stage=folder+'.tmp-'+process.pid+'-'+Date.now();await mkdir(stage,{recursive:false,mode:0o700});
 try{await atomicWrite(path.join(stage,'result.json'),json);await atomicWrite(path.join(stage,'diagnostic.log'),log);await rename(stage,folder);}catch(error){await rm(stage,{recursive:true,force:true});throw error;}
 const latestPath=path.join(root,'latest-run.json'),latestLogPath=path.join(root,'latest-run.log');
 await atomicWrite(latestPath,json);await atomicWrite(latestLogPath,log);
 // Preserve and migrate legacy flat JSON run archives before removing old filenames.
 const legacyEntries=await readdir(runDir,{withFileTypes:true});
 for(const legacy of legacyEntries.filter(e=>e.isFile()&&/^[-\w]+\.json$/.test(e.name))){
  const legacyPath=path.join(runDir,legacy.name);
  try{const old=JSON.parse(await readFile(legacyPath,'utf8')) as ImmoGRRunSnapshot;if(old?.runId&&old?.completedAt){const oldDir=path.join(runDir,runFolderName(old));await mkdir(oldDir,{recursive:true,mode:0o700});const oldResult=path.join(oldDir,'result.json');try{await readFile(oldResult,'utf8');}catch{const oldJson=JSON.stringify(old,null,2)+'\n';await atomicWrite(oldResult,oldJson);await atomicWrite(path.join(oldDir,'diagnostic.log'),diagnosticLog(old,oldJson));}await unlink(legacyPath);}}catch{/* preserve unparseable old archives */}
 }
 const entries=await readdir(runDir,{withFileTypes:true}),dirs=entries.filter(e=>e.isDirectory()&&!e.name.includes('.tmp-')).map(e=>e.name).sort().reverse();
 for(const stale of dirs.slice(RETAIN_RUNS))await rm(path.join(runDir,stale),{recursive:true,force:true});
 return {latestPath,latestLogPath,archivePath:path.join(folder,'result.json'),logPath:path.join(folder,'diagnostic.log'),archiveDirectory:folder};
}
export type GitHubDiagnosticsResult={saved:boolean;commitSha?:string;branch?:string;paths?:string[];reason?:string};
export async function persistImmoGRRunToGitHub(snapshot:ImmoGRRunSnapshot,options:{token?:string;repository?:string;branch?:string;fetchImpl?:typeof fetch}={}):Promise<GitHubDiagnosticsResult>{
 const token=options.token??process.env.IMMOGR_GITHUB_TOKEN;if(!token)return {saved:false,reason:'IMMOGR_GITHUB_TOKEN is not configured'};
 const repository=options.repository||process.env.IMMOGR_GITHUB_REPOSITORY||'ecooorg/bf',configuredBranch=options.branch??process.env.IMMOGR_GITHUB_BRANCH,branch=configuredBranch&&configuredBranch!=='main'?configuredBranch:'immogr-data';
 if(!/^[\w.-]+\/[\w.-]+$/.test(repository)||!/^[-\w./]+$/.test(branch)||branch.includes('..'))return {saved:false,reason:'invalid repository or branch configuration'};
 const fetchImpl=options.fetchImpl||fetch,api='https://api.github.com/repos/'+repository,headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
 async function request(url:string,method='GET',body?:unknown){const response=await fetchImpl(url,{method,headers:{...headers,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});if(!response.ok){const text=(await response.text()).slice(0,300);throw new Error('GitHub API '+method+' '+response.status+': '+text);}return response.json() as Promise<any>;}
 const json=JSON.stringify(snapshot,null,2)+'\n',log=diagnosticLog(snapshot,json),basePath='data/immogr/runs/'+runFolderName(snapshot),state={schemaVersion:1,localityId:snapshot.localityId,localityName:snapshot.localityName,lastRunId:snapshot.runId,updatedAt:snapshot.completedAt,accumulatedCards:snapshot.accumulatedCards||snapshot.cards,pendingUrls:snapshot.pendingUrls||[],visitedUrls:snapshot.visitedUrls||[],seedRefreshAt:snapshot.seedRefreshAt||snapshot.completedAt},files=[{path:'data/immogr/latest-run.json',content:json},{path:'data/immogr/latest-run.log',content:log},{path:basePath+'/result.json',content:json},{path:basePath+'/diagnostic.log',content:log},{path:'data/immogr/state/'+snapshot.localityId+'.json',content:JSON.stringify(state,null,2)+'\n'}];
 try{
  const ref=await request(api+'/git/ref/heads/'+encodeURIComponent(branch).replace(/%2F/g,'/')),parentSha=ref.object.sha,base=await request(api+'/git/commits/'+parentSha);
  const existing=await request(api+'/git/trees/'+base.tree.sha+'?recursive=1'),treeItems=existing.tree||[];
  const archiveIds=new Set<string>(treeItems.map((item:any)=>String(item.path||'').match(/^data\/immogr\/runs\/([^/]+)\/(?:result\.json|diagnostic\.log)$/)?.[1]).filter((id:any):id is string=>typeof id==='string'));
  const legacyFiles=treeItems.filter((item:any)=>/^data\/immogr\/runs\/[^/]+\.json$/.test(String(item.path||'')));
  const migratedEntries:any[]=[];
  for(const item of legacyFiles){
   try{const blob=await request(api+'/git/blobs/'+item.sha),old=JSON.parse(Buffer.from(blob.content,'base64').toString('utf8')) as ImmoGRRunSnapshot;if(old?.runId&&old?.completedAt){const folder=runFolderName(old),oldJson=JSON.stringify(old,null,2)+'\n',oldLog=diagnosticLog(old,oldJson);archiveIds.add(folder);migratedEntries.push({folder,files:[{path:'data/immogr/runs/'+folder+'/result.json',content:oldJson},{path:'data/immogr/runs/'+folder+'/diagnostic.log',content:oldLog}]});}}catch{/* leave invalid legacy blob for safe deletion from the new archive tree */}
  }
  archiveIds.add(runFolderName(snapshot));
  const keepIds=[...archiveIds].sort().reverse().slice(0,RETAIN_RUNS),staleIds=[...archiveIds].filter((id:string)=>!keepIds.includes(id));
  const deletions=treeItems.filter((item:any)=>legacyFiles.some((legacy:any)=>legacy.path===item.path)||staleIds.some((id:string)=>item.path.startsWith('data/immogr/runs/'+id+'/'))).map((item:any)=>({path:item.path,mode:item.mode||'100644',type:item.type||'blob',sha:null}));
  const archiveFiles=migratedEntries.filter((entry:any)=>keepIds.includes(entry.folder)).flatMap((entry:any)=>entry.files),allFiles=[...files,...archiveFiles];
  const blobs=await Promise.all(allFiles.map(file=>request(api+'/git/blobs','POST',{content:file.content,encoding:'utf-8'})));
  const tree=await request(api+'/git/trees','POST',{base_tree:base.tree.sha,tree:[...allFiles.map((file,i)=>({path:file.path,mode:'100644',type:'blob',sha:blobs[i].sha})),...deletions]});  const commit=await request(api+'/git/commits','POST',{message:'ImmoGR: archive run '+snapshot.runId+' (retain '+RETAIN_RUNS+')',tree:tree.sha,parents:[parentSha]});
  await request(api+'/git/refs/heads/'+encodeURIComponent(branch).replace(/%2F/g,'/'),'PATCH',{sha:commit.sha,force:false});
  return {saved:true,commitSha:commit.sha,branch,paths:files.map(file=>file.path)};
 }catch(error){return {saved:false,reason:String((error as Error)?.message||error).slice(0,240)};}
}
export async function readLatestImmoGRRun(root=dataDir()):Promise<ImmoGRRunSnapshot|null>{try{return JSON.parse(await readFile(path.join(root,'latest-run.json'),'utf8')) as ImmoGRRunSnapshot;}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return null;throw e;}}


/** Read the durable latest run from the non-deploying GitHub data branch. */
export async function readLatestImmoGRRunFromGitHub(options:{token?:string;repository?:string;branch?:string;fetchImpl?:typeof fetch}={}):Promise<ImmoGRRunSnapshot|null>{
 const token=options.token??process.env.IMMOGR_GITHUB_TOKEN;if(!token)return null;
 const repository=options.repository||process.env.IMMOGR_GITHUB_REPOSITORY||'ecooorg/bf',configuredBranch=options.branch??process.env.IMMOGR_GITHUB_BRANCH,branch=configuredBranch&&configuredBranch!=='main'?configuredBranch:'immogr-data';
 const fetchImpl=options.fetchImpl||fetch,url='https://api.github.com/repos/'+repository+'/contents/data/immogr/latest-run.json?ref='+encodeURIComponent(branch);
 try{const headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},response=await fetchImpl(url,{headers});if(!response.ok)return null;const payload=await response.json() as any;let encoded=String(payload.content||'');if(!encoded&&payload.sha){const blobResponse=await fetchImpl('https://api.github.com/repos/'+repository+'/git/blobs/'+payload.sha,{headers});if(!blobResponse.ok)return null;encoded=String((await blobResponse.json() as any).content||'');}if(!encoded)return null;return JSON.parse(Buffer.from(encoded,'base64').toString('utf8')) as ImmoGRRunSnapshot;}catch{return null;}
}
