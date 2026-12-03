import { useEffect, useRef, useState, type ReactNode } from 'react';
type ArchiveEvidence = { sourceId: string; documentId?: string; url: string; title?: string; page?: number | null; entry?: string | null; quote?: string; publishedAt?: string | null; retrievedAt?: string | null; confidence?: string };
type ArchiveCard = { id: string; localityId?: string; title: string; url: string; host: string; locality: string; address?: string | null; unitType?: string; rooms?: number | null; areaSqm?: number | null; mapReference?: string | null; bedsText?: string | null; priceText?: string | null; excerpt: string; sourceId: string; status?: string; evidence: ArchiveEvidence[]; rentalEpisodes: Array<{ from?: string | null; to?: string | null; format?: string }>; roles: Array<{ name?: string | null; role: string; confidence?: string; contactAddress?: string | null }>; contacts: Array<{ type: string; value: string; role: string; directness?: string }>; supportingDocuments?: Array<{ id: string; title: string; url: string; excerpt: string; sourceFamily: string; pageCount?: number; sha256?: string }> };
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
 const ownerNames=[...new Set(card.roles.map(role=>role.name).filter(Boolean))];
 const contactAddresses=[...new Map(card.roles.filter(role=>role.contactAddress).map(role=>[String(role.contactAddress).toLowerCase(),{name:role.name,address:String(role.contactAddress)}])).values()];
 const phone=card.contacts.filter(item=>item.type==='phone');
 const emails=card.contacts.filter(item=>item.type==='email');
 const websites=card.contacts.filter(item=>item.type==='website');
 const characteristics=[card.unitType&&({apartment:'квартира для отдыха',house:'дом целиком',chalet:'шале',room:'комната',other:'жилой объект',unknown:''} as Record<string,string>)[card.unitType],card.rooms!=null?card.rooms+' комнаты':null,card.areaSqm!=null?card.areaSqm+' м²':null,card.bedsText].filter(Boolean).join(', ');
 const sources=[...new Map(card.evidence.filter(item=>item.url).map(item=>[item.url,item])).values()];
 return <article data-testid="immogr-property-card" style={{border:'1px solid #d6dce3',borderRadius:8,background:'#fff',color:'#202124',padding:'15px 17px',minWidth:0,boxShadow:'0 1px 3px rgba(0,0,0,.08)'}}>
  <p style={{...rowStyle,marginTop:0,marginBottom:5,fontWeight:700,color:'#526b83'}}>Населённый пункт: {card.locality}</p>\n  <h3 style={{fontSize:18,fontWeight:700,margin:'0 0 11px',lineHeight:1.3}}>{card.title}</h3>
  <p style={rowStyle}><strong>Адрес:</strong> {card.address?<Value>{card.address}</Value>:<Missing>не указан</Missing>}</p>
  <p style={rowStyle}><strong>Владелец:</strong> {ownerNames.length?<Value>{ownerNames.join('; ')}</Value>:<Missing>имя владельца/контактного лица не указано</Missing>}</p>
  <p style={rowStyle}><strong>Почтовый адрес контактного лица:</strong> {contactAddresses.length?<Value>{contactAddresses.map((item,i)=><span key={item.address}>{i?'; ':''}{item.name?item.name+': ':''}{item.address}</span>)}</Value>:<Missing>не указан в источнике</Missing>}</p>
  <p style={rowStyle}><strong>Контакты:</strong> {phone.length?<Value>{phone.map((x,i)=><span key={x.value}>{i?'; ':''}<a href={'tel:'+x.value.replace(/[^+\\d]/g,'')} style={{color:blue}}>{x.value}</a></span>)}</Value>:<Missing>телефон не указан</Missing>}; {emails.length?<Value>{emails.map(x=><a key={x.value} href={'mailto:'+x.value} style={{color:blue}}>{x.value}</a>)}</Value>:<Missing>e-mail не указан</Missing>}; {websites.length?<Value>{websites.map(x=><a key={x.value} href={x.value} target="_blank" rel="noopener noreferrer" style={{color:blue}}>сайт владельца</a>)}</Value>:<Missing>личный сайт не указан</Missing>}</p>
  <p style={rowStyle}><strong>Характеристики:</strong> {characteristics?<Value>{characteristics}</Value>:<Missing>тип объекта, комнаты и площадь не указаны</Missing>}</p>
  <p style={rowStyle}><strong>Цена / тариф:</strong> {card.priceText?<Value>{card.priceText}</Value>:<Missing>цена / тариф не указан</Missing>}</p>
  <p style={{...rowStyle,marginBottom:0}}><strong>Источники:</strong> {sources.length||card.supportingDocuments?.length?<Value>{sources.map((source,i)=><span key={source.url}>{i>0?'; ':''}<a href={source.url} target="_blank" rel="noopener noreferrer" style={{color:blue}}>{source.title||source.entry||'Источник '+(i+1)}</a></span>)}{card.supportingDocuments?.map((doc,i)=><span key={doc.id}>{sources.length||i?'; ':''}<a href={doc.url} target="_blank" rel="noopener noreferrer" style={{color:blue}}>{doc.title}</a></span>)}</Value>:<Missing>источники не указаны</Missing>} {card.supportingDocuments?.length ? <details data-testid="immogr-manual-supporting-documents"><summary>Подтверждающие материалы из manual_uploads</summary>{card.supportingDocuments.map(doc=><p key={doc.id}><a href={doc.url} target="_blank" rel="noopener noreferrer" style={{color:blue}}>{doc.title}</a></p>)}</details> : null}</p>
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
  const endpoint=localityId==='all'?'/api/immogr/search-all':'/api/immogr/search';\n  void fetch(endpoint,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(localityId==='all'?{}:{localityId})})
   .then(async response=>{const body=await response.json().catch(()=>({}));if(!response.ok||!body.success)throw new Error(body.error||('Archive load failed ('+response.status+')'));return body as ArchiveReport;})
   .then(body=>{if(active&&sequence===requestSequence.current){reportCache.current.set(localityId,body);setReport(body);}})
   .catch(reason=>{if(active&&sequence===requestSequence.current)setError(reason instanceof Error?reason.message:'Не удалось загрузить сохранённые карточки');})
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
   if(!processing?.success)throw new Error('Не удалось дождаться освобождения обработчика архива. Повтори поиск.');
   if(sequence===requestSequence.current)setProcessingReport(processing);
   const r=await fetch('/api/immogr/search',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({localityId})});
   const b=await r.json().catch(()=>({}));if(!r.ok||!b.success)throw new Error(b.error||('Archive refresh failed ('+r.status+')'));
   if(sequence===requestSequence.current){const next=b as ArchiveReport;reportCache.current.set(localityId,next);setReport(next);}
  } catch(e) { if(sequence===requestSequence.current)setError(e instanceof Error?e.message:'Не удалось обработать архив'); }
  finally { if(sequence===requestSequence.current)setBusy(false); }
 }
 const cards=report?.localityId===selected?report.cards||[]:[];
 const localityName=LOCALITIES.find(([id])=>id===selected)?.[1]||'Tschiertschen';
 return <main data-testid="immogr-root" style={{maxWidth:1240,margin:'0 auto',padding:'12px',fontFamily:'system-ui,sans-serif'}}>
  <section data-testid="immogr-search" style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:12}}>
   <label data-testid="immogr-locality-select" style={{flex:'1 1 190px',minHeight:48,display:'flex',alignItems:'center',gap:8,padding:'0 14px',borderRadius:9,border:'1px solid #52708e',background:'#14283e',color:'#eef4ff',fontWeight:700,cursor:'pointer'}}><span>Показать карточки:</span><select aria-label="Показать карточки" data-testid="immogr-locality-dropdown" value={selected} onChange={e=>setSelected(e.target.value)} style={{flex:1,minWidth:0,minHeight:46,appearance:'none',border:0,outline:0,background:'transparent',color:'#eef4ff',font:'inherit',cursor:'pointer'}}>{<option value="all" style={{background:'#14283e',color:'#eef4ff'}}>Все 45 населённых пунктов</option>}{LOCALITIES.map(([id,name])=><option key={id} value={id} style={{background:'#14283e',color:'#eef4ff'}}>{name}</option>)}</select><span aria-hidden="true">▾</span></label>
   <button type="button" data-testid="immogr-source-first-search" onClick={()=>void runSearch()} disabled={busy||selected==='all'} style={{flex:'1 1 190px',minHeight:48,padding:'10px 14px',border:0,borderRadius:9,background:busy?'#526b83':'#267db8',color:'white',fontWeight:750,cursor:busy?'wait':'pointer'}}>{busy?'Обрабатываю архив…':selected==='all'?'Выберите населённый пункт для нового поиска':'Новый поиск'}</button>
  </section>
  {processingReport&&<p role="status" data-testid="immogr-processing-result" style={{padding:10,marginBottom:12,borderRadius:8,background:'#17334a',color:'#d9edff'}}>
   {processingReport.status==='waiting'?'Архив занят фоновым процессом; ожидаю освобождения и повторяю запуск…':'Источники проверены: найдено источников '+Number(processingReport.sourceCollection?.discovery?.leadsAdded||0)+', сохранено документов '+Number(processingReport.sourceCollection?.captured||0)+', обработано документов '+Number(processingReport.byLocality?.[selected]?.documents||0)+', кандидаты '+Number(processingReport.byLocality?.[selected]?.candidates||0)+', новые карточки '+Number(processingReport.byLocality?.[selected]?.newCards||0)+', дополнено карточек '+Number(processingReport.byLocality?.[selected]?.updatedCards||0)+'.'}
   {processingReport.status==='idle'?' Новых карточек не найдено.':''}
  </p>}
  {error&&<div role="alert" style={{padding:10,marginBottom:12,borderRadius:8,background:'#38271f',border:'1px solid #79523c',color:'#ffd0bd'}}>{error}</div>}
  {report?.localityId==='all'&&<p data-testid="immogr-all-localities-summary" style={{margin:'8px 0 14px',fontWeight:700,color:'#dce9f5'}}>Сохранённые карточки: {cards.length}. Населённых пунктов с карточками: {Number(report.summary.localitiesWithCards||0)} из 45.</p>}\n  <section aria-label="Карточки объектов" aria-live="polite">
   {loadingSaved&&cards.length===0&&<p role="status" data-testid="immogr-saved-cards-loading">Загружаю ранее сохранённые карточки…</p>}
   {!loadingSaved&&!error&&cards.length===0&&<p data-testid="immogr-empty-archive">{selected==='all'?'В архивах 45 населённых пунктов пока нет сохранённых карточек.':'Для этого населённого пункта пока нет сохранённых карточек.'}</p>}
   {cards.length>0&&<div data-testid="immogr-candidate-cards" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,380px),1fr))',gap:12,alignItems:'start'}}>
    {cards.map(card=><PropertyCard key={card.id} card={card}/>)}
   </div>}
  </section>
 </main>;
}
