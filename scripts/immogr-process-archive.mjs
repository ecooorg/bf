#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ROOT = process.cwd();
const LOC = [
  {id:'tschiertschen',name:'Tschiertschen'},
  {id:'praden',name:'Praden'},
  {id:'passugg',name:'Passugg'},
  {id:'chur',name:'Chur'}
];
const now = new Date().toISOString();
const norm = s => String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const hash = s => createHash('sha256').update(s).digest('hex').slice(0,18);
async function jsonl(file) {
  try { return (await readFile(file,'utf8')).split(/\r?\n/).filter(Boolean).flatMap(s=>{try{return [JSON.parse(s)]}catch{return []}}); }
  catch(e) { if(e.code==='ENOENT') return []; throw e; }
}
async function json(file,fallback) {
  try { return JSON.parse(await readFile(file,'utf8')); }
  catch(e) { if(e.code==='ENOENT') return fallback; throw e; }
}
function candidates(doc, loc) {
  const text=String(doc.extractedText||'');
  const family=String(doc.sourceFamily||'');
  if (!text || !/historical_accommodation_catalogues|current_tourism_catalogues|owner_websites|rental_portals|classifieds/.test(family)) return [];
  if (norm(doc.localityId)!==loc.id && !norm(text.slice(0,18000)).includes(norm(loc.name))) return [];
  const rows=[...text.matchAll(/(?:^|\n)\s*(\d{1,3})[.)]\s*([^\n—–-]{2,90}?)\s*[—–-]\s*([^\n]{8,600})/g)];
  return rows.flatMap(m=>{
    const title=m[2].trim().replace(/[,:;]+$/,'');
    const quote=(title+' — '+m[3].trim()).replace(/\s+/g,' ');
    if(title.length<2 || !/ferien|unterkunft|vermiet|miet|apartment|wohnung|chalet|holiday|rental|zimmer|haus/i.test(quote)) return [];
    const years=[...String(doc.publishedAt||doc.title||text.slice(0,500)).matchAll(/\b(?:19|20)\d{2}\b/g)].map(x=>+x[0]).filter(y=>y>=2006&&y<=2026);
    const year=years[0]||null;
    const unitType=/wohnung|apartment|appartement/i.test(quote)?'apartment':/chalet/i.test(quote)?'chalet':/haus|house/i.test(quote)?'house':/zimmer|room/i.test(quote)?'room':'unknown';
    const id='rental-'+hash([loc.id,doc.documentId||doc.url,norm(title)].join('|'));
    return [{
      propertyId:id, localityId:loc.id, displayName:title, unitType, address:null, aliases:[],
      description:'Historical accommodation catalogue candidate; exact unit identity, address and rental period require review.',
      rentalEpisodes:year?[{from:String(year),to:null,format:'catalogue publication; exact rental dates unverified',evidenceIds:[doc.documentId].filter(Boolean)}]:[],
      roles:[], contacts:[],
      evidence:[{sourceId:doc.sourceId||'',documentId:doc.documentId||'',url:doc.url||'',title:doc.title||'',entry:title,quote:quote.slice(0,500),publishedAt:doc.publishedAt||null,retrievedAt:doc.retrievedAt||now,confidence:'medium'}],
      status:'needs_review',updatedAt:now,
      extraction:{method:'scheduled_archive_catalogue_parser',sourceFamily:family,publicationYear:year}
    }];
  });
}
for (const loc of LOC) {
  const dir=path.join(ROOT,'data/immogr/archive',loc.id);
  const docs=await jsonl(path.join(dir,'documents.jsonl'));
  const old=await jsonl(path.join(dir,'properties.jsonl'));
  const map=new Map(old.map(p=>[p.propertyId,p]));
  let extracted=0,added=0;
  for(const doc of docs) for(const item of candidates(doc,loc)) {
    extracted++;
    const prev=map.get(item.propertyId);
    if(!prev){map.set(item.propertyId,item);added++;}
    else {
      const ev=[...(prev.evidence||[])];
      for(const e of item.evidence||[]) if(!ev.some(x=>x.documentId===e.documentId&&x.entry===e.entry)) ev.push(e);
      map.set(item.propertyId,{...prev,evidence:ev,status:['verified','cross_checked_historical_current'].includes(prev.status)?prev.status:'needs_review',updatedAt:now});
    }
  }
  const rows=[...map.values()].sort((a,b)=>String(a.displayName).localeCompare(String(b.displayName),'de-CH'));
  const out=rows.map(x=>JSON.stringify(x)).join('\n')+(rows.length?'\n':'');
  const pp=path.join(dir,'properties.jsonl');
  const before=await readFile(pp,'utf8').catch(e=>e.code==='ENOENT'?'':Promise.reject(e));
  if(before!==out) await writeFile(pp,out);
  const mp=path.join(dir,'manifest.json');
  const manifest=await json(mp,{localityId:loc.id,totals:{}});
  manifest.totals={...(manifest.totals||{}),propertyRecords:rows.length};
  manifest.processing={lastProcessedAt:now,documentsScanned:docs.length,extractedCandidates:extracted,newCards:added,reviewRequired:rows.filter(x=>x.status==='needs_review').length};
  manifest.updatedAt=now;
  await writeFile(mp,JSON.stringify(manifest,null,2)+'\n');
  console.log(JSON.stringify({locality:loc.id,documents:docs.length,existingCards:old.length,candidates:extracted,newCards:added,totalCards:rows.length}));
}
