import { useState } from 'react';

type SourceCard = {
  id: string;
  title: string;
  url: string;
  host: string;
  locality: string | null;
  priceText: string | null;
  priceAmount: number | null;
  currency: string | null;
  pricePeriod: string | null;
  rooms: number | null;
  excerpt: string;
  sourceId: string;
  httpStatus: number;
  fetchedAt: string;
  sourceUrls?: string[];
};
type SourceObservation = {
  requestedUrl: string;
  finalUrl?: string;
  sourceId: string;
  label: string;
  status: 'retrieved' | 'failed' | 'unsupported';
  reason?: string;
  httpStatus?: number;
  pageTitle?: string;
  textLength?: number;
  discoveredDetailUrls?: number;
  cardCreated?: boolean;
};
type SourceFirstReport = {
  success: boolean;
  mode: string;
  legacySearchInvoked: false;
  summary: Record<string, number>;
  cards: SourceCard[];
  observations: SourceObservation[];
  startedAt: string;
  completedAt: string;
  disclaimer: string;
  benchmarkComparison?: { targetCount:number; cardCount:number; matchedCount:number; recall:number; matches:Array<{benchmarkId:string;benchmarkTitle:string;matchedCardTitle:string|null;matchedCardUrl:string|null;matchedCardEvidence:string|null;score:number;status:'matched'|'missing'}>; extraCards:Array<{title:string;url:string}> };
};

const panelStyle = {
  border: '1px solid #29435f',
  borderRadius: 14,
  background: '#0d1b2c',
  padding: '18px',
};

export default function ImmoGR() {
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState<SourceFirstReport | null>(null);
  const [error, setError] = useState('');

  async function runSearch() {
    setBusy(true);
    setError('');
    setReport(null);
    try {
      const response = await fetch('/api/immogr/source-first-benchmark', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ localityId: 'tschiertschen' }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.success) {
        throw new Error(body.error || ('Source retrieval failed (' + response.status + ')'));
      }
      setReport(body as SourceFirstReport);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Source retrieval failed');
    } finally {
      setBusy(false);
    }
  }

  function exportReport() {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'immogr-tschiertschen-source-report.json';
    anchor.click();
    URL.revokeObjectURL(objectUrl);
  }

  const cards = report?.cards || [];
  const summary = report?.summary || {};

  return (
    <main data-testid="immogr-root" style={{ maxWidth: 1120, margin: '0 auto', padding: '24px 16px', color: '#eef4ff', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ marginBottom: 24 }}>
        <div style={{ color: '#7eb8e7', fontSize: 11, fontWeight: 800, letterSpacing: '.14em' }}>PROPERTY SOURCE RESEARCH</div>
        <h1 style={{ fontSize: 36, margin: '6px 0' }}>ImmoGR</h1>
        <p style={{ color: '#a9bdd3', margin: 0 }}>Tschiertschen · независимое обнаружение объектов в публичных каталогах и источниках.</p>
      </header>

      <section data-testid="immogr-search" style={{ ...panelStyle, background: 'linear-gradient(135deg,#10243a,#0b192a)', marginBottom: 24 }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 23 }}>Поиск непосредственно по источникам</h2>
        <p style={{ color: '#b7c8db', lineHeight: 1.55, margin: '0 0 18px' }}>
          Агент начинает с независимого реестра каталогов и публичных источников, самостоятельно раскрывает найденные каталоги и переходит к страницам объектов. Эталонные названия и URL объектов не участвуют в поиске.
          Цена, период аренды и количество комнат не являются фильтрами обнаружения.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 10, marginBottom: 18 }}>
          <div style={panelStyle}><div style={{ color: '#9aadc5', fontSize: 12 }} >Стартовые источники</div><strong style={{ fontSize: 22 }}>Публичные каталоги</strong></div>
          <div style={panelStyle}><div style={{ color: '#9aadc5', fontSize: 12 }}>Источники</div><strong style={{ fontSize: 22 }}>Каталоги и публичные страницы</strong></div>
          <div style={panelStyle}><div style={{ color: '#9aadc5', fontSize: 12 }}>Старый поиск</div><strong style={{ fontSize: 22 }}>Отключён</strong></div>
        </div>
        <button
          type="button"
          data-testid="immogr-source-first-search"
          onClick={() => void runSearch()}
          disabled={busy}
          style={{ border: 0, borderRadius: 9, background: busy ? '#526b83' : '#267db8', color: 'white', padding: '13px 24px', minHeight: 48, fontSize: 16, fontWeight: 750, cursor: busy ? 'wait' : 'pointer' }}
        >
          {busy ? 'Загружаю публичные страницы…' : 'Начать поиск'}
        </button>
        {error && <p role="alert" style={{ color: '#ffd0bd', background: '#38271f', border: '1px solid #79523c', borderRadius: 8, padding: 12, margin: '16px 0 0' }}>{error}</p>}
      </section>

      <section aria-live="polite" style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 23 }}>Найденные страницы объектов</h2>
            <p style={{ color: '#9aadc5', margin: '5px 0 0' }}>{report ? cards.length + ' карточек из страниц, загруженных в этом запуске' : 'Результаты появятся после запуска поиска.'}</p>
          </div>
          {report && <strong style={{ fontSize: 28 }}>{cards.length}</strong>}
        </div>

        {report && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(135px,1fr))', gap: 8, marginBottom: 14 }}>
          {[
            ['Загружено страниц', summary.fetchedPages],
            ['Не удалось загрузить', summary.failedPages],
            ['Каталоги раскрыты', summary.cataloguesExpanded],
            ['Найдено ссылок на карточки', summary.discoveredDetailUrls],
            ['Необработанные PDF', summary.unsupportedDocuments],
            ['Обрезано лимитом', summary.truncatedUrls],
          ].map(([label, value]) => <div key={String(label)} style={{ ...panelStyle, padding: 12 }}><div style={{ color: '#9aadc5', fontSize: 11 }}>{label}</div><strong style={{ fontSize: 20 }}>{value ?? 0}</strong></div>)}
        </div>}

        {report && cards.length === 0 && <div style={{ ...panelStyle, borderStyle: 'dashed', color: '#c1cfde' }}>
          <strong>Карточек пока нет.</strong>
          <p style={{ marginBottom: 0 }}>Причина видна в отчёте по каждому URL: отказ доступа, ошибка загрузки, неподдерживаемый документ или отсутствие страницы объекта.</p>
        </div>}

        {cards.length > 0 && <div data-testid="immogr-candidate-cards" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
          {cards.map((card) => <article key={card.id} style={panelStyle}>
            <h3 style={{ margin: '0 0 8px', fontSize: 19 }}>
              <a href={card.url} target="_blank" rel="noopener noreferrer" style={{ color: '#f1f6ff', textDecoration: 'none' }}>{card.title}</a>
            </h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <span style={{ background: '#172b41', borderRadius: 20, padding: '5px 9px', fontSize: 12 }}>{card.locality || 'Населённый пункт не определён'}</span>
              <span style={{ background: '#172b41', borderRadius: 20, padding: '5px 9px', fontSize: 12 }}>{card.priceText || 'Цена не указана'}</span>
              <span style={{ background: '#172b41', borderRadius: 20, padding: '5px 9px', fontSize: 12 }}>{card.rooms == null ? 'Комнаты не указаны' : card.rooms + ' Zimmer'}</span>
            </div>
            <p style={{ color: '#c6d4e3', fontSize: 14, lineHeight: 1.55, margin: '0 0 10px', whiteSpace: 'pre-wrap' }}>{card.excerpt}</p>
            <div style={{ color: '#8fa6bf', fontSize: 11 }}>Источник: {card.host} · HTTP {card.httpStatus} · {new Date(card.fetchedAt).toLocaleString()}</div>{card.sourceUrls && card.sourceUrls.length > 1 && <div style={{ marginTop: 8, color: '#8fa6bf', fontSize: 12 }}>Дополнительные источники: {card.sourceUrls.slice(1).map((source, i) => <div key={source}><a href={source} target="_blank" rel="noopener noreferrer" style={{ color: '#9fc9ed' }}>Источник {i + 2}</a></div>)}</div>}
          </article>)}
        </div>}
      </section>

      {report?.benchmarkComparison && <section style={{ ...panelStyle, marginBottom: 24 }} data-testid="immogr-benchmark-comparison">
        <h2 style={{ marginTop: 0 }}>Сравнение с эталоном — только проверка после поиска</h2>
        <p style={{ color: '#9aadc5' }}>Сопоставление по названиям. Эталон не использовался для запуска поиска или создания карточек.</p>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 12 }}>
          <strong>Совпало: {report.benchmarkComparison.matchedCount} / {report.benchmarkComparison.targetCount}</strong>
          <strong>Полнота: {Math.round(report.benchmarkComparison.recall * 100)}%</strong>
          <strong>Дополнительные карточки: {report.benchmarkComparison.extraCards.length}</strong>
        </div>
        <div style={{ display: 'grid', gap: 6 }}>
          {report.benchmarkComparison.matches.map(item => <div key={item.benchmarkId} style={{ borderTop: '1px solid #29435f', padding: '8px 0', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) 65px', gap: 8 }}>
            <span>{item.benchmarkTitle}</span><span style={{ color: item.status === 'matched' ? '#b6dfc0' : '#ffd0bd' }}>{item.matchedCardTitle ? <><a href={item.matchedCardUrl || '#'} target="_blank" rel="noopener noreferrer" style={{ color: '#b6dfc0' }}>{item.matchedCardTitle}</a>{item.matchedCardEvidence && <details style={{ marginTop: 4 }}><summary>Текст источника</summary><small>{item.matchedCardEvidence}</small></details>}</> : 'НЕ НАЙДЕНО'}</span><span>{Math.round(item.score * 100)}%</span>
          </div>)}
          {report.benchmarkComparison.extraCards.map(card => <div key={card.url} style={{ borderTop: '1px solid #29435f', padding: '8px 0' }}>Дополнительный кандидат: <a href={card.url} target="_blank" rel="noopener noreferrer" style={{ color: '#9fc9ed' }}>{card.title}</a></div>)}
        </div>
      </section>}
      {report && <section data-testid="immogr-search-diagnostics" style={panelStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Отчёт о поиске по источникам</h2>
          <button type="button" onClick={exportReport} style={{ border: '1px solid #526b83', borderRadius: 8, background: '#152b43', color: '#eef4ff', padding: '9px 13px', minHeight: 42 }}>Экспортировать отчёт JSON</button>
        </div>
        <p style={{ color: '#9aadc5', fontSize: 12 }}>Запуск: {new Date(report.startedAt).toLocaleString()} · Завершён: {new Date(report.completedAt).toLocaleString()} · Старый движок вызван: нет</p>
        <details>
          <summary style={{ cursor: 'pointer', minHeight: 40 }}>Все URL и статусы загрузки ({report.observations.length})</summary>
          <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
            {report.observations.map((item, index) => <div key={item.requestedUrl + index} style={{ borderTop: '1px solid #29435f', paddingTop: 8 }}>
              <strong style={{ fontSize: 13 }}>{item.status.toUpperCase()} · {item.pageTitle || item.label}</strong>
              <div style={{ color: '#9aadc5', fontSize: 12, overflowWrap: 'anywhere' }}>{item.finalUrl || item.requestedUrl}</div>
              <div style={{ color: '#9aadc5', fontSize: 11 }}>{item.reason || ('HTTP ' + (item.httpStatus ?? '—'))} · Карточка: {item.cardCreated ? 'да' : 'нет'} · Детальных ссылок: {item.discoveredDetailUrls ?? 0}</div>
            </div>)}
          </div>
        </details>
        <p style={{ color: '#9aadc5', fontSize: 12, lineHeight: 1.5, marginBottom: 0 }}>{report.disclaimer}</p>
      </section>}
    </main>
  );
}
