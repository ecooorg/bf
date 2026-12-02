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
 const [report,setReport]=useState<ArchiveReport|null>(null),[error,setError]=useState('');
 async function runSearch() {
  setBusy(true);setError('');
  try {
   const r=await fetch('/api/immogr/search',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({localityId:selected})});
   const b=await r.json().catch(()=>({}));if(!r.ok||!b.success)throw new Error(b.error||('Archive search failed ('+r.status+')'));
   setReport(b as ArchiveReport);
  } catch(e) { setError(e instanceof Error?e.message:'Не удалось выполнить поиск'); }
  finally { setBusy(false); }
 }
 const cards=report?.cards||[];
 const localityName=LOCALITIES.find(([id])=>id===selected)?.[1]||'Tschiertschen';
 return <main data-testid="immogr-root" style={{maxWidth:1240,margin:'0 auto',padding:'12px',color:'#eef4ff',fontFamily:'system-ui,sans-serif'}}>
  <section data-testid="immogr-search" style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:12}}>
   <button type="button" data-testid="immogr-locality-select" onClick={()=>setSelectorOpen(v=>!v)} style={{flex:'1 1 190px',minHeight:48,padding:'10px 14px',borderRadius:9,border:'1px solid #52708e',background:'#14283e',color:'#eef4ff',fontWeight:700}}>Выбрать населённый пункт: {localityName} ▾</button>
   <button type="button" data-testid="immogr-source-first-search" onClick={()=>void runSearch()} disabled={busy} style={{flex:'1 1 190px',minHeight:48,padding:'10px 14px',border:0,borderRadius:9,background:busy?'#526b83':'#267db8',color:'white',fontWeight:750,cursor:busy?'wait':'pointer'}}>{busy?'Поиск…':'Запустить поиск'}</button>
  </section>
  {selectorOpen&&<div style={{marginBottom:12,padding:10,border:'1px solid #29435f',borderRadius:9,background:'#0d1b2c'}}>
   <select aria-label="Населённый пункт" data-testid="immogr-locality-dropdown" value={selected} onChange={e=>{setSelected(e.target.value);setSelectorOpen(false);setReport(null);setError('');}} style={{width:'100%',minHeight:44,borderRadius:7,padding:8,color:'#eef4ff',background:'#14283e',border:'1px solid #52708e'}}>{LOCALITIES.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select>
  </div>}
  {error&&<div role="alert" style={{padding:10,marginBottom:12,borderRadius:8,background:'#38271f',border:'1px solid #79523c',color:'#ffd0bd'}}>{error}</div>}
  <section aria-label="Карточки объектов" aria-live="polite">
   {cards.length>0&&<div data-testid="immogr-candidate-cards" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,330px),1fr))',gap:10,alignItems:'start'}}>
    {cards.map(card=><article key={card.id} style={cardStyle}>
     <h3 style={{fontSize:17,lineHeight:1.25,margin:'0 0 8px',overflowWrap:'anywhere'}}>{card.url?<a href={card.url} target="_blank" rel="noopener noreferrer" style={{color:'#f1f6ff',textDecoration:'none'}}>{card.title}</a>:card.title}</h3>
     <div style={{marginBottom:7}}><span style={chipStyle}>{card.locality}</span>{card.unitType&&<span style={chipStyle}>{({apartment:'Квартира',house:'Дом',chalet:'Шале',room:'Комната',other:'Жилой объект',unknown:''} as Record<string,string>)[card.unitType]||card.unitType}</span>}</div>
     {card.address&&<p style={{fontSize:13,margin:'5px 0',color:'#d5e2ef'}}>{card.address}</p>}
     {(card.rooms!=null||card.areaSqm!=null||card.mapReference)&&<p style={{fontSize:13,margin:'5px 0',color:'#d5e2ef'}}>{[card.rooms!=null?card.rooms+' комн.':null,card.areaSqm!=null?card.areaSqm+' м²':null,card.mapReference?'карта '+card.mapReference:null].filter(Boolean).join(' · ')}</p>}
     {card.excerpt&&<p style={{color:'#c7d5e3',fontSize:13,lineHeight:1.45,margin:'8px 0 0'}}>{card.excerpt}</p>}
     {card.contacts.length>0&&<div style={{fontSize:12,marginTop:9,color:'#d5e2ef'}}>{card.contacts.map(x=>({phone:'Тел.',email:'Email',website:'Сайт'} as Record<string,string>)[x.type]||x.type).map((label,i)=><div key={i}>{label}: {card.contacts[i].value}</div>)}</div>}
    </article>)}
   </div>}
  </section>
 </main>;
}
