import { useEffect, useState, type CSSProperties } from 'react';

type SavedSourceCard = { localityId: string; firstSavedAt: string; lastSeenAt: string; lastRunId: string } & { id: string; title: string; url: string; host: string; locality: string | null; priceText: string | null; priceAmount: number | null; currency: string | null; pricePeriod: string | null; rooms: number | null; excerpt: string; sourceId: string; httpStatus: number; fetchedAt: string; sourceUrls?: string[] };
type SourceCard = {
  id: string; title: string; url: string; host: string; locality: string | null;
  priceText: string | null; priceAmount: number | null; currency: string | null;
  pricePeriod: string | null; rooms: number | null; excerpt: string; sourceId: string;
  httpStatus: number; fetchedAt: string; sourceUrls?: string[];
};
type RentalEpisodeCandidate = { sourceId:string; sourceUrl:string; observedAt:string; rentalFormat:'tourist'|'seasonal'|'long_term'|'unknown'; periodLabel:string|null; priceAmount:number|null; currency:string|null; pricePeriod:string|null; evidenceQuote:string; };
type PropertyCandidate = { propertyKey:string; displayName:string; locality:string; identityConfidence:string; sourceUrls:string[]; rentalEpisodes:RentalEpisodeCandidate[]; };
type PublicContactCandidate = { propertyKey:string; contactType:'email'|'phone'; contactValue:string; role:'owner_landlord'|'host'|'property_manager'|'agency'|'platform'|'tourism_office'|'source_publisher'|'unknown'; directness:'direct_owner_contact'|'direct_host_contact'|'intermediary_contact'|'public_contact_unclassified'; roleConfidence:'explicit_text'|'source_context'|'unknown'; sourceUrl:string; sourceId:string; observedAt:string; evidenceQuote:string; };
type SourceObservation = {
  requestedUrl: string; finalUrl?: string; sourceId: string; label: string;
  status: 'retrieved' | 'failed' | 'unsupported'; reason?: string; httpStatus?: number;
  pageTitle?: string; textLength?: number; discoveredDetailUrls?: number; cardCreated?: boolean;
};
type SourceFirstReport = {
  success: boolean; mode: string; legacySearchInvoked: false; summary: Record<string, number>;
  cards: SourceCard[]; propertyCandidates?: PropertyCandidate[]; publicContactCandidates?: PublicContactCandidate[]; observations: SourceObservation[]; startedAt: string; completedAt: string;
  disclaimer: string; localityId?: string; localityName?: string;
  benchmarkComparison?: { targetCount:number; cardCount:number; matchedCount:number; recall:number;
    matches:Array<{benchmarkId:string;benchmarkTitle:string;matchedCardTitle:string|null;matchedCardUrl:string|null;matchedCardEvidence:string|null;score:number;status:'matched'|'missing'}>;
    extraCards:Array<{title:string;url:string}> };
};
const LOCALITIES = [
  ['chur','Chur'],['araschgen','Araschgen'],['bonaduz','Bonaduz'],['churwalden','Churwalden'],
  ['domat-ems','Domat/Ems'],['felsberg','Felsberg'],['haldenstein','Haldenstein'],['igis','Igis'],
  ['landquart','Landquart'],['maladers','Maladers'],['malix','Malix'],['passugg','Passugg'],
  ['praden','Praden'],['reichenau','Reichenau'],['rhazuns','Rhäzüns'],['tamins','Tamins'],
  ['trimmis','Trimmis'],['trin','Trin'],['trin-digg','Trin Digg'],['trin-mulin','Trin Mulin'],
  ['tschiertschen','Tschiertschen'],['untervaz','Untervaz'],['zizers','Zizers'],['cazis','Cazis'],
  ['domleschg','Domleschg'],['flasch','Fläsch'],['flims','Flims'],['grusch','Grüsch'],
  ['jenins','Jenins'],['laax','Laax'],['lenzerheide','Lenzerheide'],['maienfeld','Maienfeld'],
  ['malans','Malans'],['mastrils','Mastrils'],['parpan','Parpan'],['pratval','Pratval'],
  ['rodels','Rodels'],['rothenbrunnen','Rothenbrunnen'],['says','Says'],['scharans','Scharans'],
  ['sils-im-domleschg','Sils im Domleschg'],['st-peter','St. Peter'],['summaprada','Summaprada'],
  ['thusis','Thusis'],['valbella','Valbella'],
] as const;
const cardStyle: CSSProperties = {
  border: '1px solid #29435f', borderRadius: 10, background: '#0d1b2c', padding: 11,
  minWidth: 0, overflow: 'hidden',
};
const chipStyle: CSSProperties = {
  display: 'inline-block', background: '#172b41', borderRadius: 5, padding: '3px 6px',
  fontSize: 11, color: '#c6d8ea', marginRight: 4, marginBottom: 4,
};
export default function ImmoGR() {
  const [selected, setSelected] = useState('tschiertschen');
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState<SourceFirstReport | null>(null);
  const [savedCards, setSavedCards] = useState<SavedSourceCard[]>([]);
  const [error, setError] = useState('');
  const [prospectFilter, setProspectFilter] = useState<'all'|'direct_owner'|'intermediary'|'historical'|'no_contact'>('all');
  useEffect(() => {
    let active = true;
    void fetch('/api/immogr/saved-cards?localityId=' + encodeURIComponent(selected), { credentials: 'same-origin', cache: 'no-store' })
      .then(async response => response.ok ? response.json() : null)
      .then((body: any) => { if (active && body?.success) setSavedCards(Array.isArray(body.cards) ? body.cards : []); })
      .catch(() => undefined);
    void fetch('/api/immogr/source-first-diagnostics/latest', { credentials: 'same-origin', cache: 'no-store' })
      .then(async response => response.ok ? response.json() : null)
      .then((body: any) => { if (active && body?.success !== false && body?.localityId === selected) setReport(body as SourceFirstReport); })
      .catch(() => undefined);
    return () => { active = false; };
  }, [selected]);
  const localityName = LOCALITIES.find(([id]) => id === selected)?.[1] || 'Tschiertschen';

  async function runSearch() {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/immogr/source-first-benchmark', {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ localityId: selected }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.success) throw new Error(body.error || ('Search failed (' + response.status + ')'));
      setReport(body as SourceFirstReport);
      const savedResponse = await fetch('/api/immogr/saved-cards?localityId=' + encodeURIComponent(selected), { credentials: 'same-origin', cache: 'no-store' });
      const savedBody = await savedResponse.json().catch(() => null);
      if (savedResponse.ok && savedBody?.success) setSavedCards(Array.isArray(savedBody.cards) ? savedBody.cards : []);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Search failed');
    } finally { setBusy(false); }
  }
  const cards = report?.cards || [];
  const propertyCandidates = report?.propertyCandidates || [];
  const publicContacts = report?.publicContactCandidates || [];
  const ownerDirectCount = publicContacts.filter(contact => contact.directness === 'direct_owner_contact').length;
  const intermediaryCount = publicContacts.filter(contact => contact.directness === 'intermediary_contact').length;
  const historicalCount = propertyCandidates.filter(property => property.rentalEpisodes.some(episode => episode.periodLabel || episode.rentalFormat === 'tourist' || episode.rentalFormat === 'seasonal')).length;
  const prospectCards = propertyCandidates.filter(property => {
    const contacts = publicContacts.filter(contact => contact.propertyKey === property.propertyKey);
    if (prospectFilter === 'direct_owner') return contacts.some(contact => contact.directness === 'direct_owner_contact');
    if (prospectFilter === 'intermediary') return contacts.some(contact => contact.directness === 'intermediary_contact');
    if (prospectFilter === 'historical') return property.rentalEpisodes.some(episode => episode.periodLabel || episode.rentalFormat === 'tourist' || episode.rentalFormat === 'seasonal');
    if (prospectFilter === 'no_contact') return contacts.length === 0;
    return true;
  });
  function exportSourceReport() {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href; link.download = 'immogr-source-first-report.json'; link.click();
    URL.revokeObjectURL(href);
  }
  return (
    <main data-testid="immogr-root" style={{ maxWidth: 1240, margin: '0 auto', padding: '16px 12px', color: '#eef4ff', fontFamily: 'system-ui,sans-serif' }}>
      <header style={{ marginBottom: 14 }}>
        <h1 style={{ fontSize: 27, margin: '0 0 3px' }}>ImmoGR</h1>
        <p style={{ color: '#9aadc5', fontSize: 13, margin: 0 }}>Независимый поиск по публичным источникам · 45 населённых пунктов</p>
      </header>
      <section data-testid="immogr-search" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button type="button" data-testid="immogr-locality-select" onClick={() => setSelectorOpen(v => !v)}
          style={{ flex: '1 1 190px', minHeight: 44, padding: '9px 12px', borderRadius: 9, border: '1px solid #52708e', background: '#14283e', color: '#eef4ff', fontWeight: 700 }}>
          Населённый пункт: {localityName} ▾
        </button>
        <button type="button" data-testid="immogr-source-first-search" onClick={() => void runSearch()} disabled={busy}
          style={{ flex: '1 1 190px', minHeight: 44, padding: '9px 12px', borderRadius: 9, border: 0, background: busy ? '#526b83' : '#267db8', color: 'white', fontWeight: 750, cursor: busy ? 'wait' : 'pointer' }}>
          {busy ? 'Идёт поиск…' : 'Поиск по всем источникам'}
        </button>
      </section>
      {selectorOpen && <div style={{ marginBottom: 14, padding: 10, border: '1px solid #29435f', borderRadius: 9, background: '#0d1b2c' }}>
        <label htmlFor="immogr-locality" style={{ display: 'block', fontSize: 12, color: '#9aadc5', marginBottom: 5 }}>Выберите один из 45 населённых пунктов</label>
        <select id="immogr-locality" data-testid="immogr-locality-dropdown" value={selected} onChange={e => { setSelected(e.target.value); setSelectorOpen(false); setReport(null); setSavedCards([]); setError(''); }}
          style={{ width: '100%', minHeight: 42, borderRadius: 7, padding: 8, color: '#eef4ff', background: '#14283e', border: '1px solid #52708e' }}>
          {LOCALITIES.map(([id,name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </div>}
      {error && <div role="alert" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#38271f', border: '1px solid #79523c', color: '#ffd0bd' }}>{error}</div>}
      <section data-testid="immogr-saved-cards" style={{ margin: '0 0 16px' }}>
        <h2 style={{ fontSize: 19, margin: '0 0 7px' }}>Сохранённые карточки · {savedCards.length}</h2>
        <p style={{ color: '#9aadc5', fontSize: 12, margin: '0 0 8px' }}>Не удаляются при новом поиске. Реестр хранится отдельно от диагностических архивов.</p>
        {savedCards.length === 0 ? <div style={{ ...cardStyle, color: '#9aadc5' }}>Для этого населённого пункта сохранённых карточек пока нет.</div> :
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,330px),1fr))', gap: 8, alignItems: 'start' }}>
            {savedCards.map(card => <article key={card.localityId + ':' + card.id} style={cardStyle}>
              <h3 style={{ fontSize: 15, lineHeight: 1.25, margin: '0 0 5px', overflowWrap: 'anywhere' }}><a href={card.url} target="_blank" rel="noopener noreferrer" style={{ color: '#f1f6ff', textDecoration: 'none' }}>{card.title}</a></h3>
              <div style={{ marginBottom: 4 }}><span style={chipStyle}>{card.locality || localityName}</span><span style={chipStyle}>{card.priceText || 'Цена не указана'}</span><span style={chipStyle}>{card.rooms == null ? 'Комнаты —' : card.rooms + ' Zimmer'}</span></div>
              {card.excerpt && <p style={{ color: '#b9cadb', fontSize: 12, lineHeight: 1.35, margin: '3px 0 6px' }}>{card.excerpt.replace(/\\s+/g,' ').slice(0,240)}{card.excerpt.length > 240 ? '…' : ''}</p>}
              <div style={{ fontSize: 10, color: '#8199b2' }}>Сохранена: {new Date(card.firstSavedAt).toLocaleDateString()} · Последняя проверка: {new Date(card.lastSeenAt).toLocaleDateString()}</div>
            </article>)}
          </div>}
      </section>
      {report && <div aria-live="polite" style={{ marginBottom: 12, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <strong>{localityName}: {cards.length} карточек в текущем поиске</strong>
        <span style={{ color: '#9aadc5', fontSize: 12 }}>{report.summary.fetchedPages ?? 0} страниц обработано</span>
        {report.benchmarkComparison && <span style={{ color: '#b6dfc0', fontSize: 12 }}>Эталон: {report.benchmarkComparison.matchedCount}/{report.benchmarkComparison.targetCount}</span>}
      </div>}
      {report && cards.length === 0 && <div style={{ ...cardStyle, color: '#c1cfde' }}>Ничего не извлечено. Откройте отчёт диагностики ниже — там причины по каждому источнику.</div>}
      {report && propertyCandidates.length > 0 && <section data-testid="immogr-prospect-register" style={{ margin: '12px 0 16px' }}>
        <h2 style={{ fontSize: 19, margin: '0 0 8px' }}>Реестр потенциальных арендодателей</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(125px,1fr))', gap: 7, marginBottom: 9 }}>
          {[['Объекты',propertyCandidates.length],['История аренды',propertyCandidates.reduce((sum,p)=>sum+p.rentalEpisodes.length,0)],['Owner-контакт',ownerDirectCount],['Посредники',intermediaryCount],['Исторические',historicalCount],['Без контакта',propertyCandidates.filter(p=>!publicContacts.some(c=>c.propertyKey===p.propertyKey)).length]].map(([label,value])=><div key={label} style={{ ...cardStyle, padding: 8 }}><div style={{ color:'#8ea8c1',fontSize:11 }}>{label}</div><b style={{ fontSize:19 }}>{value}</b></div>)}
        </div>
        <label style={{ display:'block',fontSize:12,color:'#9aadc5',marginBottom:7 }}>Фильтр prospects
          <select data-testid="immogr-prospect-filter" value={prospectFilter} onChange={event=>setProspectFilter(event.target.value as typeof prospectFilter)} style={{ display:'block',width:'100%',marginTop:4,minHeight:38,borderRadius:7,padding:7,color:'#eef4ff',background:'#14283e',border:'1px solid #52708e' }}>
            <option value="all">Все объекты</option><option value="direct_owner">Есть контакт с явным owner/landlord</option><option value="intermediary">Только/есть посредник</option><option value="historical">Есть исторические признаки аренды</option><option value="no_contact">Контакт не обнаружен</option>
          </select>
        </label>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,330px),1fr))',gap:8 }}>
          {prospectCards.map(property=>{
            const contacts=publicContacts.filter(contact=>contact.propertyKey===property.propertyKey);
            return <article key={property.propertyKey} data-testid="immogr-property-prospect" style={cardStyle}>
              <h3 style={{ fontSize:15,margin:'0 0 4px' }}>{property.displayName}</h3>
              <div style={{ marginBottom:5 }}><span style={chipStyle}>{property.locality}</span><span style={chipStyle}>{property.identityConfidence==='title_locality_match'?'Сопоставление по названию':'Уровень идентичности: '+property.identityConfidence}</span></div>
              <div style={{ fontSize:12,color:'#b9cadb',marginBottom:5 }}>Rental episodes: {property.rentalEpisodes.length}</div>
              {property.rentalEpisodes.map((episode,index)=><div key={episode.sourceUrl+index} style={{ borderTop:'1px solid #29435f',padding:'5px 0',fontSize:11 }}>
                <b>{episode.rentalFormat==='tourist'?'Туристическая':episode.rentalFormat==='seasonal'?'Сезонная':episode.rentalFormat==='long_term'?'Долгосрочная':'Формат не установлен'}</b> · {episode.periodLabel || 'Период не установлен'} · {episode.priceAmount!=null?(episode.currency||'')+' '+episode.priceAmount+'/'+(episode.pricePeriod||'период неизвестен'):'Цена не извлечена'}
                <div style={{ color:'#8199b2' }}>{episode.evidenceQuote.slice(0,220)}</div><a href={episode.sourceUrl} target="_blank" rel="noopener noreferrer" style={{color:'#91c4eb'}}>Источник эпизода</a>
              </div>)}
              <div style={{ marginTop:6,fontSize:12 }}><b>Публичные контакты</b>
                {contacts.length===0?<div style={{color:'#9aadc5'}}>Контакты пока не обнаружены</div>:contacts.map((contact,index)=><div key={contact.contactValue+contact.sourceUrl+index} style={{borderTop:'1px solid #29435f',padding:'5px 0'}}>
                  <div><a href={contact.contactType==='email'?'mailto:'+contact.contactValue:'tel:'+contact.contactValue} style={{color:'#b9e0ff'}}>{contact.contactValue}</a></div>
                  <span style={chipStyle}>{contact.role==='owner_landlord'?'Owner/landlord (явное упоминание)':contact.role==='host'?'Host':contact.role==='property_manager'?'Управляющий':contact.role==='agency'?'Агентство':contact.role==='tourism_office'?'Туристический офис':contact.role==='platform'?'Платформа':contact.role==='source_publisher'?'Издатель источника':'Роль не установлена'}</span>
                  <span style={chipStyle}>{contact.directness==='direct_owner_contact'?'Прямой owner-контакт':contact.directness==='direct_host_contact'?'Контакт host':contact.directness==='intermediary_contact'?'Посредник':'Не классифицирован'}</span>
                  <div style={{color:'#8199b2',fontSize:10}}>{contact.evidenceQuote.slice(0,160)} · <a href={contact.sourceUrl} target="_blank" rel="noopener noreferrer" style={{color:'#91c4eb'}}>Источник</a></div>
                </div>)}
              </div>
              {property.sourceUrls.length>0&&<div style={{marginTop:6,fontSize:10,color:'#8199b2'}}>Evidence: {property.sourceUrls.map((url,index)=><a key={url} href={url} target="_blank" rel="noopener noreferrer" style={{color:'#91c4eb',marginRight:5}}>Источник {index+1}</a>)}</div>}
            </article>;
          })}
        </div>
      </section>}
      {cards.length > 0 && <div data-testid="immogr-candidate-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,330px),1fr))', gap: 8, alignItems: 'start' }}>
        {cards.map(card => <article key={card.id} style={cardStyle}>
          <h3 style={{ fontSize: 15, lineHeight: 1.25, margin: '0 0 5px', overflowWrap: 'anywhere' }}>
            <a href={card.url} target="_blank" rel="noopener noreferrer" style={{ color: '#f1f6ff', textDecoration: 'none' }}>{card.title}</a>
          </h3>
          <div style={{ marginBottom: 4 }}>
            <span style={chipStyle}>{card.locality || 'Местоположение не извлечено'}</span>
            <span style={chipStyle}>{card.priceText || 'Цена не указана'}</span>
            <span style={chipStyle}>{card.rooms == null ? 'Комнаты —' : card.rooms + ' Zimmer'}</span>
          </div>
          {card.excerpt && <p style={{ color: '#b9cadb', fontSize: 12, lineHeight: 1.35, margin: '3px 0 6px' }}>{card.excerpt.replace(/\s+/g,' ').slice(0,240)}{card.excerpt.length > 240 ? '…' : ''}</p>}
          <div style={{ fontSize: 10, color: '#8199b2', display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            <a href={card.url} target="_blank" rel="noopener noreferrer" style={{ color: '#91c4eb' }}>{card.host}</a>
            <span>· HTTP {card.httpStatus}</span>
            {card.sourceUrls && card.sourceUrls.length > 1 && <details><summary>+{card.sourceUrls.length - 1} источника</summary>{card.sourceUrls.slice(1).map((url,i)=><div key={url}><a href={url} target="_blank" rel="noreferrer" style={{ color: '#91c4eb' }}>Источник {i+2}</a></div>)}</details>}
          </div>
        </article>)}
      </div>}
      {report && <section aria-label="Отчёт о поиске по источникам" style={{ marginTop: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 7 }}>
          <strong>Отчёт о поиске по источникам</strong>
          <button type="button" onClick={exportSourceReport} style={{ border: '1px solid #52708e', borderRadius: 7, padding: '7px 10px', background: '#14283e', color: '#eef4ff', cursor: 'pointer' }}>Экспортировать отчёт JSON</button>
        </div>
        <details style={cardStyle}>
        <summary style={{ cursor: 'pointer', fontSize: 13 }}>Диагностика ({report.observations.length} URL) · {report.disclaimer}</summary>
        <div style={{ marginTop: 9, fontSize: 12 }}>
          <div>Успешно: {report.summary.fetchedPages ?? 0} · Ошибки: {report.summary.failedPages ?? 0} · Каталоги: {report.summary.cataloguesExpanded ?? 0} · Ссылки: {report.summary.discoveredDetailUrls ?? 0}</div>
          {report.observations.map((item,i)=><div key={item.requestedUrl+i} style={{ borderTop: '1px solid #29435f', padding: '6px 0', overflowWrap: 'anywhere' }}>
            <b>{item.status}</b> · {item.pageTitle || item.label}<div style={{ color: '#8199b2' }}>{item.finalUrl || item.requestedUrl}</div><small>{item.reason || 'HTTP '+(item.httpStatus ?? '—')} · карточка: {item.cardCreated ? 'да':'нет'}</small>
          </div>)}
        </div>
        </details>
      </section>}
      {report?.benchmarkComparison && <details style={{ marginTop: 8, ...cardStyle }}><summary>Сравнение с эталоном ({report.benchmarkComparison.matchedCount}/{report.benchmarkComparison.targetCount})</summary>
        {report.benchmarkComparison.matches.map(item=><div key={item.benchmarkId} style={{ padding: '5px 0', borderTop: '1px solid #29435f', display: 'grid', gridTemplateColumns: '1fr 1fr 38px', gap: 6, fontSize: 12 }}>
          <span>{item.benchmarkTitle}</span><span>{item.matchedCardTitle ? <a href={item.matchedCardUrl || '#'}>{item.matchedCardTitle}</a> : 'Не найдено'}</span><span>{Math.round(item.score*100)}%</span>
        </div>)}
      </details>}
    </main>
  );
}
