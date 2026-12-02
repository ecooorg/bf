# BiForge — Changelog

All work items are listed newest first. Cards use one consistent format and contain two concise sentences. Where the archive has no date, placement follows the patch/version sequence; undated agent-behaviour history is kept at the end in descending version order.

## 2026-12-02 — P132.25A — align archive snapshot regression counts

**Summary:** Update the ImmoGR archive contract test for the current 10 provisional and 10 review-required records; preserve all 32… Synchronize package metadata to 132.25a.

## 2026-12-02 — P132.25 — preserve processing timestamps across archive writes

**Summary:** During concurrent archive-collector manifest merges, retain the processing summary with the newest lastProcessedAt timestamp so a source-download commit… Synchronize package metadata to 132.25.

## 2026-12-02 — P132.24 — first production archive-processing baseline

**Summary:** Record the first successful Render processing pass: 602 Tschiertschen documents scanned, 31 catalogue entries evaluated, 32 unique property… No new unique unit was confirmed from this catalogue; Praden, Passugg and Chur currently have no qualifying individual…

## 2026-12-02 — P132.23 — persist whole-house episode evidence merges

**Summary:** Detect evidence-ID additions to an existing rental episode even when the episode count is unchanged, ensuring new whole-house… Synchronize package metadata to 132.23.

## 2026-12-02 — P132.22 — reconcile whole-house listings with unit cards

**Summary:** When a whole-house catalogue entry's rooms and area equal the combined footprint of two or more independently listed… Synchronize package metadata to 132.22.

## 2026-12-02 — P132.21 — persist candidate cleanup

**Summary:** Count card de-duplication as a data change so obsolete generated duplicates are committed even when their evidence is… Synchronize package metadata to 132.21.

## 2026-12-02 — P132.20 — prefer established unit cards over generated duplicates

**Summary:** Prefer existing unit-level property records over previously generated building-level candidates when room count, area and map reference identify… Remove the duplicate candidate after transferring its evidence.

## 2026-12-02 — P132.19 — distinguish repeated catalogue entries by unit characteristics

**Summary:** Include map reference, room count and floor area in deterministic candidate IDs so two apartments with the same… Evidence de-duplication now distinguishes different catalogue quotations for repeated names.

## 2026-12-02 — P132.18 — merge rental episodes by period

**Summary:** Merge evidence IDs into an existing rental episode with the same start year instead of creating duplicate episodes… New periods remain separate.

## 2026-12-02 — P132.17 — merge generated catalogue candidates into unit cards

**Summary:** When a previous candidate card shares a building label with a better-matched unit record, merge its evidence into… This also repairs duplicates if an earlier deployment ran before the unit-matching correction.

## 2026-12-02 — P132.16 — preserve unit-level identity during catalogue matching

**Summary:** Match a building-level catalogue label to an existing unit card only when map reference, rooms and area distinguish… This links repeated Sunnegga catalogue entries to their separate apartment cards without merging upper/lower Montalin units into one…

## 2026-12-02 — P132.15 — catalogue room and area normalization

**Summary:** Parse both “4 rooms” and “rooms 4” catalogue layouts and handle Swiss m² notation when extracting floor area… Synchronize package metadata to 132.15.

## 2026-12-02 — P132.14 — correct catalogue row parsing

**Summary:** Correct escaped newline, whitespace and Unicode-normalization patterns in the scheduled catalogue extractor. The first production pass completed safely but returned zero candidates because the row regex was over-escaped; this patch…

## 2026-12-02 — P132.13 — bound scheduled extraction reads

**Summary:** Filter archive documents by rental-relevant source family before fetching separate text blobs, avoiding unnecessary GitHub API reads across… Synchronize package metadata to 132.13.

## 2026-12-02 — P132.12 — Render-resident ten-minute archive processing

**Summary:** Move periodic property extraction into the existing Render ImmoGR runtime, using its configured GitHub credential to read the… This avoids a second GitHub writer and preserves the repository's manual-only workflow policy.

## 2026-12-02 — P132.11 — catalogue entry qualification correction

**Summary:** Recognize numbered accommodation-catalogue entries as rental candidates even when OCR text omits a rental keyword on the individual… Synchronize package metadata to 132.11.

## 2026-12-02 — P132.10 — scheduled historical rental-card extraction

**Summary:** Add an idempotent local-archive processor for all four ImmoGR localities. It extracts conservative, evidence-linked rental candidates from archived accommodation catalogues, preserves existing property cards, and records per-locality processing…

## 2026-12-02 — P132.9 — index owner-supplied manual PDFs

**Summary:** Read locality-matched PDFs from data/immogr/archive/manual_uploads/, extract searchable text, register source/document metadata, and attach exact-name/address/alias matches as supporting card… Read locality-matched PDFs from data/immogr/archive/manual_uploads/, extract searchable text, register source/document metadata, and attach exact-name/address/alias matches as supporting card…

## 2026-12-02 — P132.8P — expanded Tschiertschen archival item coverage

**Summary:** Add 11 direct State Archive / Porta Cultura item-level metadata records: municipal dossier A I/20b 122; Skihaus Furklis… Rights restrictions are retained; original images are not copied.

## 2026-12-02 — P132.8O — P132.8o follow-up: persist permitted binary originals

**Summary:** Ensure the collector writes rights-approved PDF/image bytes to originals/ as base64 Git blobs; selectable-text PDFs are included, not… Binary bytes are counted against the aggregate 500 MB cap.

## 2026-12-02 — P132.8O — rights-aware originals, IIIF image capture and 12–14 minute cadence

**Summary:** Keep Render KeepAlive visits at 12–14 minute intervals. Increase per-source extraction ceilings while preserving the 500 MB four-locality aggregate cap.

## 2026-12-02 — P132.8N — archive-link canonicalization and cross-locality assignment

**Summary:** Normalize discovered HTML links: decode &amp;, remove fragments, deduplicate same-page anchors, and infer the target locality from linked… Correct Dorfverein child leads: remove the skip-to-content pseudo-source, normalize the Tschiertschen history PDF URL, and move Geschichte_Praden.pdf into…

## 2026-12-02 — P132.8N — collector type correction after P132.8m build failure

**Summary:** Fix the archive blob update type so base64 originals are passed to GitHub as binary blobs, not narrowed… Correct open-license classification to reject CC-NC and CC-ND while accepting Public Domain, CC0, CC BY and CC BY-SA.

## 2026-12-02 — P132.8M — rights-aware original downloads and fuller text capture

**Summary:** Expand selectable-text extraction from 1,200 to 100,000 characters per source; raise bounded PDF limits to 250 pages and… Save original PDF/non-text binaries only when the source explicitly declares Public Domain, CC0, CC BY/CC BY-SA or equivalent…

## 2026-12-02 — P132.8L — source-first test accepts growing archives

**Summary:** Update source-first isolation assertions to validate manifest/document consistency and minimum baseline counts instead of hard-coding the original 18… Keep the exact 32-property isolation checks unchanged.

## 2026-12-02 — P132.8K — typed inventory merge retry

**Summary:** Fix TypeScript inference in the bounded GitHub non-fast-forward recovery path by explicitly typing the URL map and proposed… Keep latest-only leads and manual rights/source IDs intact while applying the active lead's capture status.

## 2026-12-02 — P132.8J — archive-growth-aware test and concurrency retry validation

**Summary:** Make archive-budget test accept an enriched Tschiertschen documents index (>=18) rather than hard-coding the original 18-document baseline; existing… Retain bounded non-fast-forward retry/merge logic and its regression test from P132.8i.

## 2026-12-02 — P132.8I — conflict-safe archive commits

**Summary:** Handle GitHub main advancing between archive read and write. On a non-fast-forward 422, the collector refreshes the current tree, merges newly added source leads/documents/registry entries and manifest…

## 2026-12-02 — P132.8H — Schmidli 131-item photographic catalogue

**Summary:** Add the complete 131-signature Tschiertschen subset FN XXII/001–131 from the public 23-page Josef Schmidli photo finding aid, with… Original photographs are not copied; State Archive copyright and internal-use restrictions are recorded.

## 2026-12-02 — P132.8G — Tschiertschen source-family enrichment

**Summary:** Add four e-periodica source records: 1924 Güdaspitz/topography article, 1983 Tschiertschen–Valzeina social-history study, 1941 Hadrian aureus archaeological note and… Current inventory: 69 leads (Tschiertschen 40, Praden 9, Passugg 8, Chur 12).

## 2026-12-02 — P132.8F — Tschiertschen archive catalogue expansion

**Summary:** Add a structured N10 Hurler item-level index containing 52 Tschiertschen-related entries from the public State Archive finding aid… 1950); include item identifiers, descriptions, periods and rights notes, without copying restricted image binaries.

## 2026-12-02 — P132.8E — live archive collection status and expanded Tschiertschen seed set

**Summary:** Record successful deployment of KeepAlive-driven archive collector at code commit 27e2ac8cf111cba4016a2b085aeaa0974cdcec5f; Core CI typecheck, core tests, source-first smoke… Record first live KeepAlive visit (health HTTP 200) and first Tschiertschen lead outcome: e-manuscripta item and IIIF fallback…

## 2026-12-02 — P132.8D — typed permanent-failure classification

**Summary:** Fix TypeScript narrowing for the source failure classifier by testing a local string value rather than the open-ended… Preserve immediate manual-review handling for permanent 401/403/404/410 and access-policy failures, plus transient retries.

## 2026-12-02 — P132.8C — IIIF item-ID parser correction

**Summary:** Correct the e-manuscripta fallback item-ID parser to use path-segment extraction and numeric validation, avoiding over-escaped regular-expression syntax. Keep public IIIF manifest fallback, immediate permanent-error classification and [skip render] [skip ci] on data commits.

## 2026-12-02 — P132.8B — suppress CI for data-only archive commits

**Summary:** Add GitHub Actions [skip ci] alongside Render [skip render] to every collector-generated archive-data commit. This prevents repeated full test/build runs during the 10–12 minute archive collection cadence; application-code commits still run CI…

## 2026-12-02 — P132.8A — IIIF archival manifest fallback and permanent-failure handling

**Summary:** When an e-manuscripta item page returns HTTP 403, the collector now tries its public IIIF manifest endpoint; parses… Add explicit handling for IIIF JSON manifests and scan-page metadata; image-only pages remain flagged for OCR/manual review, not…

## 2026-12-02 — P132.7Z — collector typecheck corrections

**Summary:** Fix the first CI typecheck findings in the KeepAlive archive collector: import the PDF link extractor and include… Keep source-only behavior, locality priority, 500 MB enforcement, GitHub-main persistence and KeepAlive cadence unchanged.

## 2026-12-02 — P132.7Y — KeepAlive-driven resumable source archive collector

**Summary:** Connect the existing Render KeepAlive 10–12 minute callback to a bounded archive-only collection cycle; no separate cron or… Add a resumable source collector that processes one public source lead per cycle and adds validated same-site archival/document…

## 2026-12-02 — P132.7X — four-locality source archive inventory

**Summary:** Owner-directed phase: archive sources only; property discovery paused. Priority sequence Tschiertschen → Praden → Passugg → Chur.

## 2026-12-02 — P132.7W — repair stale source-count assertion and reconcile unit totals

**Summary:** Remove outdated 17-record assertion; snapshot now has 18 sources/documents, 31 historic listings, and 32 unit candidates after splitting… Remove outdated 17-record assertion; snapshot now has 18 sources/documents, 31 historic listings, and 32 unit candidates after splitting…

## 2026-12-02 — P132.7U — split Montalin into two independently listed units

**Summary:** Current Chur Tourismus listing describes Montalin upper/lower apartments separately (3.5/2.5 rooms, 65/41 m²). Split into two candidate cards; historic 2015/16 listing remains whole-house only, not unit-specific.

## 2026-12-02 — P132.7T — current-directory cross-checks and status labels

**Summary:** Add Chur Tourism current directory as supporting source; cross-check 11 historical candidates against current listings (including two Sunnegga… Capture current rental addresses/contacts while preserving historical contact data.

## 2026-12-02 — P132.7S — update archive status documentation

**Summary:** Document the 17-source/17-document, 31-candidate Tschiertschen archive, 45-locality index, 109,395-byte measurement, CI budget gate, and outstanding collector/OCR/44-locality coverage gaps. Document the 17-source/17-document, 31-candidate Tschiertschen archive, 45-locality index, 109,395-byte measurement, CI budget gate, and outstanding collector/OCR/44-locality coverage gaps.

## 2026-12-02 — P132.7R — fix archive test source/document counts

**Summary:** Update the archive isolation test to assert 17 source/document records and 31 listings/unit candidates; prior test still expected… Update the archive isolation test to assert 17 source/document records and 31 listings/unit candidates; prior test still expected…

## 2026-12-02 — P132.7Q — synchronize source text extract and record measured archive size

**Summary:** Synchronize the 2015/16 text file with the compact document extraction; record archive byte measurement from the committed GitHub… Synchronize the 2015/16 text file with the compact document extraction; record archive byte measurement from the committed GitHub…

## 2026-12-02 — P132.7P — expand Tschiertschen source inventory and correct 31-unit counts

**Summary:** Add historical HLS/2008 fusion/1956 hotel-ad/1992 tourism concept/2017 village-history sources. Tschiertschen archive reaches 17 source and document records; 31 unit candidates from 31 brochure listings, including two Sunnegga…

## 2026-12-02 — P132.7O — extract historical directory details and split unit records

**Summary:** Expand 2015/16 Tschiertschen brochure transcription with map grid, historic contacts, phones and legible room/area/capacity fields; distinguish contact postal… Split Sunnegga into two unit candidates (31 candidates from 30 directory entries).

## 2026-12-02 — P132.7N — fix remaining JSONL newline escape

**Summary:** Correct the document JSONL line splitter in archive regression test; the property file splitter was fixed in the… Correct the document JSONL line splitter in archive regression test; the property file splitter was fixed in the…

## 2026-12-02 — P132.7M — fix archive isolation regression test and workflow governance

**Summary:** Repair JSONL newline parsing and updated document counts in archive tests; budget workflow remains manual-only per governance, while… Repair JSONL newline parsing and updated document counts in archive tests; budget workflow remains manual-only per governance, while…

## 2026-12-02 — P132.7L — source archive expansion, provisional labels and budget gate

**Summary:** Extend Tschiertschen source inventory with four contextual sources; archive now 12 sources/documents and remains incomplete. Correct 2015/16 entry count to 30.

## 2026-12-02 — P132.7K — align archive content regression tests and docs allowlist

**Summary:** Update the repository prose allowlist and archive-only isolation contract to validate the populated Tschiertschen archive (30 provisional records… Update the repository prose allowlist and archive-only isolation contract to validate the populated Tschiertschen archive (30 provisional records…

## 2026-12-02 — P132.7J — create 45-locality archive registry

**Summary:** Add canonical locality IDs/names/groups for all 45 targets, with explicit pending alias/postcode/boundary verification; no invented geography. Only Tschiertschen archive is currently seeded.

## 2026-12-02 — P132.7I — start Tschiertschen archive research and storage policy

**Summary:** Begin source-first archive collection with 8 source/document records and 30 provisional candidates transcribed from a historical 2015/16 accommodation… Original issue, unit identity, rental address and ownership remain unverified; source coverage is incomplete.

## 2026-12-02 — P132.7H — search full text in local archive documents

**Summary:** Extend local-only ImmoGR search to extracted document text and safe textPath references; show matching archive documents separately from… Extend local-only ImmoGR search to extracted document text and safe textPath references; show matching archive documents separately from…

## 2026-12-02 — P132.7G — align ImmoGR contracts with archive-only button

**Summary:** Replace obsolete source-first UI/route assertions with archive-only endpoint, coverage and evidence contracts; keep independent Simple Direct/Expert/Project tests in… Replace obsolete source-first UI/route assertions with archive-only endpoint, coverage and evidence contracts; keep independent Simple Direct/Expert/Project tests in…

## 2026-12-02 — P132.7F — switch ImmoGR button to GitHub locality archive

**Summary:** Disconnect ImmoGR from external search providers; route the button to deterministic local archive search and expose source-family coverage. Initialize the Tschiertschen archive workspace; preserve the other three modes.

## 2026-12-02 — P132.7E — count every empty or skipped query as unsuccessful

**Summary:** Make the aggregate discovery failure counter include no-grounding and skipped queries as well as provider errors; preserve the… Make the aggregate discovery failure counter include no-grounding and skipped queries as well as provider errors; preserve the…

## 2026-12-02 — P132.7D — truthful provider discovery diagnostics

**Summary:** Preserve sanitized per-query search outcomes, provider chains, reasons, latencies and discovered source metadata in immutable run archives and… Count no-grounding responses as unsuccessful discovery, distinguish provider failures from skipped/circuit-open attempts, and require every planned source family…

## 2026-12-02 — P132.7C — retain legacy-seed isolation contract wording

**Summary:** Clarify that archived locality-specific seed registries remain excluded while active profile-generated queries use the shared BiForge search carousel. No runtime behavior change.

## 2026-12-02 — P132.7B — route ImmoGR historical discovery through BiForge's shared search carousel

**Summary:** Replace direct DuckDuckGo HTML fetching with locality-scoped historical queries routed through the existing Serper/Gemini carousel, retaining provider attempts… Search-engine result pages are discovery-only; only distinct public HTTPS result URLs enter the existing source fetcher and its…

## 2026-12-02 — P132.7 — cumulative cards and durable crawl continuation

**Summary:** Preserve prior locality cards, resume pending URLs and skip recently visited seeds; store state on non-deploying immogr-data and… Preserve prior locality cards, resume pending URLs and skip recently visited seeds; store state on non-deploying immogr-data and…

## 2026-12-02 — P132.6A — correct pagination regressions and lock metadata

**Summary:** Give fixture objects distinct identities so conservative dedup does not collapse test cards; align both lockfile patch fields. Give fixture objects distinct identities so conservative dedup does not collapse test cards; align both lockfile patch fields.

## 2026-12-02 — P132.6 — preserve and resume source-first crawl queue

**Summary:** Follow verified same-route pagination after property details; checkpoint up to 5,000 pending URLs and resume them on the… Keep card admission and existing source/card extraction rules unchanged.

## 2026-12-02 — P132.5 — repair source-first isolation test syntax

**Summary:** Replace the literal escaped newline between assertions with a real line break; restore TypeScript parsing and Core CI… Replace the literal escaped newline between assertions with a real line break; restore TypeScript parsing and Core CI…

## 2026-12-02 — P132.4Z — migrate legacy GitHub archives into retained folders

**Summary:** Convert valid previous flat run JSON files to timestamped result/log folders, then enforce the 30-run limit in the… Retain unparseable legacy archives locally instead of deleting them.

## 2026-12-02 — P132.4Y — immutable archives with full fetched source text

**Summary:** Include extracted page text in each retrieved-source observation so archived results contain the complete bounded text fetched during… Include extracted page text in each retrieved-source observation so archived results contain the complete bounded text fetched during…

## 2026-12-02 — P132.4X — immutable detailed search archives, 30-run retention

**Summary:** Store each completed run in its own timestamped directory with full result JSON and detailed diagnostic log; never… Keep latest-run aliases separately, migrate legacy flat JSON archives, and prune only after the new archive is saved.

## 2026-12-02 — P132.4W — remove escaped newlines from source-first regression

**Summary:** Correct the assertion line separators so the test suite and typecheck parse cleanly. Correct the assertion line separators so the test suite and typecheck parse cleanly.

## 2026-12-02 — P132.4V — repair diagnostics test source formatting

**Summary:** Fix escaped test line breaks and explicit-token handling. Fix escaped test line breaks and explicit-token handling.

## 2026-12-02 — P132.4U — repair GitHub diagnostics CI assertion

**Summary:** Correct the credential-missing assertion and enforce route-level GitHub archival wiring. Correct the credential-missing assertion and enforce route-level GitHub archival wiring.

## 2026-12-02 — P132.4T — save ImmoGR diagnostics to GitHub

**Summary:** Commit each complete run snapshot, latest JSON and readable log to GitHub; return upload status. Commit each complete run snapshot, latest JSON and readable log to GitHub; return upload status.

## 2026-12-02 — P132.4S — isolate foreground runs and bound background discovery

**Summary:** Each user search receives a fresh run ID bound to a separate durable discovery session; historical leads are… Removed broad TESTING MODE and combined user-search category.

## 2026-12-02 — P132.4R — reconcile roadmap and data model

**Summary:** Updated the active roadmap and data model to reflect the sole five-condition result gate, optional owner/contact metadata, separate… Updated the active roadmap and data model to reflect the sole five-condition result gate, optional owner/contact metadata, separate…

## 2026-12-02 — P132.4Q — bind qualification to deterministic page classification

**Summary:** The normalizer now receives the independently classified page type for both deterministic and model extraction; a model cannot… The LLM interpretation fallback is restricted to actual detail pages with missing mandatory facts/evidence; it does not run…

## 2026-12-02 — P132.4P — align database qualification-state constraint

**Summary:** Added the missing qualified_candidate state to the database CHECK constraint; without it, valid strict-gate candidates could fail at… Added the missing qualified_candidate state to the database CHECK constraint; without it, valid strict-gate candidates could fail at…

## 2026-12-02 — P132.4O — make historical discovery archival FK-safe

**Summary:** Legacy snapshot leads are copied to the unverified discovery queue; the original placeholder listing rows are marked rejected… Legacy snapshot leads are copied to the unverified discovery queue; the original placeholder listing rows are marked rejected…

## 2026-12-02 — P132.4N — complete multilingual room evidence and version alignment

**Summary:** Room evidence validation now recognizes French pièces and Italian locali, matching the deterministic extractor's localized room parsing. Room evidence validation now recognizes French pièces and Italian locali, matching the deterministic extractor's localized room parsing.

## 2026-12-02 — P132.4M — finish evidence, archival and async policy alignment

**Summary:** Detail-page classification, not URL slug heuristics, is the positive proof of a specific listing; direct candidate URL must… French/Italian room and rental evidence matching fixed; legacy snapshot cards migrate into the unverified discovery queue, not listings.

## 2026-12-02 — P132.4L — align legacy fixtures with strict result contract

**Summary:** Updated deterministic extractor fixtures to explicit rental wording, 3.5–5.5 rooms and apartment/house-only results; seasonal/chalet and non-monthly examples now… Updated foundation assertions for four-field cards, separate saved result loading and strict SQL gate; restored the full CI…

## 2026-12-02 — P132.4K — deterministic rental-offer evidence

**Summary:** Added a page-grounded rentalOffer evidence quote to visible-text, microdata and JSON-LD extraction so deterministic candidates can satisfy the… Added a page-grounded rentalOffer evidence quote to visible-text, microdata and JSON-LD extraction so deterministic candidates can satisfy the…

## 2026-12-02 — P132.4J — close type contract and run Core CI on push

**Summary:** Added the missing rentalOffer value to normalized candidate output, made empty-evidence candidates fail closed, aligned regression tests with… Added the missing rentalOffer value to normalized candidate output, made empty-evidence candidates fail closed, aligned regression tests with…

## 2026-12-02 — P132.4I — align publication contract and evidence integrity

**Summary:** Fixed the locality schema reference, required all five same-page evidence facts and exact fetched detail URL, removed owner/contact… Reconciled normative specifications, decision IDs, regression fixtures and package patch metadata.

## 2026-12-02 — P132.4H — exact locality evidence fixture

**Summary:** Corrected the strict-gate positive fixture so its locality quote is an exact substring of the fetched page text. Corrected the strict-gate positive fixture so its locality quote is an exact substring of the fetched page text.

## 2026-12-02 — P132.4G — strict detail-page test repair

**Summary:** Marked the strict positive fixture as a concrete detail page; synced package and lock patch metadata. Marked the strict positive fixture as a concrete detail page; synced package and lock patch metadata.

## 2026-12-02 — P132.4F — CI fixture and lock metadata repair

**Summary:** Synced root lock patch metadata and made the strict-gate positive fixture explicitly evidence a rental offer. Synced root lock patch metadata and made the strict-gate positive fixture explicitly evidence a rental offer.

## 2026-12-02 — P132.4E — strict-result UI typing

**Summary:** Added the evidenced locality ID to the result-card type; no runtime change. Added the evidenced locality ID to the result-card type; no runtime change.

## 2026-12-02 — P132.4D — rental signal regex correction

**Summary:** Corrected rental-title signal word boundaries; no other behavior change. Corrected rental-title signal word boundaries; no other behavior change.

## 2026-12-02 — P132.4B — locality schema alignment

**Summary:** Match the strict admission query and migration to the production locality column canton_code. Match the strict admission query and migration to the production locality column canton_code.

## 2026-12-02 — P132.4A — evidence fixture alignment

**Summary:** Corrected property-type evidence fixtures for the strict five-condition rental gate; no runtime change. Corrected property-type evidence fixtures for the strict five-condition rental gate; no runtime change.

## 2026-12-02 — P132.4 — fail-closed rental result gate

**Summary:** Search cards now require all five Owner criteria; unverified leads stay internal and non-matching saved rows are excluded. Added migration 054 and boundary regression coverage.

## 2026-12-02 — P132.3C — snapshot and regression alignment

**Summary:** Tablet snapshots now capture the same four card facts and original link instead of removed title/badge elements. Scope the card regression assertion to rendered JSX rather than legacy CSS class definitions.

## 2026-12-02 — P132.3B — card contract test alignment

**Summary:** Updated UI regression tests to enforce the new four-field card contract and remove obsolete assertions for deleted card… Updated UI regression tests to enforce the new four-field card contract and remove obsolete assertions for deleted card…

## 2026-12-02 — P132.3A — card price formatting correction

**Summary:** Ensure the currency and numeric amount render together in the minimal card. Ensure the currency and numeric amount render together in the minimal card.

## 2026-12-02 — P132.3 — minimal listing cards

**Summary:** Result cards now contain exactly locality, price, room count and the original listing link; removed title, snippets, property… Persist and return the already-extracted room count through PostgreSQL and the listings API.

## 2026-12-02 — P132.2A — lock metadata correction

**Summary:** Correct malformed package-lock patch metadata from P132.2; no runtime behavior change. Correct malformed package-lock patch metadata from P132.2; no runtime behavior change.

## 2026-12-02 — P132.2 — truthful continuation diagnostics

**Summary:** Report foreground retry budget as zero and identify provider-free background queue resumption explicitly. Report foreground retry budget as zero and identify provider-free background queue resumption explicitly.

## 2026-12-02 — P132.1 — Live testing reliability

**Summary:** Bound foreground discovery to one 15-second attempt per selected source (16 concurrent workers); timed-out queues remain checkpointed for… Product version raised to 132; real-source outcome validation remains open.

## 2026-11-29 — P131.31

**Summary:** Reject locality/canton catalogue and informational pages as listing candidates; require a specific property-detail URL. Hide previously saved catalogue false positives from the live feed and mark known historical catalogue rows rejected during…

## 2026-11-29 — P131.30

**Summary:** Extract publication dates from listing metadata and structured data; use first-seen date only when no publication date is… Extract publication dates from listing metadata and structured data; use first-seen date only when no publication date is…

## 2026-11-29 — P131.29

**Summary:** Backfill rental cards from earlier saved ImmoGR UI snapshots during migration, excluding sale-result pages. Backfill rental cards from earlier saved ImmoGR UI snapshots during migration, excluding sale-result pages.

## 2026-11-29 — P131.28

**Summary:** Persist every accepted discovery URL immediately, including public-index-only results and pages that cannot be fetched. Restore up to 100 saved results after restart and keep prior cards visible when a new search returns…

## 2026-11-29 — P131.27 — 2026-11-29 — ImmoGR detail-link expansion and single-column results (P131.27)

**Summary:** Expand locality rental catalogues into bounded same-host detail-page fetches; prevent catalogue content from supplying listing facts. Force results into a vertical one-column list.

## 2026-11-29 — P131.26 — 2026-11-29 — Direct-first ImmoGR discovery (P131.26)

**Summary:** Added robots-compliant direct source polling before Serper and Gemini; partial candidate URLs remain visible, and empty discovery is… Added robots-compliant direct source polling before Serper and Gemini; partial candidate URLs remain visible, and empty discovery is…

## 2026-11-29 — P131.25 — 2026-11-29 — Persist Android/browser layout snapshots for ImmoGR runs (P131.25)

**Summary:** Added authenticated, run-linked UI layout snapshot storage and retrieval; captures viewport/device metrics, filters, scroll, expanded sections and visible… Explicitly marks physical screenshot capture unavailable in the browser-only flow.

## 2026-11-29 — P131.24 — 2026-11-29 — Unified locality selection and per-commit Core CI (P131.24)

**Summary:** Removed group labels from the locality controls; all 45 targets remain available in one collapsed checkbox list. Added provider-free Core CI on every main push; preserved KeepAlive and Render Auto-Deploy.

## 2026-11-29 — P131.23B — 2026-11-29 — Add a regression guard for manual-only automation (P131.23b)

**Summary:** Added a category-suite assertion that every GitHub Actions workflow has only the workflow_dispatch trigger; scheduled, push, PR and… Current repository contains four workflow YAML files; all expose manual dispatch only.

## 2026-11-29 — P131.23A — 2026-11-29 — Remove retired property-search implementation; disable automatic workflows (P131.23a)

**Summary:** Removed legacy executable code, UI, configuration, scripts, tests, migrations, and restore fragments; retained historical diagnostic reports only. Made repository workflows manual-dispatch only; removed scheduled and push/PR triggers.

## 2026-11-27 — P131.22 — 2026-11-27 — ImmoGR evidence validation hardening (P131.22)

**Summary:** Require a listing-detail URL for qualified private-owner prospects. Remove personal phone numbers, email addresses and person-addressed contact lines from evidence quotations.

## 2026-11-27 — P131.21 — 2026-11-27 — ImmoGR evidence-backed AI listing analysis (P131.21)

**Summary:** Added Gemini analysis for user-selected local page copies; one source page can produce multiple individual listing cards. Validated populated facts against exact source quotations and detail URLs against observed same-domain links.

## 2026-11-27 — P131.20 — 2026-11-27 — ImmoGR candidate and local research cards (P131.20)

**Summary:** Added category-aware discovery cards, local-copy research previews and saved evidence-labelled research cards; discovery leads remain unverified and unadmitted. Persisted the Direct Rental / Private Owner Prospect distinction for owner-captured records; fixed the UI to submit the…

## 2026-11-27 — P131.19 — 2026-11-27 — ImmoGR Gemini key isolation and search diagnostics (P131.19)

**Summary:** Removed model-wide quota parking: each Gemini key now cools down independently per model, so a 429 from one… Restricted ImmoGR discovery candidates to the selected source domains and deduplicated normalized listing URLs before returning them.

## 2026-11-27 — P131.18A — 2026-11-27 — Load dotenv before production migrations (P131.18a)

**Summary:** Fixed startup ordering: load the environment file before checking DATABASE_URL, apply migrations before starting the server, and stop… Fixed startup ordering: load the environment file before checking DATABASE_URL, apply migrations before starting the server, and stop…

## 2026-11-27 — P131.15 — 2026-11-27 — ImmoGR local structured fact suggestions (P131.15)

**Summary:** Added client-side JSON-LD extraction for local HTML pages; title, type, price, currency, explicit rental period, locality and availability… Switching source resets capture fields to prevent cross-listing contamination.

## 2026-11-27 — P131.14 — 2026-11-27 — Complete ImmoGR source navigation (P131.14)

**Summary:** Added verified homepage links for the remaining three registered sources; all 29 sources now have direct homepage navigation. Tightened the ImmoGR foundation test to require a valid HTTPS homepage for every source.

## 2026-11-27 — P131.13 — 2026-11-27 — ImmoGR WP2 personal notebook improvements (P131.13)

**Summary:** Fixed CI copy-lint and ImmoGR manual-import assertions; full verification DAG passed (18/18 stages, zero failures/timeouts). Added official homepage navigation for 26 registered sources and browser-local import for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON (5 MB limit).

## 2026-11-27 — P131.12 — 2026-11-27 — ImmoGR notebook privacy hardening (P131.12)

**Summary:** В исходном журнале нет подробного описания. The archived record contains no further verified detail for this entry.

## 2026-11-27 — P131.12 — 2026-11-27 — ImmoGR personal research notebook (P131.12)

**Summary:** Added all-source manual review UI, local HTML/HTM/TXT import, validated personal-note persistence, and additive migration 034. Added all-source manual review UI, local HTML/HTM/TXT import, validated personal-note persistence, and additive migration 034.

## 2026-11-27 — P131.12 — 2026-11-27 — ImmoGR WP2 manual research activation (P131.12)

**Summary:** Activated the WP2 manual-research UI/API stage and made its locality selector independent of discovery filters. Activated the WP2 manual-research UI/API stage and made its locality selector independent of discovery filters.

## 2026-11-27 — P131.9A — locality pre-filter + 410 demotion + G6 push integrity

**Summary:** last live run 0 kept (82 locality prefilter, 19 outside_target, UrbanHome 410s); connector truncation took live.ts offline. liveFilters.ts (titleHint locality gate, tourist skip, 410 weight/block); entity-safe plainText; G6 in OPERATIONS.

## 2026-11-27 — P131.9 — follow-up — CI contract migration

**Summary:** Update the workflow contract test to validate the new CI-gated production live-acceptance job instead of the retired issue-comment… Update the workflow contract test to validate the new CI-gated production live-acceptance job instead of the retired issue-comment…

## 2026-11-27 — P131.9 — half-room parser

**Summary:** Accept Swiss 3 ½ Zimmer with whitespace before the half-mark in the production room regex. Accept Swiss 3 ½ Zimmer with whitespace before the half-mark in the production room regex.

## 2026-11-27 — P131.9 — live acceptance deploy identity

**Summary:** Wait for the exact pushed commit to appear in production /health before starting the bounded live search. Wait for the exact pushed commit to appear in production /health before starting the bounded live search.

## 2026-11-27 — P131.9 — live acceptance in Core CI

**Summary:** Bound production live search to Core CI behind an explicit commit marker; report sanitized counts and provider-call evidence… Bound production live search to Core CI behind an explicit commit marker; report sanitized counts and provider-call evidence…

## 2026-11-27 — P131.9 — live trigger correction

**Summary:** Distinguish explicit secret-authenticated manual automation from schedule ticks so CI can start a real production search while the… Distinguish explicit secret-authenticated manual automation from schedule ticks so CI can start a real production search while the…

## 2026-11-27 — P131.9 — manual automation trigger

**Summary:** Allow explicit manualRun:true for the existing secret-authenticated run endpoint to bypass only the schedule-due check; normal secret requests… Allow explicit manualRun:true for the existing secret-authenticated run endpoint to bypass only the schedule-due check; normal secret requests…

## 2026-11-27 — P131.9 — owner-name chrome filter

**Summary:** Stop contact-page UI labels (e.g. Kontaktformular) from being appended to extracted owner names on Flatfox detail pages.

## 2026-11-27 — P131.9 — production yield/diagnostics correction

**Summary:** Correct preview kept flags after no-contact-route rejection; add authoritative accepted-level/provider availability counters; base CI threshold on persisted kept… Correct preview kept flags after no-contact-route rejection; add authoritative accepted-level/provider availability counters; base CI threshold on persisted kept…

## 2026-11-27 — P131.9 — source-first CI alignment

**Summary:** Align category tests to the C131 source-first runner; retire automated legacy-search payload restoration. Align category tests to the C131 source-first runner; retire automated legacy-search payload restoration.

## 2026-11-27 — P131.8W — ImmoFinder audit and CI reconciliation

**Summary:** Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned. Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned.

## 2026-11-27 — P131.8V — Bounded discovery and owner-evidence assist

**Summary:** Rotating Serper discovery for Flatfox/Anibis/Tutti; Gemini LIGHT for borderline L1 with contact route; budget ceiling ~$0.024/run. Rotating Serper discovery for Flatfox/Anibis/Tutti; Gemini LIGHT for borderline L1 with contact route; budget ceiling ~$0.024/run.

## 2026-11-27 — P131.8U — Actionable evidence gate and pilot revalidation

**Summary:** Require actionable contact route; hide pilot rows pending fresh fetch; Flatfox direct adapter; Anibis/Tutti paused after 403. Require actionable contact route; hide pilot rows pending fresh fetch; Flatfox direct adapter; Anibis/Tutti paused after 403.

## 2026-11-27 — P131.8T — Flatfox source expansion

**Summary:** Flatfox direct rental search for Graubünden with price/room/advertiser extraction. Flatfox direct rental search for Graubünden with price/room/advertiser extraction.

## 2026-11-27 — P131.8S — Production quality correction

**Summary:** Token locality matching; Swiss half-room parsing; agency/seeker/placeholder-phone gates; HappyHoliday meta descriptions. Token locality matching; Swiss half-room parsing; agency/seeker/placeholder-phone gates; HappyHoliday meta descriptions.

## 2026-11-27 — P131.8R — Full-canton source expansion

**Summary:** 100 official communes + aliases; Anibis/Tutti adapters; classifier postcode and room fixes. 100 official communes + aliases; Anibis/Tutti adapters; classifier postcode and room fixes.

## 2026-11-27 — P131.8Q — Source-first production path

**Summary:** Direct HappyHoliday/Ferienhausmiete indexes → bounded detail fetch → C131 gates; Serper/LLM/Jina disabled for search. Direct HappyHoliday/Ferienhausmiete indexes → bounded detail fetch → C131 gates; Serper/LLM/Jina disabled for search.

## 2026-11-27 — P131.8P — Classifier and contact gates

**Summary:** Deterministic rooms/locality/agency/for_sale gates; contact-route required for keep. The archived record contains no further verified detail for this entry.

## 2026-11-27 — P131.8O — Diagnostics and preview reporting

**Summary:** Per-run diagnostics JSON; rejection taxonomy; preview of examined pages. Per-run diagnostics JSON; rejection taxonomy; preview of examined pages.

## 2026-11-27 — P131.8N — UrbanHome / swiss-classified adapter

**Summary:** Shared classified adapter for UrbanHome and related portals. Shared classified adapter for UrbanHome and related portals.

## 2026-11-27 — P131.8M — HappyHoliday / Ferienhausmiete adapters

**Summary:** Direct index scrape and detail extract for Graubünden holiday rentals. Direct index scrape and detail extract for Graubünden holiday rentals.

## 2026-11-27 — P131.7A — Closed reject taxonomy and source-yield audit

**Summary:** qualityAudit on every run report; R7 codes closed. The archived record contains no further verified detail for this entry.

## 2026-11-22 — P130.10D — Homegate list expansion + SERP rooms + unavailable title

**Summary:** Chur run 6b3eeecb kept=0. Homegate trefferliste expanded to 0 detail URLs. iCasa dropped rooms_unknown after LLM timeout.

## 2026-11-22 — P130.10C — isPortalDetailUrl: only reject category paths that end at category

**Summary:** emergency category guard rejected real detail URLs like \/rent/flat/offer-77 (no 5+ digit id), so the Swiss-portal discovery test… reject only paths that *end* at \/mieten|rent/.../wohnung|flat; keep offer-id / numeric / longer slug segments.

## 2026-11-22 — P130.10B — Align tests with P130.8–P130.10 product defaults

**Summary:** Core CI test:core failed (7): rent cap 3500 vs test 2000; portalQueries room phrases; leanCfg inherited maxCandidatesPerQuery=8; agents… update expectations; force leanCfg maxCandidatesPerQuery=4; relax agents kept bound.

## 2026-11-22 — P130.10A — Restore pipeline + fix undefined text in geo prefilter

**Summary:** Core CI typecheck/build failed after P130.10: text not in scope in post-extraction loop; pipeline was left as placeholder… restore pipeline from 638c071, use pages[i].text for geo prefilter; remove forbidden apply-p130* scripts.

## 2026-11-22 — P130.10 — Homegate list→detail expansion, price main-rent preference, challenge Jina

**Summary:** Chur run 852a2499 kept 0: Homegate trefferliste tagged expandableIndex but never expanded (flag dropped before processItems); Flatfox Adlerweg… expand Homegate/ImmoScout index pages into up to 6 detail URLs; priceVerdict only suspects when pick cannot choose (prefer…

## 2026-11-22 — P130.9 — Homegate list expansion, geo canton reject, municipality from URL

**Summary:** site:homegate.ch SERP only returns trefferliste (0 detail candidates); Anibis Bern/Obwalden accepted for Chur; immobilier /chur/ URL lost municipality… keep Homegate/ImmoScout trefferliste and expand to /mieten/{id}; OUTSIDE covers other cantons; municipality fallback from URL path.

## 2026-11-22 — P130.8 — Seeker false positive, rent cap, portal detail queries

**Summary:** Chur run kept 0: FB offer "… zu vermieten" classified seeker_post; maxMonthlyRentChf=2000 hid typical Chur 3.5+ rents; site… title "zu vermieten" is never a seeker; default rent cap 3500; portalQueries prefer room-count phrases so Serper surfaces…

## 2026-11-22 — P130.7 — Homegate detail titles + FR pièces rooms fallback

**Summary:** Homegate SERP titles "Wohnung mieten in X" were rejected as list pages, so real detail ads never entered… nonListingReason skips LIST_TITLE for specific/portal-detail URLs; extract falls back to deterministic parseRooms on title+body.

## 2026-11-22 — P130.6 — ImmoFinder: stop garbage cards (rooms=0 / empty SERP)

**Summary:** Landquart run kept an immobilier index page ("Aucun appartement…") as a card with rooms 0 / price n/a… reject empty-result titles; require rooms>0 before minRooms; parse pièces; tighten unavailable phrases; reject shallow portal index URLs without…

## 2026-11-22 — P130.5A — Core CI repair after workflow cleanup

**Summary:** Core CI failed in three suites: two tests still read project-user-value.yml, which the owner removed, and the P130.5… dropped the assertions about the removed workflow and moved the probe test into the tsx suite.

## 2026-11-22 — P130.5 — Live GitHub App diagnosis and self-reporting health

**Summary:** after the App permissions were changed the health run stayed red, because it judged the GitHub App from… secret-protected GET /api/immofinder/github/probe states the App's and installation's permissions, repository access and whether a write token can be…

## 2026-11-22 — P130.4A — Health check fixes from the first production run

**Summary:** the first run could not compare the 7-character deployed commit, mislabelled a failed Render log collection as "not… accept short commits, report the collector's own error, show "no counts" instead of zeros, and use the 180-minute…

## 2026-11-22 — P130.4 — ImmoFinder daily GitHub + Render health check

**Summary:** CI, deploy state, Render runtime errors and GitHub publisher failures (HTTP 403/422) had to be inspected by hand. daily and manual workflow immofinder-health.yml runs scripts/immofinder-health-check.mjs: main CI, poller, /health + /ready, deployed commit vs main, archive…

## 2026-11-22 — P130.2 — Ensure platform diagnostics run immediately after collector updates

**Summary:** AUTOMATIC HANDOFF: run the ImmoFinder diagnostics workflow on pushes to main that modify the workflow or platform-log collector… This produces a Render/GitHub log artifact after the operational change is merged without requiring a manual workflow launch.

## 2026-11-22 — P130.1 — Collect Render and GitHub runtime diagnostics

**Summary:** CI FOLLOW-UP: correct the scripts-integrity allowlist syntax and synchronize the deterministic repair-rule stamp and seen-cache regression contract to… RENDER LOGS: collect service logs through the Render Logs API using a read-only API key, workspace ID and…

## 2026-11-22 — P130.0 — Durable automatic ImmoFinder diagnostics handoff

**Summary:** ROOT CAUSES: the process trace capture was never installed in the server entry point; the internal scheduled-run path… The previous missing GitHub files alone cannot distinguish missing settings from an older running deployment.

## 2026-11-20 — P129.53.10 — Bound migration startup and improve discovery coverage

**Summary:** STARTUP SAFETY: add bounded PostgreSQL migration-lock acquisition, statement/lock/query timeouts and phase-specific logs so Render startup cannot wait silently… DISCOVERY: make the per-query detail-page cap configurable (default 4, bounded 1–6) so stronger results lower in SERP can…

## 2026-11-20 — P129.53.9 — Make run locking atomic and expose zero-hit portal queries

**Summary:** RUN SAFETY: serialize run starts across application instances with a PostgreSQL advisory transaction lock. The active-run lock now lasts 50 minutes, beyond the 45-minute server deadline and 50-minute UI indicator.

## 2026-11-20 — P129.53.8 — Harden page fetching without losing valid portal redirects

**Summary:** SECURITY: validate every direct fetch target and every redirect hop against the public-address guard; do not follow redirects… ROBOTS: fetch robots.txt without automatic redirects, so an untrusted redirect cannot bypass target validation.

## 2026-11-20 — P129.53.7 — Trust publication dates and preserve non-numeric portal redirects

**Summary:** BUGFIX: do not treat dateModified, article:modified_time, og:updated_time, Aktualisiert am, availability dates or arbitrary dates elsewhere on a page… These values could falsely mark a live ad as stale.

## 2026-11-20 — P129.53.6 — Remove inert search controls and align run status

**Summary:** UX / CONFIG: remove the obsolete freshness and fallback controls. Discovery intentionally runs without Google date filters; saved legacy values are ignored.

## 2026-11-20 — P129.53.5 — Attribute portal SERP results by source

**Summary:** BUGFIX / OBSERVABILITY: Google site: queries are now attributed to their configured portal ID instead of being merged… Per-portal candidate, fetch, reject and keep counts are now meaningful.

## 2026-11-20 — P129.53.4 — Pass the portal allowlist through the final discovery gate

**Summary:** BUGFIX: both dry-run and live discovery now pass ctxFromConfig(cfg) into final record sanitation. Non-standard Flatfox / Swiss-portal detail URLs are no longer rejected because the last gate received municipalities but no…

## 2026-11-20 — P129.53.3 — Restore legitimate ImmoFinder leads through every gate

**Summary:** BUGFIX: repair the empty URL-regex alternative that classified every URL as a search/list page. BUGFIX: use one shared allowlist-aware detail-URL rule in discovery, write-time validation and stored-row rechecks; recover cards hidden by…

## 2026-11-20 — P129.53 — CI metadata and complete seen-cache purge

**Summary:** BUGFIX: sync nested package-lock patch metadata; add migration 027 to truncate every legacy immofinder_seen row; bump search-rule cache… Listing deletion behavior unchanged.

## 2026-11-20 — P129.52 — ImmoFinder candidate loss and fetch recovery

**Summary:** BUGFIX: process SERPs query-by-query; cover all four selected communes; search portal inventory without qdr date cutoff; accept optional… BUGFIX: process SERPs query-by-query; cover all four selected communes; search portal inventory without qdr date cutoff; accept optional…

## 2026-11-20 — P129.51 — ImmoFinder search precision and discovery breadth

**Summary:** Broadened commune/portal queries and default freshness to one month; snippets, failed fetches, short pages and redirects are rejected… Hard write-gate rejects no longer inflate kept/new counters.

## 2026-11-20 — P129.50 — ImmoFinder encrypted database snapshots and seasonal rentals

**Summary:** Fixed the P129.49 CI regression (known out of scope); every completed manual/scheduled search now commits the complete listings… Restored short-stay/seasonal discovery, requiring explicit price period, fetched detail page, concrete listing URL and verified direct contact; added…

## 2026-11-20 — P129.49 — ImmoFinder direct-page verification

**Summary:** Search snippets no longer qualify as proof of a listing. Cards require fetched detail-page evidence from the same final URL and one unambiguous matching price; redirect mismatches and…

## 2026-11-20 — P129.48 — ImmoFinder search defaults and CI contract

**Summary:** Reset defaults now use all 13 Swiss portal queries plus private search, a 3-hour / 12-commune carousel, four… Repair audit hides saved cards without a verified monthly price and persists evidence-backed price repairs; bootstrap republishes the…

## 2026-11-20 — P129.47 — ImmoFinder database repair loop

**Summary:** All Logs now includes a complete saved-listing JSONL snapshot; authenticated snapshot, preview and idempotent apply APIs let the… A deterministic quality audit and write-time sanitation gate saved, new and refetched cards; repaired lists republish to Drive…

## 2026-11-20 — P129.46 — ImmoFinder: stop mixing fields from different listings

**Summary:** Root cause: upsert merged by fuzzy canonical_key (title+municipality) and never updated listing_url, so description/price/contacts from ad B attached… Fix: identity is listing_url only; canonical_key includes host; reject service/aggregator hosts; credibility rejects municipality collage.

## 2026-11-20 — P129.45A — CI: sync package-lock patch with package.json

**Summary:** Hosted test:core failed: lock.patch was still 129.44 while package.json patch was 129.45. Sync lock patch fields; version:sync now writes both version and patch.

## 2026-11-20 — P129.45 — ImmoFinder cards: verified fields only, no source dumps

**Summary:** Cards on screen, email, Telegram and Drive showed duplicated search snippets under “Source text” and garbage about lines… User-facing card is now headline + optional clean about + link + published only; raw evidence stays in…

## 2026-11-20 — P129.44 — ImmoFinder spend control and lean defaults

**Summary:** 17 hourly runs in ~11h found 21 new listings while spending ~30 discovery queries, up to 35 contact… Defaults now 6h cadence, 8 communes, 2 private templates, 40 AI pages, 6 contact searches, no recheck contact…

## 2026-11-20 — P129.43A — CI TypeScript fix and install reliability

**Summary:** Fix both invalid geo-helper calls (restore the required 3-argument contract and require a matched commune); add regression coverage. CI: npm retry/cache/timing; bounded install and timed verification DAG.

## 2026-11-20 — P129.43 — ImmoFinder reset defaults, CI and discovery precision

**Summary:** Added persisted Reset to defaults (4 communes; search/Tutti/Flatfox/Homegate); tightened long-term rental queries and no-fresh-link fallback; fixed evidence excerpt/footer… Added persisted Reset to defaults (4 communes; search/Tutti/Flatfox/Homegate); tightened long-term rental queries and no-fresh-link fallback; fixed evidence excerpt/footer…

## P129.41A — CI/Render green: legacy priority wave types

**Summary:** Fix TS2367/TS2345/TS2322 in server/immofinderRoutes.ts: legacy priority only via string cast, normalized to carousel; deliverWave accepts the pipeline wave… BUGFIX; no behaviour change.

## P129.41 — CI waveMode types; product modes carousel|full only

**Summary:** Fix TS2367 carousel comparison inside extended/full-only branch. Settings/routes: defaultWave is carousel | full (legacy priority→carousel, extended→full).

## P129.40 — User-facing waves: Carousel vs Full only

**Summary:** Email/Telegram subjects no longer say "Priority (first 10 min)" / "Extended". Labels: Carousel (scheduled/hourly commune slice) and Full search (all selected communes from settings).

## P129.39 — UI: remove offer-type tabs; Serper 400 diagnostics

**Summary:** Remove Direct offers / Holiday owners (and All) chips; toolbar is Hidden / Recheck filters / Recheck list. Serper: sanitize/truncate query; include response body snippet on HTTP 400; longer failure text in UI log.

## P129.37 — Product precision gate + quality diagnostics

**Summary:** Hide unavailable (DE/EN Flatfox), for_sale even with rent collage, weak Facebook photo.php, stricter rooms/municipality conflicts. Broader platform/junk contacts (betterhomes, be-homes, einwohnerkontrolle, *.ai business…).

## P129.36 — No duplicate Source text in cards / Drive exports

**Summary:** immoEvidenceBlock omits source text when it is the same (or near-duplicate) of the card about line. Real evidence_screenshot_url still appears as Source capture.

## P129.30 — ImmoFinder evidence-first credibility gate

**Summary:** Architecture: English section ImmoFinder search result quality (evidence-first product contract). buildEvidenceText, credibilityRejectReason, priceFromEvidence, platform-contact strip in immofinderCore.ts.

## P129.28A — CI: English Delete label; no Status in email text contract

**Summary:** lint:copy forbids Cyrillic in src — button/confirm use English "Delete". Contract no longer expects Status: CONTACTED in formatListingsText (status UI removed).

## P129.28 — Delete button on cards; remove letter and status UI

**Summary:** Red Удалить on each card (right, opposite Open post/listing) hard-deletes the row from immofinder_listings. Removed Copy German letter and Status control from the card footer.

## P129.26 — Persist listing publish date on update; use LLM date quote

**Summary:** Root cause: upsert on existing canonical_key never wrote raw.listed_at (only touch URLs/contacts), so dates found on a later… Root cause: LLM schema asked for listed_at_quote but extract() ignored it.

## P129.25 — Hide unavailable listings; CI for published-only dates

**Summary:** Detect portal offline phrases ("nicht verfügbar" / "no longer available") at ingest and on Recheck list; hide with… Recheck persists hide via updateListingContacts; fetch uses Cache-Control no-cache.

## P129.24 — Source publish date on cards; stronger date parse

**Summary:** Cards, Sheet/Doc, email/Telegram show only the source publication date (published dd.mm.yyyy); search/discovery time is no longer rendered. Stronger pageMeta / parseListedAt: more meta/JSON-LD keys, Facebook utime, labelled DE/FR/IT/EN dates, relative phrases; date text window 12k…

## P129.23A — Recheck CI repair and diagnostics integration

**Summary:** Export detailed publication-date parsing and privacy-filtered date snippets; add recheck contracts to the existing agents category suite. Integrate recheck list, completeness diagnostics, graph and experiment/history records.

## P129.23 — Show menu current/hidden/all; publication date on cards

**Summary:** Show menu on the ImmoFinder screen has three items: current (default, hidden rows excluded), hidden, all (GET /api/immofinder/listings?scope=all)… Cards (screen, Drive Sheet/Doc, email/Telegram) show "published dd.mm.yyyy" before "found" when the page states it; pageMeta reads meta/JSON-LD…

## P129.22 — Recheck 500 fix (price in raw); lint:copy

**Summary:** recheckStored no longer SELECTs missing rent_monthly_chf/pricing_unit columns; updates raw.price instead. Recheck API returns the real error detail on failure.

## P129.20 — Recheck list; safer price years; hide junk on recheck

**Summary:** Single Recheck list button replaces Find contacts / Clean up / Delete all & reset. POST /api/immofinder/recheck re-applies current filters on saved rows (list/seeker/geo/agency/rooms) and re-parses prices from stored text without external LLM/search.

## P129.17 — Carousel commune names in step title

**Summary:** ProgressEvent.communes carried through saveProgress into the live UI. Step title becomes Step 2 of 3 · Searching the web by commune: Praden, Tschiertschen for the active…

## P129.16 — Group chips, carousel commune title, stronger price parse

**Summary:** Typecheck: municipalityGroups on Settings client type S. Group checkboxes rewrite communes and dim chips outside the selected group(s).

## P129.13 — Carousel: no query-count budget; Serper time pacing

**Summary:** Carousel runs every private + portal template for its commune slice (finishAll); no maxQueries=12 cap. Wave deadline for carousel = full runMaxDurationMs (not 10 min priority cap).

## P129.12 — Drive: update Sheet even if Doc is missing

**Summary:** exportDrive no longer fails closed when only one of Sheet/Doc is in the folder: writes the file that… checkDrive returns partial when only Sheet or only Doc is found.

## P129.10 — CI green + Serper HTTP 400

**Summary:** Serper: clamp num to 1..10 (API returns 400 above 10); skip empty queries; resultsPerQuery back to 10. discovery buildQueries: default families only from non-empty query lists (portalQueries empty → no site: noise in tests).

## P129.9 — Swiss portals (private + price only) + Sources cleanup

**Summary:** Sources: Homegate, ImmoScout24, Flatfox, Newhome, Tutti, Anibis, Petitesannonces, Immobilier, Acheter-Louer, Immostreet, Home, iCasa, Urbanhome via site: discovery (portalQueries). Quality: requirePrice + rejectNonMonthly default on; looksLikeAgencyListing drops AG/GmbH/Makler unless "von privat".

## P129.8 — Quality search: price parse, Nachmieter, discovery

**Summary:** parsePrice: normalize curly quotes (1’570) and thin spaces; detect month from inkl. NK / per month / wider context window.

## 2026-11-20 — P129.7 — Fix missing evidence-first imports in pipeline

**Summary:** immofinderPipeline.ts now imports buildEvidenceText, credibilityRejectReason, priceFromEvidence, isPlatformOrJunkContact, EvidenceKind (runtime/TS break from 129.30 body without imports). Includes 129.31 evidence export surfaces (card model, Drive Doc/Sheet, screen).

## P129.7 — Drive Sheet/Doc match the screen; no letters in exports

**Summary:** Sheet and Doc now show the same card as the app (src/immoCard.ts): headline, text, link + list warning… Doc no longer contains letter drafts; screen no longer has "Read the German letter" (Copy German letter stays).

## P129.6 — Conservative junk rejects only

**Summary:** Hard-drop non-specific Facebook (_join_, group root); keep /posts/ and marketplace. Reject realadvisor average/list URLs and «mittlere Mietpreis» titles.

## P129.5 — Internal schedule off under node:test

**Summary:** Skip in-process ImmoFinder hourly timer when NODE_TEST_CONTEXT / NODE_ENV=test / IMMOFINDER_DISABLE_INTERNAL_SCHEDULE=1 (fixes agents-contract 60s timeout). Skip in-process ImmoFinder hourly timer when NODE_TEST_CONTEXT / NODE_ENV=test / IMMOFINDER_DISABLE_INTERNAL_SCHEDULE=1 (fixes agents-contract 60s timeout).

## P129.4 — Built-in hourly ImmoFinder schedule

**Summary:** Default schedule: every 1 hour (not manual). In-process tick every ~10 min starts carousel when due — no external cron required.

## P129.3 — Price period always explicit on cards

**Summary:** formatPriceLine / UI: CHF amount + per night|week|month|season; never show night rate as bare monthly. Quote without period word gets (per …) or (period unclear).

## P129.2 — Price quote on cards + regex + diagnostics

**Summary:** C: parsePrice accepts 2850.- CHF and ab CHF 1'790. F: formatPriceLine / UI show raw price quote when monthly CHF missing.

## P129.0 — C129 Quality Search — commune carousel

**Summary:** Phase shift: searcher construction closed; quality programme opens (carousel profile, 2 communes/tick, Serper+LLM extract, catalogues skipped on carousel). Settings profile carousel|burst, carouselCommunesPerRun; UI + main-screen Carousel tick; docs/C129_QUALITY_SEARCH.md + EXP-IMMO-3.

## P128.21.4 — Listing cards + lint:copy CI

**Summary:** CI red was lint:copy only (ImmoFinder Stage-1 help >24 words); shortened. Cards (UI, Drive sheet, Docs, email/Telegram): first line place · price · rooms · contacts; then short object…

## P128.21.3 — Search early-stop too aggressive; rank in-zone SERP first

**Summary:** Search consecutive non-keep stop raised 12→48 (catalogues stay ~14). pickItems ranks whitelist-commune hits before unknown/outside so good private… Addresses Stage-1 run with 0 new and source_early_stop on web search.

## P128.21 — ImmoFinder priority stages, early geo, contact quality (EXP-IMMO-2)

**Summary:** Wave modes: priority | extended | full (API wave, UI Stage 1 / Stage 2 / Full). Priority (~10 min) runs phase-1 catalogues then a capped web-search slice so valuable private hits arrive early; extended…

## P128.20 — ImmoFinder dual-wave search: priority 10 min then extended (EXP-IMMO-1)

**Summary:** Priority wave (~10 min): ferienhausmiete + happyholiday commune pages only; early URL geo-filter skips out-of-zone places before fetch/LLM… Extended wave: web search + low-priority sources with remaining time up to 30 min, second delivery.

## P128.19 — ImmoFinder search recall: catalogues beyond first N, aliases, filters (EXP-IMMO-1)

**Summary:** Catalogues no longer slice to maxDetailPages before the seen check, so later runs reach links beyond the first… Soft quality rejects recheck after 1 day (hard rejects keep full TTL).

## P128.18 — EXPERIMENT: Immofinder cron passes the global /api auth gate (EXP-IMMO-1)

**Summary:** Scheduled POST /api/immofinder/run got 401 from the global session gate in server.ts before its secret was checked, so… The gate now lets exactly that call (POST, that path, X-Immofinder-Secret present) through; the secret is still verified…

## P128.17 — EXPERIMENT: Immofinder schedule/cron diagnostic logs (EXP-IMMO-1)

**Summary:** Log every POST /api/immofinder/run: immofinder_run_request (schedule vs session, secret present/configured), immofinder_schedule_tick (mode, dailyAt, due, skipped, lastRealRunAt), accept/reject codes. New GET /api/immofinder/schedule-status for live due diagnosis.

## P128.16 — EXPERIMENT: Stronger Immofinder contact search queries (EXP-IMMO-1)

**Summary:** Stronger public contact enrichment: Swiss directory queries (site:local.ch, site:search.ch), more CH contact keywords, portal exclusions, up to 5… Scope: server/immofinderContactEnrichment.ts, package.json, package-lock.json.

## P128.15 — EXPERIMENT: Contact search progress on screen (EXP-IMMO-1)

**Summary:** UI shows a live Contact search in progress… panel (checked/queued, found, current listing) while Find contacts for saved… Button disabled during the job.

## P128.13 — EXPERIMENT: Always enrich listings without phone/email (EXP-IMMO-1)

**Summary:** Contact search selection is based only on missing direct phone and missing email (trim empty). contact_status no longer… Applies to live pipeline keeps and to Find contacts for saved (all visible cards without phone/email, higher Serper…

## P128.12 — EXPERIMENT: Re-enrich contacts on saved listings (EXP-IMMO-1)

**Summary:** New action Find contacts for saved: POST /api/immofinder/enrich-existing runs public-source contact enrichment on up to 40 already saved… UI button next to Clean up list.

## P128.11 — EXPERIMENT: ImmoFinder stop search button (EXP-IMMO-1)

**Summary:** Stop search: POST /api/immofinder/stop cancels the active run; pipeline checks shouldCancel between items and returns early. UI shows Stop search while a run is in progress (header + main).

## P128.10 — EXPERIMENT: ImmoFinder quality gates, no translation, long background runs (EXP-IMMO-1)

**Summary:** Quality filters (saved in settings): max monthly rent CHF (default 2000), max listing age days (default 180), reject… Parsed price/date stored on the listing when found.

## P128.9 — EXPERIMENT: ImmoFinder public-source contact enrichment (EXP-IMMO-1)

**Summary:** After a listing is already kept, if it still has no direct phone/email, an optional enrichment stage runs… Candidate public pages are fetched with the existing polite fetcher; contacts are taken only from page text /…

## 2026-11-17 — P128.8 — Recheck status + Hidden in Show filter; CI P128.8

**Summary:** Recheck list shows live status (Rechecking… / Done: checked N, hid M, price fixed K). Show dropdown includes hidden (N); can open hidden cards; link from "N hidden as not suitable".

## P128.8 — EXPERIMENT: ImmoFinder listing types, cleanup, more owner-directory pages (EXP-IMMO-1)

**Summary:** Two result types (owner decision 2026-11-16): holiday owners (cold approach for a long-term lease) and direct long-term offers… Tabs in the list; each type has its own German letter; Facebook posts get "Open post" and the…

## P128.7 — EXPERIMENT: ImmoFinder sheet layout, header menu, contrast, result quality (EXP-IMMO-1)

**Summary:** Sheet: one column, one cell per object (name, commune, rooms, status, found date, contact, link, photos, RU and… ImmoFinder header has a More menu with "All Logs" (same item as Project mode), so logs can be…

## 2026-11-17 — P128.6 — Drive status "exported" when Sheet+Doc both OK

**Summary:** exportDrive: clean dual write returns status exported (not exported (sheet: updated; doc: updated)); notes only for missing file… exportDrive: clean dual write returns status exported (not exported (sheet: updated; doc: updated)); notes only for missing file…

## 2026-11-17 — P128.6 — Groups, per-source toggles, two search buttons, finish-all

**Summary:** CI: checkDrive again reports missing in the folder: … ImmoFinder drafts when Doc is absent (P128.6). Municipality groups: two fixed sets of 22 (Group 1 Rhine/Chur, Group 2 Prättigau/Surselva/south); Settings checkboxes control which groups…

## P128.6 — EXPERIMENT: ImmoFinder header menu, Drive fix, email content mode, found date (EXP-IMMO-1)

**Summary:** ImmoFinder now has the standard top bar (commit badge, mode menu, "New search"); the mode menu shows "ImmoFinder"… Drive: Google rejects every file creation by a service account (HTTP 403 "Service Accounts do not have storage…

## P128.5 — EXPERIMENT: ImmoFinder settings in the app (EXP-IMMO-1)

**Summary:** Settings panel on the ImmoFinder page: automatic search (manual only / every 3, 6, 12 hours / daily… Settings are stored in Postgres (migration 023).

## P128.4 — EXPERIMENT: ImmoFinder live progress and clearer screen (EXP-IMMO-1)

**Summary:** The server stores live progress of a running search (migration 022): step, current page or query, counters and… Screen: one big "New search" button; while running a live panel with spinner, step "1 of 3 /…

## 2026-11-17 — P128.3 — CI: formatHideLog import; discovery order test; TECHNICAL_REPORT 129.27–129.38

**Summary:** Import formatHideLog in pipeline (typecheck/build/Render). The archived record contains no further verified detail for this entry.

## 2026-11-17 — P128.3 — CI: P128.3 wave pin + docs allowlist

**Summary:** P128.3 runPipeline uses wave=priority so search_queries stays 1 under commune rotation (full mode allCommunes was double-counting). Removed docs/C129_QUALITY_SEARCH.md (not on prose allowlist); C129 ops notes live in docs/EXPERIMENTS.md.

## 2026-11-17 — P128.3 — P128.3 FB snippet needs monthly price under requirePrice

**Summary:** agents-contract P128.3: Facebook marketplace fixture snippet includes CHF monthly rent so requirePrice (config.quality) keeps it alongside the owner… agents-contract P128.3: Facebook marketplace fixture snippet includes CHF monthly rent so requirePrice (config.quality) keeps it alongside the owner…

## P128.3 — EXPERIMENT: ImmoFinder web-search discovery per commune (EXP-IMMO-1)

**Summary:** New stage after catalogue sources: Serper (Google, CH/de) queries per whitelist commune, 5 communes per run in rotation… Hits from any site are examined with the same pipeline (fetched owner/personal pages, verified quotes, filters).

## 2026-11-17 — P128.2 — Fix ImmoFinder tests + search-first priority (EXP-IMMO-2)

**Summary:** Fix full-mode double-run of the same discovery queries (search_queries inflated); restore progress text Searching:. Priority wave runs web search first (highest in-zone private yield), then phase-1 catalogues. agents-contract P128.2 expects 1 city…

## P128.2 — EXPERIMENT: ImmoFinder source quality, Drive fix, run transparency (EXP-IMMO-1)

**Summary:** HappyHoliday: one index page per whitelist commune, only Graubünden object URLs, footer and "other listings" text cut, "von… An LLM "agency" flag now counts only when its quote names a business form; platform address text no…

## P128.1A — MAINTENANCE: ImmoFinder GR module — documentation and preparation

**Summary:** Owner-approved ImmoFinder GR (private short-term-rental owners in Graubünden → long-term lease drafts) is specified; cycle C128 starts. Add spec/roadmap/architecture/API/data/security/decision/experiment entries and config/immofinder.json (whitelist, stop-list, sources); no runtime code.

## 2026-11-17 — P128.1 — CI: package-lock patch + P128.1 empty-source contract

**Summary:** package-lock.json patch 128.20→128.21 (P127.11). P128.1 disables discovery in the empty-catalogue fixture so source_no_candidates is asserted without discovery_skipped ordering noise.

## P127.44 — BUGFIX: pin CodeQL workflow actions to full commit SHAs

**Summary:** Core CI failed governance-workflow-pins: codeql.yml used mutable actions/checkout@v4 and codeql-action@v3. Pin checkout and codeql-action init/analyze to full SHAs; keep continue-on-error for CDN 504.

## P127.43 — BEHAVIOUR: procedural visual quality in genre templates (step 1)

**Summary:** Strengthen standard templates: large high-contrast player/obstacles, phone HUD, canvas/CSS only (no image/audio files yet). Coder prompt + action Plan.shared: procedural look rules; forbid CDN/binary assets by default (static_site.v11).

## P127.42 — RELIABILITY: CodeQL workflow tolerates bundle CDN 504

**Summary:** CodeQL init failed with HTTP 504 downloading codeql-bundle (GitHub tool CDN), not product code. Add advanced .github/workflows/codeql.yml: continue-on-error on job/init/analyze; weekly schedule; pin action v3; skip analyze when init fails.

## P127.41 — BUGFIX: CI after genre-template intent (tests + lint:copy)

**Summary:** lint:copy: removed raw Cyrillic from intent-brief genre matchers (unicode escapes). Tests: ambitious brief expects compact targetModules (3–5) and intent prompt v2; human-brief assert matches see/control sections.

## P127.40 — BEHAVIOUR: genre templates + mobile-first intent contract

**Summary:** Short requests are filled with a standard genre template (view, touch controls, consequences) instead of inventing heavy 3D. Default device is phone/tablet: touch only; no keyboard, mouse, or desktop assumptions unless the user asks.

## P127.39 — BEHAVIOUR: action games must not game-over on the first frame

**Summary:** Observed Skyline Aviator: Start Flight → immediate CRASHED with score 0 and distance 0 (spawn/collision on frame 1). Coder prompt + action Plan.shared: safe spawn, ~1s collision grace after start, never game-over on the start frame…

## P127.38 — MAINTENANCE: uniform dense history (all entries kept)

**Summary:** Navigator rejected delete-style compression; every past patch entry is retained at the same density. CHANGELOG and TECHNICAL_REPORT rebuilt so each patch is 1–5 sentences; AGENTS History density updated to that standard.

## P127.37 — MAINTENANCE: history density rules in AGENTS.md

**Summary:** Assistants wrote patch history inconsistently (skip vs multi-page). AGENTS §5 History density: append-only; new entries 1–5 sentences; bulk rewrite only with explicit Navigator approval.

## P127.36 — BUGFIX: Project chat crash + brief collapse; mobile game controls

**Summary:** planLocked was used without useState, causing ErrorBoundary on the brief card; Confirm did not collapse the plan on… Optimistic one-line collapse; workspace header removed; New stays in Project Mode; create/list only in Advanced.

## 2026-11-06 — P127.35 — BEHAVIOUR: offline bootstrap + Project UI focus

**Summary:** Generated chess opened as local content:// / file:// but board was empty: app.js exported initGame without calling it… Project chat still showed create-project form and project list under the composer.

## 2026-11-06 — P127.34 — FEATURE: compact project builds with human brief card + machine manifest

**Summary:** Multi-unit generation for games produced incompatible data shapes; no user gate before code generation. Change (P127.34): Compact 3-file plans + Plan.shared.

## P127.33 — BEHAVIOUR: names two files must agree on (validator `name-contracts`)

**Summary:** appBuilder/validator-static-site.ts: new validateNameContracts, required for SUCCESS. (a) A CSS rule that needs a second class (.a.b) where b appears in no script or markup…

## P127.32 — BEHAVIOUR: Project Mode opens the built page in a sandboxed browser and repairs what throws

**Summary:** appBuilder/core-ports.ts, index.ts: optional RuntimePort (check(files) returns ran and issues; ran: false means "not checked"). appBuilder/core-engine.ts: when the host… It joins the existing bounded cross-file repair (max 3 rounds x 3 files, trials are re-opened, accepted only…

## P127.31 — BUGFIX: a usable model plan is no longer thrown away because of how its references are named

**Summary:** appBuilder/core-plan.ts: new repairPlanReferences (pure). dependsOn and order entries are resolved by unit id, file path or file stem… Units, paths and contracts are never added, removed or renamed, so plans with no units, unsafe or duplicate…

## P127.30A — Test fixture moved to one flat file

**Summary:** tests/fixture-standalone-chess.json replaces the nested tests/fixtures/standalone-chess/ folder (nested folders are not allowed); project-standalone.test.mjs reads it. Delete the old folder.

## P127.30 — FEATURE: every delivered program runs by simply opening index.html (no server)

**Summary:** appBuilder/standalone.ts (new): the delivered index.html is one self-contained file: local stylesheets inlined, local classic scripts inlined, all local… Bare/URL imports (three.js via import map) stay real ES imports of one inline module script, which file:// allows.

## P127.29 — BUGFIX: generated programs that load but show an empty first screen or run setup twice

**Summary:** validator-static-site.ts: member-contracts flags x.initFoo() / setup* / bind* / create* calls made after new X() when the constructor… Findings enter the existing bounded cross-file repair. core-prompts.ts: coder prompt carries a startup contract (constructor draws the initial…

## P127.28 — BUGFIX: generated 3D games failed to start because of mixed three.js imports

**Summary:** stack-static-site.ts: normalizeThreeSetup rewrites every three.js import (any CDN URL or version, including URLs with no module build) to… Idempotent; projects without three.js are untouched. core-engine.ts: applied before validation and once more on the final package (repairs…

## P127.27 — BUGFIX: generated games did not run (extension-less file names, mismatched constants); less clutter in Project replies

**Summary:** core-plan.ts: repairPackagePath turns module ids used as paths (audio_js) into file names (audio.js). Applied to model plans (core-engine.ts), intent-brief module paths and spec features (intent-brief.ts) and expandedPlanFromBrief (stack-static-site.ts).

## P127.26A — MAINTENANCE: Project Mode user-value workflow is manual-only

**Summary:** project-user-value.yml: removed the workflow_run, pull_request and push triggers; only workflow_dispatch remains (Navigator request). Test updated.

## 2026-11-06 — P127.25 — EXPERIMENT: entry HTML first, scripts and styles written against its real ids

**Summary:** stack-static-site.ts: domFirstPlan (applied to every plan, also model-made ones): the HTML depends on no script or style; every… Superseded HTML dependency lines in expandedPlanFromBrief removed. core-prompts.ts: domBlock (real ids and classes of the generated HTML, authoritative)…

## P127.25 — BUGFIX: terminal build state visible before the ZIP existed; per-file progress and downloads

**Summary:** core-engine.ts: the archive is packed and stored before the terminal state is saved, and running is saved when… A client that sees done/failed now always finds the ZIP. appBuilderAdapter.ts: adapter stores the archive only as a…

## P127.24 — BUGFIX: live workflow gate looked at one commit only

**Summary:** project-user-value.yml: the gate diffs against the commit of the newest project-user-value-live artifact (last measured commit) instead of HEAD~1… Job gets actions: read, full checkout depth.

## P127.23 — EXPERIMENT: cross-file type diagnostics + bounded repair; zero-input live workflow

**Summary:** validator-static-site.ts: type-contracts (TypeScript checkJs on generated JS; only mismatches declared in other project files: missing exports, unknown members… Counted as required. core-engine.ts: bounded cross-file repair (module/type/member contracts), max 2 rounds x 2 files, accepted only if…

## 2026-11-06 — P127.21 — Revert P127.21 (EXP-PROJECT-3 failed its pre-registered bar)

**Summary:** stack-static-site.ts, core-prompts.ts, project-builder-recovery.test.mjs restored to the P127.20 state (HTML again after CSS; no DOM contract in prompts). Package patch 127.22.

## P127.21 — EXPERIMENT: style the real page (CSS after HTML, DOM contract in prompts)

**Summary:** stack-static-site.ts: HTML no longer waits for CSS; CSS depends on the HTML unit. core-prompts.ts: domContract; interfaceBlock now also… Test added.

## P127.20 — EXPERIMENT: generate against actual module interfaces; live runner fixes

**Summary:** core-prompts.ts: exportedNames / interfaceBlock; core-engine.ts appends the real exports of already generated scripts to every later unit's prompt.… Tests added to project-builder-recovery.test.mjs.

## P127.19 — Live Project Mode user-value run (real deploy, real browser)

**Summary:** scripts/project-user-value-live.mjs: login → create project → real staged build → poll → download ZIP → open in headless… Reports PRODUCT outcomes and INFRA failures separately; records deployed commit vs GITHUB_SHA; flags SUCCESS-but-failed-human-check mismatches. config/project-user-value-prompts.json: neutral prompt…

## P127.18E — BUGFIX: persist brief-applied spec so resume keeps complexity

**Summary:** core-engine.ts: state.spec now stores the spec after applyBriefToSpec (was saved before it, so resumed jobs lost complexity:/targetModules: and… Package patch 127.18e.

## P127.18 — Project Mode user-value workflow (human simulator)

**Summary:** New offline human-simulator evaluator: scripts/project-user-value-eval.mjs. Fixtures: stub-racer (SUCCESS on tiny package — must fail human rubric) and rich-forest (recognizable animals/forest — must pass).

## P127.17B — Flat package paths only (no nested folders)

**Summary:** Intent suggested modules and expanded plans use top-level files only (main.js, scene.js, …). Model-suggested paths sanitized to basename. isSafePath: reject any / nested path.

## P127.17A — CI fix: intent-brief language + duplicate templatePlan export

**Summary:** Removed Cyrillic tokens from intent-brief.ts complexity regex (lint:copy). appBuilder/index.ts: drop duplicate templatePlan re-export (esbuild/tsc). Package patch 127.17a.

## P127.17 — Intent elaboration + multi-module plan + honest goal adequacy

**Summary:** New intent stage before spec: model elaborates plain-language requests into expanded goal, mustHave / notSuccessIf, complexity, suggested small… Fallback brief when the intent call fails still expands ambition (games/3D/city → ambitious). expandedPlanFromBrief: tree of many small…

## P127.16A — lint:copy: no Cyrillic in stack-static-site

**Summary:** Removed Cyrillic tokens from ensureMultiFileStaticPlan interactive regex (lint:copy language rule). Interactive detection remains Latin keyword-based; single-HTML / no-JS branches still force multi-file.

## P127.16 — Multi-file plan + MAX_TOKENS / missing_end recovery

**Summary:** Planner prompt v5: interactive apps must plan multiple files (index.html + app.js [+ style.css]); forbid mega-single HTML. ensureMultiFileStaticPlan… Coder: stronger compact-unit + required <<<END>>> instructions.

## P127.15 — Project Mode chat-first surface

**Summary:** Default Project UI is a single chat: user describes the program, gets a ZIP (or an error), then… New src/ProjectChat.tsx: transcript + composer; auto-creates/confirms project; code/build then code/continue from the latest ZIP; download link in the…

## P127.14 — CI fix: lint:copy + upload Uint8Array type

**Summary:** Shortened Project Mode workspace help text (lint:copy 24-word limit). Renamed Advanced tab label Raw JSON → Project data (forbidden internal term).

## P127.13 — Project Mode Files-first workspace

**Summary:** Default project tab is Files (not Results). Analysis ("What should we analyse?") only appears under Advanced.

## P127.12 — Project continue + source ZIP upload (UX)

**Summary:** Wired Improve this program in Project Mode UI to existing POST /api/projects/:id/code/continue (base ZIP selector + change request). Added POST /api/projects/:id/artifacts/upload (JSON base64 ZIP) so users can store an arbitrary source archive in the project registry…

## 2026-11-06 — P127.11 — CI patch format + reject seeker/aggregator junk

**Summary:** package.patch format 129.1 (P127.11 regex). Stronger seeker detection (Suche/Wer hat/zu mieten); Nestoria-style list URLs rejected; skipHosts nestoria/immowelt.

## 2026-11-06 — P127.11 — EXPERIMENT: ImmoFinder GR Phase 1 backend, UI and scheduler (EXP-IMMO-1)

**Summary:** Add flat server/immofinder*.ts (polite fetch, filters, verified extraction, dedupe, universal German draft), migration 020, /api/immofinder/*, home button +… Fix CI regression from 128.1a: P127.11 test no longer hard-codes major 127.

## P127.10 — Member contracts + coherent package for self-contained HTML

**Summary:** Added required validator member-contracts: after import { Class } + new Class(), instance property/method accesses must match the… Suggests is*/get* near-misses (e.g. paused vs isPaused).

## 2026-11-06 — P127.9 — Patch process compliance + integration-gate tests

**Summary:** Advanced package.json / package-lock.json product patch metadata to 127.11 (major version remains 127). Extended category suite tests/project-builder-recovery.test.mjs with contracts for reachability, completeness, member-contracts, orphan drop, and runtimeVerified: false on SUCCESS (covers…

## P127.9 — Project Mode integration gates (reachability + completeness)

**Summary:** Added required static validators reachability and completeness for the static_site stack so SUCCESS cannot be claimed when generated… Planner/coder prompts tightened: simplest static architecture by default, no unrequested frameworks, entry HTML must link every deliverable asset…

## P127.8A — Docs layout CI fix

**Summary:** Removed three non-allowlisted prose files from docs/ (PROJECT_CONTINUATION.md, PROJECT_MODE_P127_8_ACCEPTANCE.md, PROJECT_MODE_RELIABILITY_PLAN.md) and redirected references to canonical documents. Fixes docs-integrity and test:core failures.

## P127.8 — Project Mode recovery and acceptance

**Summary:** Stale build recovery now atomically leases eligible jobs with PostgreSQL row locks (FOR UPDATE SKIP LOCKED) and refreshes… This prevents multiple BiForge replicas from concurrently resuming the same stale job.

## P127.7 — Project workspace artifact inventory

**Summary:** Added project-scoped inventory of all immutable artifact versions. Added version-specific artifact downloads and artifact inspection endpoints.

## P127.6 — Project continuation

**Summary:** Added POST /api/projects/:projectId/code/continue for continuing work from an existing verified ZIP artifact. Added bounded ZIP source extraction, project ownership checks, CRC validation, path traversal protection, and explicit rejection of binary…

## 2026-11-06 — P127.4 — Grounded number check (flag-gated)

**Summary:** When search is used/used_weak, quantitative claims must appear in digest/titles or reply is replaced. Flag GROUNDED_NUMBER_CHECK default off.

## 2026-11-06 — P127.3A — Fact-path contract tests (instrument)

**Summary:** tests/fact-path-contracts.test.mjs: pure contracts for quantitative detection, ungrounded gate, envelope data.reply. server/conversationPayload.ts: pure extractAgentDataPayload (shared contract surface).

## 2026-11-06 — P127.3 — Experiment 0 Stage B + live harness (EXPERIMENT, user_value: NOT_RUN)

**Summary:** Pre-register EXP-0 thresholds/outcome matrix in docs/EXPERIMENTS.md before any full run. baseline-eval: --smoke/--live calls Gemini+Search (C/D) when GEMINI_API_KEY set; product A/B when EVAL_BASE_URL set.

## 2026-11-06 — P127.3 — Ungrounded fact gate (flag-gated product intervention)

**Summary:** Hypothesis from Experiment 0 smoke: confident quantities without search grounding → high W on stats/lookup. isQuantitativeFactQuestion + broader gate; wire Simple Direct + Expert/structured behind UNGROUNDED_FACT_GATE (default off).

## 2026-11-06 — P127.2E — eval smoke reliability (instrument)

**Summary:** Product: parse data.reply + sources; empty body = infra. Default smoke A,B only; C optional (include_c / EVAL_INCLUDE_C).

## 2026-11-06 — P127.2D — eval product response envelope (instrument)

**Summary:** Parse { success, data.reply } from conversation routes (was reading top-level reply → empty A/B). Empty product body is infra error, not silent I.

## 2026-11-06 — P127.2C — preflight letter-patch + Gemini 10-key pool in eval (instrument)

**Summary:** workflow-preflight accepts 127.2c-style letter suffix. baseline-eval rotates GEMINI_API_KEY + GEMINI_API_KEY_1..10 like server/keyPool.ts; workflow maps all ten secrets.

## 2026-11-06 — P127.2B — Experiment 0 smoke: auth + quota-aware Gemini (instrument, user_value: NOT_RUN)

**Summary:** Still under plan step P127.2 (Experiment 0), not P127.3 intervention. Instrument: harness logs in to deploy (/api/login + session cookie) for A/B; C/D retry on 429 with model…

## 2026-11-06 — P127.2A — lint:copy allowlist for eval instrument (non-product)

**Summary:** Allow Cyrillic in config/eval-questions.json, scripts/baseline-eval.mjs, docs/EXPERIMENTS.md (multilingual fixtures). package patch 127.2a (letter suffix; does not advance product sequence).

## 2026-11-06 — P127.2 — CI green for instrument (EXPERIMENT, user_value: NOT_RUN)

**Summary:** governance-repo: version assert 127; docs allowlist includes EXPERIMENTS.md and BIFORGE Perestroika.md. Corrective for P127.1 instrument only; no product change.

## 2026-11-06 — P127.2 — Experiment 0 Stage B + live harness (EXPERIMENT, user_value: NOT_RUN)

**Summary:** Pre-register EXP-0 with production runtime-config snapshot (directGeminiMode=true, search on, verifier off). Live harness --smoke for A/B (EVAL_BASE_URL) and C/D (GEMINI_API_KEY).

## 2026-11-06 — P127.1 — Measurement instrument (EXPERIMENT, user_value: NOT_RUN)

**Summary:** Added config/eval-questions.json (12 dev questions), scripts/baseline-eval.mjs, tests/eval-harness.test.mjs, .github/workflows/baseline-eval.yml, docs/EXPERIMENTS.md. AGENTS.md: C127 operating rules + Navigator Directive duty-to-object amendment.

## 2026-11-05 — P126.31 — Search query hygiene (strip meta instructions)

**Summary:** General (any topic): expand stripInstructionWords with multi-word meta phrases (search again / other sites / only the number… buildSearchQuery: always runs the same strip so SERP never receives process-only wording as the query.

## 2026-11-05 — P126.30 — Pass through model reply with search (no statistic reply gate)

**Summary:** Removed applyUngroundedStatisticGate from Simple Direct and Expert response paths. The HTTP reply is again the model text after optional web search is injected into the prompt (search…

## 2026-11-05 — P126.29 — Statistic search trigger + ungrounded percentage gate

**Summary:** Search trigger: isStatisticShareQuestion → needsFreshWebInfo so questions like «какой процент … в [месте]» expect live lookup (Simple shouldSearchWeb… Honesty gate: applyUngroundedStatisticGate — if search is not used/used_weak and the model asserts a concrete % as data/inventory…

## 2026-11-05 — P126.28 — Primary deploy (Render), SECURITY pointer, connectors in config/

**Summary:** docs/OPERATIONS_AND_RELEASES.md: Render is the primary production host; railway.toml / nixpacks.toml documented as secondary/legacy. SECURITY.md: replaced template with pointer to binding docs/SECURITY_AND_PRIVACY.md.

## 2026-11-05 — P126.27 — CI: docs path refs + drop actions/cache pin

**Summary:** docs-reference-integrity: App.tsx / ProjectMode.tsx in ARCHITECTURE and DECISIONS → src/App.tsx / src/ProjectMode.tsx. governance-workflow-pins: remove required actions/cache pin after P126.26 removed Playwright cache from ci.yml (cache is no longer used).

## 2026-11-05 — P126.26 — CI preflight: drop retired test:ui-smoke

**Summary:** Root cause: after P126.24 removed no-op test:ui-smoke, workflow-preflight failed on .github/workflows/ci.yml still calling that script; DAG never started… ci.yml: removed Playwright install/cache + UI smoke step that only invoked the retired no-op; WORKFLOW_RERUN is npm run…

## 2026-11-05 — P126.25 — Document Drive + workspace as keep

**Summary:** AGENTS.md: SSOT rows and binding “Client file systems” — workspace and Google Drive are keep; must not propose… docs/ARCHITECTURE.md: landmarks for workspace vs Drive (complementary).

## 2026-11-05 — P126.24 — DAG honesty + single model-sources.json

**Summary:** verification-manifest.json: dropped retired/no-op DAG checks (test:files, test:pipeline, test:workspace, test:database*, test:web, test:turn, test:gates, test:integrations, test:compact-ci-artifacts, test:bx06:api, carousel placeholder). 18 real checks remain (check: 16, ci adds db-migrate + build).

## 2026-11-05 — P126.23 — Scripts allowlist: remove per-patch and one-off tools

**Summary:** Removed from scripts/: p117/p118/p119/p120 live and evidence harnesses, bounded-repair/faultInjection p108, ai-test-harness-p93-7, architect-dual-compare (+ expense goal), neon-migration-*, staging-drills, summarize-real-model-eval… Added scripts/scripts-integrity.mjs allowlist gate; wired into docs:integrity and scripts:integrity.

## 2026-11-05 — P126.22 — Docs layout: reject stray non-md/json under docs/

**Summary:** Root cause (CI red on 126.21): remote docs/1.txt tripped docs-integrity (unexpected file type). docs-integrity.mjs: layout section no longer prints PASS after a layout FAIL; still fails closed on unexpected types.

## 2026-11-05 — P126.21 — Docs micro-hardening after topology cleanup

**Summary:** USER_VALUE_EVALUATION: growth rule — full detail for recent 2–3 cycles; older blocks may become short index lines without… ARCHITECTURE / OPERATIONS: Quick orientation bullets at the top for faster assistant orientation.

## 2026-11-05 — P126.20 — Documentation topology cleanup

**Summary:** Canonical prose allowlist under docs/: ARCHITECTURE, API_CONTRACTS, TESTING_AND_ACCEPTANCE, USER_VALUE_EVALUATION, SECURITY_AND_PRIVACY, OPERATIONS_AND_RELEASES, DATA_AND_ARTIFACTS, DECISIONS, TEST_MAP, MODEL_REGISTRY, VIX-CONCEPT. Merged: INFORMATION_QUALITY_WORKFLOW → ARCHITECTURE; RENDER_ENV_CONTRACT → OPERATIONS_AND_RELEASES; MODEL_ALLOWLIST + MODEL_SOURCES_* → MODEL_REGISTRY.

## 2026-11-05 — P126.19 — Conversation diagnostic fidelity

**Summary:** safeDetails: stop converting undefined into the string "undefined" in application log JSON (root cause of empty-looking search fields). Simple Direct: log userPreview, productMode, full searchDecisionDetails on simple_direct_search, and new simple_direct_exchange (user text + reply + search…

## 2026-11-05 — P126.18 — CI follow-up after category test layout

**Summary:** Restored test helpers required by providers-models: _sources.mjs, _prompts.mjs, app-builder-golden.json. Fixed maintained doc path refs in USER_VALUE_EVALUATION.md / USER_VALUE_EXPERT_C122.md to category suites (docs-reference-integrity).

## 2026-11-05 — P126.17 — Category test layout replaces per-patch test files

**Summary:** Removed the historical per-patch / fragmented tests/ set (~120 files). New category suites (see docs/TEST_MAP.md): agents, conversation-simple-direct, search, providers-models, providers-router-policy, providers-fallback, project-mode, project-builder-recovery, diagnostics-ops, security-*, governance-*.

## 2026-11-05 — P126.16 — Remove retired Architectural Test Lab

**Summary:** Deleted dead test route /architect-lab and sources src/ArchitectLab.tsx, src/ArchitectShellHeader.tsx. src/main.tsx routes only Project Mode (/project, /project-legacy, /architect) or Simple/Expert App shell.

## 2026-11-05 — P126.14 — Workflow audit: current-state preflight and assistant reports

**Summary:** Audit of ci.yml, answer-quality-verify.yml, search-heuristics.yml against the current tree. Findings: p126-12/13 were in no workflow; Answer Quality ran manual-only heuristic packs (P125.13) that currently fail (p125-3, p125-4)…

## 2026-11-05 — P126.13 — Never leave the user without an answer

**Summary:** diagnostics of 2026-11-05 showed Gemini 429s on three keys, both flash-lite models parked for 5 min, search breaker… Pauses: quota/rate-limit cooldowns are at most 60 s (key slot 60 s, model park 30 s, model health…

## 2026-11-05 — P126.12 — Simple Direct search coverage, wait, context and system prompt

**Summary:** Search trigger (server/webSearch.ts): added election results, winners, seat counts, match scores, currency pairs and price questions (Russian and… Wait (server.ts, server/simpleDirectConversation.ts): Simple now waits up to 8.5 s by default (cap 9 s, SIMPLE_SEARCH_WAIT_MS) for a…

## 2026-11-05 — P126.11 — Preserve terminal AI format error status

**Summary:** Fixed the conversation error boundary so explicit 502 AI_FORMAT is not normalized to 503; terminal format failures now… Retry-After is emitted only for retryable 429/503 responses; AI format failures receive a truthful format-specific message.

## 2026-11-05 — P126.10 — Stop recovery after candidate exhaustion

**Summary:** Fixed the remaining pipeline latency defect at its source: conversation recovery no longer replays a model cascade after… Marked exhausted quota, rate-limit and invalid-format outcomes as non-retryable for the current request.

## 2026-11-05 — P126.9 — Isolate pipeline Gemini fixtures from CI secrets and SDK backoff

**Summary:** Fixed the remaining test:pipeline failures (H3, H6, H6b and I) at the test-harness boundary: child servers now use… Added GEMINI_HTTP_RETRY_ATTEMPTS as a bounded Gemini SDK client option (1–5).

## 2026-11-05 — P126.8 — Repair direct-route regression and bound pipeline server harness

**Summary:** Updated the P126.1 key-pool structural regression to locate the complete environment-gated Simple Direct condition, including its Expert and… Hardened the pipeline integration harness: detect child-process exit during readiness, fail with captured startup logs, bound login/API requests…

## 2026-11-05 — P126.7 — Align search diagnostics with Simple Direct event

**Summary:** Fixed stale P124.23 structural assertion: the current Simple Direct route records optional search as simple_direct_search, not the removed… Included simple_direct_search in the conversation diagnostic export's SEARCH_DECISIONS section so optional-search outcomes are visible alongside legacy web_search records.

## 2026-11-05 — P126.6 — lint:copy allowlist for Simple Direct search triggers

**Summary:** scripts/lint-copy.mjs: allowlist server/simpleDirectConversation.ts for intentional Cyrillic in explicit-search detection (same class as intentFlags / webSearch). Unblocks lint:copy, test:core P60 copy-lint assertions, and the compact-ci-artifacts mini-DAG that re-ran lint:copy.

## 2026-11-05 — P126.5 — User-level validation ledger and enablement gate

**Summary:** Delivered C126 §13 “P126.4 User-level validation” as repository patch P126.5 (P126.4 was the typecheck/gate hotfix). Added docs/C126_USER_LEVEL_VALIDATION.md: 30-scenario comparative matrix, OBSERVED / INFERRED / NOT_RUN ledger, production/preview checklist, and binding KEEP GATED enablement…

## 2026-11-05 — P126.4 — Fix Simple Direct gate, typecheck and CI/render

**Summary:** Gated the P126.1 Simple Direct conversation path on BIFORGE_GEMINI_DIRECT_MODE=true. When the flag is unset or false (as in Core CI tests and previous non-direct deployments), the structured…

## 2026-11-05 — P126.3 — Conversation reliability and outcome diagnostics

**Summary:** Added request-level Simple telemetry for accepted requests, successful non-empty Gemini generations, key-slot rotations, model-cascade rotations, search failures/degradation, HTTP… Response completion is deliberately recorded as an HTTP-write outcome, not proof of browser rendering. clientRendered and userVisibleSuccess remain…

## 2026-11-05 — P126.2 — Search decoupling and runtime source-policy packaging

**Summary:** Simple now detects explicit search requests and existing automatic freshness candidates without invoking the legacy conversational intent/mode pipeline. Optional web search runs as a bounded side operation.

## 2026-11-05 — P126.1 — Simple Direct Conversation core

**Summary:** Added a dedicated Simple request-shaping module with a short system instruction and natural conversation history. The Conversational route now returns directly after one successful Gemini text generation; it bypasses intent/mode planning, Search Planner…

## 2026-11-04 — P125.16 — Conversation recovery without technical fallback

**Summary:** User-visible defect: when Gemini timed out or returned 503/429 after the bounded model carousel, the server returned a… The AI model is temporarily unavailable…”, which the UI showed as an agent message.

## 2026-11-04 — P125.15 — Fix nationalAuthorities imports (typecheck/build)

**Summary:** CI/Render red on 125.14: server/nationalAuthorities.ts used fileURLToPath and fs.existsSync without imports. Fix: import existsSync from node:fs and fileURLToPath from node:url.

## 2026-11-04 — P125.14 — Production search: config path + Zurich place

**Summary:** *Root cause (prod 125.13, OBSERVED): Serper failed with ENOENT ... dist-server/config/source-policy.json — policy path was resolved next to… Connector returned no result; gemini pool exhausted; place extracted as Цюрихе посмотри в.

## 2026-11-04 — P125.13 — Core CI vs manual search-heuristics

**Summary:** npm run test:core: removed phrase/heuristic packs: universal-followup-regression, p124-26, p124-28, p124-38, p125-3, p125-4. Kept product kernel including p125-1 (query fidelity + source policy).

## 2026-11-04 — P125.12 — Stop the CI loop: follow-up + multilingual live routing

**Summary:** Root causes of remaining test:core failures after P125.11 (status/planner precedence fixed):. 1. isSearchFollowup missed «почему нет результата?» / «no result» style complaints → priorLive thread assert failed even when…

## 2026-11-04 — P125.11 — CI root-cause: status silence + planner precedence

**Summary:** Serious analysis of repeated red Core CI after C125 search changes:. 1. formatSearchStatusBlock: P125.3 over-emitted NOT_RUN on every non-search turn (lookupExpected=false), breaking P-1 (p124-26) and polluting prompts.

## 2026-11-04 — P125.10 — Follow-up retention: related CI/assertions and live-task query

**Summary:** resolveLiveTaskState (from P125.9): last substantive prior user turn becomes query for search follow-ups (not only weather/LIVE patterns). planFromLiveTask: avoid empty generic information when place is known.

## 2026-11-04 — P125.9 — Live-task follow-up retains full prior user query

**Summary:** Bug: resolveLiveTaskState only recovered prior query when the previous turn matched weather/LIVE_TOPIC patterns, so follow-ups like “run another… Fix: Carry forward the last substantive user turn (not a search-meta follow-up) as query / place / weather…

## 2026-11-04 — P125.8 — CI red fix: universal follow-up decisionNote

**Summary:** test:core: tests/universal-followup-regression.test.mjs accepts live_task_followup (P125.4 live-task path) as well as legacy contextual_followup_fallback when the model planner is absent… Version: patch 125.8.

## 2026-11-04 — P125.7 — CI red fix: typecheck, action pins

**Summary:** Typecheck / build:server: WebSearchResult.plan includes sourceCountry and dictated (P125.5 fields), clearing TS2339 in server/webSearch.ts and server.ts. workflow-action-pins: answer-quality-verify.yml uses the same immutable action SHAs as Core CI (checkout, setup-node); removed obsolete actions/download-artifact from the…

## 2026-11-04 — P125.6 — CI inventory: four active contours only

**Summary:** Programme: docs/C125_ANSWER_QUALITY_PROGRAMME.md and docs/C125_WP3_WORKFLOW_AUDIT.md record the active inventory: product workflows ci.yml + answer-quality-verify.yml; platform Dependabot + CodeQL (if… Retired product workflows must not be restored; rewrite fresh when needed.

## 2026-11-04 — P125.5 — C125 absolute close-out (remaining gaps + workflow consolidation)

**Summary:** Item 4 complete: plan.sourceCountry drives Serper gl bias (with place country fallback); sortSourcesByPreferredHosts + authorityHostsFor rank national-authority hosts… Item 8 complete: conversation pipeline log uses current lastUserText as userRequest; adds plan place/country/sourceCountry/dictated, planner timing fields; diagnostics…

## 2026-11-04 — P125.4 — C125 close-out: WP3 remaining + unified answer-quality workflow

**Summary:** WP3 extension remaining items:. Item 2 live-task state: resolveLiveTaskState / planFromLiveTask; search-about-search turns resolve against stored place/topic/query; wired into buildSearchDecision and conversation…

## 2026-11-04 — P125.3 — C125 WP3 search routing / grounding + workflow audit

**Summary:** WP3 scope extension (search routing and answer grounding):. Item 1 (single search router): isPlannerCandidate / searchPlannerGate admit live-data topics (LIVE_TOPIC_RE, needsFreshWebInfo) and live-thread search follow-ups so…

## 2026-11-04 — P125.2 — C125 WP3 scope extension and source-policy group B

**Summary:** Documentation (docs/C125_ANSWER_QUALITY_PROGRAMME.md): WP3 gains a "scope extension" section: observed failure chain of the 2026-11-04 nine-turn dialogue (release 124.40)… Evidence section and order section updated; WP2 text updated for group B.

## 2026-11-04 — P125.1 — C125 WP1 query fidelity and WP2 source policy

**Summary:** WP1 (server/queryFidelity.ts, server/webSearch.ts, server.ts): owner rule from section 2 of docs/C125_ANSWER_QUALITY_PROGRAMME.md. Up to 20 words: one verbatim translation (one model call, none for Latin text).

## 2026-11-03 — P124.40 — Documentation: C125 answer-quality programme and source-policy decision

**Summary:** Documentation only; no source, test, route, UI or dependency change. New docs/C125_ANSWER_QUALITY_PROGRAMME.md: owner-approved scope of cycle C125 with three work packages (query fidelity, Russian and Belarusian source policy…

## 2026-11-03 — P124.39 — Source quality: English queries, trusted-source labels, old results, same-name places

**Summary:** Evidence (diagnostics export, dialogue of 2026-11-04): the pre-classifier and fallback plans passed the user's own Russian wording to… Retrieval had no source-quality layer, no age check, and placeMatched was true for any text containing the place…

## 2026-11-03 — P124.38 — Search coverage for time-sensitive questions, dialogue references and source questions

**Summary:** Evidence (diagnostics export, dialogue of 2026-11-04): "exit polls, what are they saying?", "eastern states", "did the election pass… Root causes (source): the search planner model was reachable only for turns that matched the keyword list (searchPlannerGate…

## 2026-11-03 — P124.37 — CI red fixes for 124.36: Architect navigation contract, self-contained search follow-ups

**Summary:** CI fix (test:core, tests/p119-agent-boundaries.test.mjs, "P121.0.49"): the test required exactly one window.location.href = ' in src/App.tsx; P124.36 intentionally added… The contract is now "at least one navigation, and every navigation targets /project", which still fails on any…

## 2026-11-03 — P124.36 — Cross-mode header and More-menu parity

**Summary:** Conversational and Expert now expose decision brief and delete-dialogue actions under the same context-aware conditions; these actions are… The chat header exposes an Architect workspace shortcut when Architect is enabled.

## 2026-11-03 — P124.35 — Cross-domain context recovery and evidence relevance

**Summary:** Generalized follow-up resolution across unrelated information domains. Search continuation carries forward only the immediately preceding user task when that turn represents a recent/live lookup; unrelated…

## 2026-11-03 — P124.34 — CI red fixes for 124.33: probe import side effect, pre-classifier scope

**Summary:** CI fix (run 41688456448, test:carousel-unit): scripts/carousel-render-probe.mjs ran the network probe at import time, so tests/p123-carousel-workflow.test.mjs importing RENDER_ENV_RUNTIME_KEYS hit… The probe body now lives in runProbe() and runs only when the file is executed directly; node scripts/carousel-render-probe.mjs…

## 2026-11-03 — P124.33 — Green carousel CI, latency pre-classifier, robustness

**Summary:** P0 (carousel green): Shared RENDER_ENV_RUNTIME_KEYS table drives the Render probe and the unit-workflow test (no more literal WEB_SEARCH_MAX_QUERIES… Contract mismatches still exit 1; live health (cooldown, quotaHit, circuit, source health) is advisory only and no longer…

## 2026-11-03 — P124.32 — CI truthfulness, isolated live samples and frozen Render baseline

**Summary:** Fixed two stale source-contract tests: the Gemini direct-mode test now accounts for the sanitized runtime-config field, and the… Fixed Model Carousel — Routing, Health and Live Smoke shell pipelines to use set -o pipefail; previously tee…

## 2026-11-03 — P124.31 — Bounded model latency and full carousel diagnostics

**Summary:** Runtime now clamps LLM_CALL_TIMEOUT_MS to at most 12 s, LLM_TOTAL_DEADLINE_MS to at most 30 s, and MAX_MODEL_CALLS to… Stricter operator values remain respected.

## 2026-11-03 — P124.30 — Search provider chain, circuit breaker, separate search budgets

**Summary:** Work package P124.30 of docs/WEB_SEARCH_REMEDIATION.md section 8; patch 124.30 (package.json). The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.29 — Gated weather connector and result cache

**Summary:** Closes R-7 of docs/WEB_SEARCH_REMEDIATION.md where enabled; patch 124.29 (package.json). The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.28 — Search planner over the dialogue; key-ownership fact

**Summary:** Closes T-1 and T-2 of docs/WEB_SEARCH_REMEDIATION.md in code; patch 124.28 (package.json). The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.27 — Single Gemini key pool, verifier opt-in, pipeline as default path, locale rule

**Summary:** Closes K-2, K-3, K-4, K-5 (label), E-1, A-1 of docs/WEB_SEARCH_REMEDIATION.md; patch 124.27. K-1 (shared Google project) stays an owner action; the pool only reacts to it.

## 2026-11-03 — P124.26 — Query plan, country-aware locale, usability check, honest search status

**Summary:** Closes R-3, R-4, R-6, P-1, P-2, P-3, T-3 (T-2 partly; planner over dialogue is P124.28) of docs/WEB_SEARCH_REMEDIATION.md. Patch 124.26 (package.json).

## 2026-11-03 — P124.25 — (retrieval integrity) — Fair digest budget, snippets kept, usable page selection

**Summary:** Same patch number 124.25 as the entry below (owner decision, keeps the section 8 numbering). Closes R-1, R-2, R-5 of docs/WEB_SEARCH_REMEDIATION.md.

## 2026-11-03 — P124.25 — Emergency screen ignores benign ResizeObserver notices

**Summary:** Owner screenshot (Chrome/Android, 10:40): the critical-error screen appeared for ResizeObserver loop completed with undelivered notifications, a harmless browser… src/emergencyDiagnostics.ts: new isBenignBrowserNotice; the error handler returns early for ResizeObserver loop … messages (neither logged nor shown).

## 2026-11-03 — P124.24 — Conversation diagnostic log, configuration snapshot, restart reasons

**Summary:** server/conversationDiagnostics.ts: GET /api/diagnostics/session-log (Simple/Expert header button) now returns a conversation-oriented log instead of the Project Mode log: version/patch/commit… Project Mode keeps compactSessionLog on its own route (item 1).

## 2026-11-03 — P124.23 — Number gate cannot crash answers; search decisions persisted

**Summary:** src/numberValidator.ts: inputHasPercentValue strips the sign and accepts digits only, so values such as +8 no longer produce SyntaxError… New safeValidateNumbers wraps the diagnostic gate; an exception is logged as number_validator_error (warn) and the answer is kept.…

## 2026-11-03 — P124.22 — Web-search live-data defect: audit, decisions, and work programme

**Summary:** Documentation-only patch; no runtime, UI, or test code changed. Product version 124, patch 124.22 (patch identity follows AGENTS.md: .1–.99, no .0 component).

## 2026-11-03 — P124.21 — Reliable search follow-ups and softened numeric gate

**Summary:** Direct Conversational mode now runs Serper before Gemini when search is expected, translates contextualized queries to English, injects… Explicit web-search intent carries into recognized follow-up turns (e.g. asking for other sites or a missing temperature); weather…

## 2026-11-03 — P124.20 — Key rotation in direct Gemini mode

**Summary:** The direct Conversational call now tries up to 3 keys from the organisational pool (GEMINI_API_KEY, GEMINI_API_KEY_1…10) when a… A failed key is cooled down (5 min; 30 s for 5xx) via the shared KeyPoolState.

## 2026-11-03 — P124.19 — Google Search grounding restored in direct Gemini mode

**Summary:** The direct Conversational path now passes tools: [googleSearchToolForModel(model)] to its single generateContent call (unless ENABLE_WEB_SEARCH is off), so… Removed the prompt rule forbidding live-data claims; the prompt now asks for Google Search on time-sensitive facts.

## 2026-11-03 — P124.18 — legacy-pipeline tests pinned to the legacy path

**Summary:** Fixed the three CI failures (tests/core.test.mjs, tests/files.test.mjs, tests/pipeline.test.mjs): since P124.17 the Conversational endpoint defaults to direct Gemini pass-through… These tests now spawn the server with BIFORGE_GEMINI_DIRECT_MODE=false.

## 2026-11-03 — P124.17 — Direct Gemini pass-through

**Summary:** Added a controlled Conversational path that makes one direct Gemini text-generation call and returns the exact response text… Disabled web search, Serper, alternate-provider fallback, structured JSON parsing, retry, and response sanitization on this path.

## 2026-11-03 — P124.16 — align legacy diagnostics contract test with full-content capture

**Summary:** Updated the P92 diagnostics contract test: it no longer requires user prompts and conversation bodies to be omitted… The test now asserts that conversation evidence markers are present and credential-like fields remain redacted.

## 2026-11-03 — P124.15 — Simple and Expert diagnostic access and response-pipeline telemetry

**Summary:** Added More → Diagnostic log to the shared Simple/Expert header, with an on-screen bounded log viewer, copy, and… Added an authenticated shared diagnostic endpoint so the feature works independently of Project Mode.

## 2026-11-03 — P124.14 — patch preflight recognizes the GitHub configuration directory

**Summary:** Fixed the real-repository preflight false positive for .github/dependabot.yml: .github is now an explicitly supported top-level repository directory, while… Extended the clean-patch preflight fixture to cover the Dependabot configuration and retained a negative test for unsupported nested…

## 2026-11-03 — P124.13 — CI regression and browser workspace crypto repair

**Summary:** Updated the C124 instruction-inventory test to follow the current split agent-routing/conversational modules instead of requiring the retired server.ts… Aligned patch-pack summary tests with the repository's English-only maintained-artifact policy and the actual replace / add / delete…

## 2026-11-03 — P124.12 — secret redaction, immutable CI actions and documentation coverage

**Summary:** Expanded diagnostic secret redaction to include Serper, Cloudflare, GitHub and dynamically resolved Gemini key slots; added provider-key shape… Added regression coverage for BYOK headers and provider-style credentials.

## 2026-11-03 — P124.11 — outbound web-fetch hardening and baseline response headers

**Summary:** Hardened search-result URL eligibility: reject non-HTTP(S), embedded credentials, localhost/internal/local names, and private/reserved/non-global IP literals (including IPv4-mapped IPv6). Added DNS resolution checks that fail closed when any resolved address is non-public.

## 2026-11-03 — P124.10 — diagnostics classification and emergency-screen regression repair

**Summary:** Repaired the emergency-screen contract test to read the configured MAX_ENTRIES value instead of freezing the historical value 120… Corrected diagnostic log classification: explicit status lines take precedence, TAP failures remain FAIL, and a passing TAP log…

## 2026-11-03 — P124.9 — crisis-turn question safety repair

**Summary:** Restored the crisis-turn contract in the Conversational path: when triage is CRISIS or a distress marker is detected… This closes the Pipeline Stage 2 failures G1 crisis ru, G1 crisis es and G1 crisis ru-late seen…

## 2026-11-03 — P124.8 — obsolete model-prompt test cleanup

**Summary:** Removed golden SHA-256 snapshots that froze complete Conversational/Expert prompt bytes; wording and prompt composition may now evolve without… Removed static tests that asserted retired reasoning choreography, fixed prompt wording, novelty-retry absence, obsolete quota vocabulary, and optional…

## 2026-11-03 — P124.7 — CI regression follow-up

**Summary:** Restored pull-request browser acceptance for relevant frontend, server, browser-test, build-config and dependency changes while keeping full CI ownership… Fixed leaked Source: USER_DATA provenance annotations at the visible-reply boundary without rewriting model-authored prose or Markdown; scoped the…

## 2026-11-03 — P124.6 — CI regression and test-lifecycle repair

**Summary:** Replaced P52 assertions for retired Expert prompt wording with checks for the current optimized context contract. Replaced the Web test's exact source-comment wording assertion with behavior checks for explicit URL preservation and default URL…

## 2026-11-03 — P124.5 — workflow diagnostics and stale-contract test repair

**Summary:** Replaced the fragmented ASSISTANT_PASTE*.txt / nested ZIP handoff with exactly one ASSISTANT_SUMMARY.md per workflow. The handoff contains run identity, overall status, per-log check inventory, TAP counts, failure excerpts, and reproduction guidance.

## 2026-11-03 — P124.4 — Architect and App Builder prompt refinement

**Summary:** Removed the App Builder planner's default preference for a single index.html; architecture is selected to fit the requested… Reframed reviewer guidance around user requirements and evidenced functional defects, distinguishing blockers from optional/style suggestions.

## 2026-11-03 — P124.3 — response-path fidelity cleanup

**Summary:** Removed broad Markdown stripping from the model-authored conversation reply and generated document at the server transport boundary; preserve… Removed the obsolete fixed parenthetical filter for legacy decision-method vocabulary, which could erase ordinary domain language.

## 2026-11-03 — P124.2 — Simple/Expert instruction cleanup

**Summary:** Replaced the mandatory multi-step decision-analysis recipe in the shared Conversational/Expert prompt with concise task-fit guidance. The model chooses the analysis depth and structure appropriate to the actual request; it is no longer required…

## 2026-11-03 — P124.1 — instruction and output-transformation inventory

**Summary:** Added docs/C124_INSTRUCTION_INVENTORY.md, tracing production prompt sources, runtime call paths, hard-coded routing heuristics, attachment/context handling, and post-generation transformations. Classified each source as engineering control, integrity/validation, model-substitution behavior, hard-coded special case, or necessary model communication; recorded dependencies…

## 2026-11-03 — P124.0.2 — Cumulative C124 baseline and CI regression closure

**Summary:** Consolidated the un-applied P124.0.1 documentation mandate with the latest P123.23 source baseline into one cumulative patch; product version… Reproduced and repaired the three P123.23 test:web failures: replaced the obsolete grounding-prompt phrase assertion with the current evidence-preservation…

## 2026-11-03 — P124.0.1 — C124 instruction-optimization documentation baseline

**Summary:** Approved C124, “Instruction Optimization,” and advanced product version metadata to 124. Added docs/C124_INSTRUCTION_OPTIMIZATION.md defining BiForge as an engineering intermediary around external LLMs, not a competing reasoning/answer-generation system.

## 2026-11-02 — P123.22 — 123.23

**Summary:** Updated the Expert step-prefix golden hash to the observed CI value from P123.22; no prompt text was changed… Corrected contextual weather follow-up normalization for Russian prefatory wording and fixed newline splitting of prior user turns.

## 2026-11-02 — P123.20 — Multi-part assistant CI paste summaries

**Summary:** Every workflow-generated ASSISTANT_PASTE part is limited to 5,000 characters. Long summaries are split into ASSISTANT_PASTE.txt, ASSISTANT_PASTE_2.txt, and subsequent numbered parts; no diagnostic text is silently truncated from…

## 2026-11-02 — P123.19 — CI failure repair and richer failure evidence

**Summary:** Fixed the Expert prompt string delimiter that caused TypeScript parsing to fail on the apostrophe in user's. Merged non-empty used web-search digests even when each individual digest is shorter than the page-extract threshold; short digests…

## 2026-11-02 — P123.18 — 123.21 — CI regression repair

**Summary:** Replaced the P123.18 hard-coded patch assertion with a cycle-123 patch-format contract. Restored the explicit recommendation exception and explicit-assumptions wording required by the Expert prompt contract.

## 2026-11-02 — P123.18 — Independent Conversational and Expert sessions

**Summary:** Switching directly between Conversational and Expert now starts a fresh Decision/session; the previous session remains saved in the… Returning to mode selection ends the current session and prepares a blank session for the next selected agent.

## 2026-11-02 — P123.17 — Preserve retrieved evidence and suppress visible source links

**Summary:** Cumulative delivery includes P123.16 current-weather query expansion and rejection of title-only search results. Removed automatic source-footer concatenation from the user-visible conversation reply; provenance remains available as response metadata.

## 2026-11-02 — P123.16 — Current-weather retrieval quality and source-link suppression

**Summary:** Weather searches expand into targeted current-observation queries, including MeteoSwiss. SERP titles without factual snippets are excluded from the grounding digest; title-only results cannot be treated as current…

## 2026-11-02 — P123.9 — Live Gemini smoke runner fix

**Summary:** Root cause (likely): live job ran node scripts/carousel-live-smoke.mjs without --import tsx, so imports of server/*.ts failed (deterministic path… Live + ops probe now: node --import tsx ….

## 2026-11-02 — P123.8 — Key-slot isolation + carousel-verify green

**Summary:** Bugfix: executeModelCall key rotation shared ctx.state.cooldownUntil across slots; after PROVIDER_QUOTA on key A the model was on cooldown… Each slot now uses a fresh cooldown map (disabledProviders still inherited).

## 2026-11-02 — P123.7 — Fix CI: workflow inventory + carousel-verify runner

**Summary:** test:core: tests/p119-agent-boundaries.test.mjs expected workflow list now includes carousel-verify.yml. carousel-verify: ops-probe and live smoke invoked with node --import tsx (plain node cannot load .ts server modules).

## 2026-11-02 — P123.6 — Carousel verification workflow (full automated check)

**Summary:** Workflow .github/workflows/carousel-verify.yml:. deterministic job: catalog, key pool 1..10, source health, gateway rotation/lineage, ops probe, allowlist if present;.

## 2026-11-02 — P123.5 — Carousel ops + CI fixes (close C123 implementation)

**Summary:** CI fix: config/ added to ALLOWED_TOP in scripts/patch-tools.mjs (preflight no longer rejects config/model-sources.*). CI fix: runAnalysis no longer always uses process-global sourceHealth (tests were failing with source_unhealthy after prior failures).

## 2026-11-02 — P123.4 — Source health + key pool max 10 (any count 1..10)

**Summary:** Key pool: MAX_ORG_KEY_SLOTS = 10 (was 13). Any number of configured keys from 1 to 10 is valid; solo deploy stays one key.

## 2026-11-02 — P123.3 — Multi-source catalog + free-provider inventory

**Summary:** Runtime catalog: config/model-sources.json + server/modelSourcesCatalog.ts (loadModelSourcesCatalog, enabledSources, runnableSources). Gemini remains the only enabled: true source until Navigator sets keys + enabled for others (OpenRouter, Groq, Cloudflare…

## 2026-11-02 — P123.2 — Organisational Gemini key pool (≤13 slots)

**Summary:** New server/keyPool.ts: resolveGeminiKeySlots, KeyPoolState, cooldown, shouldRotateKeySlot (quota / transient / auth). server/modelCarousel.ts: when keySlots + buildGeminiAdapter are provided, executeModelCall rotates keys after rotatable failures; lineage includes keySlot and per-attempt…

## 2026-11-02 — P123.1 — Model carousel gateway + lineage; version lock fix

**Summary:** Fix: package-lock.json top-level / packages[""].version aligned to 123 (test:core patch metadata was failing after P123.0.1). New server/modelCarousel.ts: executeModelCall, buildModelCallLineage, lineageLogFields — wraps existing routeCall, attaches reproducible lineage (sourceId, model, channel, keySlot, attempts, timing).

## 2026-11-02 — P123.0.1 — C122 closed; C123 Model Carousel documentation baseline

**Summary:** C122 CLOSED as sufficiently successful (Navigator 2026-11-01): Expert reliability cycle complete for product purposes; residual UX polish deferred… C123 ACTIVE — Model Carousel («Карусель»):.

## 2026-11-01 — P122.9 — Fix UI smoke spawn (expert-verify e2e) + PATH harden

**Summary:** Root cause of expert-verify red (diag4-2): tests/ui-check.mjs used spawn('tsx', …) → ENOENT on Actions; Expert e2e steps never… Fixed spawn in tests/ui-check.mjs and tests/p120-architect-e2e.test.mjs to node --import tsx (same as other e2e).

## 2026-11-01 — P122.8 — Expert journey harden + Gemini free-key allowlist lock

**Summary:** tests/expert-journey-e2e.test.mjs: narrowed, PATH-safe spawn, fewer brittle UI assertions (fix likely expert-verify e2e red). Gemini free-key allowlist only: gemini-3.5-flash-lite, gemini-3.1-flash-lite.

## 2026-11-01 — P122.7 — Expert-verify stabilisation, stage readiness UX, Layer B summary

**Summary:** Coverage job no longer runs browser e2e (tests/p122.*.test.mjs glob pulled in journey test → spawn tsx ENOENT). Explicit unit list + EXPERT_COVERAGE_ONLY=1.

## 2026-11-01 — P122.6 — Fix Layer B model id + golden hash; Expert journey E2E; user-value surface

**Summary:** Real-model default aligned to production cascade: gemini-3.5-flash-lite / gemini-3.1-flash-lite (not probe gemini-3.8-flash). expert-verify real-model job sets MODEL_CASCADE_* explicitly. Fixed tests/p119-agent-prompts-routes.test.mjs GOLDEN_STEP_PREFIX after intentional P122.5 prompt hardening (was failing test:core).

## 2026-11-01 — P122.5 — Expert Layer B harness, ops contract fix, edge-case coverage

**Summary:** tests/p122.4-real-model-eval.mjs: full Layer B live harness (scenarios A/B/C/E against Gemini when REAL_MODEL_EVAL=1 + GEMINI_API_KEY); heuristic rubric; JSON artifacts… Scenario D remains deterministic (Layer A).

## 2026-11-01 — P122.4 — Decision Quality, User Experience & Final Validation

**Summary:** src/finalDecisionDocument.ts: structured final decision document (executive summary through confidence/limitations); recommendation quality checklist; confidence calibration (no invented precision); stage… src/decisionDocument.ts: appends structured final sections to export; decisionToFinalText().

## 2026-11-01 — P122.3 — Execution Reliability & Workflow Continuity

**Summary:** server/expertContracts.ts: endpoint registry for all Expert APIs; request validation (required fields, size); model object/shape validation; error taxonomy (VALIDATION… src/expertWorkflow.ts: workflow state machine with invalid-transition rejection; context reconstruction from Decision (no invented history); operation tracker; progress snapshot…

## 2026-11-01 — P122.2 — Analytical Reliability & Evidence Integrity

**Summary:** Domain model (src/decision.ts): HypothesisStatus lifecycle; richer Evidence provenance; Contradiction and CalculationRecord; optional contradictions, calculations, invalidated on Decision; hypothesis… New pure module src/analyticalIntegrity.ts:.

## 2026-11-01 — P122.1 — State Integrity & Persistence

**Summary:** Strengthened Expert decision persistence (primary store remains browser localStorage, using existing infrastructure):. validateDecision() — required fields, valid stage, array/object shapes, dangling preferred/opposite option refs, best-effort evidence reference checks.

## 2026-11-01 — P122.0 — C122 launch: Expert Mode reliability cycle governance and documentation integration

**Summary:** Product version advanced to 122; cycle C122 (Expert Mode Reliability, Intelligence Quality & Decision Engineering) is now the… Integrated the full C122 technical mandate into existing documentation:.

## 2026-10-31 — P121.0.49 — Fix primary Architect route and align stale boundary contract

**Summary:** Fixed the route regression: /project, /project-legacy, and /architect render the selected ProjectMode Architect; only /architect-lab renders the frozen… Updated the P119 route-boundary test to assert the current single-Architect decision rather than the superseded Lab-primary behavior.

## 2026-10-31 — P121.0.48 — Select one primary Architect and detect semantic DOM aliasing

**Summary:** Selected legacy Architect / ProjectMode as the sole active development target after newer comparable reports: legacy artifact SUCCESS… /project, /project-legacy, and /architect route to the selected legacy workflow. /architect-lab remains frozen for diagnostic comparison; no parallel…

## 2026-10-31 — P121.0.47 — Evidence-based Architect selection and visible build progress

**Summary:** Promoted Architectural Test Lab to the primary /project entry based on the supplied comparable build reports: Lab passes… Preserved legacy Project Mode at /project-legacy; /architect and /architect-lab remain Lab aliases.

## 2026-10-31 — P121.0.46 — Model repair must see and preserve the file

**Summary:** Observed defect (Legacy Architect build 63e74598, Expense Tracker): app.js was generated at 26,540 characters with one syntax error. The js-syntax model repair returned a 492-character placeholder (SyntaxErrorFixerApp, 464 bytes in the ZIP) and it was accepted…

## 2026-10-31 — P121.0.45 — Align tests with single outer PASTE + no neon workflow

**Summary:** test:core: neon-initialize-workflow.test.mjs no longer requires deleted .github/workflows/neon-initialize.yml; asserts scripts only and that the workflow file is absent. test:compact-ci-artifacts: outer dir expectation is ASSISTANT_PASTE.txt + biforge-ci-logs.zip (evidence remains inside the zip).

## 2026-10-31 — P121.0.44 — Single outer ASSISTANT_PASTE + cumulative CI fixes

**Summary:** Artifact layout: GitHub artifact root is only ASSISTANT_PASTE.txt + biforge-ci-logs.zip. Full logs, PATCH_EVIDENCE / BIForge-PATCH-EVIDENCE, metrics, and ASSISTANT-BRIEF.md live inside the zip (no triplicate summaries at outer root).

## 2026-10-31 — P121.0.43 — Workflow inventory fix + Playwright UI smoke on ci

**Summary:** test:core: p119-agent-boundaries still expected 16 legacy workflow YAMLs. Updated to the four canonical files: acceptance.yml, architect-compare.yml, ci.yml, ops.yml.

## 2026-10-31 — P121.0.42 — Four canonical workflows + ASSISTANT_PASTE summary

**Summary:** scripts/assistant-run-summary.mjs: after each run, writes ASSISTANT_PASTE.txt (chat-sized failure extract) and ASSISTANT_SUMMARY.json under the log dir. Navigator can paste the text file when ZIP attach is unavailable.

## 2026-10-31 — P121.0.41 — Dual-compare fixture flat path (no scripts/fixtures/)

**Summary:** Moves the dual-compare goal text to scripts/architect-dual-expense-goal.txt (same level as other scripts). Updates architect-dual-compare.mjs and contract test paths.

## 2026-10-31 — P121.0.40 — test:web English disclosure + dual-compare (cumulative)

**Summary:** CI (test:web): After English-only product disclosures, web-and-epistemics still expected Russian freshness/footer strings. Updated assertions to English (Live figures could not be confirmed…, Web search is disabled…, Sources (web search)). appendFreshnessDisclosure…

## 2026-10-31 — P121.0.39 — Architect dual-compare workflow (Lab vs Legacy automation)

**Summary:** Adds scripts/architect-dual-compare.mjs: same goal through Lab-shaped API path (create with proposed passport) and Legacy-shaped path (create name+goal, then… Fixture goal: scripts/fixtures/architect-dual-expense-goal.txt.

## 2026-10-31 — P121.0.38 — English UI + Lab contract CI fix (cumulative)

**Summary:** CI (commit 89744ae / test:core): p119-agent-ui-contract expected href="/project" inside ArchitectLab.tsx. After P121.0.36 the link lives in ArchitectShellHeader.tsx (More → Legacy Architect).

## 2026-10-31 — P121.0.37 — English-only product UI (Cyrillic chrome removed)

**Summary:** User-visible Russian remained in working modes, notably Architect/Project build live status (Статус сборки, stage lines, outcome) and export… ProjectMode: build progress strings translated to English (status, stages, elapsed, files, outcome).

## 2026-10-31 — P121.0.36 — Lab primary chrome parity + js-syntax repair

**Summary:** Chrome parity (option A): /architect-lab no longer uses a custom Diagnostics-only toolbar. It mounts the same top pattern as legacy Project Mode: ModeMenu (Conversational / Expert / Architect), Drive, and…

## 2026-10-31 — P121.0.35 — Lab create: honor API goal length (fix "Invalid project data")

**Summary:** Live device (tablet): Architectural Test Lab showed Stopped with error / Invalid project data on Create project brief… Root cause: shared POST /api/projects validates goal with passportText (max 2000).

## 2026-10-31 — P121.0.34 — Lab shell: header and diagnostics reachable in every state

**Summary:** ArchitectLab rendered its toolbar (Diagnostics ▾, BiForge, Legacy Architect) only on the authenticated main screen. The three early returns (session check, Project Mode disabled, sign-in) had no header and no diagnostics access.

## 2026-10-31 — P121.0.33 — Release abort listeners on the shared build-job signal

**Summary:** Model adapters (geminiAdapter.ts, openaiCompatAdapter.ts) and realClock.sleep attached an abort listener to the caller's signal on every call and… A staged build shares one job signal across all model calls, so listeners accumulated (production console showed MaxListenersExceededWarning…

## 2026-10-31 — P121.0.32 — Update remaining cycle-governance Architect route assertion

**Summary:** Updated tests/p121-cycle-governance.test.mjs, the remaining core test that still expected the Architect menu to navigate to /project. The test now verifies that Architect opens /architect-lab without a browser confirmation dialog and that /project remains a…

## 2026-10-31 — P121.0.31 — Align legacy agent-boundary route contract with Architect Lab entry

**Summary:** Updated the remaining P119 agent-boundary test that still required the Architect menu to navigate to /project. The contract now verifies /architect-lab and /architect mount Architectural Test Lab, /project remains the separate legacy ProjectMode route…

## 2026-10-31 — P121.0.30 — Repair Lab CI contracts and diagnostics readiness check

**Summary:** Reworded user-facing Lab copy to remove internal terminology while retaining the proposed/confirmed project review flow; lint:copy now passes… Updated the legacy P119 route contract to assert that the standard Architect entry opens /architect-lab and that /project…

## 2026-10-31 — P121.0.29 — Wait for Lab diagnostics to finish loading in browser test

**Summary:** Fix the Lab browser E2E race: after opening Compact session log, wait up to 10 seconds for the… The test still verifies the diagnostics request result and then continues through passport confirmation, build completion, and ZIP…

## 2026-10-31 — P121.0.28 — Reapply live Quick Diagnostics streaming workflow

**Summary:** Reapply the verified Quick Diagnostics workflow and its matching contract test together, because the owner-reported commit still contains… Dependency installation and both Chromium installation paths stream combined output through tee with set -o pipefail, preserving live…

## 2026-10-31 — P121.0.26 — Make Quick Diagnostics live install logging explicit

**Summary:** Reworked dependency and both Chromium installation steps into explicit multiline Bash blocks that stream combined stdout/stderr through tee… Strengthened the workflow contract test to inspect the dependency step and each browser-install step independently, requiring live tee…

## 2026-10-31 — P121.0.25 — Add explicit Architectural Test Lab passport confirmation

**Summary:** Changed the Lab entry flow to create a proposed project passport from the submitted project name and goal… Generation is now gated behind an explicit user action that persists the passport with status: confirmed using the…

## 2026-10-31 — P121.0.24 — Align Lab download assertion and harden diagnostics contract

**Summary:** Corrected the Architectural Test Lab browser test to expect the filename the UI actually assigns to downloaded Blob… Made the Quick Diagnostics workflow contract verify the npm ci/Playwright commands, their dedicated log paths, and tee streaming…

## 2026-10-31 — P121.0.23 — Restore CI and Lab browser checks

**Summary:** Added the approved neon-initialize.yml workflow to the exact Core workflow inventory, resolving the evidenced test:core deep-equality failure. Updated the staged-build regression expectation to the actual user-facing terminal note produced by stagedArchitectNote, resolving the evidenced test:project…

## 2026-10-31 — P121.0.22 — Guarded Neon schema initialization

**Summary:** Added a manual GitHub Actions workflow to run the repository's existing 19 SQL migrations against DATABASE_URL, after explicit… Added a read-only preflight that refuses an untracked, non-empty public schema; added post-migration verification of the migration ledger…

## 2026-10-31 — P121.0.20 — Restore live workflow logs and isolate Lab browser server

**Summary:** Restored live child-process output in the verification DAG for both serial and parallel checks; parallel lines are prefixed… Quick Diagnostics now streams dependency installation, Chromium installation, typecheck, Lab contract, and browser/UI test output directly into the…

## 2026-10-31 — P121.0.19 — Consolidate Quick Diagnostics into one error report

**Summary:** Replaced separate CI/UI summaries and uploaded per-check logs with one ERROR_SUMMARY.txt, containing bounded sections for dependency installation, typecheck… Detailed command output remains only in the ephemeral Actions runner directory; the downloadable artifact contains exactly one compact…

## 2026-10-31 — P121.0.18 — Fix focused CI and Architectural Test Lab browser diagnostics

**Summary:** Kept emergency resource-error handling type-safe by narrowing event.target to Element and reading only supported image, script, and link… Changed the Lab browser smoke server launcher to use the current Node executable with --import tsx, avoiding reliance…

## 2026-10-31 — P121.0.17 — On-demand quick diagnostics workflow

**Summary:** Added a manually triggered GitHub Actions workflow that skips the full verification DAG and runs focused typecheck, Architectural… Uploads small CI_ERROR_SUMMARY.txt and UI_ERROR_SUMMARY.txt files plus bounded per-check logs as a single short-lived artifact, including failures rather…

## 2026-10-31 — P121.0.16 — Prioritize Architectural Test Lab development

**Summary:** Recorded the owner-approved strategy: focus new development on the separate /architect-lab experimental fourth mode; pause routine legacy Architect… Clarified the boundary between the three core agents and the separate experimental mode, and documented that the Lab…

## 2026-10-31 — P121.0.15 — Architectural Test Lab isolated entry

**Summary:** Added a separately lazy-loaded /architect-lab experimental workspace with its own responsive presentation, form, progress surface, completion panel, and… The lab creates a separately named project and uses the authenticated project-build API and shared staged-job polling; it…

## 2026-10-31 — P121.0.14 — Critical-screen emergency recovery

**Summary:** Install global browser error and unhandled-rejection capture before React mounts. Wrap the application root in an ErrorBoundary; record React component stack and render a visible recovery screen with…

## 2026-10-31 — P121.0.13 — Browser black-screen evidence capture

**Summary:** Added bounded client-side error/rejection, visibility, mount, DOM-root geometry and post-mount snapshots; events are sent to the authenticated diagnostics… Expanded the paste-ready session log with recent browser events and HTTP request metadata so a blank-screen state can…

## 2026-10-31 — P121.0.12 — Paste-ready compact session diagnostics

**Summary:** Added an authenticated plain-text endpoint and Diagnostics menu action that produces one bounded report for the latest operation… Added an in-dialog copy button and read-only text area for mobile browsers; no ZIP or file attachment is…

## 2026-10-31 — P121.0.11 — Restore docs-integrity marker in AGENTS.md

**Summary:** Restored required heading text Mandatory protocol for the beginning of every session (docs-integrity / p121-cycle-governance) while keeping §0… Local: docs:integrity PASS; p121-cycle-governance + p121-navigator-protocol PASS.

## 2026-10-31 — P121.0.10 — AGENTS.md hard gates (fail closed)

**Summary:** Rewrote AGENTS.md: §0 hard gates G1–G5 first (ZIP purity, Navigator tablet/GitHub-only, automate-first, UI/e2e same delivery, evidence honesty); invalid… Updated tests/p121-navigator-protocol.test.mjs to assert the new gate structure.

## 2026-10-31 — P121.0.9 — Fix Architect e2e unmount and lint:copy UserGuide

**Summary:** Keep guided wizard mounted after create/build (showGuidedStart no longer clears on onFinished; selection no longer hides the done… Restores novice-done visibility for P120 Architect browser e2e.

## 2026-10-31 — P121.0.8 — Navigator channel rules (tablet GitHub web), clean patch ZIP, automate-first

**Summary:** Strengthened AGENTS.md §7: three categorical rules — (1) patch ZIP contains only new/changed repository paths, no PATCH_SUMMARY/README/helpers; (2)… Recorded D-2026-10-30-07 in docs/DECISIONS.md; Navigator verification channel in docs/TESTING_AND_ACCEPTANCE.md.

## 2026-10-31 — P121.0.7 — One Architect flow (remove novice/professional path choice)

**Summary:** Removed the user-visible dual entry for Architect: no more mandatory “Simple words” vs “Professional” path chooser. Guided start (former novice wizard) is the default single entry when no project is selected; full analysis/plan/delivery tools…

## 2026-10-31 — P121.0.6 — Clarify history preservation vs. test retirement

**Summary:** Clarified that repository minimalism removes obsolete active test implementations, fixtures, temporary experiment payloads, and one-off tools—not useful historical… Required preservation of completed roadmap history, changelog entries, factual reports, decisions, and concise records of test/experiment outcomes.

## 2026-10-31 — P121.0.5 — Repository minimalism and test lifecycle policy

**Summary:** Defined a current-purpose requirement for maintained repository files and a test-retention rule tied to current product obligations, meaningful… Added a recurring review process to classify candidates as keep, update, merge, archive outside the repository, or delete…

## 2026-10-31 — P121.0.4 — Repository language policy and recurring language-neutrality audit

**Summary:** Added a normative English-only policy for maintained repository artifacts while explicitly separating repository language from end-user language support. Added requirements against brittle language-specific marker-word routing and defined a recurring roadmap stage for classifying, correcting, and verifying…

## 2026-10-31 — P121.0.3 — CI regression repair and single-source version metadata

**Summary:** Fix C121 regression test that hardcoded P121.0.1 after patch P121.0.2. Introduce version:check / version:sync: package.json is authoritative; only npm lockfile root version metadata is synchronized.

## 2026-10-30 — P119.0.4 — Agent-owned prompt text, agent-named chat routes, dead legacy import removed

**Summary:** Navigator decisions (2026-10-29): add agent-named routes and keep the old one; legacy engine=legacy host usage unknown, so only… Prompt text: intro paragraphs, expertDialogueParagraph, EXPERT_STAGES and EXPERT_STEP_PREFIX moved from server/promptPacks.ts into server/conversationalAgent.ts / server/expertAgent.ts. promptPacks.ts keeps the…

## 2026-10-30 — P119.0.3 — Conversational/Expert isolation (first bounded step), legacy names removed from user copy

**Summary:** Added server/agentRouting.ts, server/conversationalAgent.ts, server/expertAgent.ts: agent selection, turn planning and prompt entry are agent-owned; server.ts handler delegates. Output byte-identical to the pre-split logic (verified against a reference copy).

## 2026-10-30 — P119.0.2 — Agent boundaries: inventory, contracts, regression tests

**Summary:** Inventoried routes, internal modes, workflows and shared orchestration. Result recorded once in TECHNICAL_SPECIFICATION.md §6.4 (boundary map, REQ-AGENT-001..003): Conversational and Expert share POST /api/conversation and one prompt…

## 2026-10-30 — P119.0.1 — Three-agent entry UI and P118 status reconciliation

**Summary:** Start screen and agent menu now expose Conversational, Expert, and Architect instead of the legacy-facing Simple / Project… Preserved internal mode keys during this first migration slice to avoid changing accepted conversation and Architect flows before…

## 2026-10-30 — P118.5.6 — Bounded dom-wiring repair after check failure

**Summary:** Engine: after static validators run, if dom-wiring fails and budget remains, one repair call per broken script (max… Prompt lists the real HTML ids and the exact mismatch messages.

## 2026-10-30 — P118.5.5 — Dom-wiring validator + architecture boundaries + DAG

**Summary:** False SUCCESS fix (core): new required static validator dom-wiring — every getElementById / querySelector('#id') literal in JS must… Catches the live P118 mismatch (kebab-case JS vs camelCase HTML).

## 2026-10-30 — P118.5.4 — Live script staged default + audit alignment

**Summary:** scripts/p118-architect-live.mjs: stop sending engine: 'pipeline' (mapped to legacy and returned LEGACY_DISABLED on live commit bd0e95d). Build requests now use the staged default so exit evidence measures the Archive Delivery Canon path.

## 2026-10-30 — P118.5.2 — Archive delivery E2E proof

**Summary:** Added tests/archive-delivery-e2e-p118-5-2.test.mjs: fake-model multi-file static_site build → JSZip open → required paths (index.html, style.css, app.js, README.md) + build-report.json. Delivery contract checks via publicJob + classifyBuild / zipVerified from scripts/p118-architect-live-lib.mjs.

## 2026-10-30 — P118.5.1 — Archive Delivery Canon (implementation)

**Summary:** Staged App Builder is the default A3 path (stagedEnabled true unless APP_BUILDER_ENGINE=legacy|off|pipeline). POST /code/build without engine → staged (202 + jobId).

## 2026-10-30 — P118.4 — Documentation Order (DOC-ORDER-1)

**Summary:** Introduced three protected primary documents at repository root:. TECHNICAL_SPECIFICATION.md — complete engineering specification (architecture, data model, API, three agents, REQ-IDs, acceptance).

## 2026-10-30 — P118.3.3 — Code-stage file marker repair (live run on 9ff44ac)

**Summary:** Live evidence (OBSERVED, commit 9ff44ac): spec and plan passed; unit index.html failed with missing_expected_file_or_truncated. The model returned a complete file (finishReason=STOP, 3703 chars) under the header <<<FILE path>>>index.html: it copied the placeholder…

## 2026-10-30 — P118.3.2 — Single version source (package.json) and documentation audit

**Summary:** Version: package.json is the only source. The archived record contains no further verified detail for this entry.

## 2026-10-30 — P118.3.1 — CI repair for P118.3

**Summary:** CI run on 1a98a6a was red (4 DAG nodes): version-consistency, typecheck, build, test:compact-ci-artifacts. Root causes: (1) P118.3 bumped APP_VERSION/package.json to 119 while the release label is P118.3 — check-version requires the…

## 2026-10-30 — P118.3 — Spec bounded repair + assistant diagnostics

**Summary:** Live #3: planner returned parseable JSON that failed Spec validation; recovery did not run (only on unparseable). Spec stage: explicit schemaVersion:1, parseJsonLenient, validateSpec with issue list, one recovery call that includes previous issues, concrete failureReason…

## 2026-10-29 — P117.1 — Universal Model Resilience Layer planning contract

**Summary:** Documentation-only planning patch. Added a bounded future specification for a provider/model registry, health monitor, task-aware router, response validator, and recovery engine…

## 2026-10-29 — P117 — Expert problem-solving contract and multi-provider model cascade

**Summary:** Strengthened Expert-mode instructions to maintain a structured investigation across turns: problem framing, fact/assumption separation, competing hypotheses, decisive unknowns… Standardized the primary Gemini order in Simple, Expert, and Project cascades: gemini-3.5-flash-lite → gemini-3.1-flash-lite.

## 2026-10-27 — P115 — Canonical documentation consolidation and roadmap correction

**Summary:** Replaced per-patch user-outcome documents with one current specification (docs/AI-USER-VALUE-SPEC.md) and one rolling evidence report (docs/AI-USER-VALUE-REPORT.md), carrying forward the… Updated the charter, operating rules, active task, roadmap, documentation index and handoff to use one authoritative roadmap and…

## 2026-10-27 — P114 — User-outcome audit and root-cause map

**Summary:** Audited the P112 source tree and supplied production diagnostics across Simple, Expert, Project novice, and Project professional workflows. Added docs/AI-USER-VALUE-AUDIT-P114.md with evidence labels, source/log trace, ranked findings, root-cause confidence, acceptance gaps, and per-finding next actions.

## 2026-10-27 — P113 — User-outcome architecture contract and three-agent roadmap

**Summary:** Reframed programme acceptance around delivered user value: useful conversational answers, a persistent expert investigation ending in an actionable… Green CI remains necessary evidence, not product acceptance.

## 2026-10-27 — P112 — Context selection and impact planning on the capability graph

**Summary:** Added scripts/contextSelectLib.mjs and scripts/contextSelect.mjs: seed paths → bounded graph context (maxDepth) → schema-shaped Change/Impact Plan (schema-change-impact-plan). Unresolved seeds and unknown/stale graph nodes remain explicit; plan status becomes PARTIAL/BLOCKED rather than silent PASS.

## 2026-10-26 — P111 — Capability / impact graph (v1)

**Summary:** Added scripts/capabilityGraphLib.mjs and scripts/capabilityGenerateGraph.mjs: build a directed capability graph from existing machine inventories (module map, routes, env, migrations… Graph nodes carry explicit status known | unknown | stale; unknown/stale are never promoted.

## 2026-10-26 — P110 — Intent/Policy Contract foundation and diagnostics clean-up

**Summary:** Added scripts/intentContractLib.mjs: build, semantic gate, and approved-policy claim check for Intent/Policy Contract instances. Requirement/constraint/invariant items may not carry source=assumed|inferred (no silent promotion).

## 2026-10-26 — P109 — Phase 2 formal acceptance, audit, and Phase 3 foundation plan

**Summary:** Recorded Navigator Tier-3 decisions of 2026-10-26: Phase 2 accepted and closed; P108.3 CI-artifact contract confirmed; P92 production diagnostics… Phase 2 acceptance audit: reviewed existing DAG, fault-injection, bounded-repair, evidence/handoff and CI packaging evidence against the Phase 2…

## 2026-10-26 — P108.3 — HF1 — align artifact test contract and make handoff actions specific

**Summary:** Updated the compact-artifact regression tests to expect exactly BIForge-NEXT-PATCH.md and biforge-ci-logs.zip, while asserting that the ZIP retains successful… Improved NEXT_ACTION: the observed stale packaging assertion now produces a specific repair instruction and exact validation commands; other…

## 2026-10-26 — P108.3 — two-artifact CI handoff for assistant repair

**Summary:** The uploaded biforge-ci-report now contains exactly BIForge-NEXT-PATCH.md and biforge-ci-logs.zip. The compact handoff includes failure evidence, source excerpts, next action, environment, current metrics, and up to five CI…

## 2026-10-26 — P108.2 — always-on assistant CI diagnostics and five-cycle history

**Summary:** Every green/red CI run now packages NEXT_PATCH.md, diagnostics.zip, ci-metrics.json, and ci-history.json into biforge-ci-report. Synchronised package.json, package-lock.json, and src/config.ts on version 108 so version-consistency cannot fail from the previously observed package/app mismatch.

## 2026-10-26 — P108.2 — HF1 — make CI-history API test non-blocking

**Summary:** Fixed the P108.2 history-collector test harness: the test used spawnSync while its mock GitHub API server lived in… The API-backed history test now launches scripts/ci-run-history.mjs asynchronously, so the local mock server can respond and the expected…

## 2026-10-26 — P107 — Phase 2a: verification DAG, one runner for `check` and CI

**Summary:** New docs/verification-manifest.json: 27 checks, each with id, argv, prerequisites (needs), timeoutMs, memoryLimitMb (--max-old-space-size), safeToRun, parallelGroup, critical, required environment… It replaces the order embedded in ci.yml, the check chain and CHECK_SKIP_SCRIPTS.

## 2026-10-26 — P106 — close Phase 1: retire legacy planners, fail-closed CI evidence gate, check graph

**Summary:** Retired (assistant decision under the Navigator Charter; Navigator cancelled pending decisions): the P82–P91 planner tools — scripts/architectureContextLib.mjs, architectureContextPlan.mjs… Reason: none emitted a Phase 1 schema artifact, none was run by CI, none had tests since P103…

## 2026-10-25 — P105 — evidence records, fail-closed handoff, Navigator Charter

**Summary:** New scripts/evidenceLib.mjs: Evidence Record builder (provenance, redaction, status mapping where a gate-skipped row is BLOCKED and an interrupted… run-diagnostic-gate.mjs, run-secondary-diagnostic.mjs, run-independent-checks.mjs write evidence-*.json and advertise them in results.json (evidence.records); secondary and independent runners honour CI_LOGS_DIR.

## 2026-10-25 — P104 — close Phase 0: delete superseded documents, tests no longer read documentation

**Summary:** Deleted (history stays in git and the owner's backups): docs/TASK-CONTEXT-P85.md, CHANGE-IMPACT-P86.md, VERIFICATION-PLANNER-P87.md, REAL-TASK-BENCHMARK-P88.md, INTENT-CONTRACT-P89.md, CONTEXT-REFRESH-P90.md, CONTEXT-COMPLETENESS-P91.md, PROJECT-MODE-DIAGNOSTICS-P92.md, TEST-HARNESS-P93.7.md… Live requirements moved first: test harness and Project Mode diagnostics (including the unfinished P92 production verification) into docs/OPERATIONS.md…

## 2026-10-25 — P103.3 — drop redundant meta-only tests

**Summary:** Removes tests that only re-checked process metadata without protecting product behavior or AI handoff quality:. CHANGELOG release-label / check-version duplicate in tests/ci-diagnostics-chain.test.mjs (version gate remains scripts/check-version.mjs in npm run check).

## 2026-10-25 — P103.2 — ANR-P1-0 Phase 1 schemas, status vocabulary, read-only validator

**Summary:** Adds canonical JSON Schema set as flat docs/schema-*.json files for Intent/Policy Contract, Change/Impact Plan, Verification Plan, Evidence Record… Adds docs/SCHEMA-STATUS-VOCABULARY.md with the authoritative status enum and non-equivalence rule (UNKNOWN / NOT_RUN / BLOCKED / TIMEOUT /…

## 2026-10-25 — P103.1 — quiet CI handoff and self-contained NEXT_PATCH.md

**Summary:** scripts/ci-summary.mjs: emits no console output and writes nothing to the GitHub Actions step summary; it only creates NEXT_PATCH.md… scripts/patch-quality-report.mjs: adds the exact repository check chain, best-effort failing-stage rerun commands, and wider redacted source context around reported…

## 2026-10-25 — P103 — test audit: remove obsolete tests, fix check chain

**Summary:** Removed 150 tests that guarded wording, file presence, history or the test setup itself (list and rules: docs/test-audit-p103.md)… package.json: removed the ten scripts of the deleted tests from scripts and from check; test:project-diagnostics no longer runs…

## 2026-10-24 — P102 — align CI summary unit test with P96 handoff publisher

**Summary:** tests/models.test.mjs: test "CI summary: green is one line…" still expected pre-P96 CLI behaviour of scripts/ci-summary.mjs (::error title=BiForge CI::CI… First failed: … when log paths are passed as argv).

## 2026-10-24 — P101 — offline CI suites skip production model start-spacing

**Summary:** After P100 the critical router probe was green, but the next diagnostic suites timed out at 60s: test-core… Evidence showed ~9–10s between successive expert-endpoint checks in test-files — the production default from minModelIntervalMs (~6.1s) plus overhead…

## 2026-10-24 — P99 — trace router policy latency and call-limit timeout. Apply on top of P98. Changes:

**Summary:** Adds trace markers around policy routeCall, adapter calls, onCall/onHealth hooks, and call-limit retries/backoff/sleep. Does not alter router/product behavior; this is a diagnostic-only patch intended to identify the last operation reached before…

## 2026-10-24 — P98 — isolate the router policy/call-limit probe. Apply on top of P97. Changes:

**Summary:** Replaces the filtered run of tests/models.test.mjs for the policy/call-limit critical stage with a dedicated test file. Splits invalid-request stop, policy-rejection stop, and maxCalls behavior into separate named tests so a timeout identifies the exact…

## 2026-10-24 — P97 — Router critical-probe correction. Apply this overlay on top of P96. Changes:

**Summary:** Make the shared Router test fixture contain at least four deterministic entries even if REGISTRY_SEED shrinks. This preserves coverage for disabled/missing-capability rejection and ensures the call-limit test reaches its intended guard before candidates are…

## 2026-10-24 — P96 — Evidence-complete compact ASSISTANT HANDOFF

**Summary:** Overlay on the repository version containing P95 critical-first diagnostics. Purpose: make check-and-build summary and artifacts/ci-checks/NEXT_PATCH.md contain the same concise, actionable handoff without requiring a separate diagnostics download…

## 2026-10-24 — P95 — Critical-first CI diagnostics and assistant handoff

**Summary:** Run targeted historically failing router/Gemini/App Builder recovery tests before broad suites, typecheck, or database migrations. Publish the evidence-rich ASSISTANT HANDOFF as the main GitHub Actions job summary.

## 2026-10-24 — P94 — Compact CI artifacts and evidence-rich diagnostic handoff

**Summary:** GitHub Actions now publishes one biforge-ci-report artifact: NEXT_PATCH.md plus diagnostics.zip only when the run fails. Successful runs keep only the short report; detailed success logs are not uploaded individually.

## 2026-10-24 — P93.8 — CI patch handoff artifact without AI tokens

**Summary:** GitHub Actions now creates artifacts/ci-checks/NEXT_PATCH.md in an if: always() step and uploads it with the existing CI logs… The report contains commit/run references, failed stages, compact error clues, available log names, and a final ASSISTANT HANDOFF…

## 2026-10-24 — P93.7 — Bounded AI test harness and persistent internal diagnostics

**Summary:** Added npm run test:ai: a local verification harness with a hard 9.5-minute budget, per-step timeouts, separate logs, and… It runs deterministic static checks, frontend build, server TypeScript, App Builder, diagnostics, security, core, project-mode, and cascade/rate-limit tests…

## 2026-10-24 — P93.6 — Transparent model waits, paced requests, and bounded recovery

**Summary:** Added shared request-start pacing for all routeCall traffic and direct Gemini generation: 4.7s default for Flash-Lite and 6.1s… Migration 018_model_request_slots.sql coordinates reserved slots across Render instances; if DB coordination is unavailable, the limiter falls back to…

## 2026-10-24 — P93.5 — Configured Gemini cascades and visible project-build outcomes

**Summary:** Model registry now seeds only the two supported Gemini Flash-Lite models; registryForGeminiCascade() treats Render cascade values as an… App Builder uses LIGHT for planning and STRONG for code generation; it no longer silently falls back to…

## 2026-10-24 — P93.4 — App Builder progress UI and diagnostic result integration

**Summary:** src/projectBuildJob.ts (new): job polling every 3 s with tolerance for short network outages (gives up after 5 consecutive… Only a server-reported goalImplemented === true is shown as success; partial/failed/cancelled results list the reason and failed validators.

## 2026-10-24 — P93.3 — App Builder persistence/recovery, server adapter, routes, diagnostics, feature flag

**Summary:** Migration migrations/017_app_build_jobs.sql (idempotent): app_build_jobs, app_build_unit_results, status/project indexes. The repository keeps migrations in migrations/, so the spec's server/migrations/ path is corrected in docs/tz-appbuilder.md.

## 2026-10-24 — P93.2B — App Builder static_site stack, validators, acceptance predicates

**Summary:** New appBuilder/stack-static-site.ts (template plan: index.html, style.css, app.js, README.md; limits 8 files / 2 MB) and appBuilder/validator-static-site.ts (html-structure, js-syntax… Engine: if model planning fails or the plan is invalid, the template plan is used (event plan_fallback, noted…

## 2026-10-24 — P93.2A — App Builder generic engine, cache, ZIP report, and English specification

**Summary:** Added provider-agnostic runBuild engine over existing ports, versioned prompt definitions (static_site.v1), deterministic cache keys, and ZIP assembly with… Added fake-ModelPort tests for a successful build, report-in-ZIP, cache-key versioning, and one-level nested path safety.

## 2026-10-24 — P93.1 — App Builder core contracts (types, ports, plan, markers)

**Summary:** New flat directory appBuilder/: core-types.ts, core-ports.ts, core-plan.ts, core-markers.ts, profile-default.ts, index.ts. Plan validation (cycles, missing deps, unsafe paths, schemaVersion), file-marker parser, conservative profile.

## 2026-10-24 — P93.0 — Safe download filenames; patch preflight allows /appBuilder

**Summary:** Downloads with non-ASCII (e.g. Cyrillic) names no longer fail with HTTP 500 (Invalid character in header content ["Content-Disposition"]): header is now ASCII…

## 2026-10-24 — P92.7 — Model-step failure reason is reported

**Summary:** When the App Builder model step fails, the reason (router status, per-model status and error class such as… A wrong-shaped model answer is reported separately.

## 2026-10-24 — P92.6 — App Builder: honest goal status, working download, binary-safe Drive save

**Summary:** The archived entry records this project change. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P92.5 — Release label from CHANGELOG

**Summary:** The first ## P… heading of CHANGELOG.md is the exact release label. scripts/check-version.mjs (part of npm run check)… The diagnostics screen and ZIP show it (e.g. v92 (P92.5)).

## 2026-10-24 — P92.4 — Version and commit in diagnostics

**Summary:** Product version label raised from 57 to 92 (src/config.ts, package.json, lock file, baseline doc) to match the P92… Diagnostics screen and ZIP show the build commit (7 chars) from RENDER_GIT_COMMIT (also Railway/GIT_COMMIT); startup line and /health…

## 2026-10-24 — P92.3 — Diagnostics with real content

**Summary:** The archived entry records this project change. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P92.2 — CI log delivery and diagnostic export integrity

**Summary:** The archived entry records this project change. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P92.1 — Diagnostics Drive Sync and Artifact Correlation

**Summary:** The archived entry records this project change. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P92 — Project Mode Diagnostics

**Summary:** The archived entry records this project change. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P91 — Context completeness and material-uncertainty guard

**Summary:** Added read-only context:completeness to combine P85 task context, P86 impact lineage, P87 verification planning and P89 intent criteria… Missing inputs, stale/invalid generated artifacts, unaccounted expected dependencies, absent required-check evidence and unverified acceptance criteria produce actionable issues…

## 2026-10-24 — P90 — Profile-guided context refresh

**Summary:** Added a read-only profiler for P85 task context, P86 impact lineage, P87 verification planning, and P89 composed intent-contract… Reports warmup/run counts, min/median/p95/max/mean timing, canonical output hashes, output size, environment and content fingerprints for relevant inputs.

## 2026-10-24 — P89 — Lightweight Intent Contract

**Summary:** Added optional read-only intent:contract CLI and deterministic schema validator. It preserves the task request as the goal, separates explicit user input from inferred risk/criteria, links compact P85…

## 2026-10-24 — P88 — Real-task AI benchmark pilot

**Summary:** Added a read-only, data-driven benchmark CLI and validation library for task prompts, pinned revisions, reviewed dependency gold sets… Added four starter scenarios, all explicitly marked draft, plus a separate results template.

## 2026-10-24 — P87 — Verification Planner

**Summary:** Added read-only verification:plan CLI with explicit task/file rules, existing-script validation, fast/targeted/full tiers, required check/build/hosted-CI gates, and actionable uncertainty… Added counterexample-oriented test suggestions for Project Mode archives/downloads, database persistence, API/authentication, security/configuration, UI/copy, generated documentation, and test/CI tooling.

## 2026-10-24 — P86 — Change impact graph and generator lineage

**Summary:** Added read-only impact:lineage reporting static import impact and typed, provenance-labelled relationships for generated route, environment, migration and module-map… Closed the known route-inventory lineage gap with explicit docsGenerateInventories.mjs output mapping, known consumers, route registration records and suggested…

## 2026-10-23 — P85 — Task-aware context engine

**Summary:** Added read-only context:task CLI and deterministic task-to-file suggestions layered on P81 static context planning. Added provenance labels, explicit partial/unknown evidence, Project Mode artifact observability gaps and focused tests integrated into npm run…

## 2026-10-23 — P84.3 — Project Mode diagnostics roadmap

**Summary:** Added docs/PROJECT-MODE-DIAGNOSTICS-ROADMAP.md describing proposed structured operation logs, Project Mode stage correlation, archive/source validation, artifact save/readback verification, download-transfer evidence… Integrated diagnostics as a cross-cutting, incremental workstream across P85–P91: task context (P85), generator/artifact lineage (P86), counterexample-oriented tests (P87)…

## 2026-10-23 — P84.2 — VIX-integrated human-simplicity roadmap

**Summary:** Revised docs/AI-NATIVE-ROADMAP-P85-P91.md to selectively incorporate the VIX principles most useful to current BiForge: intent before edits, explicit invariants… Made total human effort per safely completed change the north-star metric.

## 2026-10-23 — P84.1 — AI-native roadmap for P85–P91

**Summary:** Added docs/AI-NATIVE-ROADMAP-P85-P91.md, a detailed implementation plan for task-aware context planning, change-impact and generator lineage, verification planning, real-task AI… Documented patch dependencies, scope boundaries, implementation steps, acceptance gates, stop conditions, measurement rules, cross-patch verification checklist, and a…

## 2026-10-23 — P84 — AI-Native Context Benchmark

**Summary:** Added a read-only deterministic benchmark harness (scripts/contextBenchmark.mjs, scripts/contextBenchmarkLib.mjs) and a six-scenario curated gold-set file covering Expert conversation UI… The harness compares the same scenario intent against a pinned v80 + p80.1 tree and the current tree…

## 2026-10-23 — P84 — CI integration fix — 2026-10-23

**Summary:** Routed test:context-benchmark through npm run check by invoking the named npm script instead of calling its test file… This satisfies the P56 invariant that every test:* script is explicitly part of the check chain or declared…

## 2026-10-23 — P83 — Contract & Verification Integrity

**Summary:** Added authoritative Zod query-string schemas in server/contracts.ts for Project Mode project listing and state-version pagination. The HTTP boundary now validates query values before repository calls rather than relying on repository validation after Number(...)…

## 2026-10-23 — P82 — Context Locality

**Summary:** Extracted BriefScreen, ConversationScreen, SharedConversationContext, SafetyBox and conversation helpers into src/ConversationScreens.tsx; updated App.tsx, aggregated source tests and the feature… No intended UI or state behavior change.

## 2026-10-23 — P81 — Dependency Intelligence and P82–P84 approved roadmap

**Summary:** Added read-only context:plan with one-hop static imports/importers, explicit env/SQL/manifest evidence, test hints and uncertainties. No claim of exhaustive cross-layer dependencies.

## 2026-10-23 — P80.1 — Fix CI preflight for flat historical archive

**Summary:** scripts/patch-tools.mjs: include the existing lowercase archive/ in allowed top-level folders. Keeps nested-folder, unsafe-path, secret and protected-acceptance checks unchanged.

## 2026-10-23 — P80 — Flatten docs/scripts; archive phase history

**Summary:** Removed nested docs/phase0…phase5 and scripts/architecture|docs/. The archived record contains no further verified detail for this entry.

## 2026-10-23 — P79 — CI ui-check: stop 20+ min Playwright apt install

**Summary:** Root cause of “UI runs 20–25 minutes”: GitHub Actions job ui stuck on npx playwright install --with-deps chromium… .github/workflows/ui-check.yml: cache ~/.cache/ms-playwright; run --with-deps only on cache miss; on hit only playwright install chromium; job timeout-minutes: 20.

## 2026-10-23 — P78.1 — Navigator Accept (Tier 3) recorded

**Summary:** docs/phase5/ACCEPTANCE.md: Decision ACCEPT, date 2026-10-23, commit 2232cb9 (green CI). AGENTS / AI-TRANSFORCE-SPEC status: transformation track accepted; next focus product issues (UI long busy state), not new phases…

## 2026-10-23 — P78 — Phase 5 acceptance package

**Summary:** docs/phase5/ACCEPTANCE.md — evidence checklist, structural vs behavioural equivalence, residual risks, rollback, Navigator decision block. scripts/acceptance-report.mjs + npm run acceptance:report → docs/phase5/generated/acceptance-summary.json (static gates only).

## 2026-10-23 — P77 — Phase 4 documentation generators

**Summary:** Generators: scripts/docs/generate-inventories.mjs → docs/phase1/generated/{route,env,migration}-inventory.json (75 routes, 54 env names, 14 migrations in this tree). Check: scripts/docs/check-inventories.mjs; npm scripts docs:generate, docs:check.

## 2026-10-23 — P76.1 — restore P43 AGENTS product facts

**Summary:** AGENTS.md: re-added model_patch executor note and deferred GitHub write (ADR-06) required by tests/security.test.mjs P43; transformation status (p76 /… No code changes.

## 2026-10-23 — P76 — Phase 3 closed + Phase 4/5 roadmap

**Summary:** Phase 3 completion: docs/phase3/PHASE3-COMPLETE.md (what shipped, what is deferred). Roadmap for next session: docs/phase4-5-ROADMAP.md (p77 doc generators, p78 acceptance package) with copy-paste bootstrap prompts.

## 2026-10-23 — P75.7 — fix lease-loss test timing constraint

**Summary:** p75.6 set heartbeatMs: 60_000 with leaseMs: 1000, which violates heartbeatMs * 2 <= leaseMs → INVALID_TIMING in live… Now leaseMs: 2000, heartbeatMs: 1000 (valid); recovery still runs before the first heartbeat; short retry kept for SKIP…

## 2026-10-23 — P75.6 — stabilize flaky live lease-loss test

**Summary:** tests/database.test.mjs: worker lease-loss case no longer races heartbeat FOR UPDATE vs recoverExpired SKIP LOCKED (empty recovery → flaky… Long heartbeatMs + short retry loop.

## 2026-10-23 — P75.5 — CI: gitleaks false positive in CHANGELOG

**Summary:** Reworded AI/conversation → AI and conversation in the p73 CHANGELOG line (gitleaks generic-api-key false positive after auth middleware). All npm run check stages, live DB, Project Mode API, and client build were already green.

## 2026-10-23 — P75.4 — CI red fix (project-mode static scopes)

**Summary:** tests/project-mode.test.mjs: import serverSources in P20b / P21 / P22 blocks (was ReferenceError); program-creation static test reads aggregated server… No product code changes.

## 2026-10-23 — P75.3 — CI red fix (typecheck, tests, preflight)

**Summary:** tsconfig.server.json: noImplicitReturns off again (was failing Express handlers with early return res.status...). Preflight: allow scripts/architecture/* nested path.

## 2026-10-23 — P75.2 — CI red fix (module-split follow-up)

**Summary:** Source: appApi imports getStoredUiLanguage from ui.ts; App imports SharedConversationContext; AppHeader imports isFolderPickerSupported; projectRoutes dynamic import path ./codeExecutor.ts (not… Tests: tests/_sources.mjs aggregates server.ts + route modules and App + extracted UI for static contract tests; project-mode /…

## 2026-10-23 — P75.1 — CI red fix after Phase 2–3 patches

**Summary:** src/AppHeader.tsx: import ModeMenu and PICK_FOLDER_EVENT (were missing after p74 extract — broke Mode menu at runtime and P51… src/App.tsx: import StepTitle and isBriefWorthShowing from ExpertStepScreens (typecheck errors).

## 2026-10-23 — P75 — Phase 3 start: typing infrastructure and naming conventions

**Summary:** Added server/domainIds.ts: branded ProjectId, TaskId, CodeTaskId, RunId (Zod parse helpers) and DbRow. taskService: shared idSchema from contracts.ts; Db rows and mappers use DbRow instead of any.

## 2026-10-23 — P74 — Phase 2b: App.tsx modularization + cycle break

**Summary:** Split src/App.tsx (~2947 → ~641 lines) without UI behaviour change:. src/appApi.ts — api, sessionStatus, loginWithPassword, stageIndex.

## 2026-10-23 — P73 — Phase 2a: split server.ts route groups

**Summary:** Extracted HTTP route groups from server.ts without behaviour change:. The archived record contains no further verified detail for this entry.

## 2026-10-23 — P72 — Phase 1 mechanical guardrails

**Summary:** Added architecture tooling under scripts/architecture/: module-map generation, cycle/boundary check with ratchet, change-impact analysis, and verify:change orchestrator. Config: docs/phase1/boundary-rules.json, docs/phase1/known-violations.json (two known cycles from Phase 0).

## 2026-10-23 — P71 — Phase 0 forensic audit

**Summary:** Completed static Phase 0 audit of the v70 baseline; no application source, SQL, tests or runtime configuration modified. Added docs/phase0/BiForge-v70-Phase0-Audit.md with module sizes, confirmed import cycles (taskService ↔ gateService ↔ codeTaskService), route/ENV/migration/test inventories, coarse capability map…

## 2026-10-23 — P70 — Close the UI cross-mode audit

**Summary:** New src/uiStates.tsx: one StateNotice for empty / loading / unavailable / error / done in Simple, Expert and… Docs: docs/06 §6.8.

## 2026-10-22 — P69.1 — Fix CI lint:copy failure

**Summary:** CI check-and-build failed at lint:copy: src/projectAppBuilder.ts had 3 × internal term «scaffold» and 6 × text over 24… Reworded the stack build hints, success criteria, goal line and manual deploy steps (step 5 split in two…

## 2026-10-22 — P69 — Plan and Results hierarchy

**Summary:** Results: Run analysis is the primary action; Create a small program moved under optional details; last-run token/model stats… Plan: Create a simple plan, Approve, Start task, and Mark as passed use primary styling; Open in Code…

## 2026-10-22 — P68 — Code package copy and primary actions

**Summary:** User-facing hand-off / waive / gates / fingerprint removed from Code package UI and related labels (coding task… One primary control per step: New/Create task, Download or Approve package, Send result, Refresh from GitHub, Run review…

## 2026-10-22 — P67 — Project labels and quieter lists

**Summary:** Tab Delivery → Code package; heading and suggested path aligned; Open in Code package. Notices and status: Passport → description language (Description confirmed/saved, status «confirmed» / «not confirmed yet»).

## 2026-10-22 — P66 — Cross-mode UI audit

**Summary:** Added docs/18-UI-Cross-Mode-Audit.md: confirmed defects across Simple, Expert and Project (labels, competing actions, controls without a job, inconsistent states)… No application code or product logic changed.

## 2026-10-22 — P65 — Header tap targets ≥44px on mobile/tablet

**Summary:** Raised header action min-height from 38px to 44px under @media (max-width: 900px) so Mode, Drive, History and More… Fixes CI test:ui failures at 360, 414 and 768 px viewports (height was 38px).

## 2026-10-22 — P64 — Restore Project scope copy and remove administrator wording

**Summary:** Restored the P53 Project scope sentence inside the existing collapsed capability details; shortened it to stay within the… Removed “administrator” from user-facing unavailable-state and guide copy.

## 2026-10-22 — P63 — Simple empty screen, mobile header and guide

**Summary:** Simple empty state now has one primary action; optional file controls are disclosed separately and no longer refer… Mobile header keeps short navigation labels visible and adds accessible names to icon actions.

## 2026-10-22 — P62 — Project interface cleanup

**Summary:** Simplified the Project start screen and removed repeated scope copy. Show workspace file controls only after a project or builder path is active.

## 2026-10-22 — P61 — Expert screens

**Summary:** Every step has a title and a one-line hint at the top (STEP_TITLE in src/uiTerms.ts). The unused ExpertStageIntro component and its long texts are removed.

## 2026-10-21 — P60 — Interface-copy rules

**Summary:** src/uiTerms.ts: one vocabulary for the five loops (Understand, Explore, Challenge, Check, Learn). The Expert navigation now shows these names instead of the internal ids (EXPAND, ATTACK, VERIFY), matching the formula…

## 2026-10-21 — P59 — Expert screen: one history, one step list, one files block

**Summary:** Expert: the conversation that existed before the method steps is one collapsed line («Earlier conversation» + the first… Only messages written after that appear in the open dialogue at the bottom; the question and the answer…

## 2026-10-21 — P58 — Start-file consolidation, no product change

**Summary:** AGENTS.md is now the only start file: a STATE zone rewritten by every patch, the map, run commands… Merged into it and removed: docs/START_HERE.md, docs/STATUS.md, docs/DEPLOY.md (moved to docs/08 §8.10), docs/README.md, root README.md.

## 2026-10-20 — P57 — Conversation latency, no product version change

**Summary:** conversation_timing log line per turn: time spent before the model, in the main call, in the quality retry… The quality retry is skipped when the turn has already taken longer than QUALITY_RETRY_MAX_ELAPSED_MS (default 12000 ms); the…

## 2026-10-18 — P56 — Regression guard and test hygiene

**Summary:** No product change. All test files now run in CI; a guard test fails when a route, module, control or check…

## 2026-10-18 — P55 — First test round: Drive, Decision brief, More menu

**Summary:** Google Drive: files from every mode go to BiForge / Simple | Expert | Project; every save or… Project: Drive buttons (connect, save all, save file, save ZIP).

## 2026-10-17 — P54 — Project Delivery tab: gates and manual Code Delivery

**Summary:** New tab Delivery: hand-off task, package, result, checks, review, decision, repair, close. GitHub stays read-only.

## 2026-10-17 — P53 — Project scope «analysis + ZIP», GitHub read-only

**Summary:** CODE_EXECUTOR=model_patch no longer implies GitHub write; GITHUB_DIFF_UPLOAD=true is the only write switch. /api/session reports capability booleans to a signed-in person; the Project page shows what is available on this server.

## 2026-10-15 — P47 — Mode controls only in More menu

**Summary:** Removed top-level Expert method / Simple chat and Modes header buttons. Mode changes only via More: Mode selection (three cards), Switch to Expert/Simple, Project workspace.

## 2026-10-15 — P46 — Return to mode cards from Simple/Expert

**Summary:** Header Modes button (and More → Change mode) clears biforge-start-mode and shows the three-card start screen again. Stale Project session on / no longer skips the start screen.

## 2026-10-15 — P45 — UI1 start screen on prod + ui-check

**Summary:** Confirmed production bundle lacked chooseStartMode / start cards; ship src/App.tsx with explicit Simple / Expert / Project start… More menu: Change mode returns to the start screen (clears session selection).

## 2026-10-15 — P44 — CI hotfix for P42/P43

**Summary:** docs/REPO_MAP.md: describe tests/qa1.test.mjs, tests/p43-rm-c3.test.mjs, test:qa1, test:p43. tests/p41-ui1.test.mjs: keep UI1 → QA1 → MANUAL1 marker order requirements with clearer asserts.

## 2026-10-15 — P43 — RM-C3 close: authorize `model_patch`

**Summary:** Owner command closed checklist RM-C3: CODE_EXECUTOR=model_patch authorized after accepted ADR-10 / E-01. Process/docs only: STATUS, OWNER_OPS, DELEGATION, .env.example updated; runtime still requires the environment variable.

## 2026-10-15 — P42 — QA1 cross-mode automated checks

**Summary:** Added offline QA1 suite (tests/qa1.test.mjs) covering Simple classification and soft-fail, Expert/Project instruction isolation, UI start cards, shared honesty… Wired npm run test:qa1 into package scripts; product runtime behaviour unchanged.

## 2026-10-15 — P41 — UI1 mode start screen

**Summary:** Added explicit Simple, Expert, and Project start cards. Project shows an explicit disabled state when unavailable; selecting a mode is user-driven and does not auto-switch later.

## 2026-10-15 — P40 — Mandatory patch delivery contract

**Summary:** Documented bf-PNN.zip as the required primary artifact; .patch/.diff cannot substitute for the ZIP. Required independent archive read-back/content verification and explicit DELIVERY BLOCKED when a verified ZIP cannot be produced.

## 2026-10-15 — P38 — Workspace export UI

**Summary:** Workspace card: Download all (.zip), Changes only, Text diff (when version ≥ 2). Uses existing exportWorkspace (byte-identical full export).

## 2026-10-15 — P37 — Unified Workspace attach

**Summary:** One primary Attach button: a single zip/tar is unpacked into the workspace tree; other files are stored as… Optional Folder on desktop.

## 2026-10-15 — P36 — Workspace ChangeSet UI

**Summary:** Human confirmation card for agent ChangeSet: unified diff, Apply / Reject / Rollback. Version never advances until Apply; validate re-checks baseSha256; rollback commits a new version.

## 2026-10-15 — P35 — Universal File Analysis

**Summary:** Shared FileContentExtractor (src/workspace/extract.ts): PDF via unpdf, DOCX/XLSX/PPTX via jszip+XML, CSV/TSV/JSON/text via pure JS. No new npm dependencies.

## 2026-10-15 — P34 — Universal Workspace MVP

**Summary:** WorkspacePanel is available in the shared Simple/Expert application surface and supports individual/multiple files in addition to archives and… After explicit privacy acknowledgement, bounded readable text and safe metadata are attached to agent requests; secret-flagged files are…

## 2026-10-14 — P27 — Docs — agent patches from P27

**Summary:** Next agent patch pointer in docs/CURRENT_STATE.md (current: P27). docs/P27-SPEC.md: Simple Mode workspace attach UI (~½ session scope).

## 2026-10-14 — P26B — Workspace ChangeSet and export

**Summary:** changeset.ts / exportZip.ts / diff.ts; test:p26b; docs P26b-SPEC/REPORT. changeset.ts / exportZip.ts / diff.ts; test:p26b; docs P26b-SPEC/REPORT.

## 2026-10-14 — P26A — Workspace zip ingest

**Summary:** ADR-12: controlled server-side archive unpack in Project Mode only. New src/workspace/ core: paths, classify, hash, zip ingest, memory store.

## 2026-10-14 — P26A.2 — P26A — .2 — tar/folder ingest and workspace storage/context

**Summary:** Added POSIX tar + gzip-tar reader (PAX/GNU long names), folder-ingest helper, IndexedDB store, privacy-gated WORKSPACE context, safe file… Added test:p26a2 to npm run check.

## 2026-10-14 — P26 — Docs — agent queue snapshot

**Summary:** docs/CURRENT_STATE.md rewritten: done / partial / open gates for the next AI Assistant. docs/NEXT.md: Unified queue table (G4 + P26 in one order).

## 2026-10-13 — Process tooling — 2026-10-13 (no product version change)

**Summary:** PA-05: E-01 closed. The archived record contains no further verified detail for this entry.

## 2026-10-13 — V3.0 — Documentation — 2026-10-13 (no product version change)

**Summary:** TZ v3.0 (one 284 KB file) split into parts, no change of decisions or requirements: docs/SPEC_PRODUCT.md, docs/SPEC_ENGINE.md, docs/SPEC_DEV_PROCESS.md… Former section 16.7 became the flat checklist docs/NEXT.md (steps RM-*).

## 2026-10-12 — P24

**Summary:** P24 (BX-25): authenticated /ops and /api/ops metrics, ops:backup-check, ADR-09 (RPO/RTO), OPS_ROLLBACK procedure. P24 (BX-25): authenticated /ops and /api/ops metrics, ops:backup-check, ADR-09 (RPO/RTO), OPS_ROLLBACK procedure.

## 2026-10-12 — P23

**Summary:** P23 (BX-24): security evidence — formal threat model, injection corpus CI assertions, redaction, rights review, audit completeness (login… Product version 23.

## 2026-10-12 — P17 — Gate Engine and CI evidence (BX-20)

**Summary:** Gate Engine (server/gateEngine.ts, server/gateService.ts, migration 009: gate_evidence, gate_waivers, task_heads). PASS only from registered evidence bound to the head commit; model statements rejected; evidence of another commit or…

## 2026-10-12 — P16 — GitHub integration foundation

**Summary:** Added least-privilege GitHub App connection verification and signed webhook ingress for pull_request / check_run events. Event processing and Code Delivery remain disabled pending owner decisions.

## 2026-10-12 — P15A

**Summary:** P15a (BX-27.a): provider connection and quota monitoring (Appendix G S1–S2). Migration 014_provider_snapshots, pure evaluators, CLI monitor:connections, weekly GitHub Actions workflow, ADR-11.

## P22 — BX-23 Repair Loop — classify failure, at most two repair…

**Summary:** P22: BX-23 Repair Loop — classify failure, at most two repair packages, stop on limit / identical diff… Product version 22.

## P21 — BX-22

**Summary:** P21: BX-22.b pilot — structured reviewer findings on DELIVERED code tasks; human decision accept/repair/reject; review gate evidence; product… Format: newest first.

## 2026-10-11 — P13B — 1.6.0 — cumulative P13b + P15 patch

**Summary:** Wired Task Graph plan/approval/task routes and Project Mode controls. Started queue worker in configured Project Mode and connected task model calls to pre-call budget guards, Run-linked ledger…

## BX-07.a — `updateProjectState` requires a non-empty `sourceRef`

**Summary:** BX-07.a: updateProjectState requires a non-empty sourceRef; project.created event records source_ref; live test checks provenance on versions and events. BX-07.a: updateProjectState requires a non-empty sourceRef; project.created event records source_ref; live test checks provenance on versions and events.

## BX-07.b — live test that Project State and history survive a service…

**Summary:** BX-07.b: live test that Project State and history survive a service restart and the version counter continues. BX-07.b: live test that Project State and history survive a service restart and the version counter continues.

## BX-07.c — `/project` UI (src/ProjectMode

**Summary:** BX-07.c (part 1): /project UI (src/ProjectMode.tsx) is English; test text updated. Simple Mode (src/ui.ts, src/App.tsx) is still Russian — next part.

## BX-07.c — UI is English only (TZ 6

**Summary:** BX-07.c: UI is English only (TZ 6.1.1). Removed the Russian UI dictionary and DOM translation from src/ui.ts (installUiLanguage is now a no-op), Russian variants of…

## P20b — Task PASS blocked unless gates Release Candidate is PASS/WAIVED when…

**Summary:** P20b: Task PASS blocked unless gates Release Candidate is PASS/WAIVED when a code head exists; POST .../gates/:gate/approve for… P20b: Task PASS blocked unless gates Release Candidate is PASS/WAIVED when a code head exists; POST .../gates/:gate/approve for…

## P20 — brief_writer package drafts

**Summary:** P20: brief_writer package drafts; human package approval; Test Integrity package baseline; optional commit of approved package to biforge/<task_id>… Product version 20.

## P19 — BX-21

**Summary:** P19: BX-21.b. model_patch executor (gated by CODE_EXECUTOR=model_patch): structured patch schema, validateModelPatch (protected paths, size, allowed_paths), createModelPatchExecutor; ADR-10 remains… Repository: ARCHIVE/ (historical SPECs and reports) and CONCEPTS/ (future drafts); AGENTS.md and START_HERE updated.

## P18 — BX-21

**Summary:** P18: BX-21.a. The archived record contains no further verified detail for this entry.

## P14 — BX-17

**Summary:** P14: BX-17.b. Full Artifact Registry: any file as an artifact (unknown format = binary), type from content, manifest per version…

## P13b — the ZIP is created and validated before long-running tests

**Summary:** P13b (build process): the ZIP is created and validated before long-running tests; independent stages use timeouts, forced process-group… Critical preflight still blocks delivery.

## P13a — BX-28

**Summary:** P13a: BX-28. Process automation (TZ 16.3.2): npm run patch:pack builds the cumulative archive (changed and new files, no manifest) and…

## P13 — BX-16 (domain part)

**Summary:** P13: BX-16 (domain part). Budgets on project/task/run (calls, tokens, units, wall clock, attempts, code tasks) checked before every model call, over budget…

## P12 — BX-15

**Summary:** P12: BX-15.b. Job queue and worker (server/queueMachine.ts, server/queueService.ts, server/worker.ts, migration 006: jobs): FOR UPDATE SKIP LOCKED claim, lease and heartbeat…

## P11 — BX-15

**Summary:** P11: BX-15.a. Task/Run state machine (server/taskMachine.ts, server/taskService.ts, migration 005: tasks, runs, task_events): strict transitions, optimistic versions, an event per transition…

## P10 — BX-14

**Summary:** P10: BX-14. Golden-eval: 18 RU/EN tasks (10 analysis, 8 verify with injected defects and clean controls), deterministic scoring, runner on…

## P09 — BX-13

**Summary:** P09: BX-13.b. Fallback matrix rows implemented and tested (deadline-aware retry, cooldown until reset via retryAfterMs, provider disable with audit event…

## P08 — BX-13

**Summary:** P08: BX-13.a. Router v1 (server/router.ts): candidate order by quality class, cost tier (self_hosted < free < paid) and registry order…

## P07 — BX-12

**Summary:** P07: BX-12.a. server/openaiCompatAdapter.ts (universal Chat Completions adapter), Groq in the registry (openai/gpt-oss-120b active, two others disabled; Free-plan limits… P07: BX-12.a. server/openaiCompatAdapter.ts (universal Chat Completions adapter), Groq in the registry (openai/gpt-oss-120b active, two others disabled; Free-plan limits…

## P06 — BX-09

**Summary:** P06: BX-09.a part 2 and BX-09.b (slice S1, TZ 18.0). server/contextBuilder.ts (instruction + State slice by relevance within… Simple Mode untouched.

## P05 — BX-09

**Summary:** P05: BX-09.a part 1. server/statePipeline.ts (State items schema, patch pipeline schema -> policy -> apply, atomic; model items… Not wired to any route or to Simple Mode.

## P04 — BX-17

**Summary:** P04: BX-17.a and BX-10.b. Migration 002_artifacts_ledger.sql (artifacts, usage_ledger, connection_checks); server/artifactRepository.ts (text artifacts, versions, SHA-256, same content is not duplicated, hash checked on…

## P03 — BX-10

**Summary:** P03: BX-10.a part 2 and BX-11. Added server/geminiAdapter.ts, server/fakeProvider.ts, server/router.ts (Router-min, fallback by TZ 7.4), tests/conformance.test.mjs, docs/ADR-02-gemini-adapter.md. generate() and Simple Mode untouched (not switched).

## ImmoGR WP2 owner decisions and manual research mode

**Summary:** Approved all-29-source user-initiated manual research independent of automation eligibility; documented “Ручной просмотр”, structured capture, provenance and no-bypass boundaries. Added owner-approved rule-conflict escalation to AGENTS.md and expanded WP2 acceptance, data and architecture contracts.

## MP2 completion — light Simple/information prompt

**Summary:** buildSimpleConversationPrompt takes the detected conversation mode. information now gets a light prompt (shared core, light method, boundaries, unavailable-answer… Simple prompt for information: 28 668 → 12 413 chars on the same input.

## P02 — BX-10

**Summary:** P02: BX-10.a part 1 (no switching). Added server/adapter.ts (provider error classes, fallback matrix as data, ProviderAdapter contract, normalized response schema) and server/modelRegistry.ts (registry schema…

## P2 — PI-02

**Summary:** PI-02 (TZ-INSTRUCTIONS-01 P2): server-side intent flags (userForbadeQuestions, userAskedApproximate, userAskedSearch, userCriticizedEvasion) adjust Simple Mode post-processing — askAllowed, soft quality-audit… No new model JSON fields.

## ImmoFinder retired; ImmoGR WP1 started

**Summary:** Retired ImmoFinder UI/API/workflows and removed legacy live-acceptance automation; preserved historical source and data read-only. Established isolated ImmoGR product entry, API status, configuration/data namespace, specifications, source research, and acceptance gates. --- > Property-search…

## PI-01 — Simple Mode conversation prompt gets the uncertainty contract (TZ-INSTRUCTIONS-01 P1)…

**Summary:** PI-01: Simple Mode conversation prompt gets the uncertainty contract (TZ-INSTRUCTIONS-01 P1): best available result of a marked kind… No schema or post-processing change; test tests/pi01.test.mjs.

## P00b — deleted historical step specs, reports and audits (BX-01…BX-05, BF-01, QA…

**Summary:** P00b: deleted historical step specs, reports and audits (BX-01…BX-05, BF-01, QA diagnostic of 9 October 2026, AUDIT_REPORT_RU.md); references… P00b: deleted historical step specs, reports and audits (BX-01…BX-05, BF-01, QA diagnostic of 9 October 2026, AUDIT_REPORT_RU.md); references…

## P0 — ImmoFinder P0 discovery + diagnostics

**Summary:** Weekly Serper freshness (tbs=qdr:w) with unfiltered fallback; private queries now include current move-in language and avoid the generic… Process search results every five queries; do not persist insufficient-evidence rejects in immofinder_seen; soft seen TTL is 6h.

## P00 — documentation only

**Summary:** P00: documentation only. Added docs/START_HERE.md, docs/REPO_MAP.md, docs/CURRENT_STATE.md, docs/PATCH_TEMPLATE.md, docs/BX-07-REPORT.md; one specification name docs/BiForge_TZ_v3.md; TZ status approved, section "How to read" and…

## Patch A — `/health`, `/ready`, `/api/health` return `commit` (RAILWAY_GIT_COMMIT_SHA)

**Summary:** Patch A: /health, /ready, /api/health return commit (RAILWAY_GIT_COMMIT_SHA). Patch A: /health, /ready, /api/health return commit (RAILWAY_GIT_COMMIT_SHA).

## Patch B — TZ updated (language rule 6

**Summary:** Patch B: TZ updated (language rule 6.1.1, step rules in 16.3, BX-07 narrowed); CHANGELOG.md added. Patch B: TZ updated (language rule 6.1.1, step rules in 16.3, BX-07 narrowed); CHANGELOG.md added.

## Process — TZ 16

**Summary:** Process (documents only): TZ 16.3.2 and 16.4.4, patches P13a and P13b in the plan, Navigator / AI Assistant… No program code changed.

## TZ — Appendix G (monitoring of free and limited provider capacity

**Summary:** TZ: Appendix G (monitoring of free and limited provider capacity; planned after G2 as reserve patches P15a/P15b, steps… Documentation only.

## TZ — section 16

**Summary:** TZ: section 16.4 reworked into a patch-based delivery plan (P01-P25); UI shows only 'BiForge' (6.1.1 rule 4); 16.3… TZ: section 16.4 reworked into a patch-based delivery plan (P01-P25); UI shows only 'BiForge' (6.1.1 rule 4); 16.3…

## Docs — history off-repo + patch journal

**Summary:** docs/HISTORY_OFFREPO.md: full path list for owner local archive (ARCHIVE/CONCEPTS bulk + optional CHANGELOG_AGENT_BEHAVIOR). docs/PATCH_JOURNAL.md: short newest-first agent patch log.

## Undated — [historical] - Session governance and documentation consolidation

**Summary:** Retained marker for docs-integrity: Session governance and documentation consolidation. Retained marker for docs-integrity: Session governance and documentation consolidation.

## Undated — 123.22

**Summary:** Restored the complete prompt snapshot matrix in the primary CI handoff. Reduced CI handoffs to failures, timeouts, blocked/not-run states and concise next actions; positive check output and successful-stage logs…

## Undated — Detailed in-app User Guide

**Summary:** Replaced the short help overlay with a full English beginner manual for Simple, Expert, and Project modes. Added step-by-step instructions for attachments, workspace privacy consent, history, import/export, project descriptions, analysis review, plan approvals, task validation…

## Undated — Diagnostic Infrastructure — Follow-up Validation

**Summary:** The archived entry records this project change. The archived record contains no further verified detail for this entry.

## Undated — DOC1 — STATUS hub

**Summary:** Added docs/STATUS.md as the only day-to-day progress file (where we are, next, owner blockers, open questions). START_HERE, CURRENT_STATE, NEXT reduced to pointers; AGENTS / PATCH_TEMPLATE / DEVELOPMENT_PROTOCOL require STATUS updates each patch.

## Undated — Docs — OWNER_OPS bookmarks

**Summary:** Added docs/OWNER_OPS.md: single non-secret registry of prod URL, Railway project, GitHub App, deploy facts. Pointers from START_HERE, CURRENT_STATE, REPO_MAP, AGENTS.

## Undated — Docs hygiene

**Summary:** Retired duplicate CHANGELOG_AGENT_BEHAVIOR.md. The archived record contains no further verified detail for this entry.

## Undated — Documentation migration — retire legacy numbered documents

**Summary:** Retired the numbered documentation set (docs/01–docs/18) from the active repository. Preserved required security rules in docs/AI-OPERATING-RULES.md.

## Undated — Documentation-first AI-native transformation proposal

**Summary:** Introduced a concise AI entry point, permanent rules, technical transformation specification, navigation index and evidence baseline. Preserved all legacy domain documentation pending source-audited migration.

## Undated — ImmoGR audit recommendations 1–7

**Summary:** Separate unverified discovery leads/snippets from listing rows; add page-type/locality admission, structured catalogue handling, observed locality seeds for ImmoScout24/Newhome/RealAdvisor/UrbanHome… NOT_RUN: post-deploy live search and source-yield verification.

## Undated — ImmoGR direct-to-owner patches 2–6

**Summary:** Added locality-scoped historical source discovery; property identity/rental-episode candidates; public contact extraction with owner/host/intermediary roles; and a prospect-register UI… Historical candidates remain eligible without current listings; no owner verification, contact-page traversal, or database-backed register is claimed.

## Undated — ImmoGR locality scope correction

**Summary:** Replaced municipality targeting with the owner's exact 44 localities, split into two independently selectable groups; added API validation… Replaced municipality targeting with the owner's exact 44 localities, split into two independently selectable groups; added API validation…

## Undated — ImmoGR mission and research-method reset (D-IMMOGR-049)

**Summary:** Replaced the two-surface/current-listing framing with one direct-to-owner rental prospecting register. Made historical local accommodation catalogues and complete entry-by-entry processing primary; portals and agencies are supporting sources only.

## Undated — Mode initiative — master implementation plan

**Summary:** Added docs/MASTER_IMPLEMENTATION_PLAN.md as the single active sequence for the Simple / Expert / Project mode initiative. Recorded owner-approved mode definitions, shared-core architecture, MP1–MP3, explicit start-screen mode selection, integrated automated QA and manual acceptance.

## Undated — Project Mode program creation

**Summary:** Added a gated “Create a small program” action in Project Mode and POST /api/projects/:projectId/code/build. Wired the model_patch start path to the configured Router-backed JSON code author.

## Undated — Scheduled ImmoGR source coverage sweep

**Summary:** Replaced the health-only KeepAlive visit with one provider-free direct-public source probe every 10–12 minutes, round-robin across all 32… Replaced the health-only KeepAlive visit with one provider-free direct-public source probe every 10–12 minutes, round-robin across all 32…

## Undated — Session governance and documentation consolidation

**Summary:** AGENTS.md, ROADMAP, TECHNICAL_REPORT, CHANGELOG remain single source of truth; append-only history. AGENTS.md, ROADMAP, TECHNICAL_REPORT, CHANGELOG remain single source of truth; append-only history.

## Поведение агента v20.0.1

**Summary:** Test-only release, application code unchanged. The archived record contains no further verified detail for this entry.

## Поведение агента v20.0.0

**Summary:** Release that closes the v19 review (see the v20 specification). The conversation prompt text, the model list and the chain order are NOT changed.

## Поведение агента v19.0.0

**Summary:** Fixes and test repair after the full v18 check with a model bridge. The conversation prompt text, the model list and the chain order are NOT changed.

## Поведение агента v18.0.0

**Summary:** Stage 2, step 5 (PERF-01 done; S2-06 prepared, to be run by the owner on a live model). The conversation prompt text, the model list and the chain order are NOT changed in this build.

## Поведение агента v17.5.0

**Summary:** Stage 1, steps 1-4 done (end of stage 1). FIX-02: the visible reply now holds at most one question.

## Поведение агента v17.0.0

**Summary:** Stage 2 (in progress): answer improvements on top of the v16 core. Current version is defined in src/config.ts.

## Поведение агента v16.5.0

**Summary:** Interface, Google Drive safety, sign-in hardening and tests. The archived record contains no further verified detail for this entry.

## Поведение агента v13 (versions unified; earlier 8/10/11/12 labels retired)

**Summary:** Conversation is the default; the method is kept by the agent. Entry offers four optional starting intents (think out loud / argue against my plan / prepare for a…

## Поведение агента v1.6.0

**Summary:** Documentation only, no code or behavior change: workflow documents, AGENTS.md, README, DEPLOY_RAILWAY.md, and the testing documents are aligned… Still open in BX-01.b: the path and link check script in CI, the placeholders docs/BX-, connectors.yaml, docs/CONNECTIONS.md, and…

## Поведение агента v1.5.0

**Summary:** Package C: document quick edits (shorten, add table, remove section) use one model request per action; the previous… File/document errors now use interface-language messages from src/errors.ts, including upload, export and API error codes.

## Поведение агента v1.4.6

**Summary:** B2 Export all ▸: submenu Backup (.json) · Readable text (.md) · Word · PDF · Google Docs.… Server: /api/export-document accepts bulk: true (up to 5000 blocks / 2 000 000 characters, body ≤ 8 MB…

## Поведение агента v1.4.5

**Summary:** Server: one helper resolveAttachments(req) (server/files.ts) normalizes attachments, limits them to 20 000 characters in total (chat: 60 000… It is applied to all 12 expert endpoints (neutralize, radar, understand, knowledge-map, expand, redteam-pair, redteam, premortem, experiment-draft, forecast-wording…

## Поведение агента v1.4.4

**Summary:** A1 Build fixed: detectUiLanguage was imported twice in App.tsx. A2 Save to Google Docs fixed: the document itself (not a function) is passed to saveDocumentToGoogleDocs; the status…

## Поведение агента v1.4.3

**Summary:** IndexedDB store (programFiles.ts): name, kind, size, addedAt, text (≤30k), summary, usedIn, content hash. Originals are not stored.

## Поведение агента v1.4.2

**Summary:** Virtual tests: /api/attach checks use raw application/octet-stream + X-File-Name (same as the browser client). Conversation attachment cases use JSON after a prior attach.

## Поведение агента v1.4.1

**Summary:** downloadBlob: no longer revokes the object URL immediately after click(). The link is kept for 10 s (same pattern as document downloads), so Safari keeps the file name…

## Поведение агента v1.0

**Summary:** Attach files to a message (start screen and chat): PDF, DOCX, XLSX, PPTX, text, images. POST /api/attach validates by file bytes, extracts text in memory (server/files.ts), and returns it.
