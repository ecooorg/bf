import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

async function readJsonl(url) {
 try {
  const text=await readFile(url,'utf8');
  return text.trim()?text.trim().split(/\\r?\\n/).map(line=>JSON.parse(line)):[];
 } catch(error) {
  if(error?.code==='ENOENT')return [];
  throw error;
 }
}

test('ImmoGR button searches only the checked-in locality archives', async () => {
 const ui=await readFile(new URL('../src/ImmoGR.tsx',import.meta.url),'utf8');
 const routes=await readFile(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 const archive=await readFile(new URL('../server/immogr/locality-archive.ts',import.meta.url),'utf8');
 const server=await readFile(new URL('../server.ts',import.meta.url),'utf8');
 const index=JSON.parse(await readFile(new URL('../data/immogr/archive/locality-index.json',import.meta.url),'utf8'));
 const activeTargets=index.targets.filter(target=>target.archiveState==='collecting');
 assert.ok(activeTargets.length>=4);
 const archives=await Promise.all(activeTargets.map(async target=>{
  const base='../data/immogr/archive/'+target.id+'/';
  const manifest=JSON.parse(await readFile(new URL(base+'manifest.json',import.meta.url),'utf8'));
  const properties=await readJsonl(new URL(base+'properties.jsonl',import.meta.url));
  const documents=await readJsonl(new URL(base+'documents.jsonl',import.meta.url));
  return {target,manifest,properties,documents};
 }));
 const allProperties=archives.flatMap(row=>row.properties);
 const allDocuments=archives.flatMap(row=>row.documents);
 assert.match(ui,/fetch\\('\/api\\/immogr\\/search'/); assert.match(ui,/Искать в локальном архиве/);
 assert.match(ui,/immogr-archive-coverage/); assert.match(ui,/immogr-archive-documents/); assert.match(ui,/immogr-archive-query/); assert.doesNotMatch(ui,/source-first-benchmark|saved-cards|source-first-diagnostics/);
 assert.match(routes,/searchLocalityArchive\\(localityId, query\\)/); assert.match(routes,/externalSearchProvidersInvoked: false/);
 assert.match(routes,/RETIRED_EXTERNAL_DISCOVERY/); assert.doesNotMatch(routes,/buildProviderDiscoveryQueries|collectProviderDiscoverySources|dependencies\\.search|crawlRegisteredSources/);
 assert.match(archive,/data\\/immogr\\/archive/); assert.match(archive,/properties\\.jsonl/); assert.match(archive,/sourceFamiliesUnresolved/); assert.match(archive,/documentMatches/); assert.match(archive,/documentText\\(localityId, document\\)/);
 assert.match(server,/registerImmoGRRoutes\\(app, \\{ appAuthEnabled: APP_AUTH_ENABLED, authenticated \\}\\)/); assert.doesNotMatch(server,/runImmoGRProviderSearch/);
 assert.ok(archives.every(({target,manifest,properties,documents})=>{
  return manifest.localityId===target.id&&manifest.completeness.complete===false&&manifest.totals.propertyRecords===properties.length&&manifest.totals.documents===documents.length;
 }));
 assert.match(ui,/Исторический кандидат · не проверен/); assert.match(ui,/Историческая и текущая запись · владелец не подтверждён/);
 assert.ok(archives.some(row=>row.manifest.sourceFamilies.some(f=>f.status==='partially_collected'||f.status==='sources_discovered')));
 assert.ok(allProperties.length>0);
 assert.ok(allProperties.some(p=>p.status==='cross_checked_historical_current'));
 assert.ok(allProperties.some(p=>p.status==='provisional_historical_candidate'));
 assert.ok(allProperties.some(p=>p.status==='needs_review'));
 assert.ok(allProperties.every(p=>activeTargets.some(target=>target.id===p.localityId)&&p.evidence?.length&&p.evidence[0].sourceId));
 assert.ok(allDocuments.some(d=>d.title?.includes('Unterkunftsbroschüre')&&d.extractedText?.includes('SOURCE:')));
 assert.ok(archives.reduce((sum,row)=>sum+row.manifest.totals.sources,0)>=18);
 assert.ok(allDocuments.length>=18);
 assert.ok(archives.reduce((sum,row)=>sum+row.manifest.totals.entries,0)>=31);
});
