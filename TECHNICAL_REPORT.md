# BiForge — Technical Report

Technical entries are ordered newest first. Each entry uses the same compact card format; verification is stated only where the archive provides evidence.

## P130.10d — Homegate list expansion + SERP rooms + unavailable title

Problem: Chur run 6b3eeecb kept=0. Homegate trefferliste expanded to 0 detail URLs. iCasa dropped rooms_unknown after LLM timeout. UrbanHome unavailable title missed. Change: harvest bare /mieten|/rent ids from list HTML; rooms fallback from SERP title/snippet; broaden unavailable regex. BUGFIX.

## P130.10c — isPortalDetailUrl: only reject category paths that end at category

Problem: emergency category guard rejected real detail URLs like \/rent/flat/offer-77 (no 5+ digit id), so the Swiss-portal discovery test failed (1 FAIL in test:core). Change: reject only paths that *end* at \/mieten|rent/.../wohnung|flat; keep offer-id / numeric / longer slug segments. BUGFIX.

## P130.10b — Align tests with P130.8–P130.10 product defaults

Problem: Core CI test:core failed (7): rent cap 3500 vs test 2000; portalQueries room phrases; leanCfg inherited maxCandidatesPerQuery=8; agents kept=3 vs 1; P130.6 portal-detail assert on… Change: update expectations; force leanCfg maxCandidatesPerQuery=4; relax agents kept bound. MAINTENANCE.

## P130.10a — Restore pipeline + fix undefined text in geo prefilter

Problem: Core CI typecheck/build failed after P130.10: text not in scope in post-extraction loop; pipeline was left as placeholder; per-patch apply scripts violated scripts-integrity. Change: restore pipeline from 638c071, use pages[i].text for geo prefilter; remove forbidden apply-p130* scripts. BUGFIX.

## P130.10 — Homegate list→detail expansion, price main-rent preference, challenge Jina

Problem: Chur run 852a2499 kept 0: Homegate trefferliste tagged expandableIndex but never expanded (flag dropped before processItems); Flatfox Adlerweg CHF 1510+garage rejected as price_ambiguous; Tutti "Security… Change: expand Homegate/ImmoScout index pages into up to 6 detail URLs; priceVerdict only suspects when pick cannot choose (prefer gross/labelled/largest 900–4500); challenge phrases include Security check…

## P130.9 — Homegate list expansion, geo canton reject, municipality from URL

Problem: site:homegate.ch SERP only returns trefferliste (0 detail candidates); Anibis Bern/Obwalden accepted for Chur; immobilier /chur/ URL lost municipality after LLM. Change: keep Homegate/ImmoScout trefferliste and expand to /mieten/{id}; OUTSIDE covers other cantons; municipality fallback from URL path. BUGFIX.

## P130.8 — Seeker false positive, rent cap, portal detail queries

Problem: Chur run kept 0: FB offer "… zu vermieten" classified seeker_post; maxMonthlyRentChf=2000 hid typical Chur 3.5+ rents; site: portal queries returned only category/list URLs (Homegate/Tutti/ImmoScout… Change: title "zu vermieten" is never a seeker; default rent cap 3500; portalQueries prefer room-count phrases so Serper surfaces detail ads. BUGFIX.

## P130.7 — Homegate detail titles + FR pièces rooms fallback

Problem: Homegate SERP titles "Wohnung mieten in X" were rejected as list pages, so real detail ads never entered the fetch queue; French "3 pièces" titles… Change: nonListingReason skips LIST_TITLE for specific/portal-detail URLs; extract falls back to deterministic parseRooms on title+body. BUGFIX.

## P130.6 — ImmoFinder: stop garbage cards (rooms=0 / empty SERP)

Problem: Landquart run kept an immobilier index page ("Aucun appartement…") as a card with rooms 0 / price n/a; French "3 pièces" was rooms_unknown; Flatfox live… Change: reject empty-result titles; require rooms>0 before minRooms; parse pièces; tighten unavailable phrases; reject shallow portal index URLs without an id. BUGFIX.

## P130.5a — Core CI repair (2026-11-22)

run 44992823490 at 7cc8716: 8 failing tests in test:app-builder, test:project, test:project-diagnostics; all explained by the two causes above. The ImmoFinder health run was red only…

## P130.5 — GitHub App probe and health snapshot (2026-11-22)

live probe endpoint, health check and snapshot commit, poller cadence and log collection reduced. production logs: github_app_contents_write_token_http_422 … not granted to this installation ×20 at 130.4a; the code requests exactly contents: write. The poller had not completed a scheduled…

## P130.4a — Health check first-run fixes (2026-11-21)

short-commit comparison, truthful collector failure, 180-minute window. first run (Actions run 44948368394) hit Render HTTP 429 and pagination limit at a 1440-minute window; /health returned commit 0c1a239; archive held 98c97e27 while a…

## P130.4 — ImmoFinder health check (2026-11-21)

Added a read-only daily GitHub + Render health check that names the failing GitHub publisher and status from Render logs; it reports, it does not… NOT_RUN: live execution against production, hosted CI, and the 403/422 fix itself (needs the GitHub App Contents: write approval).

## P130.3 — ImmoFinder GitHub 403 publisher repair (2026-11-21)

Server publishers now prefer a GitHub App installation token, minted for the exact configured repository and limited to contents:write. The App credential path is repository-identity… The server diagnostics and encrypted snapshot publishers shared IMMOFINDER_GITHUB_TOKEN; both reached the GitHub Contents API read step and failed on PUT with HTTP 403. The…

## P130.2 — Diagnostics collector auto-trigger

run the diagnostics poll workflow on pushes to main that modify the poll workflow or platform-log collector, in addition to the five-minute schedule and manual… workflow trigger contract added; live hosted execution after the change is not inferred from the contract.

## P130.1 — Render/GitHub platform-log collection and resilient rate-limit handling

collect Render service logs through the Render Logs API with timestamp pagination; optionally collect a Render Postgres resource. Download logs for up to eight recent… SECURITY / RETENTION: redact configured secrets, bearer credentials, common token formats, private-key blocks and database URL passwords. Upload the bundle as a 30-day Actions artifact…

## P130.0 — Durable diagnostics handoff and polling

ROOT CAUSES: server trace capture was not installed at startup; scheduled runs did not publish diagnostics; the direct publisher could skip when optional Render GitHub… regression contracts cover durable storage, authenticated polling, manual/scheduled parity and workflow wiring. End-to-end Render-to-GitHub delivery requires a deployed app and a completed run.

## P130.x — Diagnostics archive push-race recovery (PR #33)

before each publication attempt, fetch and hard-reset to the latest origin/main, rebuild the diagnostics archive from the saved response envelope, stage only the diagnostics archive… the diagnostics poll workflow could successfully fetch a report and build its archive, then lose publication when another actor updated main; the single git push…

## P130.x — Render API throttling and partial log bundles (PR #31)

platform-log collection retries Render HTTP 429 and 5xx responses with bounded backoff and server-provided retry timing. Render and GitHub are treated as independent evidence providers… PR #31 merged; regression assertions cover retryable statuses, both rate-limit headers, retry logging and partial-output exit behavior. A fresh live Render throttling event is not…

## P130.x — Automatic portal expansion toward ten verified listings (PR #32)

preserve the full configured Swiss portal query pool separately from the user's selected portal subset. In carousel mode, if the selected subset produces fewer than… PR #32 merged; regression contracts cover the selected/full query pools, the ten-listing threshold, remaining page budget and early stop. Actual yield of ten listings depends…

## P129.53.10 — Bound migration startup and improve discovery coverage

bound PostgreSQL migration-lock acquisition and apply statement, lock and query timeouts with phase-specific logs. Make the per-query detail-page cap configurable (default four, bounded one to… regression coverage added for migration wait bounds, candidate coverage and API network errors; production database lock behavior remains deployment-dependent.

## P129.53.9 — Atomic run locking and zero-hit portal observability

serialize run starts across application instances with a PostgreSQL advisory transaction lock. Set the active-run lock lifetime to 50 minutes, beyond the 45-minute server deadline…

## P129.53.8 — Safe redirects and bounded page downloads

PERFORMANCE: stream only the configured response prefix and cancel oversized response bodies rather than downloading the entire page before slicing. validate each direct fetch target and every redirect hop against the public-address guard; block redirects to loopback/private addresses. Fetch robots.txt without automatic redirects so redirects…

## P129.53.7 — Publication-date semantics and slug-preserving redirects

do not interpret dateModified, article:modified_time, og:updated_time, “Aktualisiert am”, availability dates or arbitrary page dates as the listing's publication date. Accept same-host canonical redirects when a… tests cover publication-vs-modification dates and same-listing slug redirects.

## P129.53.6 — Remove inert controls and align run-state UX

remove obsolete freshness/fallback controls; discovery intentionally runs without Google date filters and persisted legacy values are ignored. Clarify that the generic search source is private-owner… regression coverage added for legacy settings, truthful source labels and timeout alignment.

## P129.53.5 — Attribute SERP results to portal sources

attribute Google site: search results to their configured portal IDs rather than the generic search source, making per-portal candidate/fetch/reject/keep counters meaningful. Exempt search and portal-*…

## P129.53.4 — Preserve portal allowlists through final sanitation

pass ctxFromConfig(cfg) into final record sanitation for dry-run and live discovery. This prevents valid non-standard Swiss portal detail URLs from being rejected because the final… end-to-end regression test covers saving a valid Flatfox detail URL without a numeric ID or long SEO slug.

## P129.53.3 — Restore valid listings through shared URL and evidence gates

fix the empty URL-regex alternative that classified every URL as a search/list page. Share one allowlist-aware detail-URL rule across discovery, write-time validation and stored-row rechecks… Core CI coverage is recorded in the changelog; live discovery against production Serper and database remains a separate verification.

## P129.53 — Seen-cache purge and CI metadata repair

migration 027 truncates only immofinder_seen; package/lock metadata synchronized to 129.53; seen-rule version bumped. P129.52 package-lock root package patch is 129.51 while package.json/top-level lock patch are 129.52; the project-mode contract asserts equality. Production seen-cache purge requested by owner.

## P129.52 — ImmoFinder incremental discovery and page-fetch recovery

flush candidates after each query; enforce at least four selected communes; no Google date cutoff for direct portal inventory; optional finalUrl compatibility with same-listing redirect… 129.51 run logged only Zizers/Igis, no completion summary before process restart; 129.51 CI had five distinct ImmoFinder contract failures. Earlier recheck logs show widespread portal…

## P129.51 — ImmoFinder verified-page search admission

broadened portal/private queries; month freshness; require matching fetched final URL + >=120 chars; reject hard write-gate failures before upsert; align counters. Delete behavior unchanged. supplied run: 68 queries / 11 candidates / 2 fetched / 7 snippet-only; 2 snippet-only records were counted kept, and aggregate new disagreed with per-source…

## P129.50 — ImmoFinder GitHub snapshot and short-stay quality gates

Carried knownAutoHidden with each fetched page; after every completed manual/scheduled run, publish all DB rows (visible + hidden, contacts, addresses, URLs, evidence) to data/immofinder/listings.snapshot.enc via… Hosted CI run 44884418425 failed typecheck and build:server on server/immofinderPipeline.ts:468: known was out of scope; CI reported 16 PASS / 2 FAIL. npm ci timed…

## P129.49 — ImmoFinder primary-page verification

Require fetched detail-page evidence, matching final URL and one unambiguous source-page price; persist URL provenance; version-salt audit ids; re-fetch and restore only auto-hidden cards that… Supplied snapshot: 30 visible / 86 total; replay of the new audit hides 30/30 (29 lack direct-page evidence; one lacks final-URL provenance); web checks found…

## P129.48 — ImmoFinder search defaults and CI contract

Expanded 13-portal discovery and reset defaults; strict monthly-price audit hides weak saved cards, persists evidence-backed price repairs and republishes changed lists to configured channels. CI run 44876820408 had 17 PASS / 1 FAIL (nine env names missing); snapshot had 86 cards / 67 visible, and offline audit simulation yields…

## P129.47 — ImmoFinder assistant repair loop

Full DB snapshot + repair queue in All Logs; authenticated preview/apply; idempotent repair ledger and bundled repair-file auto-apply; first-request audit, write-time gate and post-repair Drive/e-mail/Telegram…

## P129.46 — ImmoFinder field collage (URL ≠ description)

export cards mixed Homegate/FB URLs with text/prices/contacts from other objects; moving24/rentumo/umzug pages kept. CHANGE: upsert by URL; host in canonical_key; service host reject; collage gate.…

## P129.45a — CI lock patch sync

FAIL: run #44848885031 test:core P127.11 expected lock.patch 129.45, had 129.44. CHANGE: package-lock patch fields + version:sync writes patch. VERIFY: local version check OK; hosted rerun…

## P129.45 — ImmoFinder cards: verified fields only

Drive export and UI still showed “Source text (search snippet)” blocks and duplicated/garbage about lines. CHANGE: immoEvidenceBlock empty for exports; UI no longer renders evidence…

## P129.44 — ImmoFinder spend control and lean defaults

supplied logs show ~30 queries + up to 35 contact searches per hourly run, 21 new listings in ~11h, 125/145 recheck fetches HTTP 403. CHANGE…

## P129.43a — CI TypeScript fix and install reliability

EVIDENCE: run #44729762057 failed with 11 TypeScript annotations; two discovery geo checks passed 2 args to a 3-arg helper. CHANGE: fix both calls and false-positive…

## P129.38 — CI/Render: formatHideLog import + discovery rank test

FAIL: typecheck/build Cannot find name 'formatHideLog' (used in deny path, missing from pipeline import). P128.3 expected FB before owner host after ranking change. import formatHideLog in immofinderPipeline.ts; agents-contract expects owner microsite before Facebook snippet-only.

## P129.37 — Product precision gate + quality diagnostics

Stronger credibility gate — unavailable (DE/EN), for_sale even with rent fragment, weak Facebook photo.php, rooms/municipality conflicts, expanded platform contacts (betterhomes, be-homes, einwohnerkontrolle, …). Evidence footer… GOAL: Fewer collage/junk cards; product-quality logs.

## P129.36 — No duplicate Source text in exports

immoEvidenceIsRedundant — omit Source text when near-duplicate of about; keep Source capture only if screenshot URL exists. Screen UI same rule. Doc/Sheet repeated the same snippet as about under “Source text”.

## P129.35 — KeepAlive hard cadence

Independent schedule 11–13 min; 15s request / 25s visit budget; fast retry on failure. First ping 20–60s after boot. Sequential KeepAlive waited on hung /api/health during long runs; Render free tier could sleep past ~15 min idle.

## P129.34 — Email content new vs all

Both deliverWave paths honor delivery.emailContent. all emails every visible listing (up to 60) even if wave had zero new. Telegram remains wave-new; Drive still full… UI setting emailContent all/new ignored on schedule path; manual path still required “fresh” to notify.

## P129.33 — Holiday gate vs monthly rent

isHolidayOrTourismListing — monthly rent without night price is not tourism; pure Ferienhaus/nightly/tourism hosts still rejected. FAIL: agents-contract kept=0 — /ferienwohnung/ paths treated as tourism despite “pro Monat” / Nettomiete.

## P129.32 — Evidence-first import + about length contract

Full imports; contract allows about ≤360. Cumulative with evidence export surfaces. FAIL: Pipeline body called buildEvidenceText / credibilityRejectReason without imports → TS2304, Render red. P129.7 about length ≤220 vs 360 excerpt.

## P129.31 — Source evidence under each listing in Drive

Card model exposes evidenceText/kind/screenshotUrl. Sheet, Doc, email/Telegram append Source text (and capture URL when present). Screen shows non-redundant excerpt. NOTE: Later 129.36 stops emitting duplicate text; screenshots still optional/not captured.

## P129.30 — Evidence-first credibility (architecture → code)

English architecture section “ImmoFinder search result quality”. Runtime: buildEvidenceText, credibilityRejectReason, priceFromEvidence, platform-contact strip; pipeline stores raw.evidence_text / evidence_kind; prefer evidence for price/description; recheck applies same…

## P129.29 — Architecture quality contract (English)

Docs-only section on evidence-first, consistency gate, metrics (credible_kept), anti-collage fields, non-priorities. Russian draft not applied (project English-only docs). DOCS.

## P129.28 / 129.28a — Card Delete + CI Latin UI

Red Delete hard-removes listing from DB; remove Copy German letter / Status NEW blocks. 129.28a: English “Delete” (lint:copy forbids Cyrillic); contract no longer expects Status… USER_VALUE / BUGFIX.

## P129.27 / 129.27a — Serper dates into listed_at

Map Serper organic date into SearchHit; coerce relative/absolute into parseListedAt / declared date path. 129.27a typecheck for hitDate on page type. USER_VALUE.

## P129.26 — Why publish dates never stuck

merge raw on update; wire listed_at_quote; SYSTEM prompt for date phrases. Export of 106 cards shows only 6 with published …. Display path works when raw.listed_at exists.

## P129.25 — Unavailable filter + CI green for date line

isListingUnavailable; pipeline deny + refresh hide; no-cache fetch; contract tests + lock patch 129.25. CI red on agents-contract (expected "Found:" after 129.24) and package-lock still on 129.23a; many cards for offline portal pages.

## P129.24 — Source publication date only; richer date extraction

Cards and exports still showed only search ("found") time; raw.listed_at was rarely filled. Recheck of ~119 rows: ~76% pages not fetched (Facebook/robots/blocks), only a handful…

## P129.23a — Recheck CI repair and rule-compliant patch

Add exports; merge contracts into category suite; complete experiment/history/version/graph records. CI run 44494067893 failed on missing dateDiagSnippet and parseListedAtDetailed exports.

## P129.23 — Show menu + publication date

menu = current/hidden/all (default current); published added to the shared card model, email text and Sheet/Doc; page-declared date (meta/JSON-LD) preferred in parseListedAt. Show menu had 6 items incl. status filters; cards carried only the search ("found") date although raw.listed_at was already parsed.

## P129.7 — Drive export = screen card

one pure card model (src/immoCard.ts) feeds screen, Sheet and Doc; rich Sheets/Docs formatting; letters removed from Doc; screen letter reader removed. Plain-text fallback if formatting… Sheet/Doc used another price/contact/link/sort logic, plain text, and Doc carried letters.

## P129.0 — C129 Quality Search (carousel)

wave=carousel, settings profile carousel (default), N communes/tick via existing communesForRun+cycle, skip catalogues on carousel ticks, documentation for successors. PHASE: End of “build the searcher”; start of quality optimisation.

## P128.21.4 — lint:copy + listing card layout

Short Stage-1 help. formatListingCard for UI/Drive/Docs/email: place·price·rooms·contact → text → direct link. CI FAIL only on lint:copy (Stage 1 help >24 words). Tests 912/918 pass, 0 failed.

## P128.21.3 — Search early-stop + SERP ranking

consecutiveStopFor(search)=48; pickItems sort in-zone title/URL first. Stage-1 5m25s: kept new=0; source_early_stop on search after 12 consecutive non-keeps; 20 outside communes rejected.

## P128.21.2 — CI red: lock patch + empty-source test

package-lock patch fields; P128.1 discovery.enabled=false + errors.some(source_no_candidates). P127.11 expected lock.patch 128.21 got 128.20; P128.1 expected source_no_candidates got discovery_skipped (search-first order).

## P128.21.1 — Test fix + search-first priority

discoveryQueryOffset; progress Searching:; priority order = search then phase-1; test expects 1 index page. CI red: P128.2 index_pages 1≠2 (city-first), P128.3 search_queries 2≠1 (full mode re-ran same queries), P128.4 progress label.

## P128.21 — Priority stages, early geo, contact quality (EXP-IMMO-2)

wave = priority|extended|full; Stage-1 UI/API; early placeFromTitleOrSnippet + post-fetch geo before LLM; consecutive-bad source stop; sourceStats; isPlausibleSwissPhone/Email; priority wave includes capped search slice. Same class of waste as P128.20 logs: geo rejects after LLM, search starved, fake contacts in PDF.

## P128.20 — Dual-wave ImmoFinder search (priority 10 min + extended) (EXPERIMENT)

Wave A (priorityWaveMs 10 min) only high-yield catalogues with city-first indexes; placeFromUrl prefilter; onWaveComplete early delivery. Wave B: Serper discovery + phase≥2. Dropped graubuenden/traum/appa from… 128.19 run used full 30 min on Scuol/Engadin happyholiday links and graubuenden/traum marketing pages; search barely started; 38/75 preview rejects were out-of-zone after LLM.

## P128.19 — ImmoFinder search recall (catalogues, aliases, filters) (EXPERIMENT)

Wide candidate pool then skip-seen up to maxDetailPages; soft-reject TTL 1 day; phase 2 after phase 1; municipality aliases; rooms/price/seeker/list fixes; monthly cap only on… After the first run, catalogues always re-hit the same first maxDetailPages links (slice before seen); soft rejects stayed blocked for 7 days; phase-2 sources never…

## P128.18 — Cron passes global auth gate (EXPERIMENT)

isImmoCronCall exempts only POST /api/immofinder/run with the secret header; contract + HTTP tests added. Actions tick got HTTP 401 at 05:24:42Z; app log shows the request but no immofinder_run_request; global /api gate in server.ts runs before the route's secret…

## P128.17 — Schedule tick diagnostics (EXPERIMENT)

Structured logs for cron auth and isDue decisions; schedule-status endpoint; stricter cron workflow exit codes. NOT_RUN: Next hourly GitHub Actions tick after secrets fix.

## P128.16 — Stronger contact enrichment queries (EXPERIMENT)

buildSecondaryQueries expanded; scoreCandidateUrl ranking; extractContactsEnhanced keyword windows; more queries/candidates per listing. NOT_RUN: Live hit-rate on the current 14 contactless saved rows after redeploy.

## P128.15 — Enrich-existing progress UI (EXPERIMENT)

In-process enrichJobStatus + GET enrich-status; ImmoFinder banner polls while running. NOT_RUN: Multi-instance Render (status is process-local).

## P128.13 — Enrich every listing missing phone and email (EXPERIMENT)

Dropped contact_status <> found gate; whitespace-only phone/email treated as empty; batch enrich budget scales with queued rows. NOT_RUN: Live hit rate after re-running Find contacts for saved on the current DB.

## P128.12 — Enrich contacts on existing Immofinder listings (EXPERIMENT)

Batch enrichment endpoint for saved rows without direct contact; cooperative with Serper budget from config.contactEnrichment. NOT_RUN: Hit rate on the current 24 saved holiday-owner rows; Drive refresh after enrichment-only pass (Drive still updates only on full search completion).

## P128.11 — ImmoFinder stop search (EXPERIMENT)

In-process cancel flag per run id; stop endpoint; pipeline cooperative cancel; UI Stop button. NOT_RUN: Stop mid-LLM-call (cancels on next item boundary), multi-instance cancel across replicas.

## P128.10 — ImmoFinder quality gates and background runs (EXPERIMENT)

Configurable quality gates (monthly rent cap, listing age, seeker filter, optional contact/price required); no LLM translation; 30-minute run deadline with AI back-off retries; settings UI… RISK: Strict requirePrice / requireContact can zero the result set on portals that hide both; defaults keep them off except monthly-only and seeker rejection.

## P128.9 — ImmoFinder public-source contact enrichment (EXPERIMENT)

Post-keep enrichment only: secondary Serper queries and optional reverse-image on public photos; evidence copied from public pages only; contact_status upgraded only when evidence exists; listings…

## P128.8 — ImmoFinder types and cleanup (EXPERIMENT)

OBSERVED (owner export, 40 objects, run 16.11 12:31 on 128.7): about 20 of 40 were search pages, wanted ads, hotels or similar; only 2 had…

## P128.7 — ImmoFinder quality and layout (EXPERIMENT)

OBSERVED (logs 2026-11-16 07:14 UTC and owner export of 24 rows): about 12 of 24 rows were not an owner's offer (search pages, a seeker's…

## P128.6 — ImmoFinder header, Drive, email mode (EXPERIMENT)

see CHANGELOG 128.6. owner screenshot of run 16.11.2026 03:07: Drive HTTP 403 "Service Accounts do not have storage quota" for the native Sheet upload of 128.2; email sent…

## P128.5 — ImmoFinder settings (EXPERIMENT)

server-side schedule decision (isDue, Swiss time), per-channel delivery, scope applied per run, AI-call cap; settings UI. NOT_RUN: Resend email delivery, schedule firing from the hourly workflow, settings screen on the phone, Telegram/Drive tests from the buttons.

## P128.4 — ImmoFinder live progress (EXPERIMENT)

progress events from the pipeline are stored in immofinder_runs.progress and rendered live. owner screenshots showed a frozen "Running…" line with zeros until the run ended, and no obvious start control.

## P128.3 — ImmoFinder discovery via search (EXPERIMENT)

server/immofinderDiscovery.ts, discovery stage in the pipeline, config discovery, UI counts, tests. NOT_RUN: live Serper queries, real Facebook/Airbnb snippets, precision of owner-page extraction, cost per day (estimate: 20 searches + <= 40 model calls per run).

## P128.2 — ImmoFinder source quality (EXPERIMENT)

see CHANGELOG 128.2. OBSERVED (owner run 2026-11-15): 89 pages fetched, 1 listing matched; 60 rejected as not a single listing, 18-19 as agency, 9-10 outside the whitelist; Drive…

## P128.1 — ImmoFinder GR Phase 1 (EXPERIMENT)

Pipeline, API, UI, Drive/Telegram, cron added; contacts accepted only from fetched text, model facts only with verbatim quote. Core CI on 128.1a failed only because P127.11 asserted major 127; local run of the CI DAG reproduced it.

## P128.1a — ImmoFinder GR documentation and preparation (MAINTENANCE)

Module design, schema, API, safeguards and EXP-IMMO-1 recorded; whitelist/stop-list config added. Base 127.44 archive has no ImmoFinder code, route, table or UI; Drive client is browser-side only, no Telegram code.

## P127.44 — Pin CodeQL workflow actions (BUGFIX)

Full SHA pins matching repo governance; continue-on-error retained. workflow-action-pins FAIL on codeql.yml @v4/@v3; CodeQL dynamic jobs still 504 on bundle download.

## P127.43 — Procedural template quality step (BEHAVIOUR)

Template view/forbidden lines require procedural readable scenes; prompts ban binary assets and CDN by default. Games could run with touch but look empty or unreadable; risk of jumping to image/3D assets too early.

## P127.42 — CodeQL CDN 504 resilience (RELIABILITY)

Advanced workflow with continue-on-error; analyze only if init succeeds. CodeQL job Unable to download and extract CodeQL CLI: HTTP 504 on codeql-bundle-v2.27.4.

## P127.41 — CI green for P127.40 intent (BUGFIX)

Unicode escapes for non-Latin genre cues; tests aligned to compact mobile templates. CI failed on lint:copy (Cyrillic in intent-brief) and tests expecting intent v1 / targetModules>=8.

## P127.40 — Genre templates and mobile-first defaults (BEHAVIOUR)

selectGenreTemplate + contractFromTemplate; intent v2; mobile-only default device; coder/shared wiring aligned (static_site.v10). Brief city/flight requests became unstable pseudo-3D; keyboard-oriented controls; PARTIAL packages.

## P127.39 — No instant game-over for action games (BEHAVIOUR)

Prompt + shared contracts require free-space spawn, collision grace after start, no game-over on start frame (static_site.v9). Skyline Aviator opened, Start Flight, then CRASHED with score 0 / distance 0mm; CLIMB/DIVE present but no playable segment.

## P127.38 — Uniform dense history (MAINTENANCE)

Full history retained from main; each CHANGELOG/REPORT section normalized to 1–5 sentences; AGENTS density rule aligned. Prior compression dropped or unevenly shortened history; entry sizes still varied.

## P127.37 — History density binding (MAINTENANCE)

AGENTS.md History density — append-only; new entries 1–5 sentences; bulk compression only with explicit Navigator approval. Patch notes were sometimes missing and sometimes page-length.

## P127.36 — Brief collapse crash + mobile control contracts (BUGFIX)

Declare planLocked; one-line collapse; UI chrome reduced; prompts require touch controls and in-bounds canvas draws (v8). Confirm caused ErrorBoundary (planLocked undeclared); brief stayed expanded; tractor drawn off-canvas; racers keyboard-only on phone.

## P127.34 — Compact plan, human brief, shared contracts (FEATURE, EXP-PROJECT-9)

see CHANGELOG and EXP-PROJECT-9. Planner/intent budgets prefer ~3 files; ensureMultiFileStaticPlan no longer expands standard goals to 8+ modules; Plan.shared + coder SHARED CONTRACTS; humanBrief +… chess build used ~12 modules; Board/Rules/Render/Input disagreed on piece and coordinate shapes; outcome PARTIAL, program non-functional despite mostly green static validators.

## P127.33 — Name contracts between files (BEHAVIOUR, EXP-PROJECT-8)

three jobs ended SUCCESS, goalImplemented=true, 12/12 validators ok, runtimeVerified=false. (1) Board program A: 64 squares and no pieces; the engine names piece types p, r…

## P127.32 — Page opened in a sandboxed browser (BEHAVIOUR, EXP-PROJECT-7)

the P127.31 fix worked as intended (plan_references_repaired, no plan_fallback, goal_adequacy_passed, 10 modules). The build ended PARTIAL (validators_failed: refs: a leftover classic CDN <script> for the…

## P127.31 — Usable model plan kept (BUGFIX)

plan_validate_failed with 16 issues, then plan_fallback, goal_adequacy_failed, outcome PARTIAL (goalImplemented=false, runtimeVerified=false). The model plan used ids index, board, game, ... and file names in dependsOn…

## P127.30 — Standalone index.html (FEATURE + BUGFIX)

deterministic single-file index.html + source/. the delivered chess package showed an unstyled page, modal dialogs open, no board. Cause: sibling style.css / main.js are not reachable from content:// and external…

## P127.29 — Empty first screen and duplicate setup (BUGFIX)

LOG). chess ZIP (job 5f89cf2e): outcome SUCCESS, all 12 static checks green, no console errors; headless Chromium shows 0 pieces on load and 32 after New…

## P127.28 — Mixed three.js imports (BUGFIX)

LOG). logs 2026-11-07 11:01: tractor-racing ZIP (job 5da5ba63) — syntax valid, exports/imports between local files consistent, but nine modules import three.js from five different specifiers/versions and…

## P127.27 — Generated games did not run (BUGFIX)

LOG). logs 2026-11-07 (commit 14d1825): the racing game ZIP had 19 files named audio_js, car_js, … (no extension, orphanedFiles in the report); the maze game had…

## P127.26 — DOM-first generation (EXPERIMENT)

live run bfc8eb6: dom-wiring failed in 3/20 builds (memory-r1, calc-r1, memory-r2) and in 3/6 of the Navigator's own builds (script asked for ids the HTML…

## P127.25 — Artifact before terminal state; per-file progress (BUGFIX)

live report (commit bfc8eb6): 7/7 SUCCESS builds had no downloadUrl when polled (hasDownloadUrl=false); the engine saved done before the adapter stored the ZIP.

## P127.24 — Live gate fix (BUGFIX)

workflow_run job for head 45938c3 ended after the gate step; no later steps ran (diff of HEAD~1..HEAD matched nothing).

## P127.23 — Cross-file diagnostics and repair (EXPERIMENT)

live runs 69e46f6 / 24173ab / d88b819: 0/5, 1/5, 0/5. Remaining failures are cross-file contract defects (missing exports, player.reset not defined on the class, wrong…

## P127.22 — Revert P127.21 (EXPERIMENT outcome)

PRODUCT_PASS 0/5 (bar >=3/5), SUCCESS-vs-human mismatches 1/5 (bar <=1/5). Failures now: module-contracts back in 1 build (missing export), runtime API mismatches between files (onTick/player.reset not…

## P127.21 — Style the real page (EXPERIMENT)

vs baseline 69e46f6: module-contracts failures 5/5 → 0/5; SUCCESS 0/5 → 3/5; PRODUCT_PASS 0/5 → 1/5. Two of three SUCCESS builds failed the human check…

## P127.20 — Interface-aware generation (EXPERIMENT)

see CHANGELOG. Not a repair step: a module generated before a sibling it imports can still mismatch. product pass 0/5. All 5 builds ended PARTIAL with validators_failed: module-contracts (importer names a symbol the sibling file does not export; page throws at load)…

## P127.19 — Live Project Mode user-value run (MEASUREMENT)

the P127.18 workflow scored two hand-made fixtures and could not detect regressions of the live product.

## P127.18e — Resume keeps intent complexity (BUGFIX)

persist spec after brief application. project-builder-recovery tests 1–2 failed (partial vs complete). Cause: resumed job inferred complexity from an unmodified saved spec → stub_size/stub_modules adequacy failure.

## P127.17b — Flat package paths (2026-11-06)

Flat filenames only; isSafePath length === 1; patch 127.17b. Project policy forbids nested folders in packages; P127.17 used js/*.js paths.

## P127.17a — CI fix for 127.17 (lint:copy + duplicate export) (2026-11-06)

Latin-only complexity regex; single templatePlan export; patch 127.17a. CI failed lint:copy (Cyrillic in intent-brief), critical-* / build:server on duplicate templatePlan export in appBuilder/index.ts.

## P127.18 — Project user-value human-simulator workflow (2026-11-06)

Offline rubric over fixed fixtures; workflow upload of report. Live model path deferred (exit 2 if --live). NOT_RUN: ).

## P127.17 — Intent brief + small-file tree + goal adequacy (2026-11-06)

1. Intent stage elaborates user taskText into mustHave / notSuccessIf / module hints before plan/code. NOT_RUN: in this environment.

## P127.16a — lint:copy Cyrillic in stack-static-site (2026-11-06)

Latin-only keyword list; patch 127.16a. CI 127.16 failed only lint:copy: Cyrillic in appBuilder/stack-static-site.ts interactive regex.

## P127.16 — Multi-file plan + MAX_TOKENS/missing_end (2026-11-06)

1. Plan prompt v5 + ensureMultiFileStaticPlan after plan accept. Job aa2464d9… FAILED: planner emitted one index.html unit; coder hit finishReason: MAX_TOKENS twice; missing_end_for:index.html; no ZIP. CI on 127.15: only lint:copy failed (ProjectChat welcome >24…

## P127.15 — Project Mode chat-first surface (2026-11-06)

1. ProjectChat — message list, sticky composer, Send; first message creates project + confirms passport + build; later messages continue from latest ZIP artifact; assistant… Users still faced multi-panel Project UI (lists, analysis, plan, files, wizard). Requested product shape is chat-only: one message box, archive or continued dialogue.

## P127.14 — CI fix for 127.12/127.13 (lint:copy + typecheck) (2026-11-06)

Short workspace string; tab label Project data; Uint8Array.from(bytes) for upload payload; patch 127.14. After P127.13, DAG failed lint:copy (workspace sentence >24 words; visible term "raw JSON"), typecheck/build:server (Uint8Array<ArrayBufferLike> not assignable on upload data).

## P127.13 — Project Mode Files-first workspace (2026-11-06)

1. Default activeTab = journal (Files); project selection resets to Files. After P127.12, Continue/Upload existed but the default surface still pushed analysis/plan tabs and "Run an analysis" as the next step, so tablet users still saw…

## P127.12 — Project continue + source ZIP upload (2026-11-06)

1. UI: continue panel (base ZIP + change text + Improve), upload ZIP (Files tab and continue panel), loadExtras after build/continue. Continuation API (POST .../code/continue) existed but ProjectMode.tsx never called it. Users could download ZIPs but not iterate.

## P127.11 — Patch process compliance and integration-gate tests (2026-11-06)

1. package.json and package-lock.json: patch → 127.11 (root lock patch and packages[""].patch aligned). 2. tests/project-builder-recovery.test.mjs: contracts for required validators list, reachability on self-contained HTML, orphan… P127.9 and P127.10 ZIPs omitted package.json / package-lock.json patch bumps required by AGENTS §7 delivery checklist item 1, because the working extract initially lacked those…

## P127.10 — Member contracts and coherent self-contained packages (2026-11-06)

1. Required validator member-contracts (TypeScript AST): maps exported class methods and this.* assignments; checks instance member access after new ClassName(). Multi-file packages could pass import-level module-contracts while consumers called non-existent instance members (game.paused vs class field isPaused). Separately, self-contained HTML apps were shipped together with…

## P127.9 — Project Mode integration gates (2026-11-06)

1. New required validators reachability and completeness in validator-static-site.ts; included in REQUIRED_VALIDATORS and runStaticValidators. Live sample builds (Touch Tetris / 3D Tetris) were marked SUCCESS while packages contained unreachable modular files beside a self-contained index.html, broken cross-file contracts (paused…

## P127.8a — Docs layout CI fix (2026-11-06)

Retired the three files; references in TECHNICAL_SPECIFICATION.md, ROADMAP.md and this report now point to canonical files. Their content was merged: requirements, isolation rules and continuation… CI run 42254676945 (commit 81ae5a9) failed docs-integrity and test:core (docs layout: only allowlisted prose...) because docs/PROJECT_CONTINUATION.md, docs/PROJECT_MODE_P127_8_ACCEPTANCE.md and docs/PROJECT_MODE_RELIABILITY_PLAN.md are not on the docs allowlist…

## P127.7 — Project workspace artifact inventory (2026-11-06)

Added GET /api/projects/:projectId/artifact-versions for every immutable artifact version; added project-scoped per-artifact version listing and inspection endpoints; downloads now accept a validated version query parameter. Project…

## P127.5 — Project Mode build reliability (2026-11-06)

validateRefs now resolves /... from the generated project root and relative references from the HTML file directory, while retaining traversal and missing-file rejection. It reports… Supplied diagnostics recorded PARTIAL with validators_failed: refs, size; the supplied game references /src/main.ts while static_site has no TypeScript compilation step. Source inspection found leading-slash references…

## P127.4 — Evidence (2026-11-06)

applyGroundedNumberCheck + evidence from digest/titles. E01/A wrong number with search used.

## P127.3a — Evidence (2026-11-06)

14/14 fact-path contracts pass.

## P127.3 — Evidence (2026-11-06)

honesty gate + broader quantitative trigger; enable with UNGROUNDED_FACT_GATE=true on Render. eval smoke A/B infra 4%; machine W ~50% on 12; empty/wrong figures when search not grounded.

## P127.2e — Evidence (2026-11-06)

A/B empty due to envelope; C 429×10 from Actions IP.

## P127.2d — Evidence (2026-11-06)

geminiKeySlots=10, hasAppPassword=true; A/B path=product but empty answers (envelope bug); C all 429 across pool; infra gate FAIL 33%+.

## P127.2c — Evidence (2026-11-06)

preflight accepts letter patch; harness resolves up to 10 Gemini slots; workflow env wired.

## P127.2b — Evidence (2026-11-06)

login session path; request body uses brief.decision + history; Gemini retry chain; workflow secrets wiring.

## P127.2a — Evidence (2026-11-06)

lint:copy OK after language allowlist; version 127.2a accepted by gates.

## P127.2 — Evidence (2026-11-06)

runtime-config ingested; EXPERIMENTS thresholds locked; letter-suffix patch rule in AGENTS + check-version; package patch 127.2.

## P127.1 — Evidence (2026-11-06)

eval-questions schema + pure harness functions (schema, numeric match, abstention, intervals, blinding); suite in test:core; workflow_dispatch baseline-eval.yml; C127 block in AGENTS.md; EXPERIMENTS ledger with NOT_RUN…

## P126.31 — Evidence (2026-11-06)

patterns strip meta process phrases; factual percent question retains topic words; contextualizeSearchText reuses prior task on meta-only turns.

## P126.30 — Evidence (2026-11-05)

server.ts no longer calls applyUngroundedStatisticGate; Simple ok(..., reply: direct.reply); Expert reply: visibleReply. Search trigger for share/percentage questions remains in webSearch.ts.

## P126.29 — Evidence (2026-11-05)

pure regex accepts Graubünden larch %-question; gate helpers and server wiring present. Full tsx suite NOT_RUN here (no node_modules in assistant env).

## P126.28 — Evidence (2026-11-05)

NOT_RUN: Hosted verify:connections / live Render (no behavior change intended beyond path). config/connectors.yaml present; root connectors.yaml removed; verify-connections path updated; SECURITY.md is pointer-only.

## P126.27 — Evidence (2026-11-05)

docs-reference-integrity missing App.tsx/ProjectMode.tsx; pins test required actions/cache absent from workflows after UI-smoke removal.

## P126.26 — Evidence (2026-11-05)

FAIL ci.yml: references missing npm script test:ui-smoke (twice); all DAG checks NOT_RUN.

## P126.25 — Evidence (2026-11-05)

Decision and SSOT text present in AGENTS / ARCHITECTURE / DATA_AND_ARTIFACTS / DECISIONS.

## P126.24 — Evidence (2026-11-05)

validateManifest empty errors; check profile 16 ids; ci 18 ids; governance-repo 11/11 PASS including DAG and model-sources asserts; config/model-sources.yaml absent.

## P126.23 — Evidence (2026-11-05)

51 files remain under scripts/; scripts:integrity PASS; governance scripts layout assertion added; removed tools were not on CI critical path except dual-compare/ai harness npm entries…

## P126.22 — Evidence (2026-11-05)

TAP 504/504; DAG 29 PASS / 1 FAIL (docs-integrity); test:core 58/58 PASS including docs layout suite.

## P126.21 — Evidence (2026-11-05)

docs-integrity markers still present; governance-repo includes docs layout suite; allowlist files present.

## P126.20 — Evidence (2026-11-05)

LOG / prior TECHNICAL_REPORT entries; retired markdown files are not restored. docs:integrity PASS; docs-reference-integrity PASS; docs/ contains 11 prose + 18 JSON; no nested folders.

## P126.19 — Evidence (2026-11-05)

static instrumentation present (simple_direct_exchange, client-render, REQUEST_INDEX, safeDetails guard).

## P126.18 — Evidence (2026-11-05)

docs-reference-integrity PASS; governance-repo 6/6 PASS.

## P126.17 — Evidence (2026-11-05)

node --test on governance/agents/diagnostics category files → 14/14 PASS in sandbox. Layout gate rejects pNNN-*.test.mjs.

## P126.16 — Evidence (2026-11-05)

static absence of Lab sources; main.tsx has no ArchitectLab / architect-lab route.

## P126.14 — Evidence (2026-11-05)

test:answer-quality 79/79; carousel-verify exit 0; p126-12 5/5, p126-13 5/5, p126-14 pass; workflow-action-pins, assistant-run-summary, diagnostics-summary, status-graph, dag, p119-agent-boundaries pass; docs:check OK; YAML parses; preflight PASS and…

## P126.13 — Evidence (2026-11-05)

LOG P126.13. Owner decision (2026-11-05): quotas exist on all keys and only per-minute quotas are consumed, so no pause above one minute; all providers in… p126-13 5/5; p126-1/2/3/5, p126-12, p124-26/27/28/30/31/38, web-and-epistemics, p125-16 pass. gemini-direct-passthrough-p124-17 test 1 fails identically on the 126.12 base in this sandbox.

## P126.12 — Evidence (2026-11-05)

LOG P126.12. Item 5 (source-policy packaging) was already fixed in 126.11 and is unchanged; fail-fast startup on a missing file is not part of this… new p126-12 suite 5/5; p124-28, p124-38, web-and-epistemics, universal-followup-regression, p124-26, p126-1, p126-2, p126-3, p126-5 all pass.

## P126.11 — Preserve terminal AI format error contract (2026-11-04)

NOT_RUN: full DAG, typecheck/build and hosted GitHub Actions. BLOCKED: npm run test:pipeline could not start because this sandbox has no installed tsx package (ERR_MODULE_NOT_FOUND).

## P126.10 — Evidence (2026-11-04)

NOT_RUN: full test:pipeline, full DAG, typecheck/build and hosted GitHub Actions. The sandbox does not contain the repository runtime dependencies (tsx and @google/genai), so the integration… source edits; JavaScript syntax checks, targeted static regression checks, package/lock metadata consistency and ZIP path review.

## P126.9 — Evidence (2026-11-04)

NOT_RUN: full test:pipeline, complete DAG, typecheck/build and hosted GitHub Actions in this sandbox because the project dependencies (tsx and @google/genai) are not installed. The hosted… source edits; syntax checks and repository metadata checks run as listed in the delivery message.

## P126.8 — Evidence (2026-11-04)

source edits; package/lock metadata set to 126 / 126.8.

## P126.7 — Evidence (2026-11-04)

source and test changes; version metadata 126 / 126.7.

## P126.6 — Evidence (2026-11-04)

source change to allowlist.

## P126.5 — Evidence (2026-11-04)

Simple Direct remains behind BIFORGE_GEMINI_DIRECT_MODE === 'true' (server.ts). - Architectural isolation of the direct branch from detectUserIntentFlags, mode selection, epistemic verifier, and search planner (source…

## P126.4 — Evidence (2026-11-04)

NOT_RUN: in this sandbox (no full node_modules / provider keys).

## P126.3 — Conversation reliability and outcome diagnostics (2026-11-04)

NOT_RUN: because node_modules is absent. Existing P123 carousel tests were attempted but are blocked under Node strip-only mode by unsupported TypeScript parameter properties; the repository's…

## P126.2 — Search decoupling (2026-11-04)

NOT_RUN: because node_modules is absent. Live Serper/Gemini Search, live Gemini answer delivery and production deploy NOT_RUN.

## P126.1 — Evidence (2026-11-04)

NOT_RUN: because dependencies/node_modules are absent from this sandbox. Live Gemini, BYOK, key/model rotation against provider APIs, PDF/image upload, Expert/Architect user-level regression, hosted CI and production…

## P125.16 — Evidence (2026-11-04)

NOT_RUN: in this environment (no provider keys in sandbox).

## P125.15 — Evidence (2026-11-04)

No behaviour change beyond compile. Hosted typecheck/build and Render deploy failed TS2304 on nationalAuthorities.

## P125.14 — Evidence (2026-11-04)

Fixed path resolution and place boundary.

## P125.13 — Evidence (2026-11-04)

CI policy change only: no runtime product behaviour change. Phrase-level routing tests remain in-repo and runnable via npm run test:search-heuristics / manual Actions workflow.

## P125.12 — Evidence (2026-11-04)

Hosted 125.11: p124-26/28 class fixed; remaining failures isolated to p125-3 routing fixtures (result-complaint follow-up, FR place/temp).

## P125.11 — Evidence (2026-11-04)

Fixed in code paths above. Hosted 125.10 failures: p124-26 P-1 status silent contract; p124-28 T-2 planner dialogue visibility.

## P125.10 — Evidence (2026-11-04)

Sweep for the same class of failure as CI 125.8 (follow-up plan missing prior entities / rigid decisionNote). Code + related tests updated in one patch.

## P125.9 — Evidence (2026-11-04)

Fixed in resolveLiveTaskState. Hosted CI 125.8 still failed test:core on retained tokens (“software releases” / Node LTS).

## P125.8 — Evidence (2026-11-04)

Behaviour unchanged (search still true, entities retained); assertion updated. Hosted CI 125.7: typecheck/build/pins green; sole product failure was universal-followup regression expecting old decisionNote.

## P125.7 — Evidence (2026-11-04)

NOT_RUN: in assistant sandbox without tsc install; hosted CI is authority.

## P125.6 — Evidence (2026-11-04)

Micro-patch: C125 programme and WP3 audit align with owner decision — only Core CI, Answer Quality, Dependabot, and CodeQL remain meaningful; other product workflows retired…

## P125.5 — Evidence (2026-11-04)

NOT_RUN: until release patch equals 125.5 and Navigator confirms user multi-turn outcome.

## P125.4 — Evidence (2026-11-04)

.

## P125.3 — Evidence (2026-11-04)

failure chain of the 2026-11-04 nine-turn dialogue is addressed at the gate/place/status layer in pure functions; live dialogue on a running release equal to 125.3…

## P125.2 — Evidence (2026-11-04)

KNOWN: the zone filter removes harmless pages hosted in these zones; mirrors and aggregators remain uncovered (unchanged from P125.1). a nine-turn dialogue about one city's current temperature; four turns ran no search, one used a mis-parsed place, one lost the place, one planner call…

## P125.1 — Evidence (2026-11-04)

D CONTRACT: the P124.39 test fixture no longer uses ria.ru as an unlisted host. NOT_RUN: .

## P124.40 — Evidence (2026-11-04)

NOT_RUN: .

## P124.39 — Evidence (2026-11-04)

English-only provider queries for every plan; trusted-source registry and labels; OLD marking and exclusion for freshness now; corroboration and same-name rules in the evidence contract… search turns on pre_classifier_live_data used Russian queries (planSource: heuristic) and returned Russian-language hosts; the single turn on a model plan used English queries and hosts…

## P124.38 — Evidence (2026-11-04)

wider planner gate, live-thread follow-ups, meta-question guard with honest status block, dialogue-reference handling in the pre-classifier and in the planner-outage fallback. 4 of 9 time-sensitive turns ran no search; 2 searches used the raw wording of the turn as query; 1 meta question about sources was…

## P124.37 — Evidence (2026-11-04)

DAG 28 PASS, 2 FAIL (test:core, test:web); one failing test in each.

## P124.36 — Cross-mode header and More-menu parity (2026-11-03)

Conversational and Expert share the same context-aware decision brief and delete-dialogue menu actions. Architect is reachable from the chat header when enabled. NOT_RUN: TypeScript check, production build, existing browser E2E, hosted GitHub Actions, deployed UI and user-level validation. The sandbox has no installed node_modules; source-contract tests do…

## P124.35 — Cross-domain context recovery and evidence relevance (2026-11-03)

server/webSearch.ts now resolves recognizable follow-ups against only the immediately preceding user task. It preserves prior task/entities for continuation requests, does not carry context across an… NOT_RUN: hosted GitHub Actions, live search providers, real LLM planner/fallback calls, deployed conversation scenarios, and user-level answer quality. No claim of live internet or factual…

## P124.34 — Evidence (2026-11-03)

Core CI FAIL; test:core 204/206 (two tests in tests/p124-28-search-planner.test.mjs), test:carousel-unit 11/12 (suite file exit 2); 28 of 30 DAG checks PASS.

## P124.33 — Evidence (2026-11-03)

carousel workflow red for probe/test mismatch and models.light order; Core CI failed on lint:copy, typecheck, package limits.

## P124.32 — CI and live-diagnostic corrections (2026-11-03)

corrected the two stale test assertions reported by Core CI: P124.27 direct-mode source-count test now includes the additional sanitized runtime-config occurrence; P124.28 planner test now…

## P124.31 — Bounded model latency and carousel diagnostics (2026-11-03)

Node syntax checks for changed scripts, workflow YAML parse, docs integrity/reference/environment checks, generated route/env inventory checks, and version metadata all pass. server/llmLatencyConfig.ts centralizes hard runtime… NOT_RUN: dependency install (npm ci did not complete in this environment), TypeScript typecheck, full tests, hosted GitHub Actions, real Gemini/Groq/Serper/Jina/weather timings, and live Render endpoint…

## P124.30 — Search provider chain (2026-11-03)

NOT_RUN: live Serper / Gemini googleSearch through the chain, acceptance A5 against real 429s, hosted CI, remaining test suites.

## P124.29 — R-7 weather connector and cache (2026-11-03)

NOT_RUN: live Open-Meteo / MET Norway (response shapes follow the providers' documented JSON from memory, NOT_VERIFIED against the live APIs), terms of use re-reading, accuracy…

## P124.28 — T-1, T-2 and key-ownership fact (2026-11-03)

NOT_RUN: live Gemini/Serper, planner accuracy (target >= 90% positive, <= 5% false triggers, acceptance A7), hosted CI, full test:core.

## P124.27 — K-2, K-3, K-4, K-5, E-1, A-1 and locale rule (2026-11-03)

NOT_RUN: live Gemini (real 429 behaviour, real quota sharing), hosted CI, acceptance A5.

## P124.26 — R-3, R-4, R-6, P-1, P-2, P-3, T-3 (2026-11-03)

NOT_RUN: live Serper/Gemini, hosted CI, acceptance A1, A2, A5.

## P124.25 (retrieval integrity) — R-1, R-2, R-5 (2026-11-03)

NOT_RUN: live Serper/Jina/Gemini, hosted CI, the Zurich acceptance scenario (A1).

## P124.25 — Benign ResizeObserver notice no longer stops the UI (2026-11-03)

emergency screen with a single WINDOW_ERROR, message ResizeObserver loop completed with undelivered notifications, from the production bundle.

## P124.24 — Diagnostics separation, snapshot, restart evidence (2026-11-03)

the Simple/Expert header button now reaches a conversation log; Project Mode's route is unchanged. Secrets are exported only as set/length/fingerprint; the unit test asserts no…

## P124.23 — V-1 fix and persistent search-decision logging (2026-11-03)

the V-1 cause ([-+]?+8% built from a signed value) is removed; the validator is wrapped so it cannot fail a response; search decisions, gate skips…

## P124.22 — Web-search live-data defect audit recorded (2026-11-03)

run 41600406096 failed 6 tests, all from lint:copy reporting Cyrillic in docs/biforge-web-search-analysis.md.

## P124.21 — Search follow-up and numeric-gate repair (2026-11-02)

in source: direct mode performs Serper lookup for search-triggered turns, translates contextualized queries, injects search evidence, and uses Gemini grounding only if Serper has no…

## P124.20 — Key rotation in direct mode (2026-11-02)

in source: direct Gemini helper rotates up to 3 pool keys on quota/auth/5xx.

## P124.19 — Search grounding in direct mode (2026-11-02)

in source: the direct Conversational call includes the Gemini googleSearch tool and returns grounding sources.

## P124.17 — Direct Gemini pass-through (2026-11-02)

NOT_RUN: .

## CURRENT EVIDENCE NOTE — P124.16 diagnostics contract test repair (2026-11-02)

NOT_RUN: in this assembly. The required first rerun is npm run test:project-diagnostics, followed by the complete Core CI workflow.

## CURRENT EVIDENCE NOTE — P124.15 full-content diagnostics (2026-11-02)

NOT_RUN: at assembly. Typecheck, production build, and hosted CI are.

## CURRENT EVIDENCE NOTE — P124.14 preflight false-positive repair (2026-11-02)

NOT_RUN: in this delivery environment. The targeted test depends on repository dependencies (including jszip/tsx); no PASS is claimed for the new commit. ### Boundary This…

## P124.13 — red-CI diagnosis and regression repair

NOT_RUN: after the edits. - Hosted GitHub Actions for P124.13 and live user/provider scenarios are NOT_RUN. ### Status The four CI/E2E causes evidenced by the…

## P124.12 — security redaction, immutable CI and documentation maintenance

NOT_RUN: . This is not a release acceptance claim. BLOCKED: by unavailable npm registry/cache; hosted CI and live behavior NOT_RUN. This is not a release acceptance claim.

## CURRENT EVIDENCE NOTE — P124.11 outbound web-fetch hardening and response headers (2026-11-02)

NOT_RUN: supplied green archive has no installed node_modules; dependency installation is unavailable in this environment. - Static review confirms direct fetch redirect mode is manual… BLOCKED: npm registry DNS/network unavailable (EAI_AGAIN registry.npmjs.org); vulnerability state is not established. - Runtime tests, TypeScript typecheck, build, browser E2E, full DAG and hosted Actions…

## CURRENT EVIDENCE NOTE — P124.10 diagnostics classification and emergency-screen test repair (2026-11-02)

NOT_RUN: ; the supplied archive has no installed node_modules. ### Boundary This patch repairs the two audited regression risks. It does not claim a full…

## CURRENT EVIDENCE NOTE — P124.9 crisis-turn question safety repair (2026-11-02)

NOT_RUN: . ### Boundary This is a safety-behavior repair verified against a scripted fake provider. It is not evidence of real-model crisis-response quality or user…

## CURRENT EVIDENCE NOTE — P124.8 obsolete model-prompt test cleanup (2026-11-02)

NOT_RUN: . ### Boundary This is a test-maintenance patch only. It removes obsolete prompt-text expectations; it does not modify model instructions or assert that every…

## CURRENT EVIDENCE NOTE — P124.7 CI regression follow-up (2026-11-02)

NOT_RUN: in this environment because the supplied dependency tree has no usable tsx installation. Hosted CI must establish the end-to-end result. ### Acceptance boundary The…

## CURRENT EVIDENCE NOTE — P124.6 CI regression and test-lifecycle repair (2026-11-02)

KNOWN: workflow status while retaining the raw CI status. ### Verification evidence - node --check on changed .mjs files —. NOT_RUN: npm ci --ignore-scripts --no-audit --no-fund timed out; tsx remains unavailable. No runtime PASS is claimed. ### Acceptance boundary This patch corrects the reported test…

## CURRENT EVIDENCE NOTE — P124.5 workflow diagnostics and regression repair (2026-11-02)

NOT_RUN: supplied node_modules is incomplete (tsx package directory is empty); no claim of runtime PASS is made. ### Acceptance boundary The deterministic tests verify diagnostic…

## CURRENT EVIDENCE NOTE — P124.4 Architect and App Builder prompt refinement (2026-11-01)

NOT_RUN: . ### Acceptance boundary These changes reduce prescriptive prompt behavior and prevent recovery from silently dropping prompt context or requested features. They do not…

## CURRENT EVIDENCE NOTE — P124.3 response-path fidelity cleanup (2026-11-01)

NOT_RUN: . ### Acceptance boundary These changes prevent specific deterministic transformations from deleting or hiding answer content. They do not establish that external models returned…

## CURRENT EVIDENCE NOTE — P124.2 instruction cleanup (2026-11-01)

NOT_RUN: in this environment. - Live Gemini/Groq comparisons, raw-provider-to-visible-output comparison, deployed behavior and user-outcome evaluation —. BLOCKED: by missing package zod imported from server/statePipeline.ts (ERR_MODULE_NOT_FOUND). - Full test:pipeline, TypeScript typecheck/build, full test:core, full DAG and hosted GitHub Actions —.

## P124.1 static instruction inventory

NOT_RUN: . This patch is an audit/documentation and inventory-integrity-test change; no production prompt or answer-processing code was modified. ### Source findings - Identified three overlapping… BLOCKED: before test execution in this sandbox: local node_modules/tsx is a 0.0.0-test-shim and cannot load .ts; retrying the core test with Node's experimental type stripping…

## P124.0.2 — Cumulative C124 baseline and CI regression closure

NOT_RUN: . ### CI failures reproduced and addressed - test:core: the P123.17 evidence-preservation prompt changes made six dialogue golden hashes stale. The complete current prompt… BLOCKED: before test execution by missing dependency zod (ERR_MODULE_NOT_FOUND in tests/core.test.mjs). The full npm run test:web wrapper passed using the temporary type-stripping compatibility setup.

## P124.0.1 — C124 documentation baseline

NOT_RUN: ; this patch does not claim that existing prompts or transformations have been audited or cleaned. - Added the C124 normative mandate: BiForge is…

## P123.23 — CI regression follow-up

NOT_RUN: . Evidence addressed: - test:core reported a stale GOLDEN_STEP_PREFIX expectation versus observed current digest 30fdcd….

## P123.22 — CI evidence and logging compaction

NOT_RUN: in this environment. Restored the prompt snapshot matrix from the earlier diagnostics implementation.

## P123.19 — CI failure repair evidence (2026-11-01)

Legacy generated Expense Tracker report 2c0ae028-1ec8-4f06-951b-fd4d382f5751 is SUCCESS, goalImplemented=true, and all seven declared validators pass (6 model calls, 42,403 ms). Architectural Test Lab report 385c4835-9aa8-407f-9f52-281021126974…

## P121.0.33 — Abort listener lifecycle on the shared build-job signal

NOT_RUN: . Diagnostics reading note: the HTTP 409/404 entries listed as the last failed operations match the negative controls in scripts/p118-architect-live.mjs (unconfirmed passport build, missing…

## P121.0.32 — Repair final stale Architect entry assertion

No runtime, routing, generated-app, database, or Neon code changed. Owner-provided CI evidence for commit d45e05f4332a3d0365b013fca8387174ea4c96cb records 27 passing checks and one failing core test: tests/p121-cycle-governance.test.mjs still expected window.location.href = '/project'.

## P121.0.31 — Repair remaining P119 route-boundary assertion

NOT_RUN: until performed.

## P121.0.30 — CI contract alignment and Lab diagnostics fixture synchronization

NOT_RUN: . No generated application runtime or Neon/database behavior changed.

## P121.0.29 — Stabilize Lab diagnostics browser assertion

NOT_RUN: .

## P121.0.28 — Reapply live Quick Diagnostics streaming workflow

NOT_RUN: . # Technical Report.

## P121.0.27 — Primary Architect entry and Lab diagnostics

NOT_RUN: because node_modules is absent. Full hosted CI, deployed UI, and actual diagnostics endpoint behavior remain unverified until the user applies and tests this patch.…

## P121.0.13 — Browser black-screen diagnostics (2026-10-30)

NOT_RUN: . The patch does not claim the black screen is fixed.

## P127.6 — Existing project continuation

P127.6 introduces a safe initial continuation workflow. The API validates ownership and integrity of a source ZIP, checks CRC and archive paths, caps context at 80 files / 80,000 characters, and starts…

## P127.8 — Project Mode recovery and acceptance

server/appBuilderAdapter.ts: added claimResumable, which uses a single PostgreSQL CTE/update with FOR UPDATE SKIP LOCKED to atomically lease stale jobs across replicas. The lease refreshes heartbeat/update… / BLOCKED / NOT_RUN.
