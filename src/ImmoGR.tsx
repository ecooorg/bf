import { useEffect, useState, type CSSProperties } from 'react';
type ArchiveEvidence = { sourceId: string; documentId?: string; url: string; title?: string; page?: number | null; entry?: string | null; quote?: string; publishedAt?: string | null; retrievedAt?: string | null; confidence?: string };
type ArchiveCard = { id: string; title: string; url: string; host: string; locality: string; address?: string | null; unitType?: string; rooms?: number | null; areaSqm?: number | null; mapReference?: string | null; excerpt: string; sourceId: string; status?: string; evidence: ArchiveEvidence[]; rentalEpisodes: Array<{ from?: string | null; to?: string | null; format?: string }>; roles: Array<{ name: string; role: string; confidence?: string }>; contacts: Array<{ type: string; value: string; role: string; directness?: string }>; supportingDocuments?: Array<{ id: string; title: string; url: string; excerpt: string; sourceFamily: string; pageCount?: number; sha256?: string }> };
type CoverageFamily = { id: string; label: string; status: string; sourceCount: number; documentCount: number; note?: string };
type DocumentMatch = { id: string; title: string; url: string; archiveUrl?: string | null; publisher?: string | null; sourceFamily: string; publishedAt?: string | null; retrievedAt: string; excerpt: string; score: number };
type ArchiveReport = { success: boolean; mode: string; localityId: string; localityName: string; summary: Record<string, number>; cards: ArchiveCard[]; documentMatches: DocumentMatch[]; coverage: CoverageFamily[]; completeness: { assessedAt: string | null; complete: boolean; unresolvedFamilies: string[]; notes: string[] }; disclaimer: string };
type ArchiveStatus = { success: boolean; localityId: string; localityName: string; sources: number; documents: number; propertyRecords: number; sourceFamiliesTotal: number; sourceFamiliesCovered: number; sourceFamiliesUnresolved: number; searchReady: boolean };
const LOCALITIES = [
 ['chur','Chur'],['araschgen','Araschgen'],['bonaduz','Bonaduz'],['churwalden','Churwalden'],['domat-ems','Domat/Ems'],['felsberg','Felsberg'],['haldenstein','Haldenstein'],['igis','Igis'],['landquart','Landquart'],['maladers','Maladers'],['malix','Malix'],['passugg','Passugg'],['praden','Praden'],['reichenau','Reichenau'],['rhazuns','Rhäzüns'],['tamins','Tamins'],['trimmis','Trimmis'],['trin','Trin'],['trin-digg','Trin Digg'],['trin-mulin','Trin Mulin'],['tschiertschen','Tschiertschen'],['untervaz','Untervaz'],['zizers','Zizers'],['cazis','Cazis'],['domleschg','Domleschg'],['flasch','Fläsch'],['flims','Flims'],['grusch','Grüsch'],['jenins','Jenins'],['laax','Laax'],['lenzerheide','Lenzerheide'],['maienfeld','Maienfeld'],['malans','Malans'],['mastrils','Mastrils'],['parpan','Parpan'],['pratval','Pratval'],['rodels','Rodels'],['rothenbrunnen','Rothenbrunnen'],['says','Says'],['scharans','Scharans'],['sils-im-domleschg','Sils im Domleschg'],['st-peter','St. Peter'],['summaprada','Summaprada'],['thusis','Thusis'],['valbella','Valbella'],
] as const;
const cardStyle: CSSProperties = { border: '1px solid #29435f', borderRadius: 10, background: '#0d1b2c', padding: 11, minWidth: 0, overflow: 'hidden' };
const chipStyle: CSSProperties = { display: 'inline-block', background: '#172b41', borderRadius: 5, padding: '3px 6px', fontSize: 11, color: '#c6d8ea', marginRight: 4, marginBottom: 4 };
const statusLabel: Record<string,string> = { not_started:'Не исследовано', sources_discovered:'Источники найдены', partially_collected:'Частично собрано', collected:'Собрано', unavailable:'Недоступно', manual_review:'Нужна проверка' };
export default function ImmoGR() {
 const [selected,setSelected]=useState('tschiertschen'),[selectorOpen,setSelectorOpen]=useState(false),[busy,setBusy]=useState(false);
 const [report,setReport]=useState<ArchiveReport|null>(null),[status,setStatus]=useState<ArchiveStatus|null>(null),[error,setError]=useState(''),[query,setQuery]=useState('');
 async function refreshStatus(id:string) {
  try { const r=await fetch('/api/immogr/archive/status?localityId='+encodeURIComponent(id),{credentials:'same-origin',cache:'no-store'}); const b=await r.json(); setStatus(r.ok&&b.success?b:null); }
  catch { setStatus(null); }
 }
 useEffect(()=>{setReport(null);void refreshStatus(selected);},[selected]);
 const localityName=LOCALITIES.find(([id])=>id===selected)?.[1]||'Tschiertschen';
 async function runSearch() {
  setBusy(true);setError('');
  try {
   const r=await fetch('/api/immogr/search',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({localityId:selected,query})});
   const b=await r.json().catch(()=>({}));if(!r.ok||!b.success)throw new Error(b.error||('Archive search failed ('+r.status+')'));
   setReport(b as ArchiveReport);await refreshStatus(selected);
  } catch(e) { setError(e instanceof Error?e.message:'Archive search failed'); }
  finally { setBusy(false); }
 }
 const cards=report?.cards||[];
 return <main data-testid="immogr-root" style={{maxWidth:1240,margin:'0 auto',padding:'16px 12px',color:'#eef4ff',fontFamily:'system-ui,sans-serif'}}>
  <header style={{marginBottom:14}}><h1 style={{fontSize:27,margin:'0 0 3px'}}>ImmoGR · Каталог жилых объектов</h1>
   <p style={{color:'#9aadc5',fontSize:13,margin:0}}>Каталог самостоятельных жилых объектов и история их сдачи. Актуальная доступность не гарантируется; источники доступны внутри карточек.</p></header>
  <section data-testid="immogr-search" style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:14}}>
   <button type="button" data-testid="immogr-locality-select" onClick={()=>setSelectorOpen(v=>!v)} style={{flex:'1 1 190px',minHeight:44,padding:'9px 12px',borderRadius:9,border:'1px solid #52708e',background:'#14283e',color:'#eef4ff',fontWeight:700}}>Населённый пункт: {localityName} ▾</button>
   <button type="button" data-testid="immogr-source-first-search" onClick={()=>void runSearch()} disabled={busy} style={{flex:'1 1 190px',minHeight:44,padding:'9px 12px',borderRadius:9,border:0,background:busy?'#526b83':'#267db8',color:'white',fontWeight:750,cursor:busy?'wait':'pointer'}}>{busy?'Ищем объекты…':'Новый поиск'}</button>
   <input aria-label="Поиск в тексте архива" data-testid="immogr-archive-query" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')void runSearch();}} placeholder="Слова из объявлений, каталогов, брошюр…" style={{flex:'2 1 240px',minHeight:42,padding:'8px 10px',borderRadius:8,border:'1px solid #52708e',background:'#0d1b2c',color:'#eef4ff'}} />
  </section>
  {selectorOpen&&<div style={{marginBottom:14,padding:10,border:'1px solid #29435f',borderRadius:9,background:'#0d1b2c'}}>
   <label htmlFor="immogr-locality" style={{display:'block',fontSize:12,color:'#9aadc5',marginBottom:5}}>Выберите один из 45 населённых пунктов</label>
   <select id="immogr-locality" data-testid="immogr-locality-dropdown" value={selected} onChange={e=>{setSelected(e.target.value);setSelectorOpen(false);setReport(null);setError('');}} style={{width:'100%',minHeight:42,borderRadius:7,padding:8,color:'#eef4ff',background:'#14283e',border:'1px solid #52708e'}}>{LOCALITIES.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select>
  </div>}
  {status&&<details data-testid="immogr-archive-status" style={{...cardStyle,marginBottom:12}}>
   <summary style={{cursor:'pointer',fontSize:12,color:'#9aadc5'}}>Состояние архива: {status.propertyRecords} кандидатов · {status.documents} документов · {status.sources} источников</summary>
   <div style={{color:'#a9bdd1',fontSize:12,marginTop:5}}>Покрытие категорий: {status.sourceFamiliesCovered}/{status.sourceFamiliesTotal}; не закрыто: {status.sourceFamiliesUnresolved}. Эти показатели описывают полноту исследования, а не количество объявлений.</div>
  </details>}
  {error&&<div role="alert" style={{padding:10,marginBottom:12,borderRadius:8,background:'#38271f',border:'1px solid #79523c',color:'#ffd0bd'}}>{error}</div>}
  {report&&<div aria-live="polite" style={{marginBottom:12}}><strong>{localityName}: {cards.length} карточек жилых объектов</strong><span style={{display:'block',fontSize:12,color:'#9aadc5',marginTop:3}}>Кандидаты с неподтверждёнными фактами помечены «Требует проверки».</span></div>}

  {cards.length>0&&<div data-testid="immogr-candidate-cards" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,330px),1fr))',gap:8,alignItems:'start'}}>
   {cards.map(card=><article key={card.id} style={cardStyle}><h3 style={{fontSize:15,lineHeight:1.25,margin:'0 0 5px',overflowWrap:'anywhere'}}>{card.url?<a href={card.url} target="_blank" rel="noopener noreferrer" style={{color:'#f1f6ff',textDecoration:'none'}}>{card.title}</a>:card.title}</h3>
    <div style={{marginBottom:4}}><span style={chipStyle}>{card.locality}</span><span style={chipStyle}>{({apartment:'Квартира',house:'Дом',chalet:'Шале',room:'Комната',other:'Жилой объект',unknown:'Тип не установлен'} as Record<string,string>)[card.unitType||'unknown']}</span><span style={chipStyle}>{card.status==='verified'?'Подтверждено':card.status==='cross_checked_historical_current'?'Есть историческое и более позднее подтверждение':card.status==='provisional_historical_candidate'?'Исторический кандидат · проверка не завершена':card.status==='needs_review'?'Требует проверки':card.status||'Статус неизвестен'}</span></div>
    {card.address&&<p style={{fontSize:12,margin:'4px 0',color:'#d5e2ef'}}><strong>Адрес:</strong> {card.address}</p>}
    {(card.rooms!=null||card.areaSqm!=null||card.mapReference)&&<p style={{fontSize:12,margin:'4px 0',color:'#d5e2ef'}}><strong>Характеристики:</strong> {[card.rooms!=null?card.rooms+' комн.':null,card.areaSqm!=null?card.areaSqm+' м²':null,card.mapReference?'карта '+card.mapReference:null].filter(Boolean).join(' · ')}</p>}
    {card.excerpt&&<p style={{color:'#b9cadb',fontSize:12,lineHeight:1.35,margin:'3px 0 6px'}}>{card.excerpt}</p>}
    <div style={{fontSize:11,color:'#9eb8cf',marginTop:6}}>{card.rentalEpisodes.length} периодов аренды · {card.evidence.length} подтверждающих записей</div>
    {card.rentalEpisodes.length>0&&<details style={{marginTop:5,fontSize:11,color:'#9eb8cf'}}><summary style={{cursor:'pointer'}}>История сдачи</summary>{card.rentalEpisodes.map((episode,i)=><div key={i} style={{marginTop:4}}>{episode.from||'Дата не установлена'}{episode.to?'–'+episode.to:''} · {episode.format||'Формат не уточнён'}</div>)}</details>}
    {card.roles.length>0&&<div style={{fontSize:12,marginTop:5}}><strong>Роли:</strong> {card.roles.map(x=>x.name+' — '+x.role).join('; ')}</div>}
    {card.contacts.length>0&&<div style={{fontSize:12,marginTop:5}}><strong>Публичные контакты:</strong> {card.contacts.map(x=>({phone:'Телефон',email:'Email',website:'Сайт'} as Record<string,string>)[x.type]||x.type).map((label,i)=>label+': '+card.contacts[i].value+' ('+card.contacts[i].role+')').join('; ')}</div>}
    {card.evidence.length>0&&<details style={{marginTop:7,fontSize:11,color:'#9eb8cf'}}><summary style={{cursor:'pointer'}}>Источники и доказательства ({card.evidence.length})</summary>{card.evidence.map((e,i)=><div key={e.documentId||e.url+':'+i} style={{marginTop:5}}><a href={e.url} target="_blank" rel="noopener noreferrer" style={{color:'#a9c9e6'}}>{e.title||e.url}</a>{e.page?' · стр. '+e.page:''}{e.entry?' · запись '+e.entry:''}{e.quote?<div>«{e.quote}»</div>:null}</div>)}</details>}
    {card.supportingDocuments?.length? <div data-testid="immogr-manual-supporting-documents" style={{fontSize:11,color:'#9eb8cf',marginTop:7}}><strong>Подтверждающие материалы из manual_uploads:</strong>{card.supportingDocuments.map(doc=><div key={doc.id} style={{marginTop:4}}><a href={doc.url} target="_blank" rel="noopener noreferrer" style={{color:'#b8d9f5'}}>{doc.title}</a>{doc.pageCount?' · '+doc.pageCount+' стр.':''}{doc.excerpt?<div>{doc.excerpt}</div>:null}</div>)}</div>:null}
   </article>)}
  </div>}
  {report&&report.documentMatches.length>0&&<details data-testid="immogr-archive-documents" style={{...cardStyle,marginBottom:12}}><summary style={{cursor:'pointer',fontWeight:700}}>Архив источников: {report.documentMatches.length} документов (вспомогательные материалы)</summary><div style={{marginTop:8}}>{report.documentMatches.map(doc=><article key={doc.id} style={{padding:'7px 0',borderBottom:'1px solid #29435f'}}><a href={doc.url} target="_blank" rel="noopener noreferrer" style={{color:'#b8d9f5',fontSize:13,fontWeight:700}}>{doc.title}</a><div style={{fontSize:11,color:'#91a9c0',marginTop:3}}>{doc.publisher||doc.sourceFamily} · {doc.publishedAt||'дата не указана'} · {doc.retrievedAt}</div>{doc.excerpt&&<p style={{fontSize:12,color:'#c1cfde',margin:'4px 0 0'}}>{doc.excerpt}</p>}</article>)}</div></details>}
  {report&&<section data-testid="immogr-archive-coverage" style={{...cardStyle,marginBottom:12}}>
   <h2 style={{fontSize:16,margin:'0 0 7px'}}>Покрытие источников</h2>
   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,250px),1fr))',gap:5}}>{report.coverage.map(f=><div key={f.id} style={{fontSize:12,color:'#c1cfde',padding:5,borderBottom:'1px solid #29435f'}}><strong>{f.label}</strong><br/>{statusLabel[f.status]||f.status} · {f.sourceCount} источников · {f.documentCount} документов</div>)}</div>
   {!report.completeness.complete&&<p style={{color:'#d8c18c',fontSize:12,marginBottom:0}}>Полнота архива пока не подтверждена. Неисследованные категории не считаются пустыми.</p>}
  </section>}
  {report&&cards.length===0&&<div style={{...cardStyle,color:'#c1cfde'}}>{report.documentMatches.length>0?'Документы найдены, но в них ещё не выделены подтверждённые независимые жилые единицы.':'В локальном архиве пока нет документов и карточек объектов. Это означает, что архив ещё не наполнен, а не отсутствие сдававшихся домов.'}</div>}

  {report&&<p style={{color:'#829bb3',fontSize:11,marginTop:12}}>{report.disclaimer}</p>}
 </main>;
}
