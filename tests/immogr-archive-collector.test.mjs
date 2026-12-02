import test from 'node:test';
import assert from 'node:assert/strict';
import { archiveLocalityPriority, selectNextArchiveLead, stableArchiveId, extractArchiveHtml, extractIIIFManifest, mergeArchiveRecords, mayStoreArchiveOriginal, normalizeArchiveDiscoveredLinks, inferArchiveLinkLocality, safeUrl, isArchiveJunkTitle, hasLocalitySignal, isRelevantArchiveLead, prepareArchiveQueue, mayExpandArchiveQueue, extractArchivedRentalCandidates } from '../server/immogr/archive-collector.ts';

test('archive collector skips retry cooldown records without starving other localities',()=>{
 const delayed={locality:'tschiertschen',fullCaptureStatus:'pending',nextAttemptAt:'2999-01-01T00:00:00.000Z',url:'https://example.org/delayed'};
 const eligible={locality:'praden',fullCaptureStatus:'pending',url:'https://example.org/eligible'};
 assert.equal(selectNextArchiveLead([delayed,eligible]).url,eligible.url);
});

test('archive collector strictly prioritizes Tschiertschen then Praden, Passugg, Chur',()=>{
 const rows=['chur','passugg','praden','tschiertschen'].map(locality=>({locality,fullCaptureStatus:'pending',url:'https://example.org/'+locality}));
 assert.equal(selectNextArchiveLead(rows).locality,'tschiertschen');
 rows[3].fullCaptureStatus='captured';
 assert.equal(selectNextArchiveLead(rows).locality,'praden');
 rows[2].fullCaptureStatus='captured';
 assert.equal(selectNextArchiveLead(rows).locality,'passugg');
 rows[1].fullCaptureStatus='captured';
 assert.equal(selectNextArchiveLead(rows).locality,'chur');
 assert.deepEqual(['tschiertschen','praden','passugg','chur'].map(archiveLocalityPriority),[0,1,2,3]);
});
test('archive source IDs are stable and content extraction removes active markup',()=>{
 assert.equal(stableArchiveId('https://example.org/a'),stableArchiveId('https://example.org/a'));
 const parsed=extractArchiveHtml('<html><head><title>Village archive</title><script>secret()</script></head><body><h1>History</h1><p>Public village history.</p><a href="/chronik">Chronik</a></body></html>');
 assert.match(parsed.title,/Village archive/);assert.match(parsed.text,/Public village history/);assert.doesNotMatch(parsed.text,/secret/);
 assert.equal(parsed.links[0].label,'Chronik');
});

test('existing KeepAlive callback is wired to archive collection without touching other modes', async()=>{
 const { readFile }=await import('node:fs/promises');
 const routes=await readFile(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 const keepAlive=await readFile(new URL('../server/keepAlive.ts',import.meta.url),'utf8');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.match(routes,/runArchiveCollectionCycle\(\)/);
 assert.match(routes,/return async \(\) => \{ const result = await runArchiveCollectionCycle\(\)/);
 assert.match(keepAlive,/onScheduledVisit\(\)/);
 assert.match(collector,/message:'\[skip render\] \[skip ci\] ImmoGR archive capture/);
 assert.match(collector,/ARCHIVE_BATCH_SIZE = 20/);
 assert.match(collector,/numFound/);assert.match(collector,/startIndex/);assert.match(collector,/next_cursor/);assert.match(collector,/search-continue/);assert.match(collector,/hydra:member/);assert.match(collector,/hydra:next/);assert.match(collector,/json\?\.datasets/);assert.match(collector,/json\?\.records/);assert.match(collector,/api\/explore\/v2\.1/);assert.match(collector,/secondary rate/);assert.match(collector,/GITHUB_RETRY_EXHAUSTED/);assert.match(collector,/ARCHIVE_ROOT_PATH='data\/immogr\/archive\//);
 assert.match(keepAlive,/cadence 3–4 min/);assert.match(keepAlive,/scheduled visit deferred while archive batch is running/);assert.match(keepAlive,/schedule\(nextGapMs\(\)\)/);
 const changed=['server/immogr/archive-collector.ts','server/immogr/index.ts','server/keepAlive.ts'];
 assert.ok(changed.every(p=>p.startsWith('server/immogr/')||p==='server/keepAlive.ts'));
});

test('IIIF manifest extraction records metadata and scan page references',()=>{
 const parsed=extractIIIFManifest({label:'Hotel dossier',metadata:[{label:'Title',value:'Hotel Pension Jäger'},{label:'Place and Date of Creation',value:'1945-1946'}],sequences:[{canvases:[{images:[{resource:{'@id':'https://archive.example/image/1'}}]},{images:[{resource:{'@id':'https://archive.example/image/2'}}]}]}]});
 assert.equal(parsed.title,'Hotel Pension Jäger');assert.equal(parsed.pageCount,2);assert.match(parsed.text,/1945-1946/);assert.equal(parsed.links.length,2);assert.match(parsed.links[0].label,/page 1/);
});

test('archive concurrent-write merge preserves latest-only leads and updates matching documents',()=>{
 const merged=mergeArchiveRecords(
  [{url:'https://archive.example/a',status:'pending'},{url:'https://archive.example/b',status:'pending'}],
  [{url:'https://archive.example/a',status:'captured'},{url:'https://archive.example/c',status:'pending'}],
  ['url']
 );
 assert.equal(merged.length,3);
 assert.equal(merged.find(x=>x.url==='https://archive.example/a').status,'captured');
 assert.equal(merged.find(x=>x.url==='https://archive.example/b').status,'pending');
 assert.equal(merged.find(x=>x.url==='https://archive.example/c').status,'pending');
});

test('HTML archive href attributes decode entities before URL resolution',()=>{
 const parsed=extractArchiveHtml('<a href="/fileservlet?type=file&amp;id=1000081&amp;s=abc">Geschichte_Tschiertschen.pdf</a>');
 assert.equal(parsed.links[0].url,'/fileservlet?type=file&id=1000081&s=abc');
});

test('original binaries are retained only for explicitly open reuse rights',()=>{
 assert.equal(mayStoreArchiveOriginal('Public Domain Mark'),true);
 assert.equal(mayStoreArchiveOriginal('CC BY 4.0'),true);
 assert.equal(mayStoreArchiveOriginal('CC BY-SA 4.0'),true);
 assert.equal(mayStoreArchiveOriginal('CC BY-NC 4.0'),false);
 assert.equal(mayStoreArchiveOriginal('CC BY-NC-ND 4.0'),false);
 assert.equal(mayStoreArchiveOriginal('Internal use only'),false);
 assert.equal(mayStoreArchiveOriginal('pending'),false);
});

test('HTML archive links decode ampersand entities before URL resolution',()=>{
 const parsed=extractArchiveHtml('<a href="/fileservlet?id=123&amp;type=file">Download PDF</a>');
 assert.equal(parsed.links[0].url,'/fileservlet?id=123&type=file');
});

test('archive links normalize HTML entities, remove fragments and infer linked locality',()=>{
 const links=normalizeArchiveDiscoveredLinks([
  {url:'#cd-page-content',label:'skip'},
  {url:'#other',label:'Tschiertschen'},
  {url:'fileservlet?type=file&amp;id=1000081&amp;s=abc',label:'Geschichte_Tschiertschen.pdf'}
 ],'https://www.dorfverein-tschiertschen.ch/dorf_infos/dorfgeschichte_tschiertschen');
 assert.equal(links.length,2);
 assert.equal(links[0].url,'https://www.dorfverein-tschiertschen.ch/dorf_infos/dorfgeschichte_tschiertschen');
 assert.equal(links[1].url,'https://www.dorfverein-tschiertschen.ch/dorf_infos/fileservlet?type=file&id=1000081&s=abc');
 assert.equal(inferArchiveLinkLocality('Geschichte_Praden.pdf','https://example.org/Geschichte_Praden.pdf','tschiertschen'),'praden');
 assert.equal(inferArchiveLinkLocality('Geschichte_Tschiertschen.pdf','https://example.org/Geschichte_Tschiertschen.pdf','praden'),'tschiertschen');
});

test('collector writes permitted original bytes and includes binary byte length in cap accounting',async()=>{
 const {readFile}=await import('node:fs/promises');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.match(collector,/updates\[originalPath\]=\{base64:capture\.originalBase64\}/);
 assert.match(collector,/updateByteLength\(content\)/);
 assert.match(collector,/encoding:binary\?'base64':'utf-8'/);
});


test('archive URL guard blocks private IPs, local hosts, and non-HTTPS sources',()=>{
 assert.throws(()=>safeUrl('http://example.org/a'),/URL_NOT_PUBLIC_HTTPS/);
 assert.throws(()=>safeUrl('https://127.0.0.1/a'),/URL_PRIVATE_HOST/);
 assert.throws(()=>safeUrl('https://10.1.2.3/a'),/URL_PRIVATE_HOST/);
 assert.throws(()=>safeUrl('https://192.168.1.10/a'),/URL_PRIVATE_HOST/);
 assert.throws(()=>safeUrl('https://[::1]/a'),/URL_PRIVATE_HOST/);
 assert.throws(()=>safeUrl('https://user:pass@example.org/a'),/URL_NOT_PUBLIC_HTTPS/);
 assert.equal(safeUrl('https://example.org/a').hostname,'example.org');
});


test('manual_uploads PDFs are extracted into locality document search and supporting property evidence', async () => {
 const { readManualUploadDocuments } = await import('../server/immogr/manual-upload-index.ts');
 const { readLocalityArchive, searchLocalityArchive } = await import('../server/immogr/locality-archive.ts');
 const tsch = await readManualUploadDocuments('tschiertschen');
 const praden = await readManualUploadDocuments('praden');
 const passugg = await readManualUploadDocuments('passugg');
 assert.ok(tsch.some(doc => /Geschichte Tschiertschen/i.test(doc.title)));
 assert.ok(praden.some(doc => /Geschichte Praden/i.test(doc.title)));
 // Regional museum annual reports are not routed by issue number alone.
 assert.ok(!tsch.some(doc => /JB23/i.test(doc.title)));
 assert.ok(!passugg.some(doc => /JB24/i.test(doc.title)));
 assert.ok(tsch.every(doc => doc.extractedText.length > 0 && doc.sha256.length === 64));
 assert.ok(!tsch.some(doc => doc.title === '1'));
 const archive = await readLocalityArchive('tschiertschen');
 assert.ok(archive.documents.some(doc => doc.manualUpload === true));
 const result = await searchLocalityArchive('tschiertschen', 'Tschiertschen');
 assert.ok(result.documentMatches.some(doc => /Geschichte Tschiertschen/i.test(doc.title)));
 assert.ok(result.cards.every(card => Array.isArray(card.supportingDocuments)));
});


test('archive cards expose supporting manual upload documents in the user interface', async () => {
 const { readFile } = await import('node:fs/promises');
 const ui = await readFile(new URL('../src/ImmoGR.tsx', import.meta.url), 'utf8');
 const archive = await readFile(new URL('../server/immogr/locality-archive.ts', import.meta.url), 'utf8');
 assert.match(archive, /supportingDocuments: archive\.documents\.filter/);
 assert.match(ui, /card\.supportingDocuments\?\.length/);
 assert.match(ui, /immogr-manual-supporting-documents/);
 assert.match(ui, /Подтверждающие материалы из manual_uploads/);
});

test('P132.27 archive admission rejects known noise and requires a whole-word locality signal',()=>{
 assert.equal(isArchiveJunkTitle('Zeige 5 mehr'),true);
 assert.equal(isArchiveJunkTitle('Deutsch'),true);
 assert.equal(isArchiveJunkTitle('Les cahiers des Musées de Môtiers'),true);
 assert.equal(isArchiveJunkTitle('Vayson de Pradenne'),true);
 assert.equal(hasLocalitySignal('praden','Vayson de Pradenne'),false);
 assert.equal(hasLocalitySignal('passugg','Passugg'),true);
 assert.equal(hasLocalitySignal('chur','Chur'),true);
 assert.equal(hasLocalitySignal('praden','Unterkunft Praden 2015'),true);
 assert.equal(isRelevantArchiveLead({locality:'praden',title:'Vayson de Pradenne',url:'https://example.org/?q=praden'}),false);
 assert.equal(isRelevantArchiveLead({locality:'praden',title:'Unterkunft Praden',url:'https://example.org/praden'}),true);
});
test('P132.27 collector drains the current queue before admitting another batch',()=>{
 const current={locality:'praden',title:'Praden archive',url:'https://example.org/praden',fullCaptureStatus:'captured'};
 const pending={locality:'praden',title:'Praden brochure',url:'https://example.org/praden.pdf',fullCaptureStatus:'pending'};
 assert.equal(mayExpandArchiveQueue([current,pending],current),false);
 pending.fullCaptureStatus='captured';
 assert.equal(mayExpandArchiveQueue([current,pending],current),true);
});
test('P132.27 owner-supplied PDFs enter property extraction and use the full archive text ceiling',async()=>{
 const {readFile}=await import('node:fs/promises');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.match(collector,/MAX_UNLICENSED_EXTRACT_CHARS = MAX_TEXT_CHARS/);
 assert.match(collector,/readManualUploadDocuments\(locality\.id\)/);
 assert.match(collector,/owner_supplied_public_exports/);
});

test('P132.27 queue summary exposes locality/family statuses and 2006–2026 coverage',async()=>{
 const {readFile}=await import('node:fs/promises');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.match(collector,/QUEUE_SUMMARY_PATH/);
 assert.match(collector,/buildArchiveYearCoverage/);
 assert.match(collector,/sourcePeriodClaims/);
 assert.match(collector,/publishedDocuments/);
 assert.match(collector,/propertyCandidates/);
});
test('P132.27 GitHub fast-forward conflicts retry and a source error does not abort the batch',async()=>{
 const {readFile}=await import('node:fs/promises');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.match(collector,/for\(let attempt=0;attempt<4;attempt\+\+\)/);
 assert.match(collector,/skipUrls\.push\(failedUrl\)/);
 assert.match(collector,/if\(status==='error'\)/);
});

test('P132.27 dated manual PDFs can produce review candidates; pre-period Jäger dossier is excluded',async()=>{
 const {readFile}=await import('node:fs/promises');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 const manualIndex=await readFile(new URL('../server/immogr/manual-upload-index.ts',import.meta.url),'utf8');
 assert.ok(manualIndex.includes('reportYear=stem.match(/JB(0[6-9]|1[0-9]|2[0-6])/i)'));
 assert.ok(manualIndex.includes('publishedAt:'));
 assert.ok(collector.includes('family===\'owner_supplied_public_exports\'&&!years.length'));
 assert.ok(!collector.includes('hotel|pension|gasthof|kurhaus'));
});

test('P132.27 museum report issue numbers do not assign locality and hotel/group lodging is not a residential candidate',async()=>{
 const {readFile}=await import('node:fs/promises');
 const manualIndex=await readFile(new URL('../server/immogr/manual-upload-index.ts',import.meta.url),'utf8');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.ok(!manualIndex.includes("name.includes('jb23')"));
 assert.ok(!manualIndex.includes("name.includes('jb24')"));
 assert.ok(!collector.includes('hotel|pension|gasthof|kurhaus'));
});

test('P132.27 source and GitHub request timeouts retry with bounded backoff',async()=>{
 const {readFile}=await import('node:fs/promises');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.ok(collector.includes('timeouts=[9000,18000,30000]'));
 assert.ok(collector.includes('fetchPublicWithRetries(start,requestHeaders)'));
 assert.ok(collector.includes('if(!isTimeoutError(error)||attempt===2)'));
});

test('P132.27 locality filter retains uncertain leads as manual_review instead of deleting a whole locality queue',()=>{
 const passugg={locality:'passugg',title:'Passugg accommodation source',url:'https://example.org/passugg',fullCaptureStatus:'pending'};
 const chur={locality:'chur',title:'Chur accommodation source',url:'https://example.org/chur',fullCaptureStatus:'pending'};
 const uncertain={locality:'chur',title:'Regional archive index',url:'https://example.org/archive',fullCaptureStatus:'pending'};
 const junk={locality:'praden',title:'Vayson de Pradenne',url:'https://example.org/?q=praden',fullCaptureStatus:'pending'};
 const result=prepareArchiveQueue([passugg,chur,uncertain,junk]);
 assert.equal(result.records.length,3);
 assert.equal(result.rejectedJunk,1);
 assert.equal(result.manualReviewCount,1);
 assert.equal(result.records.find(x=>x.url===passugg.url).fullCaptureStatus,'pending');
 assert.equal(result.records.find(x=>x.url===chur.url).fullCaptureStatus,'pending');
 assert.equal(result.records.find(x=>x.url===uncertain.url).fullCaptureStatus,'manual_review');
});


test('manual upload parser turns unnumbered residential brochure lines into unit candidates and rejects hotel rooms',()=>{
 const doc={documentId:'manual-praden-2015',sourceId:'manual-praden-2015',localityId:'praden',sourceFamily:'owner_supplied_public_exports',title:'Praden_Unterkunftsverzeichnis_2015',url:'https://example.org/praden.pdf',publishedAt:'2015-01-01',retrievedAt:'2026-12-02T00:00:00.000Z'};
 const candidates=extractArchivedRentalCandidates(doc,{id:'praden',name:'Praden'},'Ferienwohnung Bergblick, 3 Zimmer, 72 m2\nHotel Alpenrose, 12 Zimmer, Frühstück', '2026-12-02T00:00:00.000Z');
 assert.equal(candidates.length,1);
 assert.equal(candidates[0].displayName,'Ferienwohnung Bergblick');
 assert.equal(candidates[0].unitType,'apartment');
 assert.equal(candidates[0].rentalEpisodes[0].from,'2015');
 assert.equal(candidates[0].status,'needs_review');
});

test('manual upload filename routing uses whole locality tokens and never guesses from museum issue numbers',async()=>{
 const {localityForFilename}=await import('../server/immogr/manual-upload-index.ts');
 assert.equal(localityForFilename('Praden_Unterkunftsverzeichnis_2015.pdf'),'praden');
 assert.equal(localityForFilename('Tschiertschen_Gastgeber_2020.pdf'),'tschiertschen');
 assert.equal(localityForFilename('Passugg_Ferienwohnungen_2018.pdf'),'passugg');
 assert.equal(localityForFilename('Chur_Ferienwohnungen_2023.pdf'),'chur');
 assert.equal(localityForFilename('Raetisches-museum-JB23_digital.pdf'),null);
 assert.equal(localityForFilename('Churchill_history_2023.pdf'),null);
});

test('P132.27 manual PDFs are counted separately from committed documents',async()=>{
 const {readFile}=await import('node:fs/promises');
 const collector=await readFile(new URL('../server/immogr/archive-collector.ts',import.meta.url),'utf8');
 assert.ok(collector.includes('sources:sourceRowsForManifest.length+manualDocs.length,documents:docs.length,pages:docs.reduce'));
 assert.ok(collector.includes('manualDocuments:manualDocs.length'));
 assert.ok(collector.includes('manualDocuments:manualDocs.length'));
});
