> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product. This document is part of the current ImmoGR authority set.

# ImmoGR — Owner Decisions

> **CURRENT OVERRIDE — D-IMMOGR-049:** All earlier decisions below are historical where they conflict with the single product mission: ImmoGR is a direct-to-owner rental prospecting register. It discovers residential units with rental history and identifies owners/landlords and public direct contacts. Historical local accommodation catalogues are primary sources; portals and agencies are supporting clues. There is no two-surface model, no current-listing requirement, and no monthly-rent/room-count gate. See `docs/IMMOGR_MISSION_AND_METHOD.md`.


## D-IMMOGR-001 — Clean replacement, not ImmoFinder repair (2026-11-27)
ImmoFinder is permanently stopped and archived. ImmoGR is a new product with independent source code, engine, configuration, data, search processes, UI, API, and tests. Prior work may be studied only to extract abstract lessons; no legacy code or business logic may be imported, copied, or depended upon.

## D-IMMOGR-002 — Two distinct result categories (2026-11-27)
Direct Rental and Private Owner Prospect have separate mandatory facts, price semantics, and acceptance gates. A seasonal property with unknown long-term price is not a Direct Rental. A prospect score is not a rental offer.

## D-IMMOGR-003 — Preserve legacy archive; no cross-read (2026-11-27)
Keep only historical reports, logs, and diagnostic evidence in Git. Executable source, configuration, migrations, tests, snapshots, and restore fragments are removed. Existing database tables remain untouched and are not accessed by ImmoGR.

## D-IMMOGR-007 — Remove retired executable implementation (2026-11-29)

The Owner directed removal of all retired executable property-search code, UI, configuration, scripts, tests, migrations, and restore artifacts. Only historical reports and diagnostic evidence remain in Git. Existing database tables are left untouched.


## D-IMMOGR-008 — Manual owner signals are not long-term offers (2026-11-27)

A tourism-provider page can be a valuable Private Owner Prospect when it explicitly identifies private/family ownership and provides a property-level contact route. Weekly holiday availability does not prove long-term availability. The Chalet Willi/Arosa page is a manual research example only: it is not a Direct Rental and is not an admitted listing.

## D-IMMOGR-009 — Locality-based target geography (2026-11-27)

The search geography is the exact 44-place list supplied by the owner: 22 important group-1 localities and 22 secondary group-2 localities. Settings may enable group 1, group 2, or both. Every other locality is out of scope. Municipalities are administrative containers and must never be treated as interchangeable with advertised localities or used to broaden a search. Search input, validation, matching, and listing records use the locality name/ID. The prior 100-municipality catalogue and 44-municipality rating workflow are retired.

## D-IMMOGR-014 — Keep official locality names; add postcodes only (2026-11-27)

The Owner confirms that the existing official names for the 44 target localities are sufficient. Do not expand the locality catalogue with spelling aliases, historical names or language variants. A later additive enrichment may add verified official postal codes to the existing locality records without changing names, IDs, group assignments or search geography.

## D-IMMOGR-015 — Chur as a standalone search target (2026-11-27)

Chur is an explicit fourth locality selection, separate from group 1, group 2, and both groups. It is not added to either 22-locality group. The existing 44 owner-defined localities and their group membership remain unchanged; Chur is stored as a standalone locality with target_group 0 and is returned only when groupMode=chur.

## D-IMMOGR-017 — Separate discovery and local research cards (2026-11-27)

Discovery results are rendered as unverified candidate cards and never treated as listings. User-selected local copies may be previewed and saved as human-observed research cards, with an explicit Direct Rental or Private Owner Prospect category. Saved research cards are not admitted listings; qualification requires evidence-backed facts and review.

## D-IMMOGR-018 — Evidence-backed listing extraction from local page copies (2026-11-27)

The Owner wants individual property cards rather than search-result URLs. The first implementation is user-triggered AI analysis of a page copy selected and imported locally. Gemini may split a catalogue into multiple listing candidates, but the server validates every fact against a quotation in submitted text, permits only the original page URL or observed same-source links, and exact-matches localities. Direct Rental and Private Owner Prospect use independent evidence gates. AI suggestions are not saved or admitted automatically. Remote URL Context and browser acquisition are technical retrieval options; extracted candidates remain unverified until evidence validation.


## D-IMMOGR-019 — One unified selector for all 45 target localities (2026-11-29)

The Owner supersedes D-IMMOGR-009 and D-IMMOGR-015 for user-facing selection. Chur is one of the 45 targets, not a separate selection mode. The UI exposes one unified collapsed checkbox list with no group selectors or group labels; the user may select any single locality or any combination. Historical group metadata may remain in the seed catalogue/database for traceability but must not shape user-facing search controls.

## D-IMMOGR-020 — Provider-free operational diagnostics (2026-11-29)

The Owner authorizes repurposing the existing `biforge-control` integration for ImmoGR diagnostics only. The initial implementation is manual-triggered and provider-free, limited to health/build identity, source/config validation, parser/test outcomes, event counters, and sanitized error codes. It must not publish listing contents, personal/contact data, raw page text, secrets, provider queries/results, or encrypted listing snapshots. Scheduled operation and paid Serper/Gemini calls require separate explicit approval, subject to later explicit Owner decisions. Verify app identity and least-privilege permissions before enabling repository writes.


## D-IMMOGR-021 — Final 45-locality scope confirmed (2026-11-29)

The Owner confirms the target scope is exactly 45 localities, with Chur included as one of the 45 in the same unified locality selector. This supersedes any older prose referring to 44 targets plus a separate Chur mode. Keep the existing 45 canonical runtime entries and seed data aligned; do not reopen the count decision.


## D-IMMOGR-022 — Deterministic-first admission and private-owner gates (2026-11-29)

The engine must extract JSON-LD and visible page facts deterministically before invoking a model. Gemini is an optional interpreter for incomplete or ambiguous pages, never the mandatory parser for every listing. Direct Rental qualification requires explicit private-owner evidence and an actionable direct contact route. Private Owner Prospects may include seasonal offers; a three-year lease is a suitability discussion, not an owner commitment or admission prerequisite.

## D-IMMOGR-023 — Expand the active source inventory (2026-11-29)

The active source registry includes all configured sources. Every source selected by the Owner is polled directly; no source-mode category excludes it. Automated retrieval is limited to public pages and does not bypass authentication, subscriptions/paywalls, CAPTCHA, robots or other technical access controls. The Owner controls which sources are selected.

## D-IMMOGR-024 — Capture Android/browser UI layout after search (2026-11-29)

After each completed ImmoGR search, persist a compact structured snapshot of the actual browser viewport and visible result layout, keyed by the search run ID. Capture viewport/orientation/DPR/zoom/scroll, selected filters, expanded sections, visible card labels/URLs and card geometry. Do not store raw DOM/HTML, full listing text or contact data. Do not claim that browser JavaScript captured a physical screenshot: a screenshot requires a separate explicit screen-capture permission or device-provided image.


## D-IMMOGR-025 — Direct-first discovery and partial-result priority (2026-11-29)

The Owner confirms discovery order: direct polling of every selected source first, Serper second, Gemini Google Search last. Any useful candidate URLs found at an earlier stage must be retained and shown immediately as unverified leads; later provider or enrichment failures must not suppress them. During testing, the first success criterion is obtaining any real candidate URLs and recording source/provider outcomes; strict listing qualification remains a separate later stage.


## D-IMMOGR-026 — SUPERSEDED: immutable sequential provider order (2026-11-29)
Historical constraint only. D-IMMOGR-040 supersedes the fallback-only rule; foreground methods may supplement each other and candidates are merged. Access controls and evidence gates remain binding.

## D-IMMOGR-027 — Temporary locality-mention discovery and test defaults (2026-11-29)
Superseded by D-IMMOGR-028. This earlier decision introduced a bounded locality-mention crawl; the current scope expands direct polling to every selected source and preserves locality-matched semantic feed blocks. Historical page/depth limits in this decision are no longer current.


## D-IMMOGR-028 — All selected sources and locality-specific feed blocks (2026-11-29)

The Owner supersedes every older source-eligibility rule, source-mode distinction and smaller discovery cap that conflicts with this decision. Direct discovery must poll every source whose checkbox is selected, beginning from its homepage and traversing publicly linked catalogue, category, search and feed sections and same-source public XML sitemaps. A cleared checkbox excludes that source entirely. The agent must match each page independently by the selected locality; on feeds it must extract only the individual article/card/post/list-item blocks that mention that locality and must never mix text from unrelated feed entries. Discovery has no rental-wording, property-type, offer-segment, price, owner, availability or listing-qualification filters. Results remain unverified leads until later evidence review. Current crawl ceiling is depth 10 and 5,000 fetched pages per selected source, with all selected sources processed even when earlier sources produce many results. Public access, robots, URL safety and technical access controls remain in force; no login, paywall, CAPTCHA or other access-control bypass. The Owner chooses permitted sources through checkboxes. This decision supersedes D-IMMOGR-023 and D-IMMOGR-027 wherever they conflict.


## D-IMMOGR-030 — Historical foreground time budget (superseded 2026-11-30)

This decision originally required a five-minute foreground search with a three-minute first-attempt phase and a two-minute retry phase. Its parallel-all-sources and foreground-retry model is superseded by D-IMMOGR-037. The five-minute value remains a hard ceiling for one foreground HTTP search request; it is not a deadline for durable provider-free background continuation. The sequential direct → Serper → Gemini provider order remains unchanged, and this decision never authorized paid provider calls by itself.

## D-IMMOGR-029 — Newest Owner task supersedes conflicting prior rules (2026-11-29)

A new, specific Owner task immediately supersedes older Owner instructions, project decisions, hard rules and documentation wherever they conflict. Assistants must not preserve stale project rules or ask for redundant confirmation when the new task is explicit. Update AGENTS.md and affected authoritative documentation, implementation, configuration and regression tests in the same delivery where practical; preserve unrelated rules and historical records. This precedence governs project requirements only and does not authorize unlawful collection, access-control circumvention, privacy/security violations, secret exposure, unapproved spending or separately gated production/destructive actions.


## D-IMMOGR-031 — Audit recommendations 1–7 (2026-11-29)
Unverified discovery URLs/snippets are separate from listing rows. Listing admission requires a fetched locality-grounded detail page. Structured JSON-LD and embedded application/json are parsed on catalogue pages. Direct polling seeds observed ImmoScout24 and RealAdvisor locality URLs plus the Newhome Graubünden rental index and UrbanHome Graubünden index, prioritizes rental/search links, and checkpoints per-source queues and resumes active locality scopes on subsequent user searches. The Owner explicitly authorizes provider-free background continuation of queues from user-initiated searches. Background work never invokes Serper/Gemini. Per-source outcomes and diagnostics are stored in run snapshots. The foreground request returns bounded partial results; the durable queue continues separately under D-IMMOGR-037. Robots/403/login/paywall/CAPTCHA remain respected; blocked sources may contribute only search snippets or official public APIs/feeds.


## D-IMMOGR-032 — Scheduled provider-free source coverage for Chur and Tschiertschen (2026-11-30)

The Owner authorizes replacing the KeepAlive's health-only visit with a bounded ImmoGR source-coverage probe every 10–12 minutes. Each tick processes one configured source at a time, round-robin across all 32 sources, for the fixed locality scope Chur and Tschiertschen together and category `both`. Every scheduled tick advances to the next source, so all 32 sources receive a first-pass poll within approximately 5.3–6.4 hours. Unfinished queues continue separately through the existing provider-free continuation worker, which processes one active source at a time. Outcomes and sanitized diagnostics are persisted per source/run so coverage, failures and candidate yield can be compared over time. The sweep is direct/public-page only: no Serper, Gemini, paid provider calls, login, paywall/CAPTCHA/robots bypass, or automated outreach. The existing health ping remains as the KeepAlive mechanism, but it now performs useful source-monitoring work. This decision explicitly authorizes scheduled provider-free polling and supersedes any older prohibition on scheduled ImmoGR activity only within this narrow scope.


## D-IMMOGR-033 — Bound sitemap expansion and isolate the stalled session (2026-11-30)
Sitemap URL expansion is capped at 5,000 queued URLs per source checkpoint, deduplicated by canonical URL in a Set, prioritized toward selected locality names, and yields to the event loop every 250 sitemap entries. The known stalled session 5e19c6d4-4459-4f73-b5c6-6b915fef59dc is deactivated and its persisted queue cleared by migration 051.


## D-IMMOGR-034 — KeepAlive liveness and scheduled source coverage (2026-11-30)
KeepAlive first checks the dedicated public `/health` liveness endpoint, then performs the Chur/Tschiertschen provider-free source probe on its 10–12 minute cadence. Render's platform health-check path should be `/health` (liveness only, not database readiness); it must remain independent of the scheduled crawl so a slow source cannot mask a dead process or cause restarts for transient database readiness failures.


## D-IMMOGR-035 — Incremental page diagnostics and locality-gated provider leads (2026-11-30)
Direct crawl progress is persisted URL-by-URL during the crawl, not only at request completion. Each source seed and fetched page records status, HTTP status, coarse page type, locality-match candidate count, queue counters, and sanitized details. Historical D-IMMOGR-035 locality-snippet gate is superseded by D-IMMOGR-041: foreground provider URLs on registered selected-source hosts may be retained as unverified discovery leads without locality in the title/snippet/URL. Preserve provenance and reject identifiable Facebook personal profiles. Locality is verified after page retrieval; the five-fact Search Result gate remains unchanged. No provider-call authorization is implied by this historical decision.

## D-IMMOGR-036 — Five-condition fail-closed search-result gate (2026-11-30)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this decision governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).

The Owner supersedes the temporary unqualified-lead display rule and all conflicting Direct Rental/Prospect admission rules for the user-facing search-results list. A result is admitted only when its own specific public detail page proves: apartment or house rental; one of exactly 45 owner-defined Graubünden localities; 3.5–5.5 rooms inclusive; CHF monthly rent <= 2,000; and a direct URL to that specific property. All five are mandatory simultaneously; unknown facts fail closed. Discovery leads remain internal only. Private-owner identity, direct-contact route and separate seasonal-prospect classification are not extra search-result gates under this decision. Historical rows are retained but excluded/rejected.


## D-IMMOGR-037 — Foreground response and durable background continuation (2026-11-30)

A user-initiated search must return a bounded foreground response with explicit partial/complete source diagnostics rather than waiting for every deep crawl page or retry. Persisted per-source crawl queues continue in separate provider-free background ticks, with bounded work per tick, checkpointed progress and no duplicate URL processing. Background continuation must never call paid providers, bypass source access controls, or convert unverified leads into Search Results. The old D-IMMOGR-030 parallel first-attempt plus foreground retry budget is superseded. Foreground discovery methods run independently within budget and merge candidates; scheduled/background continuation stays provider-free. Search Results still require the D-IMMOGR-036 five-fact, same-page evidence gate.

## D-IMMOGR-038 — Strict rental search and isolated foreground runs (2026-11-30)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this decision governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).

The Owner supersedes D-IMMOGR-002, D-IMMOGR-022 and any temporary broad TESTING MODE for user-facing search. The search has one category: apartment or house offered for rent. A Search Result requires one exact member of the 45-locality allowlist, 3.5–5.5 rooms inclusive, monthly CHF rent <= 2,000, and a direct URL to the same specific fetched detail page; all five facts require same-page evidence. WG, parking, hotel/hospitality, price-statistics and catalogue pages are not listing details. Locality in a search snippet or URL slug is not sufficient.

Every foreground search receives a fresh immutable run UUID and a separate durable background-session UUID. Historical leads are never loaded as fresh links. Background continuation may resume only its originating session. The global pending queue is capped at 20,000 URLs and 5,000 per source; stale sessions close after seven days without progress. Paid provider calls remain cost/quota bounded and user-initiated; configured methods may be invoked during an Owner-triggered foreground search.


## D-IMMOGR-039 — Locality-search entry points before homepage crawling (2026-11-30)

For each selected source/locality, configured exact routes in `searchUrlTemplatesByLocality` are queued first, followed by reusable `searchUrlTemplates`, and only then the homepage and sitemap indexes. The homepage is a fallback/navigation seed and must not outrank configured search pages. Templates expand from canonical locality IDs/names and are accepted only as credential-free HTTPS URLs on the registered source host. Do not fabricate query parameters or label an unverified route as locality-filtered; sources without verified routes retain homepage/sitemap fallback. Public access, robots, authentication, paywall, CAPTCHA and technical access-control gates remain unchanged. This changes crawl seed order only; it does not alter provider sequence, scheduled sweep scope, or paid-provider authorization.


### D-IMMOGR-039 route inventory addendum

Verified regional/search-page entry points were added for Flatfox, Tutti, Anibis and immobilier.ch. Their search pages expose locality or canton filters; they are regional/category seeds, not proof that the page is pre-filtered to Tschiertschen. Ferienhausmiete has a direct Tschiertschen destination page. The runtime must still apply individual-page locality matching and later listing-detail evidence gates.


D-IMMOGR-039 route inventory addendum: Flatradar's dedicated `/en/search` interface is configured as its search entry point rather than the marketing homepage. The route is a natural-language search UI; no undocumented query-string encoding is assumed.


## D-IMMOGR-040 — Fast locality-first discovery, richer retrieval, and tool coverage (2026-11-30)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this decision governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).

The Owner directs improving discovery so it finds the same publicly accessible, relevant listing pages a human can locate in a browser. This supersedes D-IMMOGR-039's crawl-seed/time-budget implementation details and D-IMMOGR-026's provider-order restriction where conflicting, but does not change the strict Search Result evidence gate in D-IMMOGR-036/038 or any access/safety gate.

- **Verified seeds first:** maintain source-specific, verified public search/category/feed routes and locality-specific route templates for supported targets, starting with Chur and Tschiertschen. Expand canonical locality values safely; do not fabricate routes/query parameters. Queue exact locality routes, then verified reusable/regional search routes, before homepage and sitemap fallbacks. Homepage/sitemap exploration must not starve search seeds.
- **Discovery work priority:** locality-bearing URL path/query, canonical locality ID/name and postcode patterns rank ahead of generic sitemap/homepage/navigation noise. Page content must still be matched independently; URL text alone is not proof for result qualification.
- **Timeout policy:** preserve a 15-second cold-source first-attempt default, with a documented exception for configured locality seed pages: up to 30 seconds for an individual seed attempt or two bounded attempts, subject to the overall search deadline and fair source scheduling. Cancel underlying fetch/body/robots work when an attempt expires. Preserve partial observations.
- **Concurrency/fairness:** source-poll worker concurrency must scale to the selected-source count (target up to 32 workers for the 32-source registry), so all selected sources receive an initial attempt promptly. Keep explicit global deadlines, queue caps, checkpointing and per-source outcome ledgers; concurrency must not become unbounded.
- **Retrieval fallback:** for permitted public pages whose ordinary HTTP response is materially incomplete because content is client-rendered, use the configured Jina Reader public-rendered-text fallback where eligible. Record which retrieval method supplied the page. Reader fallback is not a means to evade robots, login, paywalls, CAPTCHA, 403/429, other access controls, or source restrictions; do not send credentials/private data. Treat its output as retrieval evidence with provenance and independently verify page facts.
- **Search-tool coverage:** foreground user-initiated discovery may use all configured and available discovery methods (direct/source search, Serper, Google search grounding through Gemini, and other approved search/AI/script integrations) rather than excluding a method solely by an artificial mode label. Orchestrate them to maximize useful public URLs, retain/deduplicate leads with provenance, and record per-method outcomes. Paid providers remain bounded by configured quotas/cost ceilings and must not be invoked by provider-free scheduled/background source sweeps unless separately authorized. No provider result alone qualifies a Search Result.
- **Registry maintenance:** locality routes are added only after they are verified as public source entry points; record locality coverage and route type (exact-locality vs regional/category) and test URL expansion/host validation. The initial coverage targets include Chur and Tschiertschen, with templates reusable for other canonical localities.

Acceptance: tests demonstrate seed-before-homepage queue ordering, locality URL priority, seed timeout handling and cancellation, worker concurrency/fairness, Jina eligibility and access-control rejection, provider-method coverage/provenance, and the unchanged five-fact fail-closed listing gate. Until code/tests/live evidence are delivered, this is an approved requirement, not a claim of implementation.


## D-IMMOGR-041 — Discovery implementation and removal of fallback blockers (2026-11-30)
The D-IMMOGR-040 runtime changes are committed: locality seeds are prioritized over regional/homepage/sitemap entries; templates support locality name, slug and canonical ID; seed timeout exception is 30 seconds; direct workers scale to 32; sparse JS shells may use eligible Jina Reader with retrieval-method diagnostics; direct, Serper and Gemini foreground candidate sources are additive. Provider snippet/URL locality is no longer a rejection rule for source-scoped leads—the fetched page must independently establish locality. No access-control, security or five-fact listing gate is relaxed. CI/live verification remains pending.


## D-IMMOGR-042 — Expand verified locality seed coverage (2026-11-30)
Verified public locality routes added for Flatli and Lookmove (Chur); a regional rental route is added for each; WGZimmer Chur and e-domizil Tschiertschen are configured as discovery seeds. Category scope remains downstream: WGZimmer and holiday-rental destination pages are discovery-only and cannot pass the Search Result classifier. Seed coverage for the remaining registry sources remains open; do not invent route formats.

## D-IMMOGR-043 — Empty-result postmortem and recovery (2026-11-30)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this decision governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).
Production run evidence showed discovery was not empty: 58 candidate URLs were queued and attempted; 24 pages retrieved; 34 failed; 24 retrieved pages parsed into 10 catalog pages, 7 other pages, 5 login gates and 2 homepages; all 10 catalogs came from RealAdvisor and yielded zero detail links because its `/de/mieten/wohnung/<listing-slug>` route was not recognized. The provider returned noisy non-rental URLs, and Gemini was exhausted by quota; Serper supplied candidates. Several portals denied/blocked public retrieval (403 or robots-denied/unavailable). The run therefore had zero verified detail pages and zero qualified listings.

Recovery implementation: restrict automated long-term rental discovery to eligible rental/marketplace/property sources; exclude holiday/tourism/social/room-share sources from this pipeline; filter clearly non-rental provider hits; issue locality/postcode + explicit rental-intent Serper queries; recognize RealAdvisor individual listing URLs and expand locality catalog links; recognize Tschiertschen-Praden as a locality alias; deduplicate direct crawl results correctly. For sparse targets, search nearby owner-defined GR localities in lower-priority fallback queries after exact primary locality queries, and visibly label qualified fallback cards, and retain the exact five-fact/CHF/month/room gate. This is a coverage improvement, not a guarantee that live inventory exists. Production build and next live search must verify the changes before claiming success.


## D-IMMOGR-044 — Tschiertschen 28-object from-source discovery benchmark (2026-11-30)

The Owner's current acceptance target is to make ImmoGR independently rediscover the 28 accommodation objects documented in `data/tschiertschen_rentals.md`, using the research method described in `data/prompt_rentals.md`. The benchmark file is evaluation material only: production code, runtime configuration, search prompts and result stores MUST NOT preload its object names, URLs, addresses, prices or owner details as search results. Every match must be reached through a fresh public-source discovery path and recorded with the actual retrieved URL and method provenance.

This supersedes D-IMMOGR-043's holiday/tourism-source exclusion for the Tschiertschen objective. Holiday-rental, tourism-directory, private accommodation-site, municipal public-record and public-document-archive sources are eligible for **unverified discovery leads**. Nightly, weekly, seasonal, hotel and historical accommodation references may be retained as research leads; none is thereby asserted available for long-term rent. The five-fact Search Result admission gate in D-IMMOGR-036/038 remains unchanged. Discovery leads and qualified long-term listings remain separate.

The initial public catalogue is Chur Tourismus at `https://shop.churtourismus.ch/Tschiertschen/ukv`; individual `/Tschiertschen/ukv/house/<id>` pages are detail candidates, while the catalogue itself is never a listing. Public owner sites and public municipal/archive sources are starting points, not preloaded objects. All retrieval remains public-only and robots/access-control compliant; no login, CAPTCHA, paywall or contact automation. Paid provider calls remain limited to Owner-initiated foreground searches and existing quota/cost bounds.

Acceptance is measured against the 28 benchmark identities by fresh discovery provenance, not by copying the reference file into runtime state. Report discovered/missing identities separately from long-term availability, price/room qualification and historical-only records. No benchmark-completion claim is permitted until a post-deployment run on the exact deployed commit independently rediscovers the objects.

## D-IMMOGR-045 — Source-first retrieval reset for the Tschiertschen benchmark (2026-11-30)

**Owner decision:** Stop iterating on the old single-stage pipeline as the sole benchmark search path. Establish a separate source-first retrieval pass driven by the 28-object reference register.

**Evidence prompting the reset:** The benchmark consists largely of holiday accommodation with nightly, weekly, seasonal or on-request pricing and frequently unknown room counts. The previous acceptance contract and saved-listings query required monthly CHF rent and 3.5–5.5 rooms. A read-only snapshot of the latest recorded run showed 119 discovered URLs, 88 fetched pages, 33 detail pages, 33 extracted candidates and zero qualified listings; all 33 candidate rows had unknown price period and no monthly rent. This is historical diagnostic evidence, not proof about a later deployment.

**Implementation:**
- Add a source-only manifest with 28 target references and 48 source-page URLs.
- Fetch those public URLs live through the bounded public page fetcher; do not insert expected benchmark facts into result tables.
- Expose per-URL retrieval status, actual page title, locality mention, excerpt and deterministic extraction observations through an owner-authenticated, provider-free endpoint and UI action.
- Keep long-term rental qualification as a separate later stage. Unknown monthly price or room count must not hide discovery observations.
- Explicitly report PDFs as unsupported until a bounded PDF text extraction path exists.

**Supersedes for the Tschiertschen benchmark:** the assumption that broad provider discovery plus strict monthly-rent qualification is the only route to a visible result. The existing strict qualification rules remain valid only for the long-term rental category.

> **Correction (D-IMMOGR-047):** "driven by the 28-object reference register" is superseded. The crawl input is the independent seed registry `config/immogr/tschiertschen-source-seeds.json`; the 28-object manifest is used after the crawl for comparison only (D-IMMOGR-044).

## D-IMMOGR-046 — Retire the old foreground engine; source-first becomes the only search (2026-11-30)

**Owner decision:** The previous change that merely added a second source-first button was insufficient. The old engine must not remain the primary search path or run in the background.

**Implementation:** The main UI now invokes only the registered-source endpoint. The crawler is independent of the legacy parser, deterministic extractor, page classifier, locality admission rules, providers and qualification gates. It uses only the 28-object benchmark source manifest, fetches each public URL live, expands catalogue pagination/detail links, and builds cards from actual fetched page titles/content. Unknown price/rooms do not reject a fetched detail page. All legacy source, locality, manual-review, run-history, saved-listing, scorecard, LLM-analysis, discovery, search, pilot and source-registry endpoints return 410, and the old background queue and source-registry polling worker are removed.

**Safety boundary:** The shared page-fetcher remains only as bounded public HTTP transport for DNS/SSRF, robots, redirect, timeout and response-size checks; Jina is disabled. No login, paywall, CAPTCHA or access-control bypass is allowed.

**Acceptance:** The foreground UI must not call /api/immogr/discovery or /api/immogr/search. A visible source card must be based on a page fetched in that run, never on a benchmark label. The live per-URL report, not CI alone, determines how many benchmark objects are actually found.

> **Correction (D-IMMOGR-047):** "uses only the 28-object benchmark source manifest" is inaccurate against the code (`server/immogr/index.ts` loads `tschiertschen-source-seeds.json`; benchmark titles/URLs are loaded for evaluation only). PDF sources are text-extracted with a bounded extractor; unreadable PDFs are reported as unsupported.

## D-IMMOGR-048 — Cumulative source-first catalogue and resumable search (2026-12-01)

**Owner decision:** A new search for the same locality continues the prior public-source crawl instead of restarting from the original seeds. Previously fetched cards remain visible as saved discoveries; new cards merge by canonical detail URL and retain first-seen, last-seen, source URL and run provenance. Visited seed URLs are skipped for seven days, pending URLs resume first, and seed pages refresh after seven days. Each run remains separately archived. Persist locality state and immutable run history on the non-deploying GitHub `immogr-data` branch so search archival cannot trigger a Render deployment. No provider credits or paid plans are authorized. This supersedes the D-IMMOGR-046/047 current-run-only foreground display restriction; public access, robots, SSRF and benchmark integrity remain unchanged.

## D-IMMOGR-047 — Product purpose, two result surfaces and benchmark integrity (2026-11-30)

**Owner statement.** The 28 objects in `data/tschiertschen_rentals.md` are the original target list of valuable results. The Owner's goal is to persuade owners who rent accommodation short-term to offer it on long-term leases. This clarifies D-IMMOGR-002, D-IMMOGR-008, D-IMMOGR-044 and D-IMMOGR-045; it does not change any access, security or evidence boundary.

**1. Two result surfaces.**
- **Surface A — Owner Prospects (primary; active for the Tschiertschen objective).** A card is built from a public accommodation detail page fetched during the current run: holiday home or apartment, chalet, Maiensäss, private accommodation site, tourism-directory card, or an entry extracted from a public brochure/municipal document. Nightly, weekly, seasonal or on-request pricing is expected. Unknown price, price period, rooms, availability or rental term are displayed as unknown and never suppress a card. Hotels/commercial resorts and historical-only references are kept but labelled as such. This is the surface formerly called Private Owner Prospect.
- **Surface B — Long-term rentals.** Apartment or house for rent, one of the 45 localities, 3.5–5.5 rooms, CHF monthly rent <= 2,000, direct detail URL, same-page evidence (D-IMMOGR-036/038), unchanged. Separate list; never mixed with Surface A. This is the surface formerly called Direct Rental. The D-IMMOGR-022 private-owner gate remains retired.

**2. Storing public information.** The Owner confirms that information found on public pages may be stored in the database and in the repository, including owner names, phone numbers and e-mail addresses published on those pages. Conditions: public pages only; no login, paywall, CAPTCHA, robots or other access-control bypass; no secrets or credentials; every stored item keeps its source URL and fetch time. Automated outreach or contact remains prohibited. Older text that limits personal contact data applies to Surface B cards and to `biforge-control` diagnostics (D-IMMOGR-020, unchanged); for Surface A, publicly published owner/contact data is a purpose-bound field.

**3. Benchmark integrity.**
- The benchmark is evaluation material only (D-IMMOGR-044). Runtime input is the seed registry; benchmark labels never become card titles.
- A seed that is a benchmark object's own page (owner sites amantes.ch, aux-losanges.ch, ferienwohnung-tschiertschen.ch, enderdorf55.ch, xn--gdahof-3ya.ch, and the Expydoc brochure) may stay as a retrieval seed only when labelled `origin: benchmark_derived`. These supersede the blanket "never inject benchmark targets into crawl seeds" wording of the acceptance criteria only to that extent.
- Per-identity report categories: (a) found from independent seeds, (b) found only from benchmark-derived seeds, (c) not found, (d) historical-only (#7, #10, #19), (e) commercial/hotel (#17). Only (a) supports the claim that ImmoGR independently rediscovers an object. Report each of the 28 identities, never only a total.
- Live objects found outside the 28 (the seed registry describes the Chur Tourismus search list as 33 entries) go to a manual review list. The Owner decides whether to add them to the benchmark; they are not errors.
- Fields the reference file marks as unknown (rooms, capacity, price) may be enriched from fetched public pages. Enrichment never changes the list of 28 identities.

**4. Scope of older decisions.** D-IMMOGR-036/038 (five-fact gate), D-IMMOGR-040/041/043 (multi-provider discovery, 32-source registry, `config/immogr/sources.json`) and D-IMMOGR-037 (legacy queue continuation) apply to Surface B and the retired legacy engine. They do not govern the source-first search. D-IMMOGR-046 remains in force: legacy endpoints return 410, providers and Jina are not used in the source-first path.

**5. Status.** This decision is documentation only. OPEN and NOT_RUN: seed `origin` labels; per-identity report categories; owner/contact/owner-type fields on Surface A cards (the current `SourceCard` has none); reference-data enrichment; second-locality generalization check; a live run on the exact deployed commit under the AGENTS.md G5 recency gate. No benchmark-completion claim is permitted before that run.


## D-IMMOGR-049 — Single direct-to-owner rental prospecting mission (2026-12-01)

**Owner directive. This decision supersedes every earlier ImmoGR product-purpose, result-surface, source-priority, qualification, benchmark, and search-method decision wherever they conflict.**

ImmoGR's sole purpose is to discover independent self-contained residential properties that have been offered or used for rent in the selected locality during the research period, especially tourist, holiday, weekly, seasonal, and short-stay accommodation. It must then identify the owner/landlord role and publicly available direct contact routes so the user can personally propose long-term rental.

The deliverable is a deduplicated Potential Landlord Register: one record per independent residential unit, its rental history/episodes, owner/landlord attribution and confidence, direct public contacts, intermediary contacts separately labelled, evidence, bounded current public marketing status, and outreach-priority hypothesis.

**Binding source priority:** (1) historic local accommodation brochures/directories and tourist-office archives; (2) municipal/public PDFs, old local publications, local classified/newspaper archives, Wayback snapshots; (3) direct owner websites and property-specific public documents; (4) municipal/address evidence and local organisations; (5) current tourism/accommodation directories; (6) portals, aggregators, agencies and management companies as supporting clues only. Historical catalogues must be completely enumerated page-by-page and entry-by-entry. A 30-entry brochure is 30 property candidates, not one source result.

**Admission semantics:** current advertisement, availability, price, price period, monthly rent, room count, capacity, owner identity, direct contact, and live page status are not admission gates. Historical-only properties within the requested period remain valid prospects. Missing facts stay unknown. Exclude hotel rooms, beds, hostels, and commercial accommodation inventory as a whole; include independent self-contained apartments/houses even when a commercial operator markets them.

**Entity semantics:** Property, RentalOffer, SourceRecord, Person/Organisation, PropertyRole, ContactPoint, Evidence, and ProspectAssessment are separate. Separate apartments in one building remain separate properties. Owner, landlord, host, manager, agency, platform, and tourism-office roles must never be conflated.

**Search independence:** Do not use existing property lists, benchmark manifests, property names, URLs, addresses, or contact values in `data/` as seeds, hints, enrichment, validation, or discovery inputs. Start from locality and independently discovered source families. Any post-hoc comparison requires explicit Owner authorization after the result set is frozen and must not alter discoveries.

**Prohibited drift:** no portal-first/aggregator-first strategy; no agency inventory as a substitute for owner research; no current-listing-only result contract; no former Surface A/Surface B split; no former five-fact CHF/month/3.5–5.5 room gate; no automatic exclusion for unknown owner/contact; no automated outreach.

**Research period:** default 20 years; for Tschiertschen use 2006–2026 unless changed by the Owner. Older evidence may support identity/address continuity but must be labelled pre-period.

**Safety:** lawful public sources only; respect robots, authentication, paywalls, CAPTCHA, technical access controls, privacy, and retention rules. No sensitive-data inference or automated contact.

This is a product and methodology decision, not proof of implementation. Existing crawler, endpoint, database, UI, and tests must be independently assessed against the mission; gaps must be reported as NOT_IMPLEMENTED or PARTIAL.
