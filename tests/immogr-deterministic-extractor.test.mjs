import test from 'node:test';
import assert from 'node:assert/strict';
import { extractImmoGRDeterministicCandidates } from '../server/immogr/deterministic-extractor.ts';
import { normalizeImmoGRListingAnalysis } from '../server/immogr/listing-analysis.ts';

const localities = [{id:'chur',name:'Chur'}];
const pageUrl = 'https://flatfox.ch/listing/123';
const structuredPage = {
 title:'2.5 Zimmer Wohnung in Chur',
 description:'Private rental offer',
 canonicalUrl:pageUrl,
 text:"2.5 Zimmer Wohnung in Chur. Nettomiete CHF 1'850 pro Monat. Frei ab 1. Dezember 2026. von privat. Kontaktformular.",
 links:[],
 jsonLd:[{
  '@context':'https://schema.org','@type':'Apartment','name':'2.5 Zimmer Wohnung in Chur',
  'address':{'@type':'PostalAddress','addressLocality':'Chur'},
  'offers':{'@type':'Offer','price':'1850','priceCurrency':'CHF','priceSpecification':{'unitText':'per month'},'availabilityStarts':'2026-12-01'},
  'numberOfRooms':2.5,'floorSize':{'@type':'QuantitativeValue','value':64,'unitCode':'MTK'},
  'description':'von privat'
 }]
};
test('JSON-LD extraction qualifies evidenced owner rental without an LLM',()=>{
 const raw=extractImmoGRDeterministicCandidates({page:structuredPage,pageUrl,localities:['Chur'],allowedLinks:[]});
 assert.equal(raw.candidates.length,1);
 const pageText=[structuredPage.title,structuredPage.description,structuredPage.text,JSON.stringify(structuredPage.jsonLd)].join(' ');
 const normalized=normalizeImmoGRListingAnalysis(raw,{pageUrl,sourceHost:'flatfox.ch',pageText,category:'direct_rental',localities,allowedLinks:[]});
 const item=normalized.candidates[0];
 assert.equal(item.localityId,'chur');
 assert.equal(item.priceAmount,1850);
 assert.equal(item.pricePeriod,'month');
 assert.equal(item.rooms,2.5);
 assert.equal(item.areaSqm,64);
 assert.equal(item.ownerClass,'private_owner');
 assert.equal(item.directContact,'contact_form');
 assert.equal(item.qualification,'qualified_candidate');
 assert.ok(item.evidence.length>=7);
 assert.equal(raw.candidates[0].extractionMethod,'structured_data');
});
test('visible-text adapter parses Swiss thousands separators and monthly price',()=>{
 const page={...structuredPage,jsonLd:[],text:"Wohnung in Chur. Nettomiete CHF 1'750 pro Monat. Frei ab sofort. Von privat. Kontaktformular. 3 Zimmer, 72 m²."};
 const raw=extractImmoGRDeterministicCandidates({page,pageUrl,localities:['Chur']});
 assert.equal(raw.candidates.length,1);
 const pageText=[page.title,page.description,page.text].join(' ');
 const result=normalizeImmoGRListingAnalysis(raw,{pageUrl,sourceHost:'flatfox.ch',pageText,category:'direct_rental',localities,allowedLinks:[]});
 assert.equal(result.candidates[0].priceAmount,1750);
 assert.equal(result.candidates[0].qualification,'qualified_candidate');
 assert.equal(raw.candidates[0].extractionMethod,'source_adapter');
});
test('weekly rent is never converted into monthly rent',()=>{
 const page={...structuredPage,jsonLd:[],text:'Wohnung in Chur CHF 450 pro Woche. Frei ab sofort. Von privat. Kontaktformular.'};
 const raw=extractImmoGRDeterministicCandidates({page,pageUrl,localities:['Chur']});
 const result=normalizeImmoGRListingAnalysis(raw,{pageUrl,sourceHost:'flatfox.ch',pageText:page.text,category:'direct_rental',localities,allowedLinks:[]});
 assert.equal(result.candidates[0].pricePeriod,'week');
 assert.equal(result.candidates[0].qualification,'rejected');
});
test('seasonal private-owner prospect does not require a fabricated three-year promise',()=>{
 const page={...structuredPage,jsonLd:[],text:'Chalet in Chur von privat. Kontaktformular. Wochenweise buchbar im Winter.'};
 const raw={pageType:'listing_detail',pageTitle:page.title,candidates:[{title:'Chalet in Chur',url:pageUrl,locality:'Chur',propertyType:'chalet',ownerClass:'private_owner',directContact:'contact_form',minTermYears:null,evidence:[{field:'title',quote:'Chalet in Chur'},{field:'locality',quote:'Chalet in Chur'},{field:'propertyType',quote:'Chalet in Chur'},{field:'ownerClass',quote:'von privat'},{field:'directContact',quote:'Kontaktformular'}]}]};
 const result=normalizeImmoGRListingAnalysis(raw,{pageUrl,sourceHost:'flatfox.ch',pageText:page.text,category:'private_owner_prospect',localities,allowedLinks:[]});
 assert.equal(result.candidates[0].qualification,'qualified_candidate');
 assert.equal(result.candidates[0].minTermYears,null);
});

test('search pipeline runs deterministic extraction and exposes an authenticated event stream',()=>{
 const server=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 assert.match(server,/extractImmoGRDeterministicCandidates/);
 assert.match(server,/deterministicHasQualified/);
 assert.match(server,/events\/stream/);
 assert.match(server,/INSERT INTO immogr_events/);
 assert.match(server,/run_completed/);
});

test('French and Italian public listings retain local price and owner evidence',()=>{
 const french={title:'Appartement à Chur',description:'',canonicalUrl:pageUrl,text:'Appartement à Chur. CHF 1’750 par mois. Disponible dès maintenant. Propriétaire privé. Formulaire de contact.',links:[],jsonLd:[]};
 const frenchRaw=extractImmoGRDeterministicCandidates({page:french,pageUrl,localities:['Chur']});
 const frenchResult=normalizeImmoGRListingAnalysis(frenchRaw,{pageUrl,sourceHost:'flatfox.ch',pageText:[french.title,french.text].join(' '),category:'direct_rental',localities,allowedLinks:[]});
 assert.equal(frenchResult.candidates[0].priceAmount,1750);
 assert.equal(frenchResult.candidates[0].pricePeriod,'month');
 assert.equal(frenchResult.candidates[0].propertyType,'apartment');
 assert.equal(frenchResult.candidates[0].qualification,'qualified_candidate');
 const italian={...french,title:'Appartamento a Chur',text:'Appartamento a Chur. CHF 1.750 al mese. Disponibile dal 1 dicembre. Da privato. Contatta il venditore.'};
 const italianRaw=extractImmoGRDeterministicCandidates({page:italian,pageUrl,localities:['Chur']});
 const italianResult=normalizeImmoGRListingAnalysis(italianRaw,{pageUrl,sourceHost:'flatfox.ch',pageText:[italian.title,italian.text].join(' '),category:'direct_rental',localities,allowedLinks:[]});
 assert.equal(italianResult.candidates[0].priceAmount,1750);
 assert.equal(italianResult.candidates[0].pricePeriod,'month');
 assert.equal(italianResult.candidates[0].qualification,'qualified_candidate');
});
