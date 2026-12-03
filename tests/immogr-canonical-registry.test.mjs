import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalizeResidentialProperties, legacyCardsToResidentialProperties } from '../server/immogr/canonical-registry.ts';

const property = (id, overrides = {}) => ({
  propertyId:id, localityId:'igis', displayName:'4.5 Zimmer Wohnung Stationsstrasse 12',
  unitType:'apartment', address:'Stationsstrasse 12, 7206 Igis', rooms:4.5, areaSqm:95,
  evidence:[{sourceId:id,url:`https://example.test/listing/${id}`,quote:'4.5 Zimmer 95 m²'}],
  contacts:[{type:'email',value:`${id}@agency.test`,role:'agency'}], roles:[], aliases:[],
  ...overrides
});

test('merges same residential unit and retains all distinct evidence and contacts',()=>{
 const rows=canonicalizeResidentialProperties([
  property('one'),
  property('two',{displayName:'Loft mieten Stationsstrasse 12',evidence:[{sourceId:'two',url:'https://another.test/flat',quote:'4.5 Zimmer 95 m²'}]})
 ]);
 assert.equal(rows.length,1);
 assert.equal(rows[0].evidence.length,2);
 assert.equal(rows[0].contacts.length,2);
 assert.equal(rows[0].aliases.includes('Loft mieten Stationsstrasse 12'),true);
});

test('does not merge separate apartments at the same building address',()=>{
 const rows=canonicalizeResidentialProperties([
  property('one'),
  property('two',{displayName:'3.5 Zimmer Wohnung Stationsstrasse 12',rooms:3.5,areaSqm:72})
 ]);
 assert.equal(rows.length,2);
});

test('filters non-residential objects',()=>{
 const rows=canonicalizeResidentialProperties([
  property('flat'),
  property('lift',{displayName:'Liftzugang zum Studio',unitType:'other',address:null,rooms:null,areaSqm:392}),
  property('hotel',{displayName:'Hotelzimmer mit Balkon',unitType:'other',address:null})
 ]);
 assert.deepEqual(rows.map(x=>x.propertyId),['flat']);
});

test('imports legacy cards only when a residential unit is identifiable and extracts public contacts',()=>{
 const rows=legacyCardsToResidentialProperties([
  {title:'Ferienwohnung Caluori',url:'https://tourism.test/flat',localityId:'tschiertschen',locality:'Tschiertschen',excerpt:'Kontakt info@example.test +41 81 252 18 18'},
  {title:'Hotelzimmer Deluxe',url:'https://tourism.test/hotel',localityId:'tschiertschen',excerpt:'Hotel room'}
 ],new Map([['tschiertschen','Tschiertschen']]));
 assert.equal(rows.length,1);
 assert.equal(rows[0].contacts.length,2);
});
