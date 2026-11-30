> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product. This document is part of the current ImmoGR authority set.

# ImmoGR — Architecture

> **Status 2026-11-30 (D-IMMOGR-046/047):** the foreground search for the Tschiertschen objective is the standalone source-first crawler (`server/immogr/source-first.ts`, seeds `config/immogr/tschiertschen-source-seeds.json`, endpoint `POST /api/immogr/source-first-benchmark`). The pipeline, provider-order, 32-source and scheduled-sweep sections below describe the retired legacy engine and the long-term-rental surface (Surface B). They are historical for the foreground search and are not current behaviour unless the Owner revives that surface. See the section "Source-first engine" at the end.

> **Current foreground search contract (2026-11-30):** For the Tschiertschen benchmark, the previous discovery → acquisition → extraction → monthly-rent qualification pipeline is retired and unreachable. The sole foreground search is the standalone registered-source crawler in server/immogr/source-first.ts, driven by config/immogr/tschiertschen-benchmark-targets.json. It does not call providers, the legacy parser/extractor/classifier, source registry, listing database or qualification filters. The shared page-fetcher is used only as bounded public HTTP transport for DNS/SSRF, robots, redirects, timeout and response-size controls. All legacy source, locality, manual-review, run-history, saved-listing, scorecard, LLM-analysis, discovery, search and pilot routes return 410; old background queue continuation and source-registry polling are removed.


## Strict isolation
ImmoGR is a clean implementation. Its business logic, adapters, configuration, persistence, runs, diagnostics, and tests are independent. It must not import or query any ImmoFinder source, module, test fixture, setting, cache, or table. Shared infrastructure is limited to BiForge's generic auth, Express host, PostgreSQL connection pool, logging, and provider transport.

## Namespaces
- UI: src/ImmoGR.tsx, domain contracts in src/immogr/, route /immogr.
- Server: server/immogr/, API /api/immogr/*.
- Config: config/immogr/.
- Data and research: data/immogr/.
- Tests: existing approved category suites, with new ImmoGR-specific assertions and real-page fixtures in a dedicated ImmoGR test directory only when the test map is updated.
- Database: new immogr_* tables and migrations only; never immofinder_*.

## Pipeline boundaries
1. **Discovery:** direct public-source polling, Serper, Gemini Google Search and other configured/approved search methods run independently within the bounded foreground deadline. Merge and deduplicate candidate URLs while preserving method/source provenance. Direct source crawl uses locality-specific seeds first, then regional/search routes, homepage and sitemap. Provider candidates are host/profile safety-gated but do not require locality text in snippets; locality is verified from retrieved page content. Background and scheduled source coverage remain direct-only. A snippet is never listing evidence.
2. **Page acquisition:** fetch the final URL and capture status, headers, content type, redirects, timing, and response metadata. When a locality-specific rental catalogue is fetched, extract same-host individual detail URLs matching the selected locality, enqueue them within the run page budget, and fetch those detail pages. Catalogue pages are never interpreted as listings; if no matching detail links are available, record the catalogue outcome without inventing property facts. Validate DNS targets including reserved IPv6 ranges, apply time/size limits, and honor robots.txt per origin and redirect; fail closed when robots policy cannot be read.
3. **Page representation:** retain separate blocks for page metadata, JSON-LD/structured data, the primary listing, related listings, navigation, footer, and unrelated content.
4. **Source adapters:** source-specific parsers are written from scratch. They normalize the source's listing shape without coupling domain rules to page layout.
5. **Evidence-first extraction:** deterministic extraction first. Every fact carries a quote or structured-data path, URL, page block, method, and timestamp. Conflicting facts are preserved.
6. **Interpretation:** an LLM may classify ambiguous page blocks, explain conflicting evidence, and propose unresolved facts. It cannot invent a fact, create a quote, or override hard gates.
7. **Owner intelligence:** classify private owner, agency, management company, tour operator, intermediary, or unknown. Attribute the contact to a named entity only when page evidence supports the relationship.
8. **Qualification:** one fail-closed five-fact result gate. Owner/contact/seasonal metadata never gates Search Result admission.
9. **Deduplication:** combine canonical URL, source IDs, address/coordinates when public and verified, normalized property name, image hashes where lawful, and owner/contact evidence.
10. **Review and card output:** display verified facts, inferred prospect score, conflicts, unknowns, source freshness, and reviewer status separately.

## Reliability and provider policy
- Search-provider failure must not block direct eligible source feeds or manual source checks.
- Provider budgets are explicit per run; stop before exceeding them.
- Cache only permitted public-page metadata and evidence needed for deduplication/review.
- Use bounded concurrency, per-host delays, retries for transient errors only, and observable run cancellation.
- Sources are represented by technical metadata and evaluated through the same acquisition and quality pipeline.

## Search pipeline
The authenticated search endpoint runs a bounded pipeline: source-scoped URL discovery, internal unverified discovery lead storage, public-page retrieval, redirect and DNS target validation, HTML, JSON-LD, Open Graph, embedded application/json and microdata parsing, deterministic structured-data and multilingual visible-text extraction, optional Gemini interpretation for incomplete or ambiguous pages, evidence validation, qualification, conservative cross-source fingerprint deduplication and persistence. Last successful page checks are timestamped; stale records are rechecked on later searches and only 404/410 responses mark a single-source listing unavailable. 403/429 never prove removal. Provider order is a hard sequential contract: simple/direct source polling first, Serper second only after zero direct candidate URLs, and Google Search via Gemini last only after zero URLs from both earlier stages. No parallel or eager provider calls are allowed. Empty provider outcomes remain visible as a successful empty discovery response so a search run can be recorded; they do not block run diagnostics or erase earlier leads. The deterministic extractor is `server/immogr/deterministic-extractor.ts`; each evidence record stores `structured_data`, `source_adapter`, `deterministic_parser`, or `llm_interpretation` as its method. Search-result publication requires same-page evidence for rental apartment/house, exact locality, 3.5–5.5 rooms, CHF monthly rent <= 2,000 and the fetched specific detail URL. Owner identity/contact/seasonal classification are optional metadata and not gates. Main result cards expose only locality, price, rooms and direct link. Each run writes append-only events to `immogr_events`; an authenticated SSE endpoint streams the event journal to the UI. Provider and page failures remain visible and do not erase already discovered leads.

The current direct discovery traversal allows depth 10 and up to 5,000 fetched pages per selected source, with all selected sources processed independently. The ceiling is a resource-safety guard, not a source-eligibility rule. Provider calls remain user-triggered; no background or scheduled paid searches are enabled.

### Historical material

Only read-only historical reports and diagnostic records from the retired property-search project may remain in the repository. Executable source, configuration, migrations, tests, restore fragments, and automation have been removed. ImmoGR does not read archived material.


## Manual research observations
Manual observations remain available as a separate owner-reviewed workflow. They preserve the source URL, locality, capture time and reviewer provenance, and remain distinct from automated page retrieval records.

### Private local-copy processing (Owner-approved 2026-11-27)

The Owner may save pages or screenshots through ordinary browser functions and process those local copies manually or with local automation. ImmoGR's local import supports user-selected HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON files up to 5 MB: text extraction runs in the browser, the original file is not uploaded, and the Owner reviews/edits the extracted notes before explicit database save. This local workflow processes only files explicitly selected by the Owner. The saved record retains source URL, locality, capture time and structured facts/notes. Verified source homepage links are shown for registry entries where available.

The source registry and personal review endpoints require application authentication; they fail closed when app authentication is disabled. Saved personal research is not exposed through public routes.

### Local structured metadata suggestions

When a user imports local HTML/HTM, ImmoGR reads embedded `application/ld+json` in the browser and suggests only explicit title, property type, price, currency, price period, locality and availability fields. Suggestions are editable and remain user-unverified until reviewed; missing or ambiguous values stay unknown. Malformed JSON-LD is ignored. The original file remains on the user's device.
## Local page inspector
The browser-based inspector remains available for owner-selected local snapshots and uses the same evidence-first domain model. Remote retrieval is handled by the server-side search pipeline described above.


### Source search modes and public access

Every registered source participates in direct discovery whenever the Owner selects its checkbox; no source-mode label or missing adapter may exclude it. The crawler starts from the source homepage and follows publicly linked catalogue, category, search and feed sections and enumerates same-source URLs from public XML sitemaps. Each page is matched independently by selected locality. Feed extraction preserves semantic article/card/post/list-item blocks and returns only the blocks that contain the selected locality, never a mixture of unrelated entries. The Owner controls participation through source checkboxes; the engine does not apply subscription-based source exclusions. Retrieval is limited to public pages and does not bypass authentication, paywalls, CAPTCHA, robots or other technical access controls.

## Tablet UI diagnostics
After a completed page-acquisition run, the browser records a compact structured layout snapshot against that run ID. It includes viewport and visual-viewport dimensions, orientation, device-pixel ratio, zoom, scroll position, overflow, selected search scope, expanded sections, and visible result-card bounds. It deliberately stores structured UI metadata rather than raw DOM/HTML or listing-page text. Authenticated read/write endpoints expose the snapshot for later diagnosis. A normal browser page cannot silently capture its own tab as a screenshot; the snapshot marks image capture as unavailable rather than presenting a test-environment image as a physical-device screenshot.


## Temporary discovery test mode (Owner decision, 2026-11-29)
Direct discovery polls every selected source, follows public links through catalogue/search/category/feed sections (depth 10, up to 5,000 pages per source), and returns pages whose own semantic blocks mention a selected locality. Feed entries are matched independently; unrelated blocks are never combined. Rental/property/offer/price/owner/availability filters are disabled at discovery. Public access, robots, same-source host boundaries and URL safety remain mandatory. Foreground discovery methods are independent and their candidate URLs are merged with provenance; scheduled/background sweeps remain provider-free.


## Audit remediation (2026-11-29)
Unverified source/search-engine URLs and snippet quotes are stored in `immogr_discovery_leads`; the quote is separately recorded in `immogr_discovery_evidence` with `verification_state=unverified`, never as fetched-page evidence. Page-type and selected-locality admission gates reject homepages, login gates, profiles and unrelated pages. Catalogue pages with structured listing data can proceed; JSON-LD and embedded application/json are parsed before deterministic extraction. Direct polling seeds observed locality search URLs (ImmoScout24, RealAdvisor), the Newhome Graubünden rental index and the Graubünden regional index (UrbanHome), and prioritizes rental/search links. Per-source URL queues and visited sets are checkpointed in PostgreSQL and resumed by provider-free background continuation after an Owner-initiated search. Discovery diagnostics and per-source outcomes are saved with the run. Discovery and acquisition share the same absolute five-minute deadline. Robots/403 denials remain enforced.


## Run isolation and bounded crawl queues
Each user search receives a new foreground run UUID and a separate durable session UUID. The acquisition endpoint verifies the run/session binding. Historical discovery rows are never replayed as fresh links. Background ticks continue only the original session and do not invoke providers. A PostgreSQL transaction advisory lock serializes checkpoints under a global 20,000-URL queue cap and a 5,000-URL per-source cap. Seven-day stale sessions are closed without deleting audit data.


## Owner decision D-IMMOGR-040 — discovery performance and retrieval methods (approved 2026-11-30; implementation status not yet verified)
Discovery should prefer verified locality-specific search routes over generic homepages and sitemap indexes. Locality-bearing paths/queries rank ahead of generic crawl URLs, but content matching and the five-fact detail-page gate remain independent. Cold source attempts retain a 15-second default; configured locality seeds may receive up to 30 seconds or two bounded attempts, under the overall deadline, with cancellation and partial-result retention. Worker concurrency scales to selected sources (up to 32 for the registry) with fair scheduling and explicit outcome diagnostics.

For JS-rendered public pages, configured Jina Reader fallback may be used when ordinary retrieval is incomplete, with method provenance and independent evidence checks. It must not bypass robots, authentication, paywalls, CAPTCHA, denials, or technical access controls. Foreground user searches may invoke all configured/approved discovery tools, including direct search, Serper, Google Search grounding via Gemini, and other available integrations; retain leads and provenance and report failures. Paid providers remain cost/quota bounded and provider-free scheduled/background sweeps do not invoke them without separate authorization. No retrieval lead bypasses the strict Search Result admission contract.


## Discovery retrieval changes (D-IMMOGR-040/041)
Direct discovery queues locality-specific seeds ahead of regional, homepage and sitemap fallback. Locality terms in URL paths/queries rank ahead of generic crawl noise. Configured locality seeds receive bounded 30-second attempts; cold sources remain at 15 seconds, and selected-source worker concurrency is capped at 32. Sparse JS shells can invoke Jina Reader only after ordinary public retrieval and robots validation; retrieval-method provenance is journaled. Foreground direct/Serper/Gemini candidate leads are merged with source provenance and locality is validated from fetched pages rather than requiring snippet text. Background and scheduled sweeps remain provider-free. All strict qualification/security gates remain intact.


## Source-first engine (D-IMMOGR-046/047; OBSERVED in code, live behaviour NOT_RUN)
Flow: seed registry → bounded public fetch (shared page fetcher: DNS/SSRF checks, robots.txt, redirects, timeout, response size; Jina disabled) → catalogue expansion to same-host detail links and result pages → card built from the fetched page → duplicate merge by normalized property name with all source URLs kept → post-run comparison with the benchmark manifest.
Observed limits in `source-first.ts`: concurrency at most 8, 650 ms pacing per host, per-page timeout 4–20 s, at most 160 pages per run, HTTPS only, no credentials or ports in URLs, PDF text extraction (at most 40 pages) with an explicit "unsupported" outcome on failure. No provider, Serper, Gemini, legacy parser, classifier or qualification gate is used.
The benchmark comparison runs after the crawl and cannot create cards. Owner/contact/owner-type extraction for Surface A cards is OPEN (the current card type has no such fields).
