import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildCanonicalRegistryFromCheckout, canonicalizeResidentialProperties, legacyCardsToResidentialProperties } from '../server/immogr/canonical-registry.ts';

const property = (id, overrides = {}) => ({
  propertyId:id, localityId:'igis', displayName:'4.5 Zimmer Wohnung Stationsstrasse 12',
  unitType:'apartment', address:'Stationsstrasse 12, 7206 Igis', rooms:4.5, areaSqm:95,
  evidence:[{sourceId:id,url:`https://example.test/listing/${id}`,quote:'4.5 Zimmer 95 m²'}],
  contacts:[{type:'email',value:`${id}@agency.test`,role:'agency'}], roles:[], aliases:[],
  ...overrides
});

test('merges same residential unit and retains all distinct evidence and contacts',()=>{
 const rows=canonicalizeResidentialProperties([
  property('one',{displayName:'4.5 Zimmer Wohnung TOP A301 Stationsstrasse 12'}),
  property('two',{displayName:'Loft TOP A301 mieten Stationsstrasse 12',evidence:[{sourceId:'two',url:'https://another.test/flat',quote:'4.5 Zimmer 95 m²'}]})
 ]);
 assert.equal(rows.length,1);
 assert.equal(rows[0].evidence.length,2);
 assert.equal(rows[0].contacts.length,2);
 assert.equal(rows[0].aliases.includes('Loft TOP A301 mieten Stationsstrasse 12'),true);
});

test('does not merge separate apartments at the same building address',()=>{
 const rows=canonicalizeResidentialProperties([
  property('one'),
  property('two',{displayName:'3.5 Zimmer Wohnung Stationsstrasse 12',rooms:3.5,areaSqm:72})
 ]);
 assert.equal(rows.length,2);
});

test('does not merge separate dwellings based on agency pages, building EGID or matching floorplans',()=>{
 const sharedContactPage='https://agency.example/impressum/';
 const rows=canonicalizeResidentialProperties([
  property('a',{address:'Stationsstrasse 12, 7206 Igis',displayName:'4.5 Zimmer TOP A301',officialGwr:{identity:{EGID:'123',EGAID:'456'}} ,evidence:[{url:sharedContactPage}]}),
  property('b',{address:'Stationsstrasse 12, 7206 Igis',displayName:'4.5 Zimmer TOP A302',officialGwr:{identity:{EGID:'123',EGAID:'456'}},evidence:[{url:sharedContactPage}]})
 ]);
 assert.equal(rows.length,2);
});
test('does not treat a locality rental search page as one property listing',()=>{
 const searchUrl='https://realadvisor.example/de/mieten/7206-igis/wohnung';
 const rows=canonicalizeResidentialProperties([
  property('a',{address:'Stationsstrasse 12, 7206 Igis',evidence:[{url:searchUrl}]}),
  property('b',{address:'Bahnhofstrasse 3, 7206 Igis',evidence:[{url:searchUrl}]})
 ]);
 assert.equal(rows.length,2);
});
test('does not merge same-address same-size apartments without a unit identifier',()=>{
 const rows=canonicalizeResidentialProperties([
  property('a',{displayName:'4.5 Zimmer Wohnung Stationsstrasse 12'}),
  property('b',{displayName:'4.5 Zimmer Wohnung Stationsstrasse 12'})
 ]);
 assert.equal(rows.length,2);
});
test('filters non-residential objects',()=>{
 const rows=canonicalizeResidentialProperties([
  property('flat'),
  property('inferred',{unitType:'unknown',displayName:'Wohnung Bahnhofstrasse 2',address:'Bahnhofstrasse 2, 7206 Igis'}),
  property('lift',{displayName:'Liftzugang zum Studio',unitType:'other',address:null,rooms:null,areaSqm:392}),
  property('hotel',{displayName:'Hotelzimmer mit Balkon',unitType:'other',address:null})
 ]);
 assert.deepEqual(rows.map(x=>x.propertyId),['flat','inferred']);
 assert.equal(rows.find(x=>x.propertyId==='inferred').unitType,'apartment');
});

test('imports legacy cards only when a residential unit is identifiable and extracts public contacts',()=>{
 const rows=legacyCardsToResidentialProperties([
  {title:'Ferienwohnung Caluori',url:'https://tourism.test/flat',localityId:'tschiertschen',locality:'Tschiertschen',excerpt:'Kontakt info@example.test +41 81 252 18 18'},
  {title:'Hotelzimmer Deluxe',url:'https://tourism.test/hotel',localityId:'tschiertschen',excerpt:'Hotel room'},
  {title:'Tschiertschen Unterkunft privat at DuckDuckGo',url:'https://html.duckduckgo.com/html/?q=tschiertschen',localityId:'tschiertschen',excerpt:'Unterkunft privat'}
 ],new Map([['tschiertschen','Tschiertschen']]));
 assert.equal(rows.length,1);
 assert.equal(rows[0].contacts.length,2);
});


test('canonical registry builder writes parseable JSONL with one record per line', async () => {
 const root = await mkdtemp(path.join(tmpdir(), 'immogr-registry-'));
 try {
  await mkdir(path.join(root, 'data/immogr/archive/chur'), { recursive: true });
  await writeFile(path.join(root, 'data/immogr/archive/chur/properties.jsonl'), JSON.stringify(property('staged', { localityId:'chur', address:'Bahnhofstrasse 1, 7000 Chur' })) + '\n');
  await writeFile(path.join(root, 'data/immogr/saved-cards.json'), JSON.stringify({ cards:[
   { title:'Ferienwohnung Legacy', url:'https://legacy.example/flat', localityId:'tschiertschen', excerpt:'Ferienwohnung mit Kontakt legacy@example.test' }
  ] }));
  const summary = await buildCanonicalRegistryFromCheckout(root);
  const content = await readFile(path.join(root, 'data/immogr/registry/properties.jsonl'), 'utf8');
  const lines = content.trim().split(/\r?\n/);
  const rows = lines.map(line => JSON.parse(line));
  assert.equal(summary.stagedPropertyRecords, 1);
  assert.equal(summary.legacyResidentialRecordsImported, 1);
  assert.equal(summary.canonicalResidentialUnits, 2);
  assert.equal(rows.length, 2);
  assert.ok(rows.some(row => row.propertyId === 'staged'));
  assert.ok(rows.some(row => row.contacts.some(contact => contact.value === 'legacy@example.test')));
  await rm(path.join(root, 'data/immogr/saved-cards.json'), { force:true });
  await writeFile(path.join(root, 'data/immogr/archive/chur/properties.jsonl'), [
   JSON.stringify(property('staged', { localityId:'chur', address:'Bahnhofstrasse 1, 7000 Chur' })),
   JSON.stringify(property('staged-2', { localityId:'chur', address:'Bahnhofstrasse 2, 7000 Chur' }))
  ].join('\\n') + '\\n');
  const secondSummary = await buildCanonicalRegistryFromCheckout(root);
  const secondContent = await readFile(path.join(root, 'data/immogr/registry/properties.jsonl'), 'utf8');
  const secondRows = secondContent.trim().split(/\\r?\\n/).map(line => JSON.parse(line));
  assert.equal(secondSummary.legacyCardsRead, 1);
  assert.ok(secondRows.some(row => row.contacts.some(contact => contact.value === 'legacy@example.test')));
  assert.ok(secondRows.some(row => row.propertyId === 'staged-2'));
 } finally {
  await rm(root, { recursive:true, force:true });
 }
});
