# BiForge — Changelog

Entries are ordered newest first by patch sequence. Every work item uses the same compact two-sentence card format.

## P130.10d — Homegate list expansion + SERP rooms + unavailable title

Chur run 6b3eeecb kept=0. Homegate trefferliste expanded to 0 detail URLs. iCasa dropped rooms_unknown after LLM timeout.

## P130.10c — isPortalDetailUrl: only reject category paths that end at category

emergency category guard rejected real detail URLs like \/rent/flat/offer-77 (no 5+ digit id), so the Swiss-portal discovery test… reject only paths that *end* at \/mieten|rent/.../wohnung|flat; keep offer-id / numeric / longer slug segments.

## P130.10b — Align tests with P130.8–P130.10 product defaults

Core CI test:core failed (7): rent cap 3500 vs test 2000; portalQueries room phrases; leanCfg inherited maxCandidatesPerQuery=8; agents… MAINTENANCE.

## P130.10a — Restore pipeline + fix undefined text in geo prefilter

Core CI typecheck/build failed after P130.10: text not in scope in post-extraction loop; pipeline was left as placeholder… restore pipeline from 638c071, use pages[i].text for geo prefilter; remove forbidden apply-p130* scripts.

## P130.10 — Homegate list→detail expansion, price main-rent preference, challenge Jina

Chur run 852a2499 kept 0: Homegate trefferliste tagged expandableIndex but never expanded (flag dropped before processItems); Flatfox Adlerweg… expand Homegate/ImmoScout index pages into up to 6 detail URLs; priceVerdict only suspects when pick cannot choose (prefer…

## P130.9 — Homegate list expansion, geo canton reject, municipality from URL

site:homegate.ch SERP only returns trefferliste (0 detail candidates); Anibis Bern/Obwalden accepted for Chur; immobilier /chur/ URL lost municipality… keep Homegate/ImmoScout trefferliste and expand to /mieten/{id}; OUTSIDE covers other cantons; municipality fallback from URL path.

## P130.8 — Seeker false positive, rent cap, portal detail queries

Chur run kept 0: FB offer "… zu vermieten" classified seeker_post; maxMonthlyRentChf=2000 hid typical Chur 3.5+ rents; site… BUGFIX.

## P130.7 — Homegate detail titles + FR pièces rooms fallback

Homegate SERP titles "Wohnung mieten in X" were rejected as list pages, so real detail ads never entered… BUGFIX.

## P130.6 — ImmoFinder: stop garbage cards (rooms=0 / empty SERP)

Landquart run kept an immobilier index page ("Aucun appartement…") as a card with rooms 0 / price n/a… BUGFIX.

## P130.5a — Core CI repair after workflow cleanup

Core CI failed in three suites: two tests still read project-user-value.yml, which the owner removed, and the P130.5… BUGFIX; no product behaviour change.

## P130.5 — Live GitHub App diagnosis and self-reporting health

after the App permissions were changed the health run stayed red, because it judged the GitHub App from… The archive contains no further detail for this entry.

## P130.4a — Health check fixes from the first production run

the first run could not compare the 7-character deployed commit, mislabelled a failed Render log collection as "not… BUGFIX; no search or publisher change.

## P130.4 — ImmoFinder daily GitHub + Render health check

CI, deploy state, Render runtime errors and GitHub publisher failures (HTTP 403/422) had to be inspected by hand. daily and manual workflow immofinder-health.yml runs scripts/immofinder-health-check.mjs: main CI, poller, /health + /ready, deployed commit vs main, archive…

## P130.2 — Ensure platform diagnostics run immediately after collector updates

AUTOMATIC HANDOFF: run the ImmoFinder diagnostics workflow on pushes to main that modify the workflow or platform-log collector… The archive contains no further detail for this entry.

## P130.1 — Collect Render and GitHub runtime diagnostics

CI FOLLOW-UP: correct the scripts-integrity allowlist syntax and synchronize the deterministic repair-rule stamp and seen-cache regression contract to… ARCHIVE PREFLIGHT: permit only the generated data/immofinder/diagnostics/ archive path, fixing the repository preflight regression.

## P130.0 — Durable automatic ImmoFinder diagnostics handoff

ROOT CAUSES: the process trace capture was never installed in the server entry point; the internal scheduled-run path… DURABLE HANDOFF: persist every completed manual and scheduled search report in PostgreSQL; expose a read-only endpoint protected by…

## P129.53.10 — Bound migration startup and improve discovery coverage

STARTUP SAFETY: add bounded PostgreSQL migration-lock acquisition, statement/lock/query timeouts and phase-specific logs so Render startup cannot wait silently… DISCOVERY: make the per-query detail-page cap configurable (default 4, bounded 1–6) so stronger results lower in SERP can…

## P129.53.9 — Make run locking atomic and expose zero-hit portal queries

RUN SAFETY: serialize run starts across application instances with a PostgreSQL advisory transaction lock. The active-run lock now lasts 50 minutes, beyond the 45-minute server… Change: OBSERVABILITY: per-portal source stats now include…

## P129.53.8 — Harden page fetching without losing valid portal redirects

validate every direct fetch target and every redirect hop against the public-address guard; do not follow redirects to… PERFORMANCE: stream only the configured response prefix and cancel oversized bodies instead of downloading the entire page before…

## P129.53.7 — Trust publication dates and preserve non-numeric portal redirects

BUGFIX: do not treat dateModified, article:modified_time, og:updated_time, Aktualisiert am, availability dates or arbitrary dates elsewhere on a page… These values…

## P129.53.6 — Remove inert search controls and align run status

UX / CONFIG: remove the obsolete freshness and fallback controls. Discovery intentionally runs without Google date filters; saved legacy values are ignored.

## P129.53.5 — Attribute portal SERP results by source

BUGFIX / OBSERVABILITY: Google site: queries are now attributed to their configured portal ID instead of being merged… Per-portal candidate…

## P129.53.4 — Pass the portal allowlist through the final discovery gate

BUGFIX: both dry-run and live discovery now pass ctxFromConfig(cfg) into final record sanitation. Non-standard Flatfox / Swiss-portal detail URLs are no longer rejected because the…

## P129.53.3 — Restore legitimate ImmoFinder leads through every gate

BUGFIX: repair the empty URL-regex alternative that classified every URL as a search/list page. The archive contains no further detail for this entry.

## P129.53 — CI metadata and complete seen-cache purge

BUGFIX: sync nested package-lock patch metadata; add migration 027 to truncate every legacy immofinder_seen row; bump search-rule cache… Listing deletion behavior unchanged.

## P129.52 — ImmoFinder candidate loss and fetch recovery

BUGFIX: process SERPs query-by-query; cover all four selected communes; search portal inventory without qdr date cutoff; accept optional… The archive contains no further detail for this entry.

## P129.51 — ImmoFinder search precision and discovery breadth

Broadened commune/portal queries and default freshness to one month; snippets, failed fetches, short pages and redirects are rejected… The archive contains no further detail for this entry.

## P129.50 — ImmoFinder encrypted database snapshots and seasonal rentals

Fixed the P129.49 CI regression (known out of scope); every completed manual/scheduled search now commits the complete listings… Restored…

## P129.49 — ImmoFinder direct-page verification

Search snippets no longer qualify as proof of a listing. Cards require fetched detail-page evidence from the same final URL and one unambiguous matching price…

## P129.48 — ImmoFinder search defaults and CI contract

Reset defaults now use all 13 Swiss portal queries plus private search, a 3-hour / 12-commune carousel, four… The archive contains no further detail for this entry.

## P129.47 — ImmoFinder database repair loop

All Logs now includes a complete saved-listing JSONL snapshot; authenticated snapshot, preview and idempotent apply APIs let the… The archive contains no further detail for this entry.

## P129.46 — ImmoFinder: stop mixing fields from different listings

upsert merged by fuzzy canonical_key (title+municipality) and never updated listing_url, so description/price/contacts from ad B attached to URL… USER_VALUE / BUGFIX.

## P129.45a — CI: sync package-lock patch with package.json

Hosted test:core failed: lock.patch was still 129.44 while package.json patch was 129.45. Sync lock patch fields; version:sync now writes both version and patch.

## P129.45 — ImmoFinder cards: verified fields only, no source dumps

Cards on screen, email, Telegram and Drive showed duplicated search snippets under “Source text” and garbage about lines… User-facing card is now headline + optional clean about + link + published only; raw evidence stays in…

## P129.44 — ImmoFinder spend control and lean defaults

17 hourly runs in ~11h found 21 new listings while spending ~30 discovery queries, up to 35 contact… Defaults now 6h cadence, 8 communes, 2 private templates, 40 AI pages, 6 contact searches, no recheck contact…

## P129.43a — CI TypeScript fix and install reliability

Fix both invalid geo-helper calls (restore the required 3-argument contract and require a matched commune); add regression coverage. CI: npm retry/cache/timing; bounded install and timed…

## P129.43 — ImmoFinder reset defaults, CI and discovery precision

Added persisted Reset to defaults (4 communes; search/Tutti/Flatfox/Homegate); tightened long-term rental queries and no-fresh-link fallback; fixed evidence excerpt/footer… The archive contains no further detail for this entry.

## P129.42 — ImmoFinder P0 discovery + diagnostics

Weekly Serper freshness (tbs=qdr:w) with unfiltered fallback; private queries now include current move-in language and avoid the generic… Process search results every five queries; do not persist insufficient-evidence rejects in immofinder_seen; soft seen TTL is 6h.

## P129.41a — CI/Render green: legacy priority wave types

Fix TS2367/TS2345/TS2322 in server/immofinderRoutes.ts: legacy priority only via string cast, normalized to carousel; deliverWave accepts the pipeline wave… The archive contains no further detail for this entry.

## P129.41 — CI waveMode types; product modes carousel|full only

Fix TS2367 carousel comparison inside extended/full-only branch. The archive contains no further detail for this entry.

## P129.40 — User-facing waves: Carousel vs Full only

Email/Telegram subjects no longer say "Priority (first 10 min)" / "Extended". Labels: Carousel (scheduled/hourly commune slice) and Full search (all selected communes from settings).

## P129.39 — UI: remove offer-type tabs; Serper 400 diagnostics

Remove Direct offers / Holiday owners (and All) chips; toolbar is Hidden / Recheck filters / Recheck list. USER_VALUE / BUGFIX.

## P129.38 — CI: formatHideLog import; discovery order test; TECHNICAL_REPORT 129.27–129.38

Import formatHideLog in pipeline (typecheck/build/Render). BUGFIX + DOCS.

## P129.37 — Product precision gate + quality diagnostics

Hide unavailable (DE/EN Flatfox), for_sale even with rent collage, weak Facebook photo.php, stricter rooms/municipality conflicts. Broader platform/junk contacts (betterhomes, be-homes, einwohnerkontrolle, *.ai business…).

## P129.36 — No duplicate Source text in cards / Drive exports

immoEvidenceBlock omits source text when it is the same (or near-duplicate) of the card about line. Real evidence_screenshot_url still appears as Source capture.

## P129.32 — Fix missing evidence-first imports in pipeline

immofinderPipeline.ts now imports buildEvidenceText, credibilityRejectReason, priceFromEvidence, isPlatformOrJunkContact, EvidenceKind (runtime/TS break from 129.30 body without imports). BUGFIX CI/Render.

## P129.30 — ImmoFinder evidence-first credibility gate

English section ImmoFinder search result quality (evidence-first product contract). The archive contains no further detail for this entry.

## P129.28a — CI: English Delete label; no Status in email text contract

lint:copy forbids Cyrillic in src — button/confirm use English "Delete". BUGFIX CI only.

## P129.28 — Delete button on cards; remove letter and status UI

Red Удалить on each card (right, opposite Open post/listing) hard-deletes the row from immofinder_listings. USER_VALUE + BUGFIX layout.

## P129.26 — Persist listing publish date on update; use LLM date quote

upsert on existing canonical_key never wrote raw.listed_at (only touch URLs/contacts), so dates found on a later pass were… merge raw (listed_at, price) on upsert update; pass listed_at_quote into parseListedAt; prompt explicitly for publication date phrases.

## P129.25 — Hide unavailable listings; CI for published-only dates

Detect portal offline phrases ("nicht verfügbar" / "no longer available") at ingest and on Recheck list; hide with… BUGFIX; live recheck quality still depends on portals returning HTML (Facebook often blocked).

## P129.24 — Source publish date on cards; stronger date parse

Cards, Sheet/Doc, email/Telegram show only the source publication date (published dd.mm.yyyy); search/discovery time is no longer rendered. BUGFIX + USER_VALUE; live portal recheck quality NOT_RUN until deploy + Recheck list.

## P129.23a — Recheck CI repair and diagnostics integration

Export detailed publication-date parsing and privacy-filtered date snippets; add recheck contracts to the existing agents category suite. BUGFIX; live listing quality NOT_RUN.

## P129.23 — Show menu current/hidden/all; publication date on cards

Show menu on the ImmoFinder screen has three items: current (default, hidden rows excluded), hidden, all (GET /api/immofinder/listings?scope=all)… Cards (screen, Drive Sheet/Doc, email/Telegram) show "published dd.mm.yyyy" before "found" when the page states it; pageMeta reads meta/JSON-LD…

## P129.22 — Recheck 500 fix (price in raw); lint:copy

recheckStored no longer SELECTs missing rent_monthly_chf/pricing_unit columns; updates raw.price instead. Recheck API returns the real error detail on failure.

## P129.21 — Recheck status + Hidden in Show filter; CI P128.8

Recheck list shows live status (Rechecking… / Done: checked N, hid M, price fixed K). The archive contains no further detail for this entry.

## P129.20 — Recheck list; safer price years; hide junk on recheck

Single Recheck list button replaces Find contacts / Clean up / Delete all & reset. POST /api/immofinder/recheck re-applies current filters on saved rows (list/seeker/geo/agency/rooms) and re-parses prices from stored text without external LLM/search.

## P129.17 — Carousel commune names in step title

ProgressEvent.communes carried through saveProgress into the live UI. Step title becomes Step 2 of 3 · Searching the web by commune: Praden, Tschiertschen for the active…

## P129.16 — Group chips, carousel commune title, stronger price parse

Typecheck: municipalityGroups on Settings client type S. Group checkboxes rewrite communes and dim chips outside the selected group(s).

## P129.15 — Groups, per-source toggles, two search buttons, finish-all

CI: checkDrive again reports missing in the folder: … ImmoFinder drafts when Doc is absent (P128.6). Municipality groups: two fixed sets of 22 (Group 1 Rhine/Chur, Group 2 Prättigau/Surselva/south); Settings checkboxes control which groups…

## P129.14 — Drive status "exported" when Sheet+Doc both OK

exportDrive: clean dual write returns status exported (not exported (sheet: updated; doc: updated)); notes only for missing file… The archive contains no further detail for this entry.

## P129.13 — Carousel: no query-count budget; Serper time pacing

Carousel runs every private + portal template for its commune slice (finishAll); no maxQueries=12 cap. Wave deadline for carousel = full runMaxDurationMs (not 10 min priority cap).

## P129.12 — Drive: update Sheet even if Doc is missing

exportDrive no longer fails closed when only one of Sheet/Doc is in the folder: writes the file that… checkDrive returns partial when only Sheet or only Doc is found.

## P129.11 — P128.3 FB snippet needs monthly price under requirePrice

agents-contract P128.3: Facebook marketplace fixture snippet includes CHF monthly rent so requirePrice (config.quality) keeps it alongside the owner… The archive contains no further detail for this entry.

## P129.10 — CI green + Serper HTTP 400

Serper: clamp num to 1..10 (API returns 400 above 10); skip empty queries; resultsPerQuery back to 10. The archive contains no further detail for this entry.

## P129.9 — Swiss portals (private + price only) + Sources cleanup

Sources: Homegate, ImmoScout24, Flatfox, Newhome, Tutti, Anibis, Petitesannonces, Immobilier, Acheter-Louer, Immostreet, Home, iCasa, Urbanhome via site: discovery (portalQueries). Quality: requirePrice + rejectNonMonthly default on; looksLikeAgencyListing drops AG/GmbH/Makler unless "von privat".

## P129.8 — Quality search: price parse, Nachmieter, discovery

parsePrice: normalize curly quotes (1’570) and thin spaces; detect month from inkl. NK / per month / wider context window.

## P129.7 — Drive Sheet/Doc match the screen; no letters in exports

Sheet and Doc now show the same card as the app (src/immoCard.ts): headline, text, link + list warning… Doc no longer contains letter drafts; screen no longer has "Read the German letter" (Copy German letter stays).

## P129.6 — Conservative junk rejects only

Hard-drop non-specific Facebook (_join_, group root); keep /posts/ and marketplace. Reject realadvisor average/list URLs and «mittlere Mietpreis» titles.

## P129.5 — Internal schedule off under node:test

Skip in-process ImmoFinder hourly timer when NODE_TEST_CONTEXT / NODE_ENV=test / IMMOFINDER_DISABLE_INTERNAL_SCHEDULE=1 (fixes agents-contract 60s timeout). The archive contains no further detail for this entry.

## P129.4 — Built-in hourly ImmoFinder schedule

Default schedule: every 1 hour (not manual). In-process tick every ~10 min starts carousel when due — no external cron required.

## P129.3 — Price period always explicit on cards

formatPriceLine / UI: CHF amount + per night|week|month|season; never show night rate as bare monthly. Quote without period word gets (per …) or (period unclear).

## P129.2 — Price quote on cards + regex + diagnostics

C: parsePrice accepts 2850.- CHF and ab CHF 1'790. F: formatPriceLine / UI show raw price quote when monthly CHF missing.

## P129.1 — CI patch format + reject seeker/aggregator junk

package.patch format 129.1 (P127.11 regex). Stronger seeker detection (Suche/Wer hat/zu mieten); Nestoria-style list URLs rejected; skipHosts nestoria/immowelt.

## P129.0 — C129 Quality Search — commune carousel

Phase shift: searcher construction closed; quality programme opens (carousel profile, 2 communes/tick, Serper+LLM extract, catalogues skipped on carousel). Settings profile carousel|burst, carouselCommunesPerRun; UI + main-screen Carousel tick; docs/C129_QUALITY_SEARCH.md + EXP-IMMO-3.

## P128.21 — ImmoFinder priority stages, early geo, contact quality (EXP-IMMO-2)

Wave modes: priority | extended | full (API wave, UI Stage 1 / Stage 2 / Full). Priority (~10 min) runs phase-1 catalogues then a… Change: Scope: server/immofinderCore.ts, server/immofinderPipeline.ts, server/immofinderRoutes.ts, src/ImmoFinder.tsx, tests/immofinder-quality.test.mjs, docs/EXPERIMENTS.md, CHANGELOG.md, TECHNICAL_REPORT.md.

## P128.20 — ImmoFinder dual-wave search: priority 10 min then extended (EXP-IMMO-1)

Priority wave (~10 min): ferienhausmiete + happyholiday commune pages only; early URL geo-filter skips out-of-zone places before fetch/LLM… Extended wave: web… Change: Scope: server/immofinder{Core,Pipeline,Routes,Settings}.ts, config/immofinder.json, package.json, package-lock.json, CHANGELOG.md, TECHNICAL_REPORT.md.

## P128.19 — ImmoFinder search recall: catalogues beyond first N, aliases, filters (EXP-IMMO-1)

Catalogues no longer slice to maxDetailPages before the seen check, so later runs reach links beyond the first… Soft quality rejects recheck after 1… Change: Scope: server/immofinderCore.ts, server/immofinderPipeline.ts, server/immofinderStore.ts, server/immofinderSettings.ts, config/immofinder.json, package.json, package-lock.json, CHANGELOG.md, TECHNICAL_REPORT.md.

## P128.18 — EXPERIMENT: Immofinder cron passes the global /api auth gate (EXP-IMMO-1)

Scheduled POST /api/immofinder/run got 401 from the global session gate in server.ts before its secret was checked, so… The gate… Change: Scope: server.ts, server/immofinderRoutes.ts, tests/agents-contract.test.mjs, package.json, package-lock.json.

## P128.17 — EXPERIMENT: Immofinder schedule/cron diagnostic logs (EXP-IMMO-1)

Log every POST /api/immofinder/run: immofinder_run_request (schedule vs session, secret present/configured), immofinder_schedule_tick (mode, dailyAt, due, skipped, lastRealRunAt), accept/reject codes. New GET /api/immofinder/schedule-status for live due diagnosis.… Change: Scope: server/immofinderRoutes.ts, .github/workflows/immofinder-cron.yml, package.json, package-lock.json.

## P128.16 — EXPERIMENT: Stronger Immofinder contact search queries (EXP-IMMO-1)

Stronger public contact enrichment: Swiss directory queries (site:local.ch, site:search.ch), more CH contact keywords, portal exclusions, up to 5… Patch 128.16.

## P128.15 — EXPERIMENT: Contact search progress on screen (EXP-IMMO-1)

UI shows a live Contact search in progress… panel (checked/queued, found, current listing) while Find contacts for saved… Patch 128.15.

## P128.13 — EXPERIMENT: Always enrich listings without phone/email (EXP-IMMO-1)

Contact search selection is based only on missing direct phone and missing email (trim empty). contact_status no longer… Applies to live pipeline keeps… Change: Scope: server/immofinder{Store,Pipeline,Routes}.ts, package.json, package-lock.json.

## P128.12 — EXPERIMENT: Re-enrich contacts on saved listings (EXP-IMMO-1)

New action Find contacts for saved: POST /api/immofinder/enrich-existing runs public-source contact enrichment on up to 40 already saved… Patch 128.12.

## P128.11 — EXPERIMENT: ImmoFinder stop search button (EXP-IMMO-1)

Stop search: POST /api/immofinder/stop cancels the active run; pipeline checks shouldCancel between items and returns early. UI shows Stop search while a run is in…

## P128.10 — EXPERIMENT: ImmoFinder quality gates, no translation, long background runs (EXP-IMMO-1)

Quality filters (saved in settings): max monthly rent CHF (default 2000), max listing age days (default 180), reject… Listing text stays in the original language (usually German); UI copy stays…

## P128.9 — EXPERIMENT: ImmoFinder public-source contact enrichment (EXP-IMMO-1)

After a listing is already kept, if it still has no direct phone/email, an optional enrichment stage runs… Feature is on by default via config/immofinder.json → contactEnrichment.enabled: true…

## P128.8 — EXPERIMENT: ImmoFinder listing types, cleanup, more owner-directory pages (EXP-IMMO-1)

Two result types (owner decision 2026-11-16): holiday owners (cold approach for a long-term lease) and direct long-term offers… The archive contains no further detail for this entry.

## P128.7 — EXPERIMENT: ImmoFinder sheet layout, header menu, contrast, result quality (EXP-IMMO-1)

Sheet: one column, one cell per object (name, commune, rooms, status, found date, contact, link, photos, RU and… Result quality, from the owner's 24-row export: search/list pages (immoscout, homegate, airbnb, cozycozy, homematch), wanted ads ("Suche ...")…

## P128.6 — EXPERIMENT: ImmoFinder header menu, Drive fix, email content mode, found date (EXP-IMMO-1)

ImmoFinder now has the standard top bar (commit badge, mode menu, "New search"); the mode menu shows "ImmoFinder"… Every result in email, Telegram, Sheet, Doc and the app shows the date…

## P128.5 — EXPERIMENT: ImmoFinder settings in the app (EXP-IMMO-1)

Settings panel on the ImmoFinder page: automatic search (manual only / every 3, 6, 12 hours / daily… GitHub Actions now ticks hourly; the server decides from the saved settings whether a search is due (default…

## P128.4 — EXPERIMENT: ImmoFinder live progress and clearer screen (EXP-IMMO-1)

The server stores live progress of a running search (migration 022): step, current page or query, counters and… Screen: one big "New search" button; while running a live panel with spinner, step "1 of 3 /…

## [129.0.1] - CI: P128.3 wave pin + docs allowlist

P128.3 runPipeline uses wave=priority so search_queries stays 1 under commune rotation (full mode allCommunes was double-counting). Removed docs/C129_QUALITY_SEARCH.md (not on prose allowlist); C129 ops notes live in docs/EXPERIMENTS.md.

## P128.3 — EXPERIMENT: ImmoFinder web-search discovery per commune (EXP-IMMO-1)

New stage after catalogue sources: Serper (Google, CH/de) queries per whitelist commune, 5 communes per run in rotation… Facebook, Instagram, Airbnb, Booking, Vrbo, Homegate, ImmoScout24, Comparis, Anibis…

## P128.2 — EXPERIMENT: ImmoFinder source quality, Drive fix, run transparency (EXP-IMMO-1)

HappyHoliday: one index page per whitelist commune, only Graubünden object URLs, footer and "other listings" text cut, "von… An LLM "agency" flag now counts only when its quote names a business form; platform address text no…

## P128.1a — MAINTENANCE: ImmoFinder GR module — documentation and preparation

Owner-approved ImmoFinder GR (private short-term-rental owners in Graubünden → long-term lease drafts) is specified; cycle C128 starts. Add spec/roadmap/architecture/API/data/security/decision/experiment entries and config/immofinder.json (whitelist, stop-list, sources); no runtime code.

## [128.21.2] - CI: package-lock patch + P128.1 empty-source contract

package-lock.json patch 128.20→128.21 (P127.11). P128.1 disables discovery in the empty-catalogue fixture so source_no_candidates is asserted without discovery_skipped ordering noise.

## P128.1 — EXPERIMENT: ImmoFinder GR Phase 1 backend, UI and scheduler (EXP-IMMO-1)

Add flat server/immofinder*.ts (polite fetch, filters, verified extraction, dedupe, universal German draft), migration 020, /api/immofinder/*, home button +… Fix CI regression from 128.1a: P127.11 test no longer hard-codes major 127.

## P127.44 — BUGFIX: pin CodeQL workflow actions to full commit SHAs

Core CI failed governance-workflow-pins: codeql.yml used mutable actions/checkout@v4 and codeql-action@v3. Pin checkout and codeql-action init/analyze to full SHAs; keep continue-on-error for CDN 504.

## P127.43 — BEHAVIOUR: procedural visual quality in genre templates (step 1)

Strengthen standard templates: large high-contrast player/obstacles, phone HUD, canvas/CSS only (no image/audio files yet). Fixed genre Unicode matchers for non-Latin short requests.

## P127.42 — RELIABILITY: CodeQL workflow tolerates bundle CDN 504

CodeQL init failed with HTTP 504 downloading codeql-bundle (GitHub tool CDN), not product code. Add advanced .github/workflows/codeql.yml: continue-on-error on job/init/analyze; weekly schedule; pin action v3; skip analyze when init fails.

## P127.41 — BUGFIX: CI after genre-template intent (tests + lint:copy)

lint:copy: removed raw Cyrillic from intent-brief genre matchers (unicode escapes). Tests: ambitious brief expects compact targetModules (3–5) and intent prompt v2; human-brief assert matches see/control sections.

## P127.40 — BEHAVIOUR: genre templates + mobile-first intent contract

Short requests are filled with a standard genre template (view, touch controls, consequences) instead of inventing heavy 3D. Default device is phone/tablet: touch only; no keyboard, mouse, or desktop assumptions unless the user asks.

## P127.39 — BEHAVIOUR: action games must not game-over on the first frame

Observed Skyline Aviator: Start Flight → immediate CRASHED with score 0 and distance 0 (spawn/collision on frame 1). Coder prompt + action Plan.shared: safe spawn, ~1s collision grace after start, never game-over on the start frame…

## P127.38 — MAINTENANCE: uniform dense history (all entries kept)

Navigator rejected delete-style compression; every past patch entry is retained at the same density. CHANGELOG and TECHNICAL_REPORT rebuilt so each patch is 1–5 sentences; AGENTS History density updated to that standard.

## P127.37 — MAINTENANCE: history density rules in AGENTS.md

Assistants wrote patch history inconsistently (skip vs multi-page). AGENTS §5 History density: append-only; new entries 1–5 sentences; bulk rewrite only with explicit Navigator approval.

## P127.36 — BUGFIX: Project chat crash + brief collapse; mobile game controls

planLocked was used without useState, causing ErrorBoundary on the brief card; Confirm did not collapse the plan on… Optimistic one-line collapse; workspace header removed; New stays in Project Mode; create/list only in Advanced.

## P127.35 — BEHAVIOUR: offline bootstrap + Project UI focus

Generated chess opened as local content:// / file:// but board was empty: app.js exported initGame without calling it… Change (P127.35): standalone.ts auto-invokes common entry exports (initGame/init/main/...) after module load so offline index.html paints on open.

## P127.34 — FEATURE: compact project builds with human brief card + machine manifest

Multi-unit generation for games produced incompatible data shapes; no user gate before code generation. Change (P127.34): Compact 3-file plans + Plan.shared.

## P127.33 — BEHAVIOUR: names two files must agree on (validator `name-contracts`)

Observed (three builds, commit 9387144, all SUCCESS with 12/12 validators ok, all unusable): stylesheet styled .square.light/.dark while the… (a) A CSS rule that needs a second class (.a.b) where b appears in no script or markup…

## P127.32 — BEHAVIOUR: Project Mode opens the built page in a sandboxed browser and repairs what throws

appBuilder/core-ports.ts, index.ts: optional RuntimePort (check(files) returns ran and issues; ran: false means "not checked"). appBuilder/core-engine.ts: when the host… One sentence added to the cross-file repair prompt for runtime: issues. server/appBuilderRuntimeCheck.ts (new): headless Chromium through Playwright, loaded…

## P127.31 — BUGFIX: a usable model plan is no longer thrown away because of how its references are named

Observed (job 71621f10, commit c39688e): the planner's plan had unit ids without extension but dependsOn/order with file names… Units, paths and contracts are never added, removed or renamed, so plans with no units, unsafe or duplicate…

## P127.30a — Test fixture moved to one flat file

tests/fixture-standalone-chess.json replaces the nested tests/fixtures/standalone-chess/ folder (nested folders are not allowed); project-standalone.test.mjs reads it. The archive contains no further detail for this entry.

## P127.30 — FEATURE: every delivered program runs by simply opening index.html (no server)

appBuilder/standalone.ts (new): the delivered index.html is one self-contained file: local stylesheets inlined, local classic scripts inlined, all local… Bare/URL imports (three.js via import map) stay real ES imports of one inline module script, which file:// allows.

## P127.29 — BUGFIX: generated programs that load but show an empty first screen or run setup twice

validator-static-site.ts: member-contracts flags x.initFoo() / setup* / bind* / create* calls made after new X() when the constructor… Findings enter the existing bounded cross-file repair. core-prompts.ts: coder prompt carries a startup contract (constructor draws the initial…

## P127.28 — BUGFIX: generated 3D games failed to start because of mixed three.js imports

stack-static-site.ts: normalizeThreeSetup rewrites every three.js import (any CDN URL or version, including URLs with no module build) to… Idempotent; projects without three.js are untouched. core-engine.ts: applied before validation and once more on the final package (repairs…

## P127.27 — BUGFIX: generated games did not run (extension-less file names, mismatched constants); less clutter in Project replies

a 24-module build shipped 19 files without .js, none imported by main.js. validator-static-site.ts: member-contracts also checks NAME.key on… Applied to model plans (core-engine.ts), intent-brief module paths and spec features (intent-brief.ts) and expandedPlanFromBrief (stack-static-site.ts).

## P127.26a — MAINTENANCE: Project Mode user-value workflow is manual-only

project-user-value.yml: removed the workflow_run, pull_request and push triggers; only workflow_dispatch remains (Navigator request). Test updated.

## P127.26 — EXPERIMENT: entry HTML first, scripts and styles written against its real ids

stack-static-site.ts: domFirstPlan (applied to every plan, also model-made ones): the HTML depends on no script or style; every… Superseded HTML dependency lines in expandedPlanFromBrief removed. core-prompts.ts: domBlock (real ids and classes of the generated HTML, authoritative)…

## P127.25 — BUGFIX: terminal build state visible before the ZIP existed; per-file progress and downloads

core-engine.ts: the archive is packed and stored before the terminal state is saved, and running is saved when… A client that sees done/failed now always finds the ZIP. appBuilderAdapter.ts: adapter stores the archive only as a…

## P127.24 — BUGFIX: live workflow gate looked at one commit only

project-user-value.yml: the gate diffs against the commit of the newest project-user-value-live artifact (last measured commit) instead of HEAD~1… Job gets actions: read, full checkout depth.

## P127.23 — EXPERIMENT: cross-file type diagnostics + bounded repair; zero-input live workflow

validator-static-site.ts: type-contracts (TypeScript checkJs on generated JS; only mismatches declared in other project files: missing exports, unknown members… Live workflow: fixed URL, no inputs, runs after Core CI on main when Project Mode code changed, waits…

## P127.22 — Revert P127.21 (EXP-PROJECT-3 failed its pre-registered bar)

stack-static-site.ts, core-prompts.ts, project-builder-recovery.test.mjs restored to the P127.20 state (HTML again after CSS; no DOM contract in prompts). Package patch 127.22.

## P127.21 — EXPERIMENT: style the real page (CSS after HTML, DOM contract in prompts)

stack-static-site.ts: HTML no longer waits for CSS; CSS depends on the HTML unit. core-prompts.ts: domContract; interfaceBlock now also… Test added.

## P127.20 — EXPERIMENT: generate against actual module interfaces; live runner fixes

core-prompts.ts: exportedNames / interfaceBlock; core-engine.ts appends the real exports of already generated scripts to every later unit's prompt.… Tests added to project-builder-recovery.test.mjs.

## P127.19 — Live Project Mode user-value run (real deploy, real browser)

scripts/project-user-value-live.mjs: login → create project → real staged build → poll → download ZIP → open in headless… Reports PRODUCT outcomes and INFRA failures separately; records deployed commit vs GITHUB_SHA; flags SUCCESS-but-failed-human-check mismatches. config/project-user-value-prompts.json: neutral prompt…

## P127.18e — BUGFIX: persist brief-applied spec so resume keeps complexity

core-engine.ts: state.spec now stores the spec after applyBriefToSpec (was saved before it, so resumed jobs lost complexity:/targetModules: and… Package patch 127.18e.

## P127.18 — Project Mode user-value workflow (human simulator)

New offline human-simulator evaluator: scripts/project-user-value-eval.mjs. Fixtures: stub-racer (SUCCESS on tiny package — must fail human rubric) and rich-forest (recognizable animals/forest — must pass).

## P127.17b — Flat package paths only (no nested folders)

Intent suggested modules and expanded plans use top-level files only (main.js, scene.js, …). Model-suggested paths sanitized to basename. isSafePath: reject any / nested path.

## P127.17a — CI fix: intent-brief language + duplicate templatePlan export

Removed Cyrillic tokens from intent-brief.ts complexity regex (lint:copy). appBuilder/index.ts: drop duplicate templatePlan re-export (esbuild/tsc). Package patch 127.17a.

## P127.17 — Intent elaboration + multi-module plan + honest goal adequacy

New intent stage before spec: model elaborates plain-language requests into expanded goal, mustHave / notSuccessIf, complexity, suggested small… Fallback brief when the intent call fails still expands ambition (games/3D/city → ambitious). expandedPlanFromBrief: tree of many small…

## P127.16a — lint:copy: no Cyrillic in stack-static-site

Removed Cyrillic tokens from ensureMultiFileStaticPlan interactive regex (lint:copy language rule). Package patch 127.16a (letter suffix; non-product CI fix).

## P127.16 — Multi-file plan + MAX_TOKENS / missing_end recovery

Planner prompt v5: interactive apps must plan multiple files (index.html + app.js [+ style.css]); forbid mega-single HTML. ensureMultiFileStaticPlan… Coder: stronger compact-unit + required <<<END>>> instructions.

## P127.15 — Project Mode chat-first surface

Default Project UI is a single chat: user describes the program, gets a ZIP (or an error), then… New src/ProjectChat.tsx: transcript + composer; auto-creates/confirms project; code/build then code/continue from the latest ZIP; download link in the…

## P127.14 — CI fix: lint:copy + upload Uint8Array type

Shortened Project Mode workspace help text (lint:copy 24-word limit). Renamed Advanced tab label Raw JSON → Project data (forbidden internal term).

## P127.13 — Project Mode Files-first workspace

Default project tab is Files (not Results). The archive contains no further detail for this entry.

## P127.12 — Project continue + source ZIP upload (UX)

Wired Improve this program in Project Mode UI to existing POST /api/projects/:id/code/continue (base ZIP selector + change request). The archive contains no further detail for this entry.

## P127.11 — Patch process compliance + integration-gate tests

Advanced package.json / package-lock.json product patch metadata to 127.11 (major version remains 127). No Simple/Expert behaviour change.

## P127.10 — Member contracts + coherent package for self-contained HTML

Added required validator member-contracts: after import { Class } + new Class(), instance property/method accesses must match the… The archive contains no further detail for this entry.

## P127.9 — Project Mode integration gates (reachability + completeness)

Added required static validators reachability and completeness for the static_site stack so SUCCESS cannot be claimed when generated… The archive contains no further detail for this entry.

## P127.8a — Docs layout CI fix

Removed three non-allowlisted prose files from docs/ (PROJECT_CONTINUATION.md, PROJECT_MODE_P127_8_ACCEPTANCE.md, PROJECT_MODE_RELIABILITY_PLAN.md) and redirected references to canonical documents. Fixes docs-integrity and test:core failures.

## P127.8 — Project Mode recovery and acceptance

Stale build recovery now atomically leases eligible jobs with PostgreSQL row locks (FOR UPDATE SKIP LOCKED) and refreshes… Added focused tests for atomic lease SQL, returned job mapping, and the minimum lease age.

## P127.7 — Project workspace artifact inventory

Added project-scoped inventory of all immutable artifact versions. The archive contains no further detail for this entry.

## P127.6 — Project continuation

Added POST /api/projects/:projectId/code/continue for continuing work from an existing verified ZIP artifact. The archive contains no further detail for this entry.

## [128.21.4] - Listing cards + lint:copy CI

CI red was lint:copy only (ImmoFinder Stage-1 help >24 words); shortened. Cards (UI, Drive sheet, Docs, email/Telegram): first line place · price · rooms ·… Change: Scope: src/ImmoFinder.tsx, server/immofinderDelivery.ts…

## [128.21.3] - Search early-stop too aggressive; rank in-zone SERP first

Search consecutive non-keep stop raised 12→48 (catalogues stay ~14). pickItems ranks whitelist-commune hits before unknown/outside so good private… Scope: server/immofinderDiscovery.ts, server/immofinderPipeline.ts, CHANGELOG.md, TECHNICAL_REPORT.md.

## [128.21.1] - Fix ImmoFinder tests + search-first priority (EXP-IMMO-2)

Fix full-mode double-run of the same discovery queries (search_queries inflated); restore progress text Searching:. Priority wave runs web search first (highest in-zone private yield), then…
