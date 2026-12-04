import { useEffect, useRef, useState } from 'react';
import { PROPERTY_CARD_DISPLAY_LIMITS, compactDisplayText, toPropertyDisplayModel, type PropertyCardInput } from './immogr/property-display-model';
type ArchiveCard = PropertyCardInput & {
  supportingDocuments?: Array<{ id: string; title: string; url: string; excerpt?: string; sourceFamily?: string; pageCount?: number; sha256?: string }>;
  id: string; localityId?: string; url: string; host: string; sourceId: string; excerpt: string;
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
const rowStyle = { margin: '5px 0', lineHeight: 1.5, fontSize: 14, overflowWrap: 'anywhere' as const } as const;
function Missing({children}:{children:string}) { return <span>{children}</span>; }
function PropertyCard({card}:{card:ArchiveCard}) {
 const model=toPropertyDisplayModel(card);
 const contacts=model.contacts;
 const renderContact=(item:typeof contacts[number])=>{
  const value=compactDisplayText(item.value,PROPERTY_CARD_DISPLAY_LIMITS.contactValue);
  if(item.type==='email')return <a href={'mailto:'+item.value} style={{color:'#0000ee'}}>{value}</a>;
  if(item.type==='phone')return <a href={'tel:'+item.value.replace(/[^+\d]/g,'')} style={{color:'#0000ee'}}>{value}</a>;
  if(item.type==='website'&&/^https?:\/\//i.test(item.value))return <a href={item.value} target="_blank" rel="noopener noreferrer" style={{color:'#0000ee'}}>{value}</a>;
  return <span>{value}</span>;
 };
 const mapUrl=model.mapUrl||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([model.address,model.locality].filter(Boolean).join(', ')||model.title));
 const sources=model.sources;
 const backupFields=['backupCharacteristics','backupOtherParties','backupRentalHistory','buildingContext','contactPostalAddress','originalUnitType','priceTextRaw','registryStatus','reviewStatusRaw','updatedAt','recoverySources','officialGwr','fieldEvidence','extraction'].filter(key=>Boolean((card as any)[key]));
 const titleIsAddress=Boolean(model.address&&model.title.toLocaleLowerCase('de-CH').includes(model.address.toLocaleLowerCase('de-CH')));
 return <article className="immogr-card" data-testid="immogr-property-card" style={{border:'1px solid #d9e0e7',borderRadius:10,background:'#fff',color:'#202124',padding:'12px 14px',minWidth:0,width:'100%',maxWidth:760,boxShadow:'0 1px 3px rgba(0,0,0,.04)',overflowWrap:'anywhere'}}>
  {!titleIsAddress&&<h3 style={{fontSize:17,fontWeight:700,margin:'0 0 8px',lineHeight:1.3,overflowWrap:'anywhere'}}>{model.title}</h3>}
  <p style={rowStyle}><strong>Адрес:</strong> {model.address||<Missing>Не указан</Missing>}</p>
  <p style={rowStyle}><strong>Количество комнат:</strong> {model.rooms==null?<Missing>Не указано</Missing>:model.rooms}</p>
  <p style={rowStyle}><strong>Цена:</strong> {model.price||<Missing>Не указана</Missing>}</p>
  <p style={rowStyle}><strong>Google Maps:</strong> <a href={mapUrl} target="_blank" rel="noopener noreferrer" style={{color:'#0000ee'}}>Открыть карту</a></p>
  <p style={rowStyle}><strong>Контактная информация:</strong> {contacts.length?contacts.map((item,index)=><span key={item.type+item.value}>{index?'; ':''}{item.type==='phone'?'Тел. ':item.type==='email'?'Email ':item.type==='website'?'Сайт ':item.type+': '}{renderContact(item)}</span>):<Missing>Не указана</Missing>}</p>
  <p style={{...rowStyle,marginBottom:8}}><strong>Описание:</strong> {model.description||<Missing>Описание не указано</Missing>}</p>
  <details data-testid="immogr-additional-details" style={{marginTop:8,borderTop:'1px solid #e4e8ec',paddingTop:7}}>
   <summary>Дополнительно</summary>
   <div style={{paddingTop:8}}>
    {([model.propertyType,...model.characteristics].filter(Boolean).length>0)&&<p style={rowStyle}><strong>Тип и характеристики:</strong> {[model.propertyType,...model.characteristics].filter(Boolean).join(' · ')}</p>}
    {model.ownerOrLandlord.length>0&&<p style={rowStyle}><strong>Владелец / арендодатель:</strong> {model.ownerOrLandlord.join('; ')}</p>}
    {model.ownerPostalAddresses.length>0&&<p style={rowStyle}><strong>Почтовый адрес владельца:</strong> {model.ownerPostalAddresses.map(item=>item.name+': '+item.address).join('; ')}</p>}
    {model.otherParties.length>0&&<p style={rowStyle}><strong>Другие лица и организации:</strong> {model.otherParties.map(item=>[item.name,item.role,item.postalAddress].filter(Boolean).join(' — ')).join('; ')}</p>}
    {model.rentalHistory.length>0&&<p style={rowStyle}><strong>История аренды:</strong> {model.rentalHistory.join('; ')}</p>}
    <p style={rowStyle}><strong>Статус:</strong> {model.marketingStatus}</p>
    <p style={rowStyle}><strong>Проверка:</strong> {model.reviewStatus}</p>
    <p style={rowStyle}><strong>Последняя проверка:</strong> {model.lastChecked||'Не указана'}</p>
    {sources.length>0&&<div style={rowStyle}><strong>Источники:</strong><ul style={{margin:'4px 0',paddingLeft:20}}>{sources.map(source=><li key={source.url} style={{margin:'4px 0'}}><a href={source.url} target="_blank" rel="noopener noreferrer" style={{color:'#0000ee'}}>{compactDisplayText(source.title,PROPERTY_CARD_DISPLAY_LIMITS.sourceTitle)}</a></li>)}</ul></div>}
    {card.supportingDocuments?.length ? <details data-testid="immogr-manual-supporting-documents"><summary>Документы ({card.supportingDocuments.length})</summary>{card.supportingDocuments.map(doc=><p key={doc.id}><a href={doc.url} target="_blank" rel="noopener noreferrer" style={{color:'#0000ee'}}>{compactDisplayText(doc.title,PROPERTY_CARD_DISPLAY_LIMITS.sourceTitle)}</a></p>)}</details> : null}
    {card.supportingDocuments?.length ? <p style={rowStyle}><strong>Дополнительные документы:</strong> {card.supportingDocuments.map((doc,index)=><span key={doc.id}>{index?'; ':''}<a href={doc.url} target="_blank" rel="noopener noreferrer" style={{color:'#0000ee'}}>{compactDisplayText(doc.title,PROPERTY_CARD_DISPLAY_LIMITS.sourceTitle)}</a></span>)}</p> : null}
    {Boolean(card.aliases?.length)&&<p style={rowStyle}><strong>Другие названия объекта:</strong> {card.aliases.join('; ')}</p>}
    {card.contacts.length>0&&<div style={rowStyle}><strong>Роли и происхождение контактов:</strong> {card.contacts.map((item,index)=><p key={item.type+item.value+index}>{[item.type,item.value,item.role,item.directness].filter(Boolean).join(' — ')} {[...(item.sources||[]),...(item.source?[item.source]:[])].map((source,sourceIndex)=>source.url?<a key={source.url+sourceIndex} href={source.url} target="_blank" rel="noopener noreferrer" style={{color:'#0000ee'}}> · {source.title||'Источник'}</a>:null)}</p>)}</div>}
    {Boolean(card.reviewFlags?.length)&&<p style={rowStyle}><strong>Флаги проверки:</strong> {card.reviewFlags.join('; ')}</p>}
    {card.evidence.length>0&&<div style={rowStyle}><strong>Фрагменты доказательств:</strong> {card.evidence.map((item,index)=><p key={item.url+String(item.page)+index}>{item.url?<a href={item.url} target="_blank" rel="noopener noreferrer" style={{color:'#0000ee'}}>{item.title||item.entry||'Источник'}</a>:item.title||'Источник'}{item.page!=null?' · стр. '+item.page:''}{item.quote?<span> — {item.quote}</span>:null}</p>)}</div>}
    {backupFields.map(key=><p key={key} style={rowStyle}><strong>{key}:</strong> {JSON.stringify((card as any)[key])}</p>)}
   </div>
  </details>
 </article>;
}
const SORTED_LOCALITIES=[...LOCALITIES].sort((a,b)=>a[1].localeCompare(b[1],'de-CH'));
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
 const allCards=reportCache.current.get('all')?.cards|| (selected==='all'?cards:[]);
 const localityCounts=new Map<string,number>(SORTED_LOCALITIES.map(([id])=>[id,0]));
 for(const card of allCards){const id=card.localityId||String(card.id||'').split(':')[0];if(localityCounts.has(id))localityCounts.set(id,(localityCounts.get(id)||0)+1);}
 const sections=(selected==='all'?SORTED_LOCALITIES:SORTED_LOCALITIES.filter(([id])=>id===selected)).map(([id,name])=>({
  id,name,cards:cards.filter(card=>(card.localityId||selected)===id).sort((a,b)=>a.title.localeCompare(b.title,'de-CH'))
 }));
 return <main data-testid="immogr-root" style={{maxWidth:1180,margin:'0 auto',padding:'16px',fontFamily:'system-ui,sans-serif',fontSize:14,lineHeight:1.5}}>
  <style>{'.immogr-toc-grid{display:grid;grid-auto-flow:column;grid-template-rows:repeat(12,auto);grid-template-columns:repeat(4,minmax(0,1fr));gap:4px 14px}.immogr-toc-grid a,.immogr-toc-grid a:visited{color:#0000ee;text-decoration:underline}.immogr-toc-grid a:hover{text-decoration:none}a,a:visited{color:#0000ee}.immogr-card summary{color:#0000ee;cursor:pointer;text-decoration:underline}.immogr-card-list{display:grid;grid-template-columns:minmax(0,760px);gap:12px;align-items:start}@media(max-width:800px){.immogr-toc-grid{grid-auto-flow:row;grid-template-rows:none;grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:480px){.immogr-toc-grid{grid-template-columns:1fr}}'}</style>
  <section data-testid="immogr-search" style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:12}}>
   <label data-testid="immogr-locality-select" style={{flex:'1 1 190px',minHeight:48,display:'flex',alignItems:'center',gap:8,padding:'0 14px',borderRadius:9,border:'1px solid #52708e',background:'#14283e',color:'#eef4ff',fontWeight:700,cursor:'pointer'}}><span>Show cards:</span><select aria-label="Show cards" data-testid="immogr-locality-dropdown" value={selected} onChange={e=>setSelected(e.target.value)} style={{flex:1,minWidth:0,minHeight:46,appearance:'none',border:0,outline:0,background:'transparent',color:'#eef4ff',font:'inherit',cursor:'pointer'}}><option value="all" style={{background:'#14283e',color:'#eef4ff'}}>All 45 localities</option>{LOCALITIES.map(([id,name])=><option key={id} value={id} style={{background:'#14283e',color:'#eef4ff'}}>{name}</option>)}</select><span aria-hidden="true">▾</span></label>
   <button type="button" data-testid="immogr-source-first-search" onClick={()=>void runSearch()} disabled={busy||selected==='all'} style={{flex:'1 1 190px',minHeight:48,padding:'10px 14px',border:0,borderRadius:9,background:busy?'#526b83':'#267db8',color:'white',fontWeight:750,cursor:busy?'wait':'pointer'}}>{busy?'Processing archive…':selected==='all'?'Select a locality to start a new search':'New search'}</button>
  </section>
  {processingReport&&<p role="status" data-testid="immogr-processing-result" style={{padding:10,marginBottom:12,borderRadius:8,background:'#17334a',color:'#d9edff'}}>
   {processingReport.status==='waiting'?'The archive is busy; waiting for the background process and retrying…':'Sources checked: discovered '+Number(processingReport.sourceCollection?.discovery?.leadsAdded||0)+', captured documents '+Number(processingReport.sourceCollection?.captured||0)+', processed documents '+Number(processingReport.byLocality?.[selected]?.documents||0)+', candidates '+Number(processingReport.byLocality?.[selected]?.candidates||0)+', new cards '+Number(processingReport.byLocality?.[selected]?.newCards||0)+', enriched cards '+Number(processingReport.byLocality?.[selected]?.updatedCards||0)+'.'}
   {processingReport.status==='idle'?' No new cards found.':''}
  </p>}
  {error&&<div role="alert" style={{padding:10,marginBottom:12,borderRadius:8,background:'#38271f',border:'1px solid #79523c',color:'#ffd0bd'}}>{error}</div>}
  <nav data-testid="immogr-locality-toc" aria-label="Оглавление по населённым пунктам" style={{background:'#fff',border:'1px solid #d6dce3',borderRadius:9,padding:12,marginBottom:16}}>
   <h2 style={{fontSize:17,margin:'0 0 9px'}}>Оглавление</h2>
   <div className="immogr-toc-grid">
    {SORTED_LOCALITIES.map(([id,name])=><a key={id} href={'#locality-'+id} onClick={event=>{if(selected!=='all'&&selected!==id){event.preventDefault();setSelected(id);}}} style={{display:'flex',justifyContent:'space-between',gap:6,color:'#0000ee',overflowWrap:'anywhere'}}>
     <span>{name}</span><b style={{fontWeight:600}}>{localityCounts.get(id)||0}</b>
    </a>)}
   </div>
  </nav>
  <section aria-label="Property cards" aria-live="polite">
   {loadingSaved&&cards.length===0&&<p role="status" data-testid="immogr-saved-cards-loading">Loading previously saved cards…</p>}
   {!loadingSaved&&!error&&cards.length===0&&<p data-testid="immogr-empty-archive">{selected==='all'?'No saved cards are available in the 45 locality archives yet.':'No saved cards are available for this locality yet.'}</p>}
   {cards.length>0&&sections.map(section=><section key={section.id} id={'locality-'+section.id} data-testid="immogr-locality-section" style={{scrollMarginTop:12,marginBottom:24}}>
    <h2 style={{fontSize:21,borderBottom:'2px solid #d8e0e7',paddingBottom:6,margin:'0 0 10px'}}>{section.name} <span style={{fontSize:14,fontWeight:400,color:'#65717d'}}>({section.cards.length})</span></h2>
    {section.cards.length>0?<div className="immogr-card-list" data-testid="immogr-candidate-cards">
     {section.cards.map(card=><PropertyCard key={card.id} card={card}/>)}
    </div>:<p style={{color:'#65717d'}}>Объектов пока нет.</p>}
   </section>)}
  </section>
 </main>;
}
