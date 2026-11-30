import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { expandImmoGRNearbyLocalities } from '../server/immogr/localities.ts';
import { extractSchemaFactsFromJsonLd, normalizeLocalityLabel } from './immogr/local-schema.ts';
import { inspectLocalHtmlDocument, type LocalPageInspection } from './immogr/local-page-inspector.ts';
import { downloadAllLogs } from './allLogs.ts';
type ImmoGRStatus = { product: string; stage: string; liveDiscoveryEnabled: boolean; liveSearchEnabled: boolean; listingQualificationEnabled: boolean; message: string; resultCategories: string[]; urlContextConfigured?: boolean; remotePageAcquisitionEnabled?: boolean };
type DiscoveryLead = { title: string; url: string; host: string; snippet?: string; verification: string; freshness?: string; lastCheckedAt?: string | null; availabilityState?: string; locality?: string | null; localityId?: string | null; propertyType?: string; priceAmount?: number | null; rooms?: number | null; currency?: string | null; pricePeriod?: string; ownerClass?: string; qualification?: string; confidence?: string; sourceName?: string; nearbyAlternative?: boolean; evidence?: Array<{ field: string; quote: string }> };
type LocalityOption = { id: string; name: string; canton: 'GR'; group: 0 | 1 | 2 };
type GroupMode = 'group1' | 'group2' | 'both' | 'chur';
type ManualSource = { id: string; name: string; category: string; ownerSignal: string; homepageUrl?: string; discoveryDefault?: boolean };
type ManualDraft = { resultCategory: 'direct_rental' | 'private_owner_prospect'; canonicalUrl: string; localityId: string; pageTitle: string; propertyType: string; priceAmount: string; currency: string; pricePeriod: string; ownerClass: string; availability: string; accessOutcome: string; notes: string };
type ProbeBatchResult = { sourceId: string; sourceName: string; status: string; reason?: string; requestCount?: number | null; reportPath?: string | null };
type ProbeBatchReport = { generatedAt: string; sourceCount: number; requestsSentByThisBatch: number | null; summary: Record<string, number>; results: ProbeBatchResult[] };
type ListingAnalysisCandidate = { title: string; url: string; locality: string | null; localityId: string | null; propertyType: string; priceAmount: number | null; currency: string | null; pricePeriod: string; rooms: number | null; areaSqm: number | null; availability: string | null; ownerClass: string; directContact: string; minTermYears: number | null; qualification: string; confidence: string; reasons: string[]; evidence: Array<{ field: string; quote: string }> };
type ListingAnalysisResult = { pageType: string; pageTitle: string; candidates: ListingAnalysisCandidate[]; rejectedCandidateCount: number; notes: string[]; category: 'direct_rental' | 'private_owner_prospect' };
type RemoteUrlCandidate = { title: string; url: string; locality: string; propertyType: string; priceAmount: number | null; currency: string | null; pricePeriod: string; rooms: number | null; areaSqm: number | null; availability: string; ownerClass: string; directContact: string; minTermYears: number | null; qualification: string; evidence: Array<{ field: string; quote: string }> };
type RemoteUrlAnalysis = { candidates: RemoteUrlCandidate[]; pageType: string; notes: string[]; retrievedUrls: string[] };
const emptyManualDraft: ManualDraft = { resultCategory: 'direct_rental', canonicalUrl: '', localityId: '', pageTitle: '', propertyType: 'unknown', priceAmount: '', currency: 'CHF', pricePeriod: 'unknown', ownerClass: 'unknown', availability: '', accessOutcome: 'reviewed', notes: '' };
const panel: CSSProperties = { border: '1px solid #243a57', borderRadius: 14, background: '#0b1626', padding: 20 };
const field: CSSProperties = { display: 'block', width: '100%', marginTop: 6, padding: '10px 12px', borderRadius: 8, border: '1px solid #40536b', background: '#101f33', color: '#eef4ff' };
export default function ImmoGR() {
  const [status, setStatus] = useState<ImmoGRStatus | null>(null);

  const [locality, setLocality] = useState('');
  const [groupMode, setGroupMode] = useState<GroupMode>('both');
  const [localities, setLocalities] = useState<LocalityOption[]>([]);
  const [manualLocalities, setManualLocalities] = useState<LocalityOption[]>([]);
  const [selectedLocalityIds, setSelectedLocalityIds] = useState<string[]>(['tschiertschen']);
  const category: 'direct_rental' = 'direct_rental';
  const [searchQuery, setSearchQuery] = useState('Discover all accommodation in Tschiertschen: Ferienwohnungen, Ferienhäuser, chalets, private owner websites, holiday rentals and historic accommodation. Do not require monthly price or long-term availability at discovery stage.');
  const [leads, setLeads] = useState<DiscoveryLead[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [searchDiagnostics, setSearchDiagnostics] = useState<Record<string, unknown> | null>(null);
  const [sourceFirstBusy, setSourceFirstBusy] = useState(false);
  const [sourceFirstReport, setSourceFirstReport] = useState<any>(null);
  const [uiSnapshotStatus, setUiSnapshotStatus] = useState('');
  const [liveRunEvents, setLiveRunEvents] = useState<Array<{ id?: number | string; eventType: string; payload?: Record<string, unknown>; createdAt?: string; message?: string }>>([]);
  const [diagnosticsDownloading, setDiagnosticsDownloading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sources, setSources] = useState<ManualSource[]>([]);
  const [sourceScorecard, setSourceScorecard] = useState<Array<{ sourceId: string; sourceName: string; domain: string; retrieved_pages: number; failed_pages: number; extracted_listings: number; lastObservedAt: string | null }>>([]);
  const [recentRuns, setRecentRuns] = useState<Array<{ id: string; mode: string; category: string | null; status: string; counters: Record<string, number>; started_at: string; finished_at: string | null }>>([]);
  const [selectedSourceId, setSelectedSourceId] = useState('');
  const [manualDraft, setManualDraft] = useState<ManualDraft>(emptyManualDraft);
  const [manualSaving, setManualSaving] = useState(false);
  const [manualReviews, setManualReviews] = useState<Array<{ id: string; source_id: string; canonical_url: string; locality_id: string; reviewed_at: string; manual_access_outcome: string; result_category: 'direct_rental' | 'private_owner_prospect' | 'unknown'; page_title: string | null; property_type: string; price_amount: string | null; currency: string; price_period: string; owner_class: string; availability: string | null; reviewer_notes: string | null }>>([]);
  const [manualMessage, setManualMessage] = useState('');
  const [localPageInspection, setLocalPageInspection] = useState<LocalPageInspection | null>(null);
  const [localPageSnapshot, setLocalPageSnapshot] = useState('');
  const [listingAnalysis, setListingAnalysis] = useState<ListingAnalysisResult | null>(null);
  const [analyzingPage, setAnalyzingPage] = useState(false);
  const [remoteUrlAnalysis, setRemoteUrlAnalysis] = useState<RemoteUrlAnalysis | null>(null);
  const [analyzingRemoteUrl, setAnalyzingRemoteUrl] = useState(false);
  const [showPageImages, setShowPageImages] = useState(false);
  const [probeSecondUrl, setProbeSecondUrl] = useState('');
  const [sourceSettingsMessage, setSourceSettingsMessage] = useState('');
  const [probeBatchReport, setProbeBatchReport] = useState<ProbeBatchReport | null>(null);
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>(() => {
    try { const saved = JSON.parse(localStorage.getItem('immogr.searchSourceIds.test.v2') || '[]'); return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : []; } catch { return []; }
  });
  useEffect(() => {
    let active = true;
    fetch('/api/immogr/localities?groupMode=' + groupMode, { credentials: 'same-origin' })
      .then(async (response) => { const body = await response.json().catch(() => ({})); if (!response.ok) throw new Error(body.error || 'Locality reference unavailable'); return body; })
      .then((body) => { if (active) { const next = Array.isArray(body.localities) ? body.localities : []; setLocalities(next); setLocality((current) => next.some((item: LocalityOption) => item.name === current) ? current : (next[0]?.name || '')); } })
      .catch((reason) => { if (active) setSearchError(reason instanceof Error ? reason.message : 'Locality reference unavailable'); });
    return () => { active = false; };
  }, [groupMode]);
  useEffect(() => {
    Promise.all(['both', 'chur'].map((mode) => fetch('/api/immogr/localities?groupMode=' + mode, { credentials: 'same-origin' })
      .then(async (response) => { const body = await response.json().catch(() => ({})); if (!response.ok) throw new Error(body.error || 'Locality reference unavailable'); return Array.isArray(body.localities) ? body.localities : []; })))
      .then((groups) => { const all = groups.flat(); setManualLocalities(all); try { if (localStorage.getItem('immogr.searchLocalityIds.test.v2') === null) setSelectedLocalityIds(all.filter((item) => item.id === 'tschiertschen').map((item) => item.id)); } catch { /* Browser storage may be unavailable. */ } })
      .catch(() => setManualLocalities([]));
  }, []);
  useEffect(() => { if (!manualLocalities.length) return; try { localStorage.setItem('immogr.searchLocalityIds.test.v2', JSON.stringify(selectedLocalityIds)); } catch { /* Browser storage may be unavailable. */ } }, [selectedLocalityIds, manualLocalities]);
  useEffect(() => {
    fetch('/api/immogr/sources', { credentials: 'same-origin' })
      .then(async (response) => { const body = await response.json().catch(() => ({})); if (!response.ok) throw new Error(body.error || 'Source registry unavailable'); return body; })
      .then((body) => { const next = Array.isArray(body.sources) ? body.sources : []; setSources(next); setSelectedSourceIds(next.map((source: ManualSource) => source.id)); })
      .catch((reason) => setManualMessage(reason instanceof Error ? reason.message : 'Source registry unavailable'));
  }, []);
  useEffect(() => {
    if (!sources.length) return;
    try { localStorage.setItem('immogr.searchSourceIds.test.v2', JSON.stringify(selectedSourceIds)); } catch { /* Browser storage may be unavailable. */ }
  }, [selectedSourceIds, sources]);
  useEffect(() => {
    if (sources.length) setSelectedSourceIds((current) => current.filter((id) => sources.some((source) => source.id === id)));
  }, [sources]);
  useEffect(() => {
    if (!selectedSourceId) { setManualReviews([]); return; }
    fetch('/api/immogr/manual-reviews?sourceId=' + encodeURIComponent(selectedSourceId), { credentials: 'same-origin' })
      .then(async (response) => { const body = await response.json().catch(() => ({})); if (!response.ok) throw new Error(body.error || 'Could not load saved notes'); return body; })
      .then((body) => setManualReviews(Array.isArray(body.reviews) ? body.reviews : []))
      .catch(() => setManualReviews([]));
  }, [selectedSourceId]);
  useEffect(() => {
    fetch('/api/immogr/source-scorecard', { credentials: 'same-origin' })
      .then(async (response) => response.ok ? response.json().catch(() => null) : null)
      .then((body) => setSourceScorecard(Array.isArray(body?.sources) ? body.sources : []))
      .catch(() => setSourceScorecard([]));
    fetch('/api/immogr/runs', { credentials: 'same-origin' })
      .then(async (response) => response.ok ? response.json().catch(() => null) : null)
      .then((body) => setRecentRuns(Array.isArray(body?.runs) ? body.runs : []))
      .catch(() => setRecentRuns([]));
  }, []);
  useEffect(() => {
    fetch('/api/immogr/status', { credentials: 'same-origin' })
      .then(async (response) => { const body = await response.json().catch(() => ({})); if (!response.ok) throw new Error(body.error || ('Status unavailable (' + response.status + ')')); return body as ImmoGRStatus; })
      .then(setStatus).catch((reason) => setSearchError(reason instanceof Error ? reason.message : 'Status unavailable'));
  }, []);
  useEffect(() => {
    fetch('/api/immogr/listings?limit=100', { credentials: 'same-origin' })
      .then(async (response) => { if (!response.ok) return null; return response.json().catch(() => null); })
      .then((body) => {
        const saved = Array.isArray(body?.listings) ? body.listings : [];
        if (!saved.length) return;
        setLeads(saved.map((item: any) => {
          const evidence = Array.isArray(item.evidence) ? item.evidence : [];
          const url = String(item.url || '');
          return {
            ...item,
            title: item.title || item.displayTitle || evidence.find((entry: any) => entry.field === 'title')?.quote || url,
            host: (() => { try { return new URL(url).hostname; } catch { return ''; } })(),
            priceAmount: item.priceAmount == null ? null : Number(item.priceAmount),
            publishedAt: item.publishedAt || null,
            firstSeenAt: item.firstSeenAt || null,
            verification: item.qualification || 'needs_review',
          };
        }));
        setSearched(true);
        setSearchDiagnostics({ source: 'saved_search_results', resultCount: saved.length });
      })
      .catch(() => {});
  }, []);
  function changeGroupMode(value: GroupMode) {
    setGroupMode(value); setLeads([]); setSearched(false);
    try { localStorage.setItem('immogr.groupMode', value); } catch { /* selection remains usable for this session */ }
  }
  function selectManualSource(sourceId: string) {
    setSelectedSourceId(sourceId);
    setManualDraft(emptyManualDraft);
    setLocalPageInspection(null);
    setLocalPageSnapshot('');
    setListingAnalysis(null);
    setShowPageImages(false);
    setProbeSecondUrl('');
    setManualMessage('');
  }
  async function saveManualReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSourceId) return;
    setManualSaving(true); setManualMessage('');
    try {
      const response = await fetch('/api/immogr/manual-reviews', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sourceId: selectedSourceId, ...manualDraft }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || ('Save failed (' + response.status + ')'));
      setManualMessage('Saved to your ImmoGR personal research notebook.');
      const savedResponse = await fetch('/api/immogr/manual-reviews?sourceId=' + encodeURIComponent(selectedSourceId), { credentials: 'same-origin' });
      const savedBody = await savedResponse.json().catch(() => ({}));
      setManualReviews(Array.isArray(savedBody.reviews) ? savedBody.reviews : []);
      setManualDraft(emptyManualDraft);
    } catch (reason) { setManualMessage(reason instanceof Error ? reason.message : 'Could not save manual research'); }
    finally { setManualSaving(false); }
  }
  async function importLocalPageFile(file?: File) {
    if (!file) return;
    setLocalPageInspection(null); setLocalPageSnapshot(''); setListingAnalysis(null);
    const extension = file.name.split('.').pop()?.toLowerCase() || '';
    const supported = new Set(['html', 'htm', 'txt', 'md', 'pdf', 'docx', 'xlsx', 'pptx', 'csv', 'tsv', 'json']);
    if (!supported.has(extension) || file.size > 5 * 1024 * 1024) {
      setManualMessage('Choose HTML, TXT, Markdown, PDF, DOCX, XLSX, PPTX, CSV, TSV or JSON up to 5 MB.');
      return;
    }
    try {
      if (extension === 'json') {
        const parsed = JSON.parse(await file.text());
        if (parsed?.mode === 'owner_triggered_local_limited_research_probe' && Array.isArray(parsed.results)) {
          setProbeBatchReport(parsed as ProbeBatchReport);
          setManualMessage('Imported the local variant-B probe report. Review the per-source status below; this file was processed only in this browser.');
          return;
        }
      }
      let title = file.name;
      let extracted = '';
      let schemaFacts: ReturnType<typeof extractSchemaFactsFromJsonLd> = {};
      let importedSourceUrl = '';
      if (extension === 'html' || extension === 'htm') {
        const raw = await file.text();
        const documentCopy = new DOMParser().parseFromString(raw, 'text/html');
        schemaFacts = extractSchemaFactsFromJsonLd(Array.from(documentCopy.querySelectorAll('script[type="application/ld+json"]')).map((script) => script.textContent || ''));
        const sourceUrl = manualDraft.canonicalUrl || documentCopy.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
        importedSourceUrl = sourceUrl;
        setLocalPageInspection(inspectLocalHtmlDocument(documentCopy, sourceUrl));
        setLocalPageSnapshot(raw);
        title = (documentCopy.title || file.name).slice(0, 300);
        documentCopy.querySelectorAll('script,style,noscript,svg,nav,footer,header').forEach((node) => node.remove());
        extracted = (documentCopy.body?.innerText || documentCopy.body?.textContent || '').replace(/\s+/g, ' ').trim();
      } else {
        const fileClass: 'pdf' | 'office' | 'data' | 'doc' = extension === 'pdf' ? 'pdf'
          : ['docx', 'xlsx', 'pptx'].includes(extension) ? 'office'
          : ['csv', 'tsv', 'json'].includes(extension) ? 'data' : 'doc';
        const { extractFileContent } = await import('./workspace/extract.ts');
        const result = await extractFileContent(file.name, new Uint8Array(await file.arrayBuffer()), fileClass, {
          maxChars: 5000, maxPdfPages: 20, maxXlsxRows: 100, maxCsvRows: 200,
        });
        if (result.metadataOnly || !result.text.trim()) {
          setManualMessage('This file was opened locally, but no text could be extracted. Image OCR is not available yet.');
          return;
        }
        extracted = result.text;
        if (result.meta.pages) title += ' · ' + result.meta.pages + ' pages';
      }
      setManualDraft((current) => {
        const localityMatch = schemaFacts.localityName ? manualLocalities.find((item) => normalizeLocalityLabel(item.name) === normalizeLocalityLabel(schemaFacts.localityName || '')) : undefined;
        return {
          ...current,
          canonicalUrl: current.canonicalUrl || importedSourceUrl,
          pageTitle: current.pageTitle || schemaFacts.pageTitle || title,
          propertyType: current.propertyType === 'unknown' ? (schemaFacts.propertyType || 'unknown') : current.propertyType,
          priceAmount: current.priceAmount || schemaFacts.priceAmount || '',
          currency: schemaFacts.currency || current.currency,
          pricePeriod: current.pricePeriod === 'unknown' ? (schemaFacts.pricePeriod || 'unknown') : current.pricePeriod,
          localityId: current.localityId || localityMatch?.id || '',
          availability: current.availability || schemaFacts.availability || '',
          notes: extracted.slice(0, 5000),
        };
      });
      setManualMessage(Object.keys(schemaFacts).length ? 'Local file processed. Structured facts were suggested from page metadata; verify every value before saving.' : 'Local file processed in this browser. Review and edit the extracted notes before saving; the original file was not uploaded.');
    } catch (error) {
      setManualMessage(error instanceof Error ? 'Local import failed: ' + error.message.slice(0, 180) : 'Could not read that local file.');
    }
  }

  async function analyzeLocalPage() {
    if (!selectedSourceId || !localPageInspection) { setManualMessage('Select a source and import a local page first.'); return; }
    const canonicalUrl = localPageInspection.sourceUrl || manualDraft.canonicalUrl;
    if (!canonicalUrl) { setManualMessage('Enter the original HTTPS page URL before AI analysis.'); return; }
    setAnalyzingPage(true); setListingAnalysis(null);
    setManualMessage('Analyzing the local page with Gemini. Extracted text and links are sent; the original page is not fetched.');
    try {
      const response = await fetch('/api/immogr/analyze-local-page', {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceId: selectedSourceId, canonicalUrl, pageTitle: localPageInspection.title, pageText: localPageInspection.text, links: localPageInspection.links.slice(0, 100), category: manualDraft.resultCategory, localityIds: selectedLocalityIds }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.success) throw new Error(body.error || ('AI analysis failed (' + response.status + ')'));
      const result = body.analysis as Omit<ListingAnalysisResult, 'category'>;
      setListingAnalysis({ ...result, category: manualDraft.resultCategory });
      setManualMessage('Analysis complete: ' + (result.candidates?.length || 0) + ' candidate card(s). Every displayed fact has been checked against a quote from the local page copy. Review before saving.');
    } catch (reason) { setManualMessage(reason instanceof Error ? reason.message : 'Could not analyze the local page.'); }
    finally { setAnalyzingPage(false); }
  }
  async function analyzeRemoteUrl() {
    const source = sources.find((item) => item.id === selectedSourceId);
    if (!manualDraft.canonicalUrl || !selectedLocalityIds.length) { setManualMessage('Enter a listing URL and select at least one target locality.'); return; }
    setAnalyzingRemoteUrl(true); setRemoteUrlAnalysis(null);
    setManualMessage('Gemini URL Context is analyzing this URL. Results will remain unverified until reviewed against a local page copy.');
    try {
      const response = await fetch('/api/immogr/analyze-url', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sourceId: selectedSourceId, canonicalUrl: manualDraft.canonicalUrl, category: manualDraft.resultCategory, localityIds: selectedLocalityIds }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.success) throw new Error(body.error || ('URL analysis failed (' + response.status + ')'));
      setRemoteUrlAnalysis({ candidates: Array.isArray(body.candidates) ? body.candidates : [], pageType: String(body.pageType || 'unknown'), notes: Array.isArray(body.notes) ? body.notes : [], retrievedUrls: Array.isArray(body.retrievedUrls) ? body.retrievedUrls : [] });
      setManualMessage('Gemini URL Context returned ' + (body.candidates?.length || 0) + ' suggestion(s). They are all needs-review and are not saved automatically.');
    } catch (reason) { setManualMessage(reason instanceof Error ? reason.message : 'Could not analyze the URL.'); }
    finally { setAnalyzingRemoteUrl(false); }
  }
  function downloadSelectedProbeBatch() {
    const selected = sources.filter((source) => selectedSourceIds.includes(source.id) && source.homepageUrl);
    if (!selected.length) { setSearchError('Select at least one source in Search settings first.'); return; }
    const payload = { version: 1, probes: selected.map((source) => ({ sourceId: source.id, urls: [source.homepageUrl] })) };
    const blob = new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'immogr-selected-source-probes.json';
    anchor.click();
    URL.revokeObjectURL(objectUrl);
    setSearchError('');
    setSourceSettingsMessage('Batch plan downloaded. The local agent will validate the URL plan and run the selected source tests.');
  }
  function downloadLocalProbePlan() {
    const sourceId = selectedSourceId;
    const urls = [manualDraft.canonicalUrl.trim(), probeSecondUrl.trim()].filter(Boolean);
    if (!sourceId || !urls.length) { setManualMessage('Select a source and enter at least one HTTPS page URL first.'); return; }
    try {
      for (const value of urls) {
        const url = new URL(value);
        if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Only credential-free HTTPS page URLs can be included.');
      }
      const blob = new Blob([JSON.stringify({ sourceId, urls }, null, 2) + '\n'], { type: 'application/json' });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = 'immogr-probe-' + sourceId + '.json';
      anchor.click();
      URL.revokeObjectURL(objectUrl);
      setManualMessage('Local source test plan downloaded. It contains the selected source ID and page URLs.');
    } catch (reason) { setManualMessage(reason instanceof Error ? reason.message : 'Could not create the local probe plan.'); }
  }
  function openSourceHomepage() {
    const homepage = sources.find((source) => source.id === selectedSourceId)?.homepageUrl;
    if (!homepage) return;
    try { const url = new URL(homepage); if (url.protocol === 'https:') window.open(url.toString(), '_blank', 'noopener,noreferrer'); }
    catch { setManualMessage('The source homepage URL is invalid.'); }
  }
  function openManualSource() {
    let url: URL;
    try { url = new URL(manualDraft.canonicalUrl); } catch { setManualMessage('Enter a valid source URL first.'); return; }
    if (!['http:', 'https:'].includes(url.protocol)) { setManualMessage('Only HTTP(S) source URLs can be opened.'); return; }
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  }
  async function downloadSearchDiagnostics() {
    setDiagnosticsDownloading(true);
    try { await downloadAllLogs(); }
    catch (reason) { setSearchError(reason instanceof Error ? reason.message : 'Could not download diagnostics.'); }
    finally { setDiagnosticsDownloading(false); }
  }
  async function saveUiSnapshot(runId: string, request: { localityIds: string[]; category: string; sourceIds: string[]; query: string }) {
    setUiSnapshotStatus('Saving tablet layout…');
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    const root = document.querySelector<HTMLElement>('[data-testid="immogr-root"]');
    const viewport = window.visualViewport;
    const width = window.innerWidth, height = window.innerHeight;
    const cards = Array.from(root?.querySelectorAll<HTMLElement>('[data-testid="immogr-candidate-cards"] .immogr-lead-card') || []);
    const visibleCards = cards.flatMap((card, index) => {
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0 || rect.bottom <= 0 || rect.top >= height || rect.right <= 0 || rect.left >= width) return [];
      const facts = card.querySelector('.immogr-listing-facts')?.children || [];
      return [{ index, locality: (facts[0]?.textContent || '').trim().slice(0,100),
        price: (facts[1]?.textContent || '').trim().slice(0,80),
        rooms: (facts[2]?.textContent || '').trim().slice(0,40),
        url: (card.querySelector('a')?.getAttribute('href') || '').slice(0,1000),
        rect: { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) },
        clipped: rect.left < 0 || rect.right > width || rect.top < 0 || rect.bottom > height }];
    });
    const snapshot = {
      schemaVersion: 1, runId, capturedAt: new Date().toISOString(), captureKind: 'live_browser_dom_layout',
      page: { path: window.location.pathname, title: document.title.slice(0,160) },
      device: { userAgent: navigator.userAgent.slice(0,260), screenWidth: screen.width, screenHeight: screen.height,
        orientation: screen.orientation?.type || (screen.width >= screen.height ? 'landscape' : 'portrait'), devicePixelRatio: window.devicePixelRatio || 1 },
      viewport: { width, height, visualWidth: Math.round(viewport?.width || width), visualHeight: Math.round(viewport?.height || height),
        visualScale: viewport?.scale || 1, cssZoom: getComputedStyle(document.documentElement).getPropertyValue('zoom') || '1',
        meta: document.querySelector('meta[name="viewport"]')?.getAttribute('content') || null },
      scroll: { x: Math.round(window.scrollX), y: Math.round(window.scrollY) },
      document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
        horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth },
      search: { query: request.query.slice(0,240), category: request.category, sourceIds: request.sourceIds.slice(0,50),
        localityIds: request.localityIds.slice(0,45), selectedLocalityCount: request.localityIds.length, selectedSourceCount: request.sourceIds.length },
      results: { heading: (root?.querySelector('.immogr-results-heading')?.textContent || '').trim().slice(0,240),
        cardCount: cards.length, visibleCardCount: visibleCards.length, visibleCards,
        expandedSections: Array.from(root?.querySelectorAll<HTMLDetailsElement>('details[open]') || [])
          .map((item) => (item.querySelector('summary')?.textContent || '').trim().slice(0,100)).slice(0,20) },
      screenshot: { captured: false, reason: 'The browser does not expose a silent current-tab screenshot API; no screen-sharing permission was requested.' }
    };
    try {
      const response = await fetch('/api/immogr/runs/' + encodeURIComponent(runId) + '/ui-snapshot', {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ snapshot })
      });
      if (!response.ok) throw new Error('snapshot_http_' + response.status);
      setUiSnapshotStatus('Tablet layout saved');
    } catch { setUiSnapshotStatus('Tablet layout could not be saved'); }
  }

  async function runSourceFirstBenchmark() {
    setSourceFirstBusy(true); setSearchError(''); setSourceFirstReport(null);
    try {
      const response = await fetch('/api/immogr/source-first-benchmark', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ benchmarkId: 'tschiertschen' }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.success) throw new Error(body.error || ('Source-first crawl failed (' + response.status + ')'));
      setSourceFirstReport(body);
    } catch (reason) { setSearchError(reason instanceof Error ? reason.message : 'Source-first crawl failed'); }
    finally { setSourceFirstBusy(false); }
  }
  async function discover() {
    let eventStream: EventSource | null = null;
    setSearching(true); setSearchError(''); setSearchDiagnostics(null); setUiSnapshotStatus(''); setLiveRunEvents([{ id: 'discovery-start', eventType: 'discovery_started', payload: { sourceCount: selectedSourceIds.length, localityCount: selectedLocalityIds.length } }]);
    try {
      if (!selectedSourceIds.length) throw new Error('Select at least one source.');
      if (!selectedLocalityIds.length) throw new Error('Select at least one locality.');
      const runId = crypto.randomUUID();
      const localityExpansion = expandImmoGRNearbyLocalities(selectedLocalityIds);
      const requestBody = { localityIds: localityExpansion.localityIds, selectedLocalityIds, fallbackLocalityIds: localityExpansion.fallbackLocalityIds, category, sourceIds: selectedSourceIds, query: searchQuery.trim(), searchRunId: runId };
      const discoveryResponse = await fetch('/api/immogr/discovery', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(requestBody) });
      const discovery = await discoveryResponse.json().catch(() => ({}));
      if (!discoveryResponse.ok || !discovery.success) {
        const diagnostics = discovery.diagnostics && typeof discovery.diagnostics === 'object' ? discovery.diagnostics : { httpStatus: discoveryResponse.status, code: discovery.code || null, providerStatus: discovery.providerStatus || null, reason: discovery.reason || null };
        setSearchDiagnostics(diagnostics);
        throw new Error(discovery.error || ('Discovery failed (' + discoveryResponse.status + ')'));
      }
      const discoveredLeads = Array.isArray(discovery.leads) ? discovery.leads.map((item: any) => ({ ...item, firstSeenAt: item.firstSeenAt || discovery.generatedAt || new Date().toISOString(), host: (() => { try { return new URL(item.url).hostname; } catch { return ''; } })(), verification: 'unverified' })) : [];
      if (discovery.status === 'no_search_adapter') { setSearchDiagnostics({ ...(discovery.diagnostics || {}), status: 'no_search_adapter' }); setSearched(true); return; }
      setLeads([]);
      setSearched(true);
      const discoveryDiagnostics = { ...(discovery.diagnostics || {}), requestId: discovery.requestId, status: discovery.status === 'discovery_empty' ? 'discovery_empty' : 'discovery_complete', provider: discovery.diagnostics?.provider, queries: Array.isArray(discovery.queries) ? discovery.queries : [], discovered: discoveredLeads.length, stage: 'page_acquisition_pending' };
      setSearchDiagnostics(discoveryDiagnostics);
      setLiveRunEvents((current) => [...current, { id: 'discovery-result', eventType: 'discovery_provider_result', payload: { provider: discovery.diagnostics?.provider, providerStatus: discovery.diagnostics?.providerStatus, serperStatus: discovery.diagnostics?.serperStatus, geminiStatus: discovery.diagnostics?.geminiStatus, queryCount: discovery.diagnostics?.queryCount, queries: Array.isArray(discovery.queries) ? discovery.queries : [], discovered: discoveredLeads.length } }].slice(-100));
      eventStream = new EventSource('/api/immogr/runs/' + runId + '/events/stream');
      eventStream.onmessage = (event) => { try { const item = JSON.parse(event.data); setLiveRunEvents((current) => [...current, item].slice(-100)); if (item.eventType === 'run_completed' || item.eventType === 'run_failed') eventStream?.close(); } catch { /* Ignore malformed journal frames. */ } };
      eventStream.onerror = () => { /* Search response remains authoritative if SSE is unavailable. */ };
      const response = await fetch('/api/immogr/search', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...requestBody, discoveryLeads: discoveredLeads, discoveryRequestId: discovery.requestId, discoveryDiagnostics: discovery.diagnostics || null, maxPages: 5000, runId }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        const diagnostics = body.diagnostics && typeof body.diagnostics === 'object' ? body.diagnostics : { requestId: body.requestId || response.headers.get('X-Request-Id') || null, httpStatus: response.status, code: body.code || null, providerStatus: body.providerStatus || null, reason: body.reason || null };
        setSearchDiagnostics(diagnostics);
        throw new Error(body.error || ('Page acquisition failed (' + response.status + ')'));
      }
      const extracted: DiscoveryLead[] = Array.isArray(body.candidates) ? body.candidates.map((item: any) => ({ ...item, host: (() => { try { return new URL(item.url).hostname; } catch { return ''; } })(), verification: item.qualification || 'needs_review' })) : [];
      const strictMatches = extracted.filter((item) => item.qualification === 'qualified_candidate' &&
        (item.propertyType === 'apartment' || item.propertyType === 'house') &&
        typeof item.rooms === 'number' && item.rooms >= 3.5 && item.rooms <= 5.5 &&
        item.currency === 'CHF' && item.pricePeriod === 'month' &&
        typeof item.priceAmount === 'number' && item.priceAmount <= 2000 &&
        Boolean(item.localityId) && Boolean(item.url) && item.verification === 'qualified_candidate')
        .map((item)=>({...item,nearbyAlternative:localityExpansion.fallbackLocalityIds.includes(String(item.localityId))}));
      setLeads(strictMatches);
      setSearchDiagnostics({ ...discoveryDiagnostics, primaryLocalityIds: selectedLocalityIds, fallbackLocalityIds: localityExpansion.fallbackLocalityIds, expandedLocalityIds: localityExpansion.localityIds, httpStatus: response.status, runId: body.runId, status: body.status === 'succeeded' && discovery.status === 'discovery_empty' ? 'completed_without_leads' : body.status, discovered: body.discovered, staleRechecks: body.staleRechecks, attempted: body.attempted, fetched: body.fetched, failed: body.failed, publicIndexOnly: body.publicIndexOnly, candidateCount: body.candidateCount, stage: 'complete' });
      setSearching(false);
      await saveUiSnapshot(String(body.runId || runId), { ...requestBody, localityIds: selectedLocalityIds });
      fetch('/api/immogr/source-scorecard', { credentials: 'same-origin' }).then((r) => r.ok ? r.json() : null).then((data) => setSourceScorecard(Array.isArray(data?.sources) ? data.sources : [])).catch(() => {});
      fetch('/api/immogr/runs', { credentials: 'same-origin' }).then((r) => r.ok ? r.json() : null).then((data) => setRecentRuns(Array.isArray(data?.runs) ? data.runs : [])).catch(() => {});
    } catch (reason) { setSearchError(reason instanceof Error ? reason.message : 'Discovery failed'); }
    finally { setSearching(false); if (eventStream) window.setTimeout(() => eventStream?.close(), 2500); }
  }  return <main className="shell immogr-shell" data-testid="immogr-root" style={{ maxWidth: 1440, width: '100%', margin: '0 auto', padding: 'clamp(12px, 2.5vw, 28px)' }}>
    <style>{`
      .immogr-shell { box-sizing: border-box; color: #eef4ff; }
      .immogr-app-header { margin: 12px 0 24px; }
      .immogr-app-header h1 { font-size: clamp(30px, 4vw, 42px); letter-spacing: -.035em; margin: 4px 0 8px; }
      .immogr-app-header p { color: #9aadc5; margin: 0; }
      .immogr-eyebrow { font-size: 11px; letter-spacing: .14em; font-weight: 750; color: #7eb8e7 !important; }
      .immogr-search-hero { background: linear-gradient(135deg,#10243a,#0b192a); border: 1px solid #2a4563; border-radius: 18px; padding: clamp(18px,3vw,30px); margin-bottom: 28px; box-shadow: 0 16px 40px rgba(0,0,0,.16); }
      .immogr-search-title h2,.immogr-results-heading h2 { margin: 0 0 5px; font-size: 23px; }
      .immogr-search-title p,.immogr-results-heading p { margin: 0; color: #9aadc5; }
      .immogr-query-label { display:block; margin: 22px 0 14px; font-weight:650; }
      .immogr-query-label input,.immogr-filter-row select { display:block; width:100%; margin-top:8px; min-height:54px; border-radius:10px; border:1px solid #46617e; background:#0a1727; color:#f3f7ff; padding:12px 15px; font-size:17px; }
      .immogr-filter-row { display:grid; grid-template-columns: minmax(0,1.3fr) repeat(2,minmax(0,1fr)); gap:12px; align-items:end; }
      .immogr-filter-row label { font-size:13px; color:#b8c8dc; }
      .immogr-search-fact { min-height:72px; border:1px solid #304a67; border-radius:10px; padding:11px 13px; display:flex; flex-direction:column; justify-content:center; gap:5px; background:#0c1b2d; }
      .immogr-search-fact span { font-size:12px; color:#9aadc5; }
      .immogr-search-fact strong { font-size:15px; color:#f2f6ff; }
      .immogr-more-filters { margin-top:16px; border-top:1px solid #30445d; padding-top:8px; }
      .immogr-more-filters summary { display:flex; justify-content:space-between; gap:12px; color:#c5d5e8; font-size:14px; }
      .immogr-more-filters summary span { color:#8fa5be; font-weight:400; }
      .immogr-settings-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:22px; padding-top:12px; }
      .immogr-settings-grid h3 { font-size:15px; margin:8px 0; }
      .immogr-search-actions { display:flex; justify-content:flex-end; margin-top:18px; }
      .immogr-primary-search { border:0 !important; border-radius:10px !important; background:#267db8 !important; color:white !important; padding:13px 28px !important; min-width:190px; font-weight:750; font-size:16px; }
      .immogr-results-section { margin: 26px 0 34px; }
      .immogr-results-heading { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:15px; }
      .immogr-results-count { font-size:25px; font-weight:750; color:#f2f7ff; }
      .immogr-results-count span { font-size:13px; font-weight:400; color:#9aadc5; }
      .immogr-result-summary { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 16px; }
      .immogr-result-summary span,.immogr-listing-tags span { border:1px solid #2d4865; background:#0d1c2e; color:#afc5dc; border-radius:30px; padding:6px 10px; font-size:12px; }
      .immogr-lead-list { display:grid; grid-template-columns:minmax(0,1fr); gap:12px; }
      .immogr-lead-card { border:1px solid #293f59; border-radius:14px; padding:17px 19px; background:#0d1b2c; min-width:0; }
      .immogr-listing-main { display:flex; justify-content:space-between; gap:20px; }
      .immogr-listing-copy { min-width:0; flex:1; }
      .immogr-listing-copy h3 { font-size:19px; line-height:1.35; margin:9px 0 5px !important; }
      .immogr-listing-copy h3 a { color:#f0f5ff; text-decoration:none; }
      .immogr-listing-copy h3 a:hover { text-decoration:underline; }
      .immogr-listing-location { margin:0 0 8px; color:#b3c5da; font-size:14px; }
      .immogr-listing-snippet { margin:8px 0; color:#d1dceb; font-size:14px; line-height:1.5; }
      .immogr-listing-price { min-width:145px; text-align:right; padding-top:24px; display:flex; flex-direction:column; gap:3px; }
      .immogr-listing-price strong { font-size:22px; letter-spacing:-.02em; color:#fff; }
      .immogr-listing-price span { color:#9aadc5; font-size:13px; }
      .immogr-listing-tags { display:flex; flex-wrap:wrap; gap:7px; margin-top:10px; }
      .immogr-card-badge { display:inline-block; border:1px solid #536a84; border-radius:30px; padding:4px 9px; color:#b9cce1; font-size:11px; }
      .immogr-badge-good { border-color:#347b67; color:#9ce0c7; background:#12352f; }
      .immogr-listing-footer { display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; border-top:1px solid #253b54; margin-top:14px; padding-top:11px; color:#91a7c0; font-size:12px; }
      .immogr-listing-footer a { color:#82c3f1; text-decoration:none; font-weight:650; }
      .immogr-listing-evidence { margin-top:10px; color:#a9bdd3; font-size:12px; }
      .immogr-listing-evidence summary { cursor:pointer; }
      .immogr-empty-state { border:1px dashed #3a536e; border-radius:14px; padding:28px; text-align:center; color:#a9bdd3; }
      .immogr-empty-state h3 { color:#edf4ff; margin:0 0 6px; }
      .immogr-friendly-error { color:#f2c7a9; background:#38271f; border:1px solid #79523c; border-radius:9px; padding:10px 12px; }
      .immogr-search-progress { color:#9fc9e8; }
      .immogr-technical-details { margin:12px 0; border:1px solid #2b4059; border-radius:10px; padding:10px 13px; color:#a9bdd3; font-size:12px; }
      .immogr-technical-details summary { cursor:pointer; color:#b4c5d8; font-size:13px; }
      .immogr-results-tools { display:flex; justify-content:flex-end; margin-top:12px; }
      .immogr-results-tools button { border:1px solid #40536b; border-radius:8px; padding:8px 12px; background:#102137; color:#9eb7d1; font-size:12px; }

      .immogr-shell * { box-sizing: border-box; }
      .immogr-panel { min-width: 0; padding: clamp(14px, 2vw, 24px) !important; }
      .immogr-shell input, .immogr-shell select, .immogr-shell textarea { font-size: 16px; min-height: 48px; }
      .immogr-shell button, .immogr-shell summary, .immogr-shell label.immogr-source-toggle { min-height: 48px; }
      .immogr-shell button { touch-action: manipulation; }
      .immogr-shell a { overflow-wrap: anywhere; }
      .immogr-inspector { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(260px, .85fr); gap: 14px; }
      .immogr-inspector-main, .immogr-inspector-side { min-width: 0; }
      .immogr-inspector pre { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 48vh; overflow: auto; font-size: 14px; line-height: 1.55; }
      .immogr-photo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; }
      .immogr-photo-card { min-width: 0; border: 1px solid #40536b; border-radius: 10px; padding: 8px; }
      .immogr-photo-card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 6px; background: #101f33; }
      .immogr-source-grid, .immogr-locality-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 8px; }
      .immogr-selection-block { margin-bottom: 12px; }
      .immogr-selection-block > summary { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 48px; padding: 8px 10px; border: 1px solid #40536b; border-radius: 9px; background: #101f33; cursor: pointer; font-size: 18px; font-weight: 700; }
      .immogr-selection-block > summary span:last-child { color: #9aadc5; font-size: 13px; font-weight: 500; text-align: right; }
      .immogr-selection-block[open] > summary { margin-bottom: 10px; }
      .immogr-selection-actions, .immogr-search-actions { display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0 12px; }
      .immogr-selection-actions button, .immogr-search-actions button { padding: 9px 14px; border: 1px solid #52708f; border-radius: 8px; background: #152b43; color: #eef4ff; }
      .immogr-search-actions { justify-content: flex-end; margin-top: 18px; }
      .immogr-search-actions button:last-child { background: #2473ad; border-color: #2473ad; font-weight: 700; min-width: 130px; }
      .immogr-advanced { margin-top: 16px; }
      .immogr-advanced > summary { cursor: pointer; color: #9aadc5; padding: 12px 0; }
      .immogr-lead-list { display: grid; grid-template-columns: minmax(0, 1fr) !important; gap: 12px; padding: 0; list-style: none; width: 100%; }
      .immogr-lead-card, .immogr-research-card { min-width: 0; border: 1px solid #40536b; border-radius: 11px; padding: 14px; background: #101f33; overflow-wrap: anywhere; }
      .immogr-lead-card p, .immogr-research-card p { margin: 7px 0; }
      .immogr-card-meta { color: #9aadc5; font-size: 12px; }
      .immogr-card-badge { display: inline-block; border: 1px solid #52708f; border-radius: 20px; padding: 4px 8px; font-size: 11px; color: #b9d7f2; margin-bottom: 8px; }
      .immogr-probe-result-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; }
      .immogr-probe-result { border: 1px solid #40536b; border-radius: 9px; padding: 12px; background: #101f33; min-width: 0; }
      .immogr-source-toggle { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border: 1px solid #40536b; border-radius: 9px; background: #101f33; }
      .immogr-source-toggle input { width: 22px; height: 22px; min-height: 22px; accent-color: #54a9e8; }
      .immogr-settings summary, .immogr-shell details > summary { cursor: pointer; padding: 10px 4px; font-weight: 650; }
      @media (max-width: 760px) {
        .immogr-inspector { grid-template-columns: minmax(0, 1fr); }
        .immogr-shell h1 { font-size: 30px !important; }
        .immogr-filter-row,.immogr-settings-grid { grid-template-columns:minmax(0,1fr); }
        .immogr-listing-main { flex-direction:column-reverse; gap:8px; }
        .immogr-listing-price { min-width:0; text-align:left; padding-top:0; flex-direction:row; align-items:baseline; gap:6px; }
        .immogr-listing-price strong { font-size:20px; }
        .immogr-primary-search { width:100%; }
        .immogr-results-heading { align-items:flex-start; }
        .immogr-result-summary { gap:6px; }
        .immogr-app-header { margin-top:4px; }
        .immogr-shell h2 { font-size: 21px; }
        .immogr-shell form { grid-template-columns: minmax(0, 1fr) !important; }
        .immogr-shell form > label, .immogr-shell form > div { grid-column: 1 / -1 !important; }
        .immogr-photo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .immogr-probe-result-grid { grid-template-columns: minmax(0, 1fr); }
      }
      @media (min-width: 761px) and (max-width: 1100px) {
        .immogr-shell { padding: 18px !important; }
        .immogr-inspector { grid-template-columns: minmax(0, 1.2fr) minmax(220px, .8fr); }
      }
    `}</style>
    <header className="immogr-app-header">
      <div><p className="immogr-eyebrow">PERSONAL PROPERTY SEARCH · GRAUBÜNDEN</p><h1>Find your next home</h1><p>Search rental listings across the 45 localities of Graubünden.</p></div>
    </header>
    <section className="immogr-search-hero" data-testid="immogr-search">
      <div className="immogr-search-title"><div><h2>What are you looking for?</h2><p>Set your search and compare available listings in one place.</p></div></div>
      <label className="immogr-query-label">Search terms<input data-testid="immogr-search-query" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') void discover(); }} placeholder="e.g. 3.5 Zimmer Wohnung mieten" /></label>
      <div className="immogr-filter-row">
        <div className="immogr-search-fact"><span>Result criteria</span><strong>3.5–5.5 rooms · CHF 2,000/month max</strong></div>
        <div className="immogr-search-fact"><span>Monthly budget</span><strong>Up to CHF 2,000</strong></div>
        <div className="immogr-search-fact"><span>Area</span><strong>{selectedLocalityIds.length === 1 ? (manualLocalities.find((item) => item.id === selectedLocalityIds[0])?.name || '1 locality') : selectedLocalityIds.length === 0 ? 'Choose localities' : selectedLocalityIds.length + ' localities'}</strong></div>
      </div>
      <details className="immogr-more-filters"><summary>More search settings <span>{selectedSourceIds.length} sources · {selectedLocalityIds.length} localities</span></summary>
        <div className="immogr-settings-grid">
          <div><h3>Search area</h3><div className="immogr-selection-actions"><button type="button" onClick={() => setSelectedLocalityIds(manualLocalities.map((item) => item.id))}>All 45 localities</button><button type="button" onClick={() => setSelectedLocalityIds(manualLocalities.filter((item) => item.id === 'chur').map((item) => item.id))}>Chur only</button><button type="button" onClick={() => setSelectedLocalityIds([])}>Clear</button></div><div className="immogr-locality-grid">{manualLocalities.map((item) => <label className="immogr-source-toggle" key={item.id}><input type="checkbox" checked={selectedLocalityIds.includes(item.id)} onChange={(event) => setSelectedLocalityIds((current) => event.target.checked ? [...current, item.id] : current.filter((id) => id !== item.id))} /><span>{item.name}</span></label>)}</div></div>
          <div><h3>Listing sources</h3><div className="immogr-selection-actions"><button type="button" onClick={() => setSelectedSourceIds(sources.map((source) => source.id))}>All sources</button><button type="button" onClick={() => setSelectedSourceIds([])}>Clear</button></div><div className="immogr-source-grid">{sources.map((source) => <label className="immogr-source-toggle" key={source.id}><input type="checkbox" checked={selectedSourceIds.includes(source.id)} onChange={(event) => setSelectedSourceIds((current) => event.target.checked ? [...current, source.id] : current.filter((id) => id !== source.id))} /><span>{source.name}</span></label>)}</div></div>
        </div>
      </details>
      <div className="immogr-search-actions"><button type="button" className="immogr-primary-search" onClick={() => void discover()} disabled={!status?.liveDiscoveryEnabled || searching || !selectedSourceIds.length || !selectedLocalityIds.length}>{searching ? 'Searching listings…' : 'Search homes'}</button></div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}><button type="button" onClick={() => void runSourceFirstBenchmark()} disabled={sourceFirstBusy} style={{ border: '1px solid #4b7597', borderRadius: 9, background: '#10243a', color: '#dcecff', padding: '10px 16px', fontWeight: 700 }}>{sourceFirstBusy ? 'Checking registered source pages…' : 'Run source-first Tschiertschen check'}</button></div>
      {searchError && <p className="immogr-friendly-error" role="alert">The search could not be completed: {searchError}</p>}
    </section>
    {sourceFirstReport && <section data-testid="immogr-source-first-report" className="immogr-results-section"><h2>Source-first crawl · Tschiertschen</h2><p>Live source observations; benchmark names are targets, not preloaded results.</p><pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: 900, overflow: 'auto', background: '#0b192a', padding: 12, borderRadius: 8 }}>{JSON.stringify(sourceFirstReport, null, 2)}</pre></section>}
    <section className="immogr-results-section" aria-live="polite">
      <div className="immogr-results-heading"><div><h2>{searched ? 'Search results' : 'Your search results'}</h2><p>{searching ? 'Finding listings and checking their details…' : searched ? (leads.length + ' listings found') : 'Your matching listings will appear here.'}</p></div>
        {uiSnapshotStatus && <p data-testid="immogr-ui-snapshot-status" role="status" style={{ color: '#9aadc5', fontSize: 12 }}>{uiSnapshotStatus}</p>}
        {leads.length > 0 && <div className="immogr-results-count">{leads.length} <span>found</span></div>}
      </div>
      {searched && Array.isArray(searchDiagnostics?.fallbackLocalityIds) && searchDiagnostics.fallbackLocalityIds.length > 0 && <p style={{ color: '#9aadc5', fontSize: 13 }}>Exact primary localities were prioritized; nearby Graubünden alternatives were included in separate fallback queries. Alternative cards are labelled.</p>}
      {searched && leads.length > 0 && <div className="immogr-result-summary"><span>{leads.filter((lead) => lead.priceAmount != null && lead.priceAmount <= 2000).length} with a listed price up to CHF 2,000</span><span>{leads.filter((lead) => lead.ownerClass === 'private_owner').length} marked private owner</span><span>{leads.filter((lead) => lead.locality).length} with a known locality</span></div>}
      {searched && leads.length === 0 && !searching && <div className="immogr-empty-state"><h3>No listings found yet</h3><p>Try a broader search phrase or include more localities and sources.</p></div>}
      {searched && searchError && leads.length > 0 && <p className="immogr-friendly-error" role="status">Some parts of the search did not finish. The {leads.length} listings already found are still shown below.</p>}
      {leads.length > 0 && <div className="immogr-lead-list" data-testid="immogr-candidate-cards">{leads.map((lead) => <article className="immogr-lead-card" key={lead.url}>
        <div className="immogr-listing-facts" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {lead.nearbyAlternative && <span className="immogr-card-badge">Nearby alternative</span>}
          <span>{lead.locality || '—'}</span>
          <span>{lead.priceAmount != null ? (lead.currency || 'CHF') + ' ' + lead.priceAmount.toLocaleString('de-CH', { maximumFractionDigits: 2 }) : '—'}</span>
          <span>{lead.rooms != null ? lead.rooms.toLocaleString('de-CH') + ' rooms' : '—'}</span>
        </div>
        <a href={lead.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: 10 }}>Open listing ↗</a>
      </article>)}</div>}
      {searching && <p className="immogr-search-progress" role="status">Checking public property pages. Only fully verified matches appear in Search Results.</p>}
      {liveRunEvents.length > 0 && <details className="immogr-technical-details" data-testid="immogr-live-event-journal"><summary>Search activity · {liveRunEvents.length} updates</summary><ol>{liveRunEvents.map((event,index) => <li key={event.id || index}><strong>{event.eventType.replaceAll('_',' ')}</strong>{event.payload?.sourceName ? ' · ' + String(event.payload.sourceName) : ''}{event.payload?.reason ? ' · ' + String(event.payload.reason) : ''}{event.payload?.candidateCount != null ? ' · ' + String(event.payload.candidateCount) + ' listings' : ''}</li>)}</ol></details>}
      {searchDiagnostics && <details className="immogr-technical-details" data-testid="immogr-search-diagnostics"><summary>Technical search details</summary><p>Provider: {String(searchDiagnostics.provider || 'unknown')} · Status: {String(searchDiagnostics.providerStatus || searchDiagnostics.status || 'unknown')} · Serper: {String(searchDiagnostics.serperStatus || 'not reported')} · Gemini: {String(searchDiagnostics.geminiStatus || 'not reported')}</p><p>Queries: {String(searchDiagnostics.queryCount ?? (Array.isArray(searchDiagnostics.queries) ? searchDiagnostics.queries.length : 0))} · Leads: {String(searchDiagnostics.returnedLeadCount ?? searchDiagnostics.discovered ?? 0)} · Public-index-only sources: {Array.isArray(searchDiagnostics.publicIndexOnlySourceIds) ? searchDiagnostics.publicIndexOnlySourceIds.join(', ') : 'none'} · Feed-only sources: {Array.isArray(searchDiagnostics.manualOnlySourceIds) ? searchDiagnostics.manualOnlySourceIds.join(', ') : 'none'}</p><p>Model: {String(searchDiagnostics.successfulModel || (Array.isArray(searchDiagnostics.attemptedModels) ? searchDiagnostics.attemptedModels.join(', ') : 'not used'))} · Grounded sources: {String(searchDiagnostics.groundedSourceCount ?? '—')} · Accepted URL leads: {String(searchDiagnostics.acceptedCandidateCount ?? '—')}</p>{searchDiagnostics.serperReason && <p>Search provider note: {String(searchDiagnostics.serperReason)}</p>}{searchDiagnostics.geminiReason && <p>Fallback provider note: {String(searchDiagnostics.geminiReason)}</p>}</details>}
      <div className="immogr-results-tools"><button type="button" onClick={() => void downloadSearchDiagnostics()} disabled={diagnosticsDownloading}>{diagnosticsDownloading ? 'Preparing report…' : 'Download logs'}</button></div>
    </section>
    <details className="immogr-advanced">
      <summary>Research tools and source management</summary>
    <section className="immogr-panel" style={{ ...panel, marginBottom: 18 }} data-testid="immogr-manual-research">
      <h2 style={{ marginTop: 0 }}>Personal manual research notebook · {sources.length || 32} sources</h2>
      <p style={{ color: '#9aadc5' }}>Select a source, open its page, and save your observations. Choose a source to inspect or include in search.</p>
      {sourceScorecard.length > 0 && <details style={{ margin: '12px 0' }}><summary>Source performance · {sourceScorecard.length} sources</summary><div style={{ overflowX: 'auto', marginTop: 10 }}><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}><thead><tr><th align="left">Source</th><th align="right">Pages</th><th align="right">Failures</th><th align="right">Listings</th></tr></thead><tbody>{sourceScorecard.map((item) => <tr key={item.sourceId}><td>{item.sourceName || item.domain}</td><td align="right">{item.retrieved_pages}</td><td align="right">{item.failed_pages}</td><td align="right">{item.extracted_listings}</td></tr>)}</tbody></table></div></details>}
      {recentRuns.length > 0 && <details style={{ margin: '12px 0' }}><summary>Recent search runs · {recentRuns.length}</summary><div style={{ display: 'grid', gap: 6, marginTop: 8 }}>{recentRuns.slice(0,10).map((run) => <div key={run.id} className="immogr-card-meta">{new Date(run.started_at).toLocaleString()} · {run.status} · {run.counters?.discovered || 0} discovered · {run.counters?.fetched || 0} fetched · {run.counters?.candidates || 0} candidates</div>)}</div></details>}
      <label>Source<select value={selectedSourceId} onChange={(e) => selectManualSource(e.target.value)} style={field}><option value="">Select a source</option>{sources.map((source) => <option key={source.id} value={source.id}>{source.name}</option>)}</select></label>
      {selectedSourceId && <><p style={{ color: '#9aadc5', fontSize: 13 }}>Source selected for technical evaluation.</p>{sources.find((source) => source.id === selectedSourceId)?.homepageUrl && <button type="button" onClick={openSourceHomepage} style={{ padding: '9px 13px', borderRadius: 8, border: '1px solid #52708f', background: '#152b43', color: '#eef4ff' }}>Open source website ↗</button>}</>}
      {selectedSourceId && <form onSubmit={saveManualReview} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12, alignItems: 'end' }}>
        <label style={{ gridColumn: '1 / -1' }}>Original listing URL<input required type="url" value={manualDraft.canonicalUrl} onChange={(e) => setManualDraft({ ...manualDraft, canonicalUrl: e.target.value })} placeholder="https://…" style={field} /></label>
        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8, flexWrap: 'wrap' }}><button type="button" onClick={openManualSource} disabled={!manualDraft.canonicalUrl} style={{ padding: '9px 13px', borderRadius: 8, border: '1px solid #52708f', background: '#152b43', color: '#eef4ff' }}>Open original page ↗</button><button type="button" onClick={downloadLocalProbePlan} disabled={!manualDraft.canonicalUrl || !selectedSourceId} style={{ padding: '9px 13px', borderRadius: 8, border: '1px solid #52708f', background: '#152b43', color: '#eef4ff' }}>Download local probe plan</button><button type="button" onClick={() => void analyzeRemoteUrl()} disabled={analyzingRemoteUrl || !manualDraft.canonicalUrl || !selectedLocalityIds.length} style={{ padding: '9px 13px', borderRadius: 8, border: '1px solid #6b8fb5', background: '#193b5c', color: '#fff', fontWeight: 600 }}>{analyzingRemoteUrl ? 'Reading URL…' : 'Analyze URL with Gemini'}</button><span style={{ color: '#9aadc5', fontSize: 12, alignSelf: 'center' }}>The original page opens directly; URL analysis uses the configured search model.</span></div>
        <label style={{ gridColumn: '1 / -1' }}>Additional page URL (optional)<input type="url" value={probeSecondUrl} onChange={(e) => setProbeSecondUrl(e.target.value)} placeholder="https://same-source.example/another-page" style={field} /><span style={{ color: '#9aadc5', fontSize: 12 }}>Add another page URL from the same host.</span></label>
        <label style={{ gridColumn: '1 / -1' }}>Import a local page, document or variant-B probe report (HTML, TXT, MD, PDF, DOCX, XLSX, PPTX, CSV, TSV, JSON · up to 5 MB)<input type="file" accept=".html,.htm,.txt,.md,.pdf,.docx,.xlsx,.pptx,.csv,.tsv,.json,text/html,text/plain,application/pdf" onChange={(e) => void importLocalPageFile(e.target.files?.[0])} style={field} /><span style={{ color: '#9aadc5', fontSize: 12 }}>Read and extract locally in this browser. The original file is not uploaded; extraction runs in this browser and notes are saved only when you submit the form. Scanned-image OCR is not yet supported.</span></label>
        {localPageInspection && <div style={{ gridColumn: '1 / -1', border: '1px solid #40536b', borderRadius: 10, padding: 14, background: '#0e1c2e' }} data-testid="immogr-page-inspector">
          <h3 style={{ marginTop: 0 }}>Local page viewer</h3>
          <p style={{ color: '#9aadc5', fontSize: 12 }}>Extracted from the HTML file you selected or imported from your local ImmoGR agent. The page's scripts are not executed and its original file is not uploaded. Photo URLs are listed first; thumbnails load only after you explicitly choose to show them.</p>
          <button type="button" onClick={() => void analyzeLocalPage()} disabled={analyzingPage || !localPageInspection.text || !selectedSourceId} style={{ padding: '11px 16px', borderRadius: 8, border: '1px solid #6b8fb5', background: '#193b5c', color: '#fff', fontWeight: 600 }}>{analyzingPage ? 'Analyzing page…' : 'Analyze page with Gemini'}</button>
          <p style={{ color: '#9aadc5', fontSize: 12 }}>Text and same-site links go to Gemini. The HTML file is not uploaded; the server does not fetch it.</p>
          {listingAnalysis && <section data-testid="immogr-ai-listing-cards" style={{ display: 'grid', gap: 12, margin: '14px 0' }}>
            <h3 style={{ margin: 0 }}>AI-extracted listing cards · {listingAnalysis.candidates.length}</h3>
            <p className="immogr-card-meta">Page type: {listingAnalysis.pageType} · Category: {listingAnalysis.category === 'direct_rental' ? 'Direct Rental' : 'Private Owner Prospect'} · Rejected malformed candidates: {listingAnalysis.rejectedCandidateCount}</p>
            {listingAnalysis.candidates.map((candidate, index) => <article key={candidate.url || candidate.title + index} className="immogr-research-card">
              <span className="immogr-card-badge">{candidate.qualification.replace(/_/g, ' ')} · {candidate.confidence} confidence</span>
              <h4 style={{ margin: '8px 0' }}>{candidate.title}</h4>
              {candidate.url ? <p style={{ overflowWrap: 'anywhere' }}><a href={candidate.url} target="_blank" rel="noopener noreferrer">{candidate.url}</a></p> : <p className="immogr-card-meta">No verified detail-page URL in the supplied link inventory.</p>}
              <p><strong>{candidate.locality || 'Locality not verified'}</strong> · {candidate.propertyType} · {candidate.rooms ? candidate.rooms + ' rooms' : 'Rooms unknown'} · {candidate.areaSqm ? candidate.areaSqm + ' m²' : 'Area unknown'}</p>
              <p>{candidate.priceAmount !== null ? candidate.currency + ' ' + candidate.priceAmount.toLocaleString() + ' / ' + candidate.pricePeriod : 'Price not verified'} · {candidate.availability || 'Availability not verified'}</p>
              <p className="immogr-card-meta">Advertiser: {candidate.ownerClass} · Contact route: {candidate.directContact}{candidate.minTermYears !== null ? ' · Minimum term: ' + candidate.minTermYears + ' years' : ''}</p>
              {candidate.reasons.length > 0 && <ul>{candidate.reasons.map((reason, reasonIndex) => <li key={reasonIndex}>{reason}</li>)}</ul>}
              <details><summary>Source evidence ({candidate.evidence.length})</summary><ul>{candidate.evidence.map((item, evidenceIndex) => <li key={evidenceIndex}><strong>{item.field}:</strong> “{item.quote}”</li>)}</ul></details>
              <button type="button" disabled={!candidate.url || !candidate.localityId} onClick={() => {
                setManualDraft((current) => ({ ...current, resultCategory: listingAnalysis.category, canonicalUrl: candidate.url, localityId: candidate.localityId || '', pageTitle: candidate.title, propertyType: candidate.propertyType || 'unknown', priceAmount: candidate.priceAmount === null ? '' : String(candidate.priceAmount), currency: candidate.currency || current.currency, pricePeriod: candidate.pricePeriod || 'unknown', ownerClass: candidate.ownerClass || 'unknown', availability: candidate.availability || '', notes: candidate.reasons.join(' ') + '\\n' + candidate.evidence.map((item) => item.field + ': ' + item.quote).join('\\n') }));
                setManualMessage('Candidate copied into the research form. Check every field and save it manually below.');
              }} style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #52708f', background: '#152b43', color: '#eef4ff' }}>Use candidate in research form</button>
            </article>)}
            {listingAnalysis.notes.map((note, index) => <p className="immogr-card-meta" key={index}>{note}</p>)}
          </section>}
          <p><strong>{localPageInspection.title || 'Untitled page'}</strong> · {localPageInspection.text.length.toLocaleString()} text characters · {localPageInspection.links.length} links · {localPageInspection.images.length} photo URLs · {localPageInspection.jsonLd.length} JSON-LD block(s)</p>
          {localPageInspection.sourceUrl && <p style={{ overflowWrap: 'anywhere', fontSize: 12 }}>Page URL: {localPageInspection.sourceUrl}</p>}
          <div className="immogr-inspector">
            <div className="immogr-inspector-main"><details open><summary>Listing text</summary><pre>{localPageInspection.text || 'No readable body text found.'}</pre></details></div>
            <aside className="immogr-inspector-side">
              <h4 style={{ margin: '8px 0' }}>Photos ({localPageInspection.images.length})</h4>
              <button type="button" onClick={() => setShowPageImages((current) => !current)} disabled={!localPageInspection.images.length} style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #52708f', background: '#152b43', color: '#eef4ff' }}>{showPageImages ? 'Hide photo previews' : 'Load photo previews'}</button>
              <p style={{ color: '#9aadc5', fontSize: 12 }}>Photo files are requested directly from their hosts only after you tap the button. No ImmoGR image proxy is used.</p>
              {showPageImages && <div className="immogr-photo-grid">{localPageInspection.images.map((item, index) => {
                let previewable = false;
                try { const imageUrl = new URL(item.url); previewable = imageUrl.protocol === 'https:' && !imageUrl.username && !imageUrl.password && !/^(localhost|.*\.local)$/i.test(imageUrl.hostname) && !/^\d{1,3}(?:\.\d{1,3}){3}$/.test(imageUrl.hostname) && !imageUrl.hostname.includes(':'); } catch { /* invalid preview URL */ }
                return <div className="immogr-photo-card" key={item.url + index}>
                  {previewable ? <a href={item.url} target="_blank" rel="noopener noreferrer"><img src={item.url} alt={item.alt || 'Listing photo'} title={item.title || item.alt || 'Listing photo'} loading="lazy" referrerPolicy="no-referrer" /></a> : <p style={{ color: '#9aadc5', fontSize: 12 }}>Preview unavailable for this URL scheme or host.</p>}
                  <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12 }}>{item.alt || item.title || 'Open photo'}</a>
                </div>;
              })}</div>}
              <details style={{ marginTop: 10 }}><summary>Photo URLs</summary><ul>{localPageInspection.images.map((item, index) => <li key={item.url + index} style={{ overflowWrap: 'anywhere', margin: '6px 0' }}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.url}</a>{item.alt ? ' · ' + item.alt : ''}</li>)}</ul></details>
            </aside>
          </div>
          <details><summary>Page links ({localPageInspection.links.length})</summary><ul>{localPageInspection.links.map((item, index) => <li key={item.url + index} style={{ overflowWrap: 'anywhere', margin: '6px 0' }}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.text || item.url}</a></li>)}</ul></details>
          <details><summary>Metadata and JSON-LD</summary><pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{JSON.stringify({ metadata: localPageInspection.metadata, jsonLd: localPageInspection.jsonLd }, null, 2)}</pre></details>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            <button type="button" onClick={() => { const blob = new Blob([localPageSnapshot], { type: 'text/html;charset=utf-8' }); const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'immogr-local-page-snapshot.html'; anchor.click(); URL.revokeObjectURL(url); }}>Save local HTML snapshot</button>
            <button type="button" onClick={() => { const blob = new Blob([JSON.stringify(localPageInspection, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'immogr-page-inspection.json'; anchor.click(); URL.revokeObjectURL(url); }}>Export extracted data</button>
            <button type="button" onClick={() => { setLocalPageInspection(null); setLocalPageSnapshot(''); setShowPageImages(false); }}>Close viewer</button>
          </div>
        </div>}
        <label>Research category<select data-testid="immogr-manual-category" value={manualDraft.resultCategory} onChange={(e) => setManualDraft({ ...manualDraft, resultCategory: e.target.value as 'direct_rental' | 'private_owner_prospect' })} style={field}><option value="direct_rental">Direct Rental</option><option value="private_owner_prospect">Private Owner Prospect</option></select></label>
        <label>Locality<select required value={manualDraft.localityId} onChange={(e) => setManualDraft({ ...manualDraft, localityId: e.target.value })} style={field}><option value="">Select locality</option>{manualLocalities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>Page / property title<input value={manualDraft.pageTitle} onChange={(e) => setManualDraft({ ...manualDraft, pageTitle: e.target.value })} maxLength={300} style={field} /></label>
        <label>Property type<select value={manualDraft.propertyType} onChange={(e) => setManualDraft({ ...manualDraft, propertyType: e.target.value })} style={field}><option value="unknown">Unknown</option><option value="apartment">Apartment</option><option value="house">House</option><option value="chalet">Chalet</option><option value="room">Room</option><option value="other">Other</option></select></label>
        <label>Price<input type="number" min="0" max="1000000" step="0.01" value={manualDraft.priceAmount} onChange={(e) => setManualDraft({ ...manualDraft, priceAmount: e.target.value })} style={field} /></label>
        <label>Currency<select value={manualDraft.currency} onChange={(e) => setManualDraft({ ...manualDraft, currency: e.target.value })} style={field}><option>CHF</option><option>EUR</option></select></label>
        <label>Price period<select value={manualDraft.pricePeriod} onChange={(e) => setManualDraft({ ...manualDraft, pricePeriod: e.target.value })} style={field}><option value="unknown">Unknown</option><option value="month">Per month</option><option value="week">Per week</option><option value="night">Per night</option><option value="season">Per season</option></select></label>
        <label>Advertiser / owner type<select value={manualDraft.ownerClass} onChange={(e) => setManualDraft({ ...manualDraft, ownerClass: e.target.value })} style={field}><option value="unknown">Unknown</option><option value="private_owner">Private owner</option><option value="agency">Agency</option><option value="management_company">Management company</option><option value="tour_operator">Tour operator</option><option value="intermediary">Intermediary</option></select></label>
        <label>Availability<input value={manualDraft.availability} onChange={(e) => setManualDraft({ ...manualDraft, availability: e.target.value })} maxLength={500} placeholder="e.g. from 1 December" style={field} /></label>
        <label>Review outcome<select value={manualDraft.accessOutcome} onChange={(e) => setManualDraft({ ...manualDraft, accessOutcome: e.target.value })} style={field}><option value="reviewed">Reviewed</option><option value="in_progress">In progress</option><option value="request_failed">Request failed</option><option value="no_relevant_inventory">No relevant inventory</option></select></label>
        {manualDraft.canonicalUrl && <article className="immogr-research-card" data-testid="immogr-local-research-card" style={{ gridColumn: '1 / -1' }}><span className="immogr-card-badge">Local copy · human-observed · not admitted</span><h3 style={{ margin: '4px 0 8px' }}>{manualDraft.pageTitle || 'Untitled property candidate'}</h3><p className="immogr-card-meta">{manualDraft.resultCategory === 'direct_rental' ? 'Direct Rental research' : 'Private Owner Prospect research'} · {manualLocalities.find((item) => item.id === manualDraft.localityId)?.name || 'Locality not selected'}</p><p>{manualDraft.propertyType} · {manualDraft.priceAmount ? `${manualDraft.priceAmount} ${manualDraft.currency} / ${manualDraft.pricePeriod}` : 'Price unknown'} · advertiser: {manualDraft.ownerClass}</p><p>Availability: {manualDraft.availability || 'Unknown'} · review: {manualDraft.accessOutcome}</p><p className="immogr-card-meta">{manualDraft.canonicalUrl}</p><p className="immogr-card-meta">Facts are editable suggestions from the selected local copy. Review before saving; this is not an admitted listing.</p></article>}
        <label style={{ gridColumn: '1 / -1' }}>Your notes<textarea value={manualDraft.notes} onChange={(e) => setManualDraft({ ...manualDraft, notes: e.target.value })} maxLength={5000} rows={3} style={field} placeholder="Owner signals, contact route, rental conditions, follow-up notes…" /></label>
        <button type="submit" disabled={manualSaving || !manualDraft.localityId || !manualDraft.canonicalUrl} style={{ padding: '11px 16px', borderRadius: 8, border: 0, background: '#2473ad', color: '#fff', fontWeight: 700 }}>{manualSaving ? 'Saving…' : 'Save personal research note'}</button>
      </form>}
      {manualMessage && <p role="status" aria-live="polite">{manualMessage}</p>}
      {remoteUrlAnalysis && <section data-testid="immogr-remote-url-cards" style={{ display: 'grid', gap: 10, marginTop: 14 }}>
        <h3>Gemini URL Context suggestions · {remoteUrlAnalysis.candidates.length}</h3>
        <p className="immogr-card-meta">Page type: {remoteUrlAnalysis.pageType}. Every card is unverified and needs review. Retrieved URLs: {remoteUrlAnalysis.retrievedUrls.join(', ') || 'not reported'}.</p>
        {remoteUrlAnalysis.candidates.map((candidate, index) => <article className="immogr-research-card" key={candidate.url + index}>
          <span className="immogr-card-badge">Needs review · URL Context</span><h4>{candidate.title || 'Untitled listing candidate'}</h4>
          <p><a href={candidate.url} target="_blank" rel="noopener noreferrer">{candidate.url}</a></p>
          <p>{candidate.locality || 'Locality unknown'} · {candidate.propertyType} · {candidate.priceAmount == null ? 'Price unknown' : candidate.priceAmount + ' ' + (candidate.currency || '') + ' / ' + candidate.pricePeriod} · {candidate.rooms ?? '—'} rooms · {candidate.areaSqm ?? '—'} m²</p>
          <p>Availability: {candidate.availability || 'Unknown'} · Owner: {candidate.ownerClass} · Contact: {candidate.directContact} · Minimum term: {candidate.minTermYears ?? 'unknown'} years</p>
          {candidate.evidence.map((entry, evidenceIndex) => <p className="immogr-card-meta" key={entry.field + evidenceIndex}><strong>{entry.field}:</strong> “{entry.quote}”</p>)}
        </article>)}
      </section>}

      {manualReviews.length > 0 && <div style={{ marginTop: 18 }}><h3>Saved research cards ({manualReviews.length})</h3><div className="immogr-lead-list" data-testid="immogr-saved-research-cards">{manualReviews.map((review) => <article className="immogr-research-card" key={review.id}><span className="immogr-card-badge">Human-observed · unverified</span><h3 style={{ margin: '4px 0 8px' }}><a href={review.canonical_url} target="_blank" rel="noopener noreferrer">{review.page_title || review.canonical_url}</a></h3><p>{review.result_category === 'direct_rental' ? 'Direct Rental' : review.result_category === 'private_owner_prospect' ? 'Private Owner Prospect' : 'Unclassified research'} · {manualLocalities.find((item) => item.id === review.locality_id)?.name || review.locality_id}</p><p>{review.property_type} · {review.price_amount ? `${review.price_amount} ${review.currency} / ${review.price_period}` : 'Price unknown'}</p><p>Advertiser: {review.owner_class} · availability: {review.availability || 'Unknown'}</p>{review.reviewer_notes && <p>{review.reviewer_notes}</p>}<p className="immogr-card-meta">{review.manual_access_outcome} · saved {new Date(review.reviewed_at).toLocaleString()}</p></article>)}</div></div>}
      <p style={{ color: '#9aadc5', fontSize: 12, marginBottom: 0 }}>Notes are unverified. Keep the source URL for follow-up. Do not enter passwords or session tokens.</p>
    </section>
    {probeBatchReport && <section className="immogr-panel" style={{ ...panel, marginTop: 18 }} data-testid="immogr-probe-batch-results">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <h2 style={{ margin: 0 }}>Local research probe results</h2>
        <button type="button" onClick={() => setProbeBatchReport(null)} style={{ padding: '9px 13px', borderRadius: 8, border: '1px solid #52708f', background: '#152b43', color: '#eef4ff' }}>Close report</button>
      </div>
      <p style={{ color: '#9aadc5', fontSize: 13 }}>Generated {new Date(probeBatchReport.generatedAt).toLocaleString()} · {probeBatchReport.sourceCount} registry sources · requests sent: {probeBatchReport.requestsSentByThisBatch === null ? 'unknown (a probe failed before its count was recorded)' : probeBatchReport.requestsSentByThisBatch}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>{Object.entries(probeBatchReport.summary || {}).map(([status, count]) => <span key={status} style={{ border: '1px solid #40536b', borderRadius: 20, padding: '6px 10px', fontSize: 12 }}>{status}: <strong>{count}</strong></span>)}</div>
      <div className="immogr-probe-result-grid">{probeBatchReport.results.map((result) => <article className="immogr-probe-result" key={result.sourceId}>
        <strong>{result.sourceName}</strong>
        <div style={{ margin: '6px 0', fontSize: 13 }}>Status: <strong>{result.status}</strong> · requests: {result.requestCount ?? '—'}</div>
        {result.reason && <p style={{ margin: 0, color: '#c2cede', fontSize: 12, overflowWrap: 'anywhere' }}>{result.reason}</p>}
        {result.reportPath && <p style={{ margin: '6px 0 0', color: '#9aadc5', fontSize: 11, overflowWrap: 'anywhere' }}>Local report: {result.reportPath}</p>}
      </article>)}</div>
    </section>}
    </details>
  </main>;
}
