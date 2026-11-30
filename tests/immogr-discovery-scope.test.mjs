import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extractImmoGRSitemapUrls, isDiscoveryUrlInScope, resolveDiscoverySourceScope } from '../server/immogr/discovery-scope.ts';

const registry = [
  { id: 'one', name: 'One', homepageUrl: 'https://www.one.example/' },
  { id: 'two', name: 'Two', homepageUrl: 'https://two.example/en' },
  { id: 'three', name: 'Three', homepageUrl: 'https://three.example/' },
];

test('requires at least one known source and rejects unknown source IDs', () => {
  assert.equal(resolveDiscoverySourceScope([], registry).ok, false);
  assert.equal(resolveDiscoverySourceScope(['missing'], registry).ok, false);
});

test('resolves only selected source IDs to normalized hosts', () => {
  const result = resolveDiscoverySourceScope(['one'], registry);
  assert.equal(result.ok, true);
  if (result.ok) assert.deepEqual(result.sources, [{ id: 'one', name: 'One', host: 'one.example' }]);
});

test('filters discovery results to selected hosts and their subdomains', () => {
  const result = resolveDiscoverySourceScope(['one'], registry);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(isDiscoveryUrlInScope('https://one.example/listing/1', result.sources), true);
  assert.equal(isDiscoveryUrlInScope('https://www.one.example/listing/1', result.sources), true);
  assert.equal(isDiscoveryUrlInScope('https://two.example/listing/1', result.sources), false);
  assert.equal(isDiscoveryUrlInScope('https://user:pass@one.example/listing/1', result.sources), false);
  assert.equal(isDiscoveryUrlInScope('javascript:alert(1)', result.sources), false);
});

test('all selected sources resolve without source-mode exclusions',()=>{
 const result=resolveDiscoverySourceScope(['one','two','three'],registry);
 assert.equal(result.ok,true);
 if(result.ok)assert.deepEqual(result.sources.map(source=>source.id),['one','two','three']);
});

test('temporary discovery includes any page mentioning a selected locality', async () => {
 const { pageMentionsSelectedLocality } = await import('../server/immogr/discovery-scope.ts');
 assert.equal(pageMentionsSelectedLocality('Tourism article about Tschiertschen', ['Tschiertschen']), true);
 assert.equal(pageMentionsSelectedLocality('TSCHIERTSCHEN village history', ['Tschiertschen']), true);
 assert.equal(pageMentionsSelectedLocality('A page about Chur only', ['Tschiertschen']), false);
});

test('feed extraction keeps locality-matched cards separate instead of mixing feed text', async () => {
 const { parseImmoGRHtml } = await import('../server/immogr/page-parser.ts');
 const { pageMentionsSelectedLocality } = await import('../server/immogr/discovery-scope.ts');
 const html = '<html><body><nav><ul><li>Navigation link for Tschiertschen visitors only.</li></ul></nav><ul><li>Community notice: Tschiertschen village event and local announcement for residents.</li><li>Apartment notice: Chur city centre, available next month, unrelated listing details.</li></ul></body></html>';
 const page = parseImmoGRHtml(html,'https://one.example/feed');
 assert.equal(page.contentBlocks.length,2);
 const matched = page.contentBlocks.filter(block=>pageMentionsSelectedLocality(block,['Tschiertschen']));
 assert.equal(matched.length,1);
 assert.match(matched[0],/Tschiertschen/);
 assert.doesNotMatch(matched[0],/Chur/);
});

test('public sitemap traversal extracts only selected-source HTTPS URLs', () => {
 const xml = '<urlset><url><loc>https://www.one.example/en/rent?town=Chur&amp;page=2</loc></url><url><loc>https://catalog.one.example/feed</loc></url><url><loc>https://other.example/listings</loc></url><url><loc>http://one.example/insecure</loc></url></urlset>';
 assert.deepEqual(extractImmoGRSitemapUrls(xml,'one.example'),[
  'https://www.one.example/en/rent?town=Chur&page=2',
  'https://catalog.one.example/feed'
 ]);
});


test('source polling concurrency gives every source one full equal-time attempt inside each stage', async () => {
  const { sourcePollConcurrency, IMMOGR_FIRST_STAGE_BUDGET_MS, IMMOGR_RETRY_STAGE_BUDGET_MS, IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS, IMMOGR_SEARCH_TOTAL_BUDGET_MS } = await import('../server/immogr/source-poll-budget.ts');
  assert.equal(IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS, 15_000);
  assert.equal(IMMOGR_FIRST_STAGE_BUDGET_MS, 180_000);
  assert.equal(IMMOGR_RETRY_STAGE_BUDGET_MS, 120_000);
  assert.equal(IMMOGR_SEARCH_TOTAL_BUDGET_MS, 300_000);
  assert.equal(sourcePollConcurrency(32, IMMOGR_FIRST_STAGE_BUDGET_MS), 16);
  assert.equal(sourcePollConcurrency(32, IMMOGR_RETRY_STAGE_BUDGET_MS), 16);
  assert.equal(sourcePollConcurrency(12, IMMOGR_FIRST_STAGE_BUDGET_MS), 12);
  assert.equal(sourcePollConcurrency(0, IMMOGR_FIRST_STAGE_BUDGET_MS), 0);
});


test('observed locality search seeds are configured for source adapters',async()=>{const {readFileSync}=await import('node:fs');const c=JSON.parse(readFileSync(new URL('../config/immogr/sources.json',import.meta.url),'utf8'));assert.ok(c.sources.find(s=>s.id==='immoscout24').searchUrlTemplates.includes('https://www.immoscout24.ch/de/immobilien/mieten/ort-{slug}'));assert.ok(c.sources.find(s=>s.id==='realadvisor').searchUrlTemplatesByLocality.tschiertschen.includes('https://realadvisor.ch/de/mieten/7064-tschiertschen'));assert.ok(c.sources.find(s=>s.id==='urbanhome').searchUrlTemplates.includes('https://www.urbanhome.ch/graubuenden'));assert.ok(c.sources.find(s=>s.id==='newhome').searchUrlTemplates.includes('https://www.newhome.ch/de/mieten/suchen/haus-wohnung/kanton-graubuenden/liste'));});
test('crawl state persists and background continuation suppresses paid provider fallbacks',()=>{const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');assert.match(s,/immogr_source_crawl_state/);assert.match(s,/backgroundCrawlTimer/);assert.match(s,/!req.body\?\.__backgroundResume/);});


test('a later user search resumes an active locality crawl and shares its refreshed deadline',()=>{const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');assert.match(s,/SELECT id FROM immogr_discovery_sessions WHERE active=true AND locality_ids/);assert.match(s,/last_user_started_at/);assert.match(s,/SELECT canonical_url,page_title,snippet,source_id FROM immogr_discovery_leads/);});


test('discovery and acquisition read the same user-started session deadline',()=>{const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');const ui=readFileSync(new URL('../src/ImmoGR.tsx',import.meta.url),'utf8');assert.match(s,/SELECT last_user_started_at FROM immogr_discovery_sessions WHERE id=\$1/);assert.match(s,/requestStartedAt=new Date\(session\.rows\[0\]\.last_user_started_at\)/);assert.match(ui,/discoveryRequestId: discovery\.requestId/);});


test('source crawl collapses language variants and prioritizes German rental links',()=>{const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');assert.match(s,/const crawlUrlKey=/);assert.match(s,/localePriority/);assert.match(s,/fetchImmoGRPage\(requestedUrl/);assert.match(s,/visited\.has\(key\)\|\|visited\.has\(requestedUrl\)/);});


test('background continuation resumes one persisted source at a time and retains run diagnostics',()=>{const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');assert.match(s,/JOIN immogr_source_crawl_state c ON c\.session_id=s\.id/);assert.match(s,/sourceIds:\[session\.source_id\]/);assert.match(s,/diagnostics=CASE WHEN \$4 THEN diagnostics ELSE \$3::jsonb END/);});


test('scheduled ImmoGR monitor sweeps one source at a time for Chur and Tschiertschen without paid providers',()=>{
 const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 const keep=readFileSync(new URL('../server/keepAlive.ts',import.meta.url),'utf8');
 const server=readFileSync(new URL('../server.ts',import.meta.url),'utf8');
 const migration=readFileSync(new URL('../migrations/050_immogr_scheduled_source_monitor.sql',import.meta.url),'utf8');
 assert.match(s,/monitorLocalityIds = \['chur', 'tschiertschen'\]/);
 assert.match(s,/while \(backgroundCrawlBusy && Date\.now\(\) < backgroundWaitDeadline\)/);
 assert.match(s,/if\(backgroundCrawlBusy\|\|scheduledMonitorBusy\)return/);
 assert.match(s,/sourceIds: \[sourceId\]/);
 assert.match(s,/__backgroundResume: true/);
 assert.match(s,/immogr_scheduled_source_monitor_runs/);
 assert.ok(s.includes("SET next_source_index=(next_source_index+1) % $2"));
 assert.ok(!s.includes("const pending = await pool.query"));
 assert.match(s,/const resumable = Boolean\(session\.rows\[0\]\?\.active\)/);
 assert.match(s,/UPDATE immogr_scheduled_source_monitor_runs SET status=\$2,last_polled_at=now\(\)/);
 assert.equal((s.match(/setHeader\(_name: string, _value: string\)/g)||[]).length,1);
 assert.equal((s.match(/setHeader\(_name:string,_value:string\)/g)||[]).length,1);
 assert.match(s,/sourceRegistry\.sources\[nextIndex\]\.id/);
 assert.match(keep,/MIN_GAP_MS = 10 \* 60_000/);
 assert.match(keep,/MAX_GAP_MS = 12 \* 60_000/);
 assert.match(keep,/cadence 10–12 min/);
 assert.match(keep,/options\.onScheduledVisit\(\)/);
 assert.match(server,/startKeepAlive\(\{ onScheduledVisit: runImmoGRScheduledSourceMonitorTick \}\)/);
 assert.match(migration,/CREATE TABLE IF NOT EXISTS immogr_scheduled_source_monitor_state/);
 assert.match(migration,/CREATE TABLE IF NOT EXISTS immogr_scheduled_source_monitor_runs/);
});


test('large sitemap queues use bounded Set-based deduplication and yield to the event loop',()=>{const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');const d=readFileSync(new URL('../server/immogr/discovery-scope.ts',import.meta.url),'utf8');assert.match(s,/let queueKeys=new Set<string>\(\)/);assert.match(s,/!queueKeys\.has\(key\)/);assert.match(s,/queue\.length<5000/);assert.match(s,/sitemapIndex%250===0\)await new Promise<void>\(resolve=>setImmediate\(resolve\)\)/);assert.doesNotMatch(s,/queue\.some\(\(entry\)=>crawlUrlKey\(entry\.url\)/);assert.match(d,/Math\.min\(maxUrls, 5000\)/);});


test('KeepAlive uses the dedicated public liveness endpoint before the locality source probe',()=>{const keep=readFileSync(new URL('../server/keepAlive.ts',import.meta.url),'utf8');const routes=readFileSync(new URL('../server/healthRoutes.ts',import.meta.url),'utf8');assert.match(keep,/request\('\/health', 'api', home, budget\.signal\)/);assert.match(routes,/app\.get\('\/health'/);assert.match(keep,/options\.onScheduledVisit\(\)/);});


test('provider candidates require an individual selected-locality mention and exclude identifiable Facebook profiles', async () => {
 const { pageMentionsSelectedLocality, isFacebookPersonalProfileUrl } = await import('../server/immogr/discovery-scope.ts');
 assert.equal(pageMentionsSelectedLocality('Wohnung in Chur · CHF 1,850', ['Chur']), true);
 assert.equal(pageMentionsSelectedLocality('Apartment in Zurich · CHF 1,850', ['Chur']), false);
 assert.equal(isFacebookPersonalProfileUrl('https://www.facebook.com/profile.php?id=123456789'), true);
 assert.equal(isFacebookPersonalProfileUrl('https://www.facebook.com/people/Jane-Doe/123456789'), true);
 assert.equal(isFacebookPersonalProfileUrl('https://www.facebook.com/immobilien-example'), false);
});

test('incremental discovery page journal is persisted per source URL and bounded by the crawl page ceiling', () => {
 const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 const migration=readFileSync(new URL('../migrations/052_immogr_incremental_page_progress_and_lead_relevance.sql',import.meta.url),'utf8');
 assert.match(s,/INSERT INTO immogr_discovery_page_progress/);
 assert.match(s,/recordCrawlPageProgress\(seed.url,'queued','seed'/);
 assert.match(s,/recordCrawlPageProgress\(requestedUrl,'retrieved','html'/);
 assert.match(s,/recordCrawlPageProgress\(requestedUrl,'retrieved','sitemap'/);
 assert.match(migration,/PRIMARY KEY \(session_id,source_id,canonical_url\)/);
 assert.match(migration,/CREATE INDEX IF NOT EXISTS immogr_discovery_page_progress_updated_idx/);
});

test('provider lead relevance is checked before persistence and rejected leads stay out of the result list', () => {
 const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 assert.match(s,/pageMentionsSelectedLocality\(String\(source\.title\|\|''\)\+' '\+String\(source\.snippet\|\|''\)\+' '\+String\(source\.url\|\|''\),localityNames\)/);
 assert.match(s,/isFacebookPersonalProfileUrl/);
 assert.match(s,/no_selected_locality_mention/);
 assert.match(s,/facebook_personal_profile/);
});


test('foreground discovery makes one bounded pass and leaves unfinished queues to provider-free continuation',()=>{
 const s=readFileSync(new URL('../server/immogr/index.ts',import.meta.url),'utf8');
 assert.match(s,/One 15-second attempt per source/);
 assert.match(s,/directPollRetryStageDurationMs=0/);
 assert.match(s,/directPollRetryBudgetMs:0/);
 assert.match(s,/directPollRetryPolicy:'provider_free_background_continuation'/);
 assert.doesNotMatch(s,/pollOneSource\(entry,'retry'/);
 assert.match(s,/backgroundCrawlTimer/);
 assert.match(s,/__backgroundResume:true/);
});
