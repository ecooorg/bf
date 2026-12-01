import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('ImmoGR button searches only the checked-in locality archive', async () => {
 const ui=await readFile(new URL('../src/ImmoGR.tsx',import.meta.url),'utf8');
 const routes=await readFile(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 const archive=await readFile(new URL('../server/immogr/locality-archive.ts',import.meta.url),'utf8');
 const server=await readFile(new URL('../server.ts',import.meta.url),'utf8');
 const manifest=JSON.parse(await readFile(new URL('../data/immogr/archive/tschiertschen/manifest.json',import.meta.url),'utf8'));
 assert.match(ui,/fetch\('\/api\/immogr\/search'/); assert.match(ui,/Искать в локальном архиве/);
 assert.match(ui,/immogr-archive-coverage/); assert.match(ui,/immogr-archive-documents/); assert.match(ui,/immogr-archive-query/); assert.doesNotMatch(ui,/source-first-benchmark|saved-cards|source-first-diagnostics/);
 assert.match(routes,/searchLocalityArchive\(localityId, query\)/); assert.match(routes,/externalSearchProvidersInvoked: false/);
 assert.match(routes,/RETIRED_EXTERNAL_DISCOVERY/); assert.doesNotMatch(routes,/buildProviderDiscoveryQueries|collectProviderDiscoverySources|dependencies\.search|crawlRegisteredSources/);
 assert.match(archive,/data\/immogr\/archive/); assert.match(archive,/properties\.jsonl/); assert.match(archive,/sourceFamiliesUnresolved/); assert.match(archive,/documentMatches/); assert.match(archive,/documentText\(localityId, document\)/);
 assert.match(server,/registerImmoGRRoutes\(app, \{ appAuthEnabled: APP_AUTH_ENABLED, authenticated \}\)/); assert.doesNotMatch(server,/runImmoGRProviderSearch/);
 assert.equal(manifest.localityId,'tschiertschen'); assert.equal(manifest.completeness.complete,false);
 assert.ok(manifest.sourceFamilies.every(f=>f.status==='not_started'));
});
