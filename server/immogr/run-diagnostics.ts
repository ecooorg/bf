import { mkdir, readFile, readdir, rename, writeFile, unlink } from 'node:fs/promises';
import path from 'node:path';
export type ImmoGRRunSnapshot = {schemaVersion:1;runId:string;localityId:string;localityName:string;buildCommit:string|null;startedAt:string;completedAt:string;request:{concurrency:number;timeoutMs:number;maxPages:number;seedCount:number};seeds:Array<{label:string;url:string;sourceId:string;format:'html'|'pdf'}>;summary:Record<string,number>;cards:unknown[];observations:unknown[];benchmarkComparison?:unknown;flags:{qualificationApplied:false;legacySearchInvoked:false;benchmarkTargetsUsedForSearch:false}};
function dataDir(){return path.resolve(process.env.IMMOGR_DATA_DIR||path.join(process.cwd(),'data','immogr'));}
async function atomicWrite(file:string,data:string){const tmp=file+'.tmp-'+process.pid+'-'+Date.now();await writeFile(tmp,data,{encoding:'utf8',mode:0o600});await rename(tmp,file);}
export async function persistImmoGRRun(snapshot:ImmoGRRunSnapshot,root=dataDir()){
 const json=JSON.stringify(snapshot,null,2)+'\n',runDir=path.join(root,'runs');await mkdir(runDir,{recursive:true,mode:0o700});
 const archivePath=path.join(runDir,snapshot.runId+'.json'),latestPath=path.join(root,'latest-run.json');
 await atomicWrite(archivePath,json);await atomicWrite(latestPath,json);
 const log=['ImmoGR source-first search diagnostic log','Run: '+snapshot.runId,'Locality: '+snapshot.localityName+' ('+snapshot.localityId+')','Started: '+snapshot.startedAt,'Completed: '+snapshot.completedAt,'Commit: '+(snapshot.buildCommit||'unknown'),'Summary: '+JSON.stringify(snapshot.summary),'Cards: '+snapshot.cards.length,'URL observations: '+snapshot.observations.length,'','Full snapshot follows:',json].join('\n');
 await atomicWrite(path.join(root,'latest-run.log'),log);
 const archives=(await readdir(runDir)).filter(n=>/^[-\w]+\.json$/.test(n)).sort().reverse();for(const stale of archives.slice(30))await unlink(path.join(runDir,stale));
 return {latestPath,archivePath};
}
export async function readLatestImmoGRRun(root=dataDir()):Promise<ImmoGRRunSnapshot|null>{try{return JSON.parse(await readFile(path.join(root,'latest-run.json'),'utf8')) as ImmoGRRunSnapshot;}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return null;throw e;}}
