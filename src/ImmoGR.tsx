import { useEffect, useRef, useState, type ReactNode } from 'react';
import { toPropertyDisplayModel, type PropertyCardInput } from './immogr/property-display-model';
type ArchiveCard = PropertyCardInput & {
  supportingDocuments?: Array<{ id: string; title: string; url: string; excerpt?: string; sourceFamily?: string; pageCount?: number; sha256?: string }>;
  id: string; url: string; host: string; sourceId: string; excerpt: string;
  evidence: NonNullable<PropertyCardInput['evidence']>;
  rentalEpisodes: NonNullable<PropertyCardInput['rentalEpisodes']>;
  roles: NonNullable<PropertyCardInput['roles']>;
  contacts: NonNullable<PropertyCardInput['contacts']>;
};
type DocumentMatch = { id: string; title: string; url: string; archiveUrl?: string | null; publisher?: string | null; sourceFamily: string; publishedAt?: string | null; retrievedAt: string; excerpt: string; score: number };
type ArchiveReport = { success: boolean; mode: string; localityId: string; localityName: string; summary: Record<string, number>; cards: ArchiveCard[]; documentMatches: DocumentMatch[]; coverage: unknown[]; completeness: unknown; disclaimer: string };
const LOCALITIES = [
 ['araschgen','Araschgen'],
 ['bonaduz','Bonaduz'],
 ['cazis','Cazis'],
 ['chur','Chur'],
 ['churwalden','Churwalden'],
 ['domat-ems','Domat/Ems'],
 ['domleschg','Domleschg'],
 ['felsberg','Felsberg'],
 ['flasch','Fläsch'],
 ['flims','Flims'],
 ['grusch','Grüsch'],
 ['haldenstein','Haldenstein'],
 ['igis','Igis'],
 ['jenins','Jenins'],
 ['laax','Laax'],
 ['landquart','Landquart'],
 ['lenzerheide','Lenzerheide'],
 ['maienfeld','Maienfeld'],
 ['maladers','Maladers'],
 ['malans','Malans'],
 ['malix','Malix'],
 ['mastrils','Mastrils'],
 ['parpan','Parpan'],
 ['passugg','Passugg'],
 ['praden','Praden'],
 ['pratval','Pratval'],
 ['reichenau','Reichenau'],
 ['rhazuns','Rhäzüns'],
 ['rodels','Rodels'],
 ['rothenbrunnen','Rothenbrunnen'],
 ['says','Says'],
 ['scharans','Scharans'],
 ['sils-im-domleschg','Sils im Domleschg'],
 ['st-peter','St. Peter'],
 ['summaprada','Summaprada'],
 ['tamins','Tamins'],
 ['thusis','Thusis'],
 ['trimmis','Trimmis'],
 ['trin','Trin'],
 ['trin-digg','Trin Digg'],
 ['trin-mulin','Trin Mulin'],
 ['tschiertschen','Tschiertschen'],
 ['untervaz','Untervaz'],
 ['valbella','Valbella'],
 ['zizers','Zizers']
] as const;
const blue = '#0b5394';
const red = '#cc0000';
const rowStyle = { margin: '7px 0', lineHeight: 1.5, fontSize: 14 } as const;
function Missing({children}:{children:string}) { return <span style={{color:red}}>{children}</span>; }
function Value({children}:{children:ReactNode}) { return <span style={{color:blue}}>{children}</span>; }
function PropertyCard({card}:{card:ArchiveCard}) {
 const model=toPropertyDisplayModel(card);
 const contactsByType=(type:string)=>model.contacts.filter(item=>item.type===type);
 const renderContacts=(type:string,label:string)=> {
  const items=contactsByType(type);
  return <span>{label}: {items.length?<Value>{items.map((item,index)=><span key={item.value}>{index?'; ':''}{type==='email'?<a href={'mailto:'+item.value} style={{color:blue}}>{item.value}</a>:type==='phone'?<a href={'tel:'+item.value.replace(/[^+\\d]/g,'')} style={{color:blue}}>{item.value}</a>:<a href={item.value} target="_blank" rel="noopener noreferrer" style={{color:blue}}>{item.value}</a>} <small>({item.role}; {item.directness})</small></span>)}</Value>:<Missing>Not recorded</Missing>}</span>;
 };
 return <article data-testid="immogr-property-card" style={{border:'1px solid #d6dce3',borderRadius:8,background:'#fff',color:'#202124',padding:'15px 17px',minWidth:0,boxShadow:'0 1px 3px rgba(0,0,0,.08)'}}>
  <p style={{...rowStyle,marginTop:0,marginBottom:5,fontWeight:700,color:'#526b83'}}>Locality: {model.locality}</p>
  <h3 style={{fontSize:18,fontWeight:700,margin:'0 0 11px',lineHeight:1.3}}>{model.title}</h3>
  <p style={rowStyle}><strong>Property address:</strong> {model.address?<Value>{model.address}</Value>:<Missing>Not recorded</Missing>}</p>
  <p style={rowStyle}><strong>Property type and characteristics:</strong> {model.characteristics.length?<Value>{model.characteristics.join(' · ')}</Value>:<Missing>Not recorded</Missing>}</p>
  <p style={rowStyle}><strong>Owner / landlord:</strong> {model.ownerOrLandlord.length?<Value>{model.ownerOrLandlord.join('; ')}</Value>:<Missing>Not established by the available evidence</Missing>}</p>
  <p style={rowStyle}><strong>Owner / landlord postal address:</strong> {model.ownerPostalAddresses.length?<Value>{model.ownerPostalAddresses.map(item=>item.name+': '+item.address).join('; ')}</Value>:<Missing>Not recorded</Missing>}</p>
  <p style={rowStyle}><strong>Other parties:</strong> {model.otherParties.length?<Value>{model.otherParties.map((item,index)=><span key={item.name+item.role}>{index?'; ':''}{item.name} ({item.role}){item.postalAddress?' — postal address: '+item.postalAddress:''}</span>)}</Value>:<Missing>Not recorded</Missing>}</p>
  <p style={rowStyle}><strong>Public contact details:</strong> {renderContacts('phone','Phone')}; {renderContacts('email','Email')}; {renderContacts('website','Website')}; {renderContacts('form','Contact form')}</p>
  <p style={rowStyle}><strong>Price / rate:</strong> {model.price?<Value>{model.price}</Value>:<Missing>Not recorded</Missing>}</p>
  <p style={rowStyle}><strong>Rental history:</strong> {model.rentalHistory.length?<Value>{model.rentalHistory.join('; ')}</Value>:<Missing>Not recorded</Missing>}</p>
  <p style={rowStyle}><strong>Current marketing status:</strong> {model.marketingStatus}</p>
  <p style={rowStyle}><strong>Research review status:</strong> {model.reviewStatus}</p>
  <p style={rowStyle}><strong>Last checked:</strong> {model.lastChecked||'Not recorded'}</p>
  <p style={{...rowStyle,marginBottom:0}}><strong>Sources:</strong> {model.sources.length?<Value>{model.sources.map((source,index)=><span key={source.url}>{index?'; ':''}<a href={source.url} target="_blank" rel="noopener noreferrer" style={{color:blue}}>{source.title}</a></span>)}</Value>:<Missing>Not recorded</Missing>} {card.supportingDocuments?.length ? <details data-testid="immogr-manual-supporting-documents"><summary>Supporting documents</summary>{card.supportingDocuments.map(doc=><p key={doc.id}><a href={doc.url} target="_blank" rel="noopener noreferrer" style={{color:blue}}>{doc.title}</a></p>)}</details> : null}</p>
 </article>;
}
export default function ImmoGR() {
 const [selected,setSelected]=useState('all'),[busy,setBusy]=useState(false),[loadingSaved,setLoadingSaved]=useState(false);
 const [report,setReport]=useState<ArchiveReport|null>(null),[error,setError]=useState('');
 const [processingReport,setProcessingReport]=useState<Record<string,any>|null>(null);
 const reportCache=useRef(new Map<string,ArchiveReport>()),requestSequence=useRef(0);
 useEffect(()=>{
  let active=true;const localityId=selected,sequence=++requestSequence.current;
  setReport(reportCache.current.get(localityId)||null);setError('');setProcessingReport(null);setBusy(false);setLoadingSaved(true);
  const endpoint=localityId==='all'?'/api/immogr/search-all':'/api/immogr/search';
  void fetch(endpoint,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(localityId==='all'?{}:{localityId})})
   .then(async response=>{const body=await response.json().catch(()=>({}));if(!response.ok||!body.success)throw new Error(body.error||('Archive load failed ('+response.status+')'));return body as ArchiveReport;})
   .then(body=>{if(active&&sequence===requestSequence.current){reportCache.current.set(localityId,body);setReport(body);}})
   .catch(reason=>{if(active&&sequence===requestSequence.current)setError(reason instanceof Error?reason.message:'Could not load saved cards');})
   .finally(()=>{if(active&&sequence===requestSequence.current)setLoadingSaved(false);});
  return ()=>{active=false;};
 },[selected]);
 async function runSearch() {
  const localityId=selected,sequence=++requestSequence.current;
  setBusy(true);setLoadingSaved(false);setError('');setProcessingReport(null);
  try {
   let processing:any=null;
   for(let attempt=0;attempt<19;attempt++){
    const processed=await fetch('/api/immogr/process',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({localityId})});
    processing=await processed.json().catch(()=>({}));
    if(processed.status===409&&processing.retryable&&attempt<18){
     if(sequence===requestSequence.current)setProcessingReport({status:'waiting',byLocality:{},attempt:attempt+1});
     await new Promise(resolve=>setTimeout(resolve,10_000));
     continue;
    }
    if(!processed.ok||!processing.success)throw new Error(processing.error||('Archive processing failed ('+processed.status+')'));
    break;
   }
   if(!processing?.success)throw new Error('Timed out waiting for the archive processor. Please retry.');
   if(sequence===requestSequence.current)setProcessingReport(processing);
   const r=await fetch('/api/immogr/search',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({localityId})});
   const b=await r.json().catch(()=>({}));if(!r.ok||!b.success)throw new Error(b.error||('Archive refresh failed ('+r.status+')'));
   if(sequence===requestSequence.current){const next=b as ArchiveReport;reportCache.current.set(localityId,next);setReport(next);}
  } catch(e) { if(sequence===requestSequence.current)setError(e instanceof Error?e.message:'Could not process the archive'); }
  finally { if(sequence===requestSequence.current)setBusy(false); }
 }
 const cards=report?.localityId===selected?report.cards||[]:[];
 const localityName=LOCALITIES.find(([id])=>id===selected)?.[1]||'Tschiertschen';
 return <main data-testid="immogr-root" style={{maxWidth:1240,margin:'0 auto',padding:'12px',fontFamily:'system-ui,sans-serif'}}>
  <section data-testid="immogr-search" style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:12}}>
   <label data-testid="immogr-locality-select" style={{flex:'1 1 190px',minHeight:48,display:'flex',alignItems:'center',gap:8,padding:'0 14px',borderRadius:9,border:'1px solid #52708e',background:'#14283e',color:'#eef4ff',fontWeight:700,cursor:'pointer'}}><span>Show cards:</span><select aria-label="Show cards" data-testid="immogr-locality-dropdown" value={selected} onChange={e=>setSelected(e.target.value)} style={{flex:1,minWidth:0,minHeight:46,appearance:'none',border:0,outline:0,background:'transparent',color:'#eef4ff',font:'inherit',cursor:'pointer'}}><option value="all" style={{background:'#14283e',color:'#eef4ff'}}>All 45 localities</option>{LOCALITIES.map(([id,name])=><option key={id} value={id} style={{background:'#14283e',color:'#eef4ff'}}>{name}</option>)}</select><span aria-hidden="true">▾</span></label>
   <button type="button" data-testid="immogr-source-first-search" onClick={()=>void runSearch()} disabled={busy||selected==='all'} style={{flex:'1 1 190px',minHeight:48,padding:'10px 14px',border:0,borderRadius:9,background:busy?'#526b83':'#267db8',color:'white',fontWeight:750,cursor:busy?'wait':'pointer'}}>{busy?'Processing archive…':selected==='all'?'Select a locality to start a new search':'New search'}</button>
  </section>
  {processingReport&&<p role="status" data-testid="immogr-processing-result" style={{padding:10,marginBottom:12,borderRadius:8,background:'#17334a',color:'#d9edff'}}>
   {processingReport.status==='waiting'?'The archive is busy; waiting for the background process and retrying…':'Sources checked: discovered '+Number(processingReport.sourceCollection?.discovery?.leadsAdded||0)+', captured documents '+Number(processingReport.sourceCollection?.captured||0)+', processed documents '+Number(processingReport.byLocality?.[selected]?.documents||0)+', candidates '+Number(processingReport.byLocality?.[selected]?.candidates||0)+', new cards '+Number(processingReport.byLocality?.[selected]?.newCards||0)+', enriched cards '+Number(processingReport.byLocality?.[selected]?.updatedCards||0)+'.'}
   {processingReport.status==='idle'?' No new cards found.':''}
  </p>}
  {error&&<div role="alert" style={{padding:10,marginBottom:12,borderRadius:8,background:'#38271f',border:'1px solid #79523c',color:'#ffd0bd'}}>{error}</div>}
  {report?.localityId==='all'&&<p data-testid="immogr-all-localities-summary" style={{margin:'8px 0 14px',fontWeight:700,color:'#dce9f5'}}>Saved cards: {cards.length}. Localities with cards: {Number(report.summary.localitiesWithCards||0)} of 45.</p>}
  <section aria-label="Property cards" aria-live="polite">
   {loadingSaved&&cards.length===0&&<p role="status" data-testid="immogr-saved-cards-loading">Loading previously saved cards…</p>}
   {!loadingSaved&&!error&&cards.length===0&&<p data-testid="immogr-empty-archive">{selected==='all'?'No saved cards are available in the 45 locality archives yet.':'No saved cards are available for this locality yet.'}</p>}
   {cards.length>0&&<div data-testid="immogr-candidate-cards" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,380px),1fr))',gap:12,alignItems:'start'}}>
    {cards.map(card=><PropertyCard key={card.id} card={card}/>)}
   </div>}
  </section>
 </main>;
}
