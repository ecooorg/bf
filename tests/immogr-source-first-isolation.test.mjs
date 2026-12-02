import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('ImmoGR button searches only the checked-in locality archive', async () => {
 const ui=await readFile(new URL('../src/ImmoGR.tsx',import.meta.url),'utf8');
 const routes=await readFile(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 const archive=await readFile(new URL('../server/immogr/locality-archive.ts',import.meta.url),'utf8');
 const server=await readFile(new URL('../server.ts',import.meta.url),'utf8');
 const manifest=JSON.parse(await readFile(new URL('../data/immogr/archive/tschiertschen/manifest.json',import.meta.url),'utf8'));
 const properties=(await readFile(new URL('../data/immogr/archive/tschiertschen/properties.jsonl',import.meta.url),'utf8')).trim().split(/\r?\n/).map(line=>JSON.parse(line));
 const documents=(await readFile(new URL('../data/immogr/archive/tschiertschen/documents.jsonl',import.meta.url),'utf8')).trim().split(/\r?\n/).map(line=>JSON.parse(line));
 assert.match(ui,/fetch\('\/api\/immogr\/search'/); assert.match(ui,/Искать в локальном архиве/);
 assert.match(ui,/immogr-archive-coverage/); assert.match(ui,/immogr-archive-documents/); assert.match(ui,/immogr-archive-query/); assert.doesNotMatch(ui,/source-first-benchmark|saved-cards|source-first-diagnostics/);
 assert.match(routes,/searchLocalityArchive\(localityId, query\)/); assert.match(routes,/externalSearchProvidersInvoked: false/);
 assert.match(routes,/RETIRED_EXTERNAL_DISCOVERY/); assert.doesNotMatch(routes,/buildProviderDiscoveryQueries|collectProviderDiscoverySources|dependencies\.search|crawlRegisteredSources/);
 assert.match(archive,/data\/immogr\/archive/); assert.match(archive,/properties\.jsonl/); assert.match(archive,/sourceFamiliesUnresolved/); assert.match(archive,/documentMatches/); assert.match(archive,/documentText\(localityId, document\)/);
 assert.match(server,/registerImmoGRRoutes\(app, \{ appAuthEnabled: APP_AUTH_ENABLED, authenticated \}\)/); assert.doesNotMatch(server,/runImmoGRProviderSearch/);
 assert.equal(manifest.localityId,'tschiertschen'); assert.equal(manifest.completeness.complete,false);
 // Source/document totals are asserted below against the current archive snapshot.
 assert.equal(properties.filter(p=>p.status==='cross_checked_historical_current').length,12); assert.equal(properties.filter(p=>p.status==='provisional_historical_candidate').length,10); assert.equal(properties.filter(p=>p.status==='needs_review').length,10);
 assert.match(ui,/Исторический кандидат · не проверен/); assert.match(ui,/Историческая и текущая запись · владелец не подтверждён/);
 assert.ok(manifest.sourceFamilies.some(f=>f.status==='partially_collected' || f.status==='sources_discovered'));
 assert.equal(manifest.totals.propertyRecords,32); assert.equal(properties.length,32);
 assert.ok(manifest.totals.sources>=18); assert.ok(manifest.totals.documents>=18); assert.equal(documents.length,manifest.totals.documents); assert.ok(manifest.totals.entries>=31);
 assert.ok(properties.every(p=>p.localityId==='tschiertschen' && p.evidence?.length && p.evidence[0].sourceId));
 assert.ok(documents.some(d=>d.documentId==='doc-tsch-2015-directory' && d.title?.includes('Unterkunftsbroschüre') && d.extractedText?.includes('SOURCE:')));
});
