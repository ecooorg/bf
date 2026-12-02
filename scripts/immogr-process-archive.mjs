#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ROOT=process.cwd(), now=new Date().toISOString();
const LOC=[{id:'tschiertschen',name:'Tschiertschen'},{id:'praden',name:'Praden'},{id:'passugg',name:'Passugg'},{id:'chur',name:'Chur'}];
const norm=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const hash=s=>createHash('sha256').update(s).digest('hex').slice(0,18);
async function jsonl(file){try{return(await readFile(file,'utf8')).split(/\r?\n/).filter(Boolean).flatMap(s=>{try{return[JSON.parse(s)]}catch{return[]}})}catch(e){if(e.code==='ENOENT')return[];throw e}}
async function json(file,fallback){try{return JSON.parse(await readFile(file,'utf8'))}catch(e){if(e.code==='ENOENT')return fallback;throw e}}
function extract(doc,loc){
 const text=String(doc.extractedText||''), family=String(doc.sourceFamily||'');
 if(!text||!/historical_accommodation_catalogues|current_tourism_catalogues|owner_websites|rental_portals|classifieds/.test(family))return[];
 if(norm(doc.localityId)!==loc.id&&!norm(text.slice(0,18000)).includes(norm(loc.name)))return[];
 const matches=[...text.matchAll(/(?:^|\n)\s*(\d{1,3})[.)]\s*([^\n—–-]{2,90}?)\s*[—–-]\s*([^\n]{8,600})/g)];
 return matches.flatMap(m=>{
  const title=m[2].trim().replace(/[,:;]+$/,''), quote=(title+' — '+m[3].trim()).replace(/\s+/g,' ');
  if(title.length<2||(!/ferien|unterkunft|vermiet|miet|apartment|wohnung|chalet|holiday|rental|zimmer|haus/i.test(quote)&&!/historical_accommodation_catalogues|current_tourism_catalogues/.test(family)))return[];
  const years=[...String(doc.publishedAt||doc.title||text.slice(0,500)).matchAll(/\b(?:19|20)\d{2}\b/g)].map(x=>+x[0]).filter(y=>y>=2006&&y<=2026),year=years[0]||null;
  const rooms=quote.match(/\b(\d+(?:[.,]\d+)?)\s*(?:zimmer|rooms?|pièces?|pieces?|camere)\b/i);
  const area=quote.match(/\b(\d{1,4})\s*(?:m²|m2|qm)\b/i), map=quote.match(/\bmap\s*([A-Z]\d{1,2})\b/i);
  const unitType=/wohnung|apartment|appartement/i.test(quote)?'apartment':/chalet/i.test(quote)?'chalet':/haus|house/i.test(quote)?'house':/zimmer|room/i.test(quote)?'room':'unknown';
  return [{
   propertyId:'rental-'+hash([loc.id,doc.documentId||doc.url,norm(title)].join('|')),localityId:loc.id,displayName:title,unitType,address:null,aliases:[],
   description:'Historical accommodation catalogue candidate; exact unit identity, address and rental period require review.',
   rentalEpisodes:year?[{from:String(year),to:null,format:'catalogue publication; exact rental dates unverified',evidenceIds:[doc.documentId].filter(Boolean)}]:[],
   roles:[],contacts:[],mapReference:map?map[1]:null,rooms:rooms?Number(rooms[1].replace(',','.')):null,areaSqm:area?Number(area[1]):null,
   evidence:[{sourceId:doc.sourceId||'',documentId:doc.documentId||'',url:doc.url||'',title:doc.title||'',entry:title,quote:quote.slice(0,500),publishedAt:doc.publishedAt||null,retrievedAt:doc.retrievedAt||now,confidence:'medium'}],
   status:'needs_review',updatedAt:now,extraction:{method:'scheduled_archive_catalogue_parser',sourceFamily:family,publicationYear:year}
  }];
 });
}
function identityMatch(existing,candidate,all){
 if(norm(existing.displayName)!==norm(candidate.displayName))return false;
 if(candidate.mapReference&&existing.mapReference!==candidate.mapReference)return false;
 if(candidate.rooms!==null&&candidate.rooms!==undefined&&existing.rooms!==candidate.rooms)return false;
 if(candidate.areaSqm!==null&&candidate.areaSqm!==undefined&&existing.areaSqm!==candidate.areaSqm)return false;
 const ambiguous=all.filter(x=>norm(x.displayName)===norm(candidate.displayName)&&(!candidate.mapReference||x.mapReference===candidate.mapReference));
 return candidate.rooms==null&&candidate.areaSqm==null&&ambiguous.length>1?false:true;
}
for(const loc of LOC){
 const dir=path.join(ROOT,'data/immogr/archive',loc.id),docs=await jsonl(path.join(dir,'documents.jsonl')),old=await jsonl(path.join(dir,'properties.jsonl'));
 const map=new Map(old.map(p=>[p.propertyId,p]));let scanned=0,added=0,updated=0;
 for(const doc of docs)for(const candidate of extract(doc,loc)){
  scanned++;
  const byId=map.get(candidate.propertyId);
  const match=byId||[...map.values()].find(x=>identityMatch(x,candidate,[...map.values()]));
  if(!match){map.set(candidate.propertyId,candidate);added++;continue}
  const evidence=[...(match.evidence||[])];let changed=false;
  for(const e of candidate.evidence||[])if(!evidence.some(x=>x.documentId===e.documentId&&x.entry===e.entry&&x.url===e.url)){evidence.push(e);changed=true}
  if(changed){map.set(match.propertyId,{...match,evidence,status:['verified','cross_checked_historical_current'].includes(match.status)?match.status:'needs_review',updatedAt:now});updated++}
 }
 const rows=[...map.values()].sort((a,b)=>String(a.displayName).localeCompare(String(b.displayName),'de-CH'));
 const out=rows.map(x=>JSON.stringify(x)).join('\n')+(rows.length?'\n':'');
 const pp=path.join(dir,'properties.jsonl'),before=await readFile(pp,'utf8').catch(e=>e.code==='ENOENT'?'':Promise.reject(e));
 if(out!==before)await writeFile(pp,out);
 if(added||updated){
  const mp=path.join(dir,'manifest.json'),manifest=await json(mp,{localityId:loc.id,totals:{}});
  manifest.totals={...(manifest.totals||{}),propertyRecords:rows.length};
  manifest.processing={lastProcessedAt:now,documentsScanned:docs.length,extractedCandidates:scanned,newCards:added,updatedCards:updated,reviewRequired:rows.filter(x=>x.status==='needs_review').length};
  manifest.updatedAt=now;await writeFile(mp,JSON.stringify(manifest,null,2)+'\n');
 }
 console.log(JSON.stringify({locality:loc.id,documents:docs.length,candidates:scanned,newCards:added,updatedCards:updated,totalCards:rows.length}));
}
