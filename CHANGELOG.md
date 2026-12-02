## C132 — P132.25a: align archive snapshot regression counts (2026-12-02)
- Update the ImmoGR archive contract test for the current 10 provisional and 10 review-required records; preserve all 32 property records and their statuses.
- Synchronize package metadata to 132.25a.

## C132 — P132.25: preserve processing timestamps across archive writes (2026-12-02)
- During concurrent archive-collector manifest merges, retain the processing summary with the newest lastProcessedAt timestamp so a source-download commit cannot roll back the ten-minute property-processing status.
- Synchronize package metadata to 132.25.

## C132 — P132.24: first production archive-processing baseline (2026-12-02)
- Record the first successful Render processing pass: 602 Tschiertschen documents scanned, 31 catalogue entries evaluated, 32 unique property cards retained, 14 cards updated with evidence and one duplicate building-level card reconciled into unit records. No new unique unit was confirmed from this catalogue; Praden, Passugg and Chur currently have no qualifying individual rental entries in the captured documents.
- Keep the ten-minute processor and independent 3–4 minute archive collector enabled. Synchronize package metadata to 132.24.

## C132 — P132.23: persist whole-house episode evidence merges (2026-12-02)
- Detect evidence-ID additions to an existing rental episode even when the episode count is unchanged, ensuring new whole-house source references are committed to each affected unit card.
- Synchronize package metadata to 132.23.

## C132 — P132.22: reconcile whole-house listings with unit cards (2026-12-02)
- When a whole-house catalogue entry's rooms and area equal the combined footprint of two or more independently listed apartments at the same map reference, attach whole-property evidence to those unit cards instead of creating a duplicate building-level rental card.
- Synchronize package metadata to 132.22.

## C132 — P132.21: persist candidate cleanup (2026-12-02)
- Count card de-duplication as a data change so obsolete generated duplicates are committed even when their evidence is already present on the established unit card.
- Synchronize package metadata to 132.21.

## C132 — P132.20: prefer established unit cards over generated duplicates (2026-12-02)
- Prefer existing unit-level property records over previously generated building-level candidates when room count, area and map reference identify the same unit. Remove the duplicate candidate after transferring its evidence.
- Synchronize package metadata to 132.20.

## C132 — P132.19: distinguish repeated catalogue entries by unit characteristics (2026-12-02)
- Include map reference, room count and floor area in deterministic candidate IDs so two apartments with the same building name remain separate cards. Evidence de-duplication now distinguishes different catalogue quotations for repeated names.
- Synchronize package metadata to 132.19.

## C132 — P132.18: merge rental episodes by period (2026-12-02)
- Merge evidence IDs into an existing rental episode with the same start year instead of creating duplicate episodes when a second catalogue confirms the same period. New periods remain separate.
- Synchronize package metadata to 132.18.

## C132 — P132.17: merge generated catalogue candidates into unit cards (2026-12-02)
- When a previous candidate card shares a building label with a better-matched unit record, merge its evidence into the unit-level card and remove the duplicate candidate. This also repairs duplicates if an earlier deployment ran before the unit-matching correction.
- Synchronize package metadata to 132.17.

## C132 — P132.16: preserve unit-level identity during catalogue matching (2026-12-02)
- Match a building-level catalogue label to an existing unit card only when map reference, rooms and area distinguish exactly that unit. This links repeated Sunnegga catalogue entries to their separate apartment cards without merging upper/lower Montalin units into one record.
- Synchronize package metadata to 132.16.

## C132 — P132.15: catalogue room and area normalization (2026-12-02)
- Parse both “4 rooms” and “rooms 4” catalogue layouts and handle Swiss m² notation when extracting floor area, preventing duplicate cards for separate units with repeated building names.
- Synchronize package metadata to 132.15.

## C132 — P132.14: correct catalogue row parsing (2026-12-02)
- Correct escaped newline, whitespace and Unicode-normalization patterns in the scheduled catalogue extractor. The first production pass completed safely but returned zero candidates because the row regex was over-escaped; this patch enables the intended numbered-entry extraction.
- Synchronize package metadata to 132.14.

## C132 — P132.13: bound scheduled extraction reads (2026-12-02)
- Filter archive documents by rental-relevant source family before fetching separate text blobs, avoiding unnecessary GitHub API reads across the historical and museum corpus.
- Synchronize package metadata to 132.13.

## C132 — P132.12: Render-resident ten-minute archive processing (2026-12-02)
- Move periodic property extraction into the existing Render ImmoGR runtime, using its configured GitHub credential to read the latest GitHub main archive and persist evidence-backed candidate cards. This avoids a second GitHub writer and preserves the repository's manual-only workflow policy.
- Keep archive source acquisition on its existing 3–4 minute KeepAlive cycle; run property extraction independently every 10 minutes, with one initial processing pass after startup. Add conflict-safe property-file merging.
- Synchronize package metadata to 132.12.

## C132 — P132.11: catalogue entry qualification correction (2026-12-02)
- Recognize numbered accommodation-catalogue entries as rental candidates even when OCR text omits a rental keyword on the individual row; retain review-required status and evidence provenance.
- Synchronize package metadata to 132.11.

## C132 — P132.10: scheduled historical rental-card extraction (2026-12-02)
- Add an idempotent local-archive processor for all four ImmoGR localities. It extracts conservative, evidence-linked rental candidates from archived accommodation catalogues, preserves existing property cards, and records per-locality processing coverage.
- Schedule processing every 10 minutes through GitHub Actions; archive acquisition remains an independent process. Generated candidates are explicitly marked for review.
- Add an operational guide and synchronize package metadata to 132.10.

## C132 — P132.9: index owner-supplied manual PDFs (2026-12-02)
- Read locality-matched PDFs from `data/immogr/archive/manual_uploads/`, extract searchable text, register source/document metadata, and attach exact-name/address/alias matches as supporting card evidence; ignore non-PDFs and preserve rights-review status.

## C132 — P132.8p: expanded Tschiertschen archival item coverage (2026-12-01)
- Add 11 direct State Archive / Porta Cultura item-level metadata records: municipal dossier A I/20b 122; Skihaus Furklis photo; Zeznas aerial photo; six Schmidli FN XXII hotel/interior photos; two Hurler N10 Café Weisshorn photos. Rights restrictions are retained; original images are not copied.
- Current inventory: 92 source leads (Tschiertschen 62, Praden 10, Passugg 8, Chur 12). Tschiertschen has 75 documents, 72 source records and 232 structured entries. 64 leads remain pending; 23 metadata-only, 3 manual-review and 2 captured-text.
- Measured four-locality working tree: 338,908 bytes (0.323 MiB) of 500,000,000 bytes. KeepAlive interval 12–14 minutes; source capture active.
- Package metadata synchronized to 132.8p. CI pending; Render runtime unchanged.

## C132 — P132.8o follow-up: persist permitted binary originals (2026-12-01)
- Ensure the collector writes rights-approved PDF/image bytes to `originals/` as base64 Git blobs; selectable-text PDFs are included, not just scanned PDFs. Binary bytes are counted against the aggregate 500 MB cap.
- Fix `updates` typing so binary payloads pass through the CAS retry path; correct link-normalization test fixtures to use the source page's relative URL semantics.
- Package metadata synchronized to 132.8o; CI and Render deployment pending.

## C132 — P132.8o: rights-aware originals, IIIF image capture and 12–14 minute cadence (2026-12-01)
- Keep Render KeepAlive visits at 12–14 minute intervals. Increase per-source extraction ceilings while preserving the 500 MB four-locality aggregate cap.
- Retain original PDFs/images only when rights explicitly permit reuse (Public Domain, CC0, CC BY/CC BY-SA or Open Government Data); block NC, ND, internal, restricted and permission-required material, including CC BY-SA-NC/ND and NonCommercial/NoDerivatives variants.
- Persist permitted originals under locality `originals/` with SHA-256 and byte length, count decoded binary size against the cap, and retain selectable-text PDF originals when rights permit. Follow IIIF image links from same-host manifests and inherit the parent source's rights status.
- Fix TypeScript typing for binary blob updates and add tests for rights exclusions, binary persistence, link normalization and locality inference. Package metadata synchronized to 132.8o; CI and Render deployment pending.

## C132 — P132.8n: collector type correction after P132.8m build failure (2026-12-01)
- Fix the archive blob update type so base64 originals are passed to GitHub as binary blobs, not narrowed to `never` by TypeScript.
- Correct open-license classification to reject CC-NC and CC-ND while accepting Public Domain, CC0, CC BY and CC BY-SA.
- Keep the P132.8m improvements: 100,000-character text capture, 15 MB response ceiling, 250-page PDF limit, binary SHA-256 and 12–14 minute KeepAlive cadence. CI and Render verification pending.

## C132 — P132.8m: rights-aware original downloads and fuller text capture (2026-12-01)
- Expand selectable-text extraction from 1,200 to 100,000 characters per source; raise bounded PDF limits to 250 pages and 15 MB per response.
- Save original PDF/non-text binaries only when the source explicitly declares Public Domain, CC0, CC BY/CC BY-SA or equivalent open reuse rights; retain attribution metadata, byte size and SHA-256. Do not copy NC/ND, internal, restricted or unclear-rights material.
- Decode HTML entities in discovered download links so file endpoints with query parameters are fetched correctly.
- Keep one-source-per-cycle resumability, four-locality priority, 500,000,000-byte cap, GitHub-main CAS commits and no property extraction. Adjust existing KeepAlive cadence to 12–14 minutes as directed.
- Add regression coverage for open-rights retention and entity-decoded links. CI and live deployment verification pending.

## C132 — P132.8n: archive-link canonicalization and cross-locality assignment (2026-12-01)
- Normalize discovered HTML links: decode `&amp;`, remove fragments, deduplicate same-page anchors, and infer the target locality from linked filename/URL.
- Correct Dorfverein child leads: remove the skip-to-content pseudo-source, normalize the Tschiertschen history PDF URL, and move `Geschichte_Praden.pdf` into Praden rather than Tschiertschen.
- Current inventory: 80 leads (Tschiertschen 50, Praden 10, Passugg 8, Chur 12). Tschiertschen archive: 63 documents, 59 source records, 221 structured entries. Aggregate working-tree size 304,196 bytes (0.290 MiB) of 500,000,000 bytes.
- Add regression tests; package metadata synchronized to 132.8n. CI and Render deployment pending.

## C132 — P132.8l: source-first test accepts growing archives (2026-12-01)
- Update source-first isolation assertions to validate manifest/document consistency and minimum baseline counts instead of hard-coding the original 18 sources/documents and 31 entries. Keep the exact 32-property isolation checks unchanged.
- Latest CI run passed TypeScript and 137/138 core tests; the sole failure was the stale 18-source/document fixture after archive enrichment. This patch addresses that failure.
- Current Tschiertschen archive: 61 documents, 57 source records, 221 structured entries; four-locality inventory 78 leads (Tschiertschen 49, Praden 9, Passugg 8, Chur 12). Package metadata synchronized to 132.8l; CI and Render deployment pending.

## C132 — P132.8k: typed inventory merge retry (2026-12-01)
- Fix TypeScript inference in the bounded GitHub non-fast-forward recovery path by explicitly typing the URL map and proposed inventory records.
- Keep latest-only leads and manual rights/source IDs intact while applying the active lead's capture status. No force push; one CAS retry.
- Synchronize package metadata to 132.8k. CI and Render deployment pending.

## C132 — P132.8j: archive-growth-aware test and concurrency retry validation (2026-12-01)
- Make archive-budget test accept an enriched Tschiertschen documents index (`>=18`) rather than hard-coding the original 18-document baseline; existing property-record isolation assertion remains exact.
- Retain bounded non-fast-forward retry/merge logic and its regression test from P132.8i.
- CI initially failed on the stale 18-document fixture after the archive grew to 52 documents; no runtime regression was indicated. Package metadata synchronized to 132.8j. CI and Render deploy pending.

## C132 — P132.8i: conflict-safe archive commits (2026-12-01)
- Handle GitHub main advancing between archive read and write. On a non-fast-forward 422, the collector refreshes the current tree, merges newly added source leads/documents/registry entries and manifest counts without dropping concurrent archive updates, then retries the non-force ref update once.
- Preserve latest-only inventory records and existing property counts during merge; retry remains bounded and idempotent. Data commits continue to use `[skip render] [skip ci]`.
- Add a regression test for merge semantics. Package patch metadata synchronized to 132.8i; CI and Render deploy pending.

## C132 — P132.8h: Schmidli 131-item photographic catalogue (2026-12-01)
- Add the complete 131-signature Tschiertschen subset FN XXII/001–131 from the public 23-page Josef Schmidli photo finding aid, with item references, descriptions and dates. Original photographs are not copied; State Archive copyright and internal-use restrictions are recorded.
- Tschiertschen archive now indexes 52 documents, 49 source records and 214 structured catalogue entries, including 52 N10 Hurler items and 131 FN XXII Schmidli items.
- Four-locality inventory remains 69 source leads (Tschiertschen 40, Praden 9, Passugg 8, Chur 12). Aggregate working-tree size is 266,729 bytes (0.254 MiB) of 500,000,000 bytes.
- Update technical/storage reports; synchronize package metadata to 132.8h. No runtime behavior change.

## C132 — P132.8g: Tschiertschen source-family enrichment (2026-12-01)
- Add four e-periodica source records: 1924 Güdaspitz/topography article, 1983 Tschiertschen–Valzeina social-history study, 1941 Hadrian aureus archaeological note and bibliographic reference to the 1929 municipal constitution.
- Current inventory: 69 leads (Tschiertschen 40, Praden 9, Passugg 8, Chur 12). Tschiertschen archive: 51 documents, 49 source records, 83 structured catalogue entries. Aggregate four-locality working tree: 235,875 bytes (0.225 MiB) of 500,000,000 bytes.
- Update technical and storage reports; synchronize package metadata to 132.8g. Data/documentation only; no runtime code change.

## C132 — P132.8f: Tschiertschen archive catalogue expansion (2026-12-01)
- Add a structured N10 Hurler item-level index containing 52 Tschiertschen-related entries from the public State Archive finding aid (751-photo collection, 1915–ca. 1950); include item identifiers, descriptions, periods and rights notes, without copying restricted image binaries.
- Add further item-level 1908 Meisser photographs and metadata-only State Archive records to the Tschiertschen archive.
- Current four-locality inventory: 65 leads (Tschiertschen 36, Praden 9, Passugg 8, Chur 12). Tschiertschen archive: 47 documents, 45 source records, 83 structured entries. Aggregate working tree 223,702 bytes (0.213 MiB) of 500,000,000 bytes.
- Update technical report and storage documentation; synchronize package metadata to 132.8f. No runtime behavior change.

## C132 — P132.8e: live archive collection status and expanded Tschiertschen seed set (2026-12-01)
- Record successful deployment of KeepAlive-driven archive collector at code commit `27e2ac8cf111cba4016a2b085aeaa0974cdcec5f`; Core CI typecheck, core tests, source-first smoke and production build passed.
- Record first live KeepAlive visit (health HTTP 200) and first Tschiertschen lead outcome: e-manuscripta item and IIIF fallback returned HTTP 403 from Render; lead marked manual review immediately, no access-control bypass. Public bibliographic metadata was captured manually.
- Expand Tschiertschen source inventory with municipal history, e-periodica 1956 ad, State Archive N10 Hurler (751 photos), Schmidli photo finding aid and item-level Porta Cultura records. Four-locality inventory now has 54 leads (Tschiertschen 25, Praden 9, Passugg 8, Chur 12).
- Tschiertschen archive now indexes 35 documents and 34 source records. Aggregate four-locality working-tree size measured at 176,693 bytes (0.169 MiB) against 500,000,000 bytes.
- Data-only archive commits carry `[skip render] [skip ci]`; no code changes to Simple Direct, Expert or Project Mode. Package patch metadata synchronized to 132.8e.

## C132 — P132.8d: typed permanent-failure classification (2026-12-01)
- Fix TypeScript narrowing for the source failure classifier by testing a local string value rather than the open-ended inventory record field.
- Preserve immediate manual-review handling for permanent 401/403/404/410 and access-policy failures, plus transient retries.
- Synchronize package metadata to 132.8d. CI and Render deployment pending.

## C132 — P132.8c: IIIF item-ID parser correction (2026-12-01)
- Correct the e-manuscripta fallback item-ID parser to use path-segment extraction and numeric validation, avoiding over-escaped regular-expression syntax.
- Keep public IIIF manifest fallback, immediate permanent-error classification and `[skip render] [skip ci]` on data commits.
- Synchronize package metadata to 132.8c. CI and Render deployment pending.

## C132 — P132.8b: suppress CI for data-only archive commits (2026-12-01)
- Add GitHub Actions `[skip ci]` alongside Render `[skip render]` to every collector-generated archive-data commit. This prevents repeated full test/build runs during the 10–12 minute archive collection cadence; application-code commits still run CI and deploy normally.
- Add a regression assertion for both skip directives. No collection behavior or locality priority change.
- Synchronize package metadata to 132.8b.

## C132 — P132.8a: IIIF archival manifest fallback and permanent-failure handling (2026-12-01)
- When an e-manuscripta item page returns HTTP 403, the collector now tries its public IIIF manifest endpoint; parses bibliographic metadata and enumerates scan-page URLs without bypassing the access restriction.
- Add explicit handling for IIIF JSON manifests and scan-page metadata; image-only pages remain flagged for OCR/manual review, not falsely treated as OCR text.
- Classify permanent 401/403/404/410, challenge and redirect-policy failures as manual review immediately, so one blocked source does not consume three 10–12 minute cycles. Transient failures retain bounded retries.
- Reset retry counters on successful capture. Keep 500 MB cap, source-only scope, locality priority and no-property-extraction rule.
- Bump package patch metadata to 132.8a; tests added for IIIF metadata extraction. CI and Render redeploy pending.

## C132 — P132.7z: collector typecheck corrections (2026-12-01)
- Fix the first CI typecheck findings in the KeepAlive archive collector: import the PDF link extractor and include discovered links in the cycle capture result type.
- Keep source-only behavior, locality priority, 500 MB enforcement, GitHub-main persistence and KeepAlive cadence unchanged.
- Version patch metadata synchronized to 132.7z. CI rerun and Render deployment verification pending.

## C132 — P132.7y: KeepAlive-driven resumable source archive collector (2026-12-01)
- Connect the existing Render KeepAlive 10–12 minute callback to a bounded archive-only collection cycle; no separate cron or provider search is introduced.
- Add a resumable source collector that processes one public source lead per cycle and adds validated same-site archival/document links as resumable leads in strict Tschiertschen → Praden → Passugg → Chur order, extracts compact HTML/PDF text, records access/OCR/manual-review outcomes, and commits source metadata/documents/checkpoints directly to GitHub main using a non-force ref update.
- Enforce the aggregate 500,000,000-byte cap before each commit. Archive-data commits use Render's documented `[skip render]` and GitHub Actions `[skip ci]` commit directives to avoid redeploying/rerunning CI for every collection tick.
- Property extraction/card generation remains disabled in this collector. No changes to Simple Direct, Expert or Project Mode.
- Added regression tests for locality priority, stable source IDs, HTML text extraction and callback wiring. Runtime token availability, first live collection cycle, CI and Render deployment remain to be verified.

## C132 — P132.7x: four-locality source archive inventory (2026-12-01)
- Owner-directed phase: archive sources only; property discovery paused. Priority sequence Tschiertschen → Praden → Passugg → Chur. Combined archive data ceiling 500 MB.
- Added 37 source discovery metadata leads (Tschiertschen 8, Praden 9, Passugg 8, Chur 12) with concise summaries, URLs, dates, capture/rights status. Stored in `data/immogr/archive/source-inventory-4localities.json`.
- Source families include local histories, state/city archive finding aids, Porta Cultura, HLS, museum inventories, digital manuscript/hotel archives, historical maps and audiovisual discovery.
- No binary originals downloaded, no OCR, no Wayback/Common Crawl exhaustive query, no property research. Records are not complete captures. Aggregate size not yet measured.
- CI/deploy not verified for this commit.

## C132 — P132.7w: repair stale source-count assertion and reconcile unit totals (2026-12-01)
- Remove outdated 17-record assertion; snapshot now has 18 sources/documents, 31 historic listings, and 32 unit candidates after splitting current Montalin upper/lower units.

## C132 — P132.7u: split Montalin into two independently listed units (2026-12-01)
- Current Chur Tourismus listing describes Montalin upper/lower apartments separately (3.5/2.5 rooms, 65/41 m²). Split into two candidate cards; historic 2015/16 listing remains whole-house only, not unit-specific.
- Update archive counts to 32 unit records, 12 cross-checked and 20 historical-only.

## C132 — P132.7t: current-directory cross-checks and status labels (2026-12-01)
- Add Chur Tourism current directory as supporting source; cross-check 11 historical candidates against current listings (including two Sunnegga units). Capture current rental addresses/contacts while preserving historical contact data. Label cross-checked cards separately; legal owner remains unverified.

## C132 — P132.7s: update archive status documentation (2026-12-01)
- Document the 17-source/17-document, 31-candidate Tschiertschen archive, 45-locality index, 109,395-byte measurement, CI budget gate, and outstanding collector/OCR/44-locality coverage gaps.

## C132 — P132.7r: fix archive test source/document counts (2026-12-01)
- Update the archive isolation test to assert 17 source/document records and 31 listings/unit candidates; prior test still expected 12 documents.

## C132 — P132.7q: synchronize source text extract and record measured archive size (2026-12-01)
- Synchronize the 2015/16 text file with the compact document extraction; record archive byte measurement from the committed GitHub tree (Git history not measured).

## C132 — P132.7p: expand Tschiertschen source inventory and correct 31-unit counts (2026-12-01)
- Add historical HLS/2008 fusion/1956 hotel-ad/1992 tourism concept/2017 village-history sources. Tschiertschen archive reaches 17 source and document records; 31 unit candidates from 31 brochure listings, including two Sunnegga apartments. Correct tests for counts and source-title/extracted text.

## C132 — P132.7o: extract historical directory details and split unit records (2026-12-01)
- Expand 2015/16 Tschiertschen brochure transcription with map grid, historic contacts, phones and legible room/area/capacity fields; distinguish contact postal address from rental address. Split Sunnegga into two unit candidates (31 candidates from 30 directory entries).
- Update archive tests and coverage count. Original brochure still unverified; no current owner status asserted.

## C132 — P132.7n: fix remaining JSONL newline escape (2026-12-01)
- Correct the document JSONL line splitter in archive regression test; the property file splitter was fixed in the previous attempt.

## C132 — P132.7m: fix archive isolation regression test and workflow governance (2026-12-01)
- Repair JSONL newline parsing and updated document counts in archive tests; budget workflow remains manual-only per governance, while the archive audit is integrated into Core CI.

## C132 — P132.7l: source archive expansion, provisional labels and budget gate (2026-12-01)
- Extend Tschiertschen source inventory with four contextual sources; archive now 12 sources/documents and remains incomplete. Correct 2015/16 entry count to 30.
- Label historical candidate cards as unverified; add a 2 GB archive byte/schema audit and scheduled GitHub Actions gate. Repair archive population test expectations and docs allowlist.

## C132 — P132.7k: align archive content regression tests and docs allowlist (2026-12-01)
- Update the repository prose allowlist and archive-only isolation contract to validate the populated Tschiertschen archive (30 provisional records, 8 documents) instead of the former empty-scaffold state.

## C132 — P132.7j: create 45-locality archive registry (2026-12-01)
- Add canonical locality IDs/names/groups for all 45 targets, with explicit pending alias/postcode/boundary verification; no invented geography. Only Tschiertschen archive is currently seeded.

## C132 — P132.7i: start Tschiertschen archive research and storage policy (2026-12-01)
- Begin source-first archive collection with 8 source/document records and 30 provisional candidates transcribed from a historical 2015/16 accommodation directory. Original issue, unit identity, rental address and ownership remain unverified; source coverage is incomplete.
- Add archive format/storage policy and locality registry seed. No original binaries copied; storage cap is policy-only.

## C132 — P132.7h: search full text in local archive documents (2026-12-01)
- Extend local-only ImmoGR search to extracted document text and safe textPath references; show matching archive documents separately from verified property cards.

## C132 — P132.7g: align ImmoGR contracts with archive-only button (2026-12-01)
- Replace obsolete source-first UI/route assertions with archive-only endpoint, coverage and evidence contracts; keep independent Simple Direct/Expert/Project tests in the same core gate.

## C132 — P132.7f: switch ImmoGR button to GitHub locality archive (2026-12-01)
- Disconnect ImmoGR from external search providers; route the button to deterministic local archive search and expose source-family coverage. Initialize the Tschiertschen archive workspace; preserve the other three modes.

## C132 — P132.7e: count every empty or skipped query as unsuccessful (2026-12-01)
- Make the aggregate discovery failure counter include no-grounding and skipped queries as well as provider errors; preserve the separate reason counters.

## C132 — P132.7d: truthful provider discovery diagnostics (2026-12-01)
- Preserve sanitized per-query search outcomes, provider chains, reasons, latencies and discovered source metadata in immutable run archives and diagnostic logs.
- Count no-grounding responses as unsuccessful discovery, distinguish provider failures from skipped/circuit-open attempts, and require every planned source family to return usable source material before reporting complete discovery coverage.
- Start the run clock before provider calls so recorded start time covers discovery and crawling. Keep shared BiForge search routing and Simple Direct, Expert and Project Mode handlers unchanged.
- Add regression tests for empty Serper grounding, Gemini quota/circuit-open outcomes and incomplete coverage. No API keys, raw response bodies or fetched page text are archived.

## C132 — P132.7c: retain legacy-seed isolation contract wording (2026-12-01)
- Clarify that archived locality-specific seed registries remain excluded while active profile-generated queries use the shared BiForge search carousel. No runtime behavior change. Sync package and lock patch metadata.

## C132 — P132.7b: route ImmoGR historical discovery through BiForge's shared search carousel (2026-12-01)
- Replace direct DuckDuckGo HTML fetching with locality-scoped historical queries routed through the existing Serper/Gemini carousel, retaining provider attempts and source title/snippet/query provenance in run diagnostics.
- Search-engine result pages are discovery-only; only distinct public HTTPS result URLs enter the existing source fetcher and its unchanged evidence qualification. Failed provider queries make coverage incomplete.
- Add isolated provider-discovery tests; Simple, Expert and Project Mode handlers and policies are not changed. Sync package and lock patch metadata.

## C132 — ImmoGR direct-to-owner patches 2–6 (2026-12-01)
- Added locality-scoped historical source discovery; property identity/rental-episode candidates; public contact extraction with owner/host/intermediary roles; and a prospect-register UI with evidence links, counts and filters. Historical candidates remain eligible without current listings; no owner verification, contact-page traversal, or database-backed register is claimed.

## 2026-12-01 — ImmoGR mission and research-method reset (D-IMMOGR-049)

- Replaced the two-surface/current-listing framing with one direct-to-owner rental prospecting register.
- Made historical local accommodation catalogues and complete entry-by-entry processing primary; portals and agencies are supporting sources only.
- Defined separate property, rental-offer, owner/role, contact, source-record, and evidence entities; removed price, room-count, and current-availability admission gates.
- Marked former prompts, methodologies, benchmark lists, and crawler configs as historical/non-authoritative; existing `data/` property lists are not search inputs.
- Documentation-only change. Runtime crawler, UI, schema, and owner-resolution implementation were not changed or validated.

## C132 — P132.7: cumulative cards and durable crawl continuation
- Preserve prior locality cards, resume pending URLs and skip recently visited seeds; store state on non-deploying `immogr-data` and process up to 160 pages per user search.

## C132 — P132.6a: correct pagination regressions and lock metadata
- Give fixture objects distinct identities so conservative dedup does not collapse test cards; align both lockfile patch fields.

## C132 — P132.6: preserve and resume source-first crawl queue
- Follow verified same-route pagination after property details; checkpoint up to 5,000 pending URLs and resume them on the next same-locality user search.
- Keep card admission and existing source/card extraction rules unchanged.

## C132 — P132.5: repair source-first isolation test syntax
- Replace the literal escaped newline between assertions with a real line break; restore TypeScript parsing and Core CI execution.

## C132 — P132.4z: migrate legacy GitHub archives into retained folders
- Convert valid previous flat run JSON files to timestamped result/log folders, then enforce the 30-run limit in the same archive commit.
- Retain unparseable legacy archives locally instead of deleting them.

## C132 — P132.4y: immutable archives with full fetched source text
- Include extracted page text in each retrieved-source observation so archived results contain the complete bounded text fetched during the run.

## C132 — P132.4x: immutable detailed search archives, 30-run retention
- Store each completed run in its own timestamped directory with full result JSON and detailed diagnostic log; never overwrite prior run archives.
- Keep latest-run aliases separately, migrate legacy flat JSON archives, and prune only after the new archive is saved.
- Apply the same 30-run retention to GitHub commits and local archive; update archive path in API response and regression tests.

## C132 — P132.4w: remove escaped newlines from source-first regression
- Correct the assertion line separators so the test suite and typecheck parse cleanly.

## C132 — P132.4v: repair diagnostics test source formatting
- Fix escaped test line breaks and explicit-token handling.

## C132 — P132.4u: repair GitHub diagnostics CI assertion
- Correct the credential-missing assertion and enforce route-level GitHub archival wiring.

## C132 — P132.4t: save ImmoGR diagnostics to GitHub
- Commit each complete run snapshot, latest JSON and readable log to GitHub; return upload status.

## C132 — P132.4s: isolate foreground runs and bound background discovery
- Each user search receives a fresh run ID bound to a separate durable discovery session; historical leads are never replayed into a new run.
- Removed broad TESTING MODE and combined user-search category. Discovery targets apartment/house rental; final admission remains the five-condition same-page gate.
- Hardened page classification for WG, parking, hospitality, price-statistics and catalogue routes; locality matching uses exact tokens from fetched page content.
- Added a transaction-serialized global 20,000-URL queue cap, 5,000-URL per-source cap, seven-day stale-session cleanup and migration 058.

## C132 — P132.4r: reconcile roadmap and data model
- Updated the active roadmap and data model to reflect the sole five-condition result gate, optional owner/contact metadata, separate discovery/manual research entities and asynchronous foreground/background execution.

## C132 — P132.4q: bind qualification to deterministic page classification
- The normalizer now receives the independently classified page type for both deterministic and model extraction; a model cannot promote a catalogue by returning `listing_detail`.
- The LLM interpretation fallback is restricted to actual detail pages with missing mandatory facts/evidence; it does not run on catalogue pages or already disproven over-budget/out-of-range candidates.
- Listing title is no longer a hidden admission condition; only the five owner-approved facts gate publication.

## C132 — P132.4p: align database qualification-state constraint
- Added the missing `qualified_candidate` state to the database CHECK constraint; without it, valid strict-gate candidates could fail at persistence even after passing extraction.

## C132 — P132.4o: make historical discovery archival FK-safe
- Legacy snapshot leads are copied to the unverified discovery queue; the original placeholder listing rows are marked rejected rather than deleted, preserving foreign-key audit history.

## C132 — P132.4n: complete multilingual room evidence and version alignment
- Room evidence validation now recognizes French `pièces` and Italian `locali`, matching the deterministic extractor's localized room parsing.

## C132 — P132.4m: finish evidence, archival and async policy alignment
- Detail-page classification, not URL slug heuristics, is the positive proof of a specific listing; direct candidate URL must equal the fetched final URL.
- French/Italian room and rental evidence matching fixed; legacy snapshot cards migrate into the unverified discovery queue, not listings.
- Clarified the five-minute foreground budget versus durable provider-free background continuation.

## C132 — P132.4l: align legacy fixtures with strict result contract
- Updated deterministic extractor fixtures to explicit rental wording, 3.5–5.5 rooms and apartment/house-only results; seasonal/chalet and non-monthly examples now reject.
- Updated foundation assertions for four-field cards, separate saved result loading and strict SQL gate; restored the full CI workflow to manual dispatch only while the provider-free Core CI remains push-triggered.

## C132 — P132.4k: deterministic rental-offer evidence
- Added a page-grounded `rentalOffer` evidence quote to visible-text, microdata and JSON-LD extraction so deterministic candidates can satisfy the same five-fact gate without relying on owner/contact metadata.

## C132 — P132.4j: close type contract and run Core CI on push
- Added the missing `rentalOffer` value to normalized candidate output, made empty-evidence candidates fail closed, aligned regression tests with the five-condition rule and enabled the authorized Core CI on main pushes.

## C132 — P132.4i: align publication contract and evidence integrity
- Fixed the locality schema reference, required all five same-page evidence facts and exact fetched detail URL, removed owner/contact gates, and separated discovery from Search Results.
- Reconciled normative specifications, decision IDs, regression fixtures and package patch metadata.

## C132 — P132.4h: exact locality evidence fixture
- Corrected the strict-gate positive fixture so its locality quote is an exact substring of the fetched page text.

## C132 — P132.4g: strict detail-page test repair
- Marked the strict positive fixture as a concrete detail page; synced package and lock patch metadata.

## C132 — P132.4f: CI fixture and lock metadata repair
- Synced root lock patch metadata and made the strict-gate positive fixture explicitly evidence a rental offer.

## C132 — P132.4e: strict-result UI typing
- Added the evidenced locality ID to the result-card type; no runtime change.

## C132 — P132.4d: rental signal regex correction
- Corrected rental-title signal word boundaries; no other behavior change.

## C132 — P132.4b: locality schema alignment
- Match the strict admission query and migration to the production locality column `canton_code`.

## C132 — P132.4a: evidence fixture alignment
- Corrected property-type evidence fixtures for the strict five-condition rental gate; no runtime change.

## C132 — P132.4: fail-closed rental result gate
- Search cards now require all five Owner criteria; unverified leads stay internal and non-matching saved rows are excluded.
- Added migration 054 and boundary regression coverage.

## C132 — P132.3c: snapshot and regression alignment
- Tablet snapshots now capture the same four card facts and original link instead of removed title/badge elements.
- Scope the card regression assertion to rendered JSX rather than legacy CSS class definitions.

## C132 — P132.3b: card contract test alignment
- Updated UI regression tests to enforce the new four-field card contract and remove obsolete assertions for deleted card metadata.

## C132 — P132.3a: card price formatting correction
- Ensure the currency and numeric amount render together in the minimal card.

## C132 — P132.3: minimal listing cards
- Result cards now contain exactly locality, price, room count and the original listing link; removed title, snippets, property type, advertiser, freshness, status and evidence from cards.
- Persist and return the already-extracted room count through PostgreSQL and the listings API.

## C132 — P132.2a: lock metadata correction
- Correct malformed package-lock patch metadata from P132.2; no runtime behavior change.

## C132 — P132.2: truthful continuation diagnostics
- Report foreground retry budget as zero and identify provider-free background queue resumption explicitly.

## C132 — P132.1: Live testing reliability
- Bound foreground discovery to one 15-second attempt per selected source (16 concurrent workers); timed-out queues remain checkpointed for provider-free background continuation.
- Product version raised to 132; real-source outcome validation remains open.

## 2026-11-30 — Scheduled ImmoGR source coverage sweep
- Replaced the health-only KeepAlive visit with one provider-free direct-public source probe every 10–12 minutes, round-robin across all 32 sources for Chur and Tschiertschen; unfinished source queues resume before advancing.

## 2026-11-29 — ImmoGR audit recommendations 1–7
- **CHANGE:** Separate unverified discovery leads/snippets from listing rows; add page-type/locality admission, structured catalogue handling, observed locality seeds for ImmoScout24/Newhome/RealAdvisor/UrbanHome, prioritized traversal, persistent crawl checkpoints, cross-search session reuse, provider-free continuation and diagnostics.
- **NOT_RUN:** post-deploy live search and source-yield verification.

## P131.31 — 2026-11-29
- Reject locality/canton catalogue and informational pages as listing candidates; require a specific property-detail URL.
- Hide previously saved catalogue false positives from the live feed and mark known historical catalogue rows rejected during migration.
- Add regression tests for RealAdvisor, Homegate, ImmoScout24 and Graubünden Tourism catalogue pages.

## P131.30 — 2026-11-29
- Extract publication dates from listing metadata and structured data; use first-seen date only when no publication date is provided.

## P131.29 — 2026-11-29
- Backfill rental cards from earlier saved ImmoGR UI snapshots during migration, excluding sale-result pages.

## P131.28 — 2026-11-29
- Persist every accepted discovery URL immediately, including public-index-only results and pages that cannot be fetched.
- Restore up to 100 saved results after restart and keep prior cards visible when a new search returns fewer results.
- Sort by publication date when available, otherwise by first-seen date.

## 2026-11-29 — ImmoGR detail-link expansion and single-column results (P131.27)
- Expand locality rental catalogues into bounded same-host detail-page fetches; prevent catalogue content from supplying listing facts. Force results into a vertical one-column list.

## 2026-11-29 — Direct-first ImmoGR discovery (P131.26)
- Added robots-compliant direct source polling before Serper and Gemini; partial candidate URLs remain visible, and empty discovery is recorded instead of aborting.

## 2026-11-29 — Persist Android/browser layout snapshots for ImmoGR runs (P131.25)
- Added authenticated, run-linked UI layout snapshot storage and retrieval; captures viewport/device metrics, filters, scroll, expanded sections and visible card geometry without raw HTML.
- Explicitly marks physical screenshot capture unavailable in the browser-only flow.

## 2026-11-29 — Unified locality selection and per-commit Core CI (P131.24)
- Removed group labels from the locality controls; all 45 targets remain available in one collapsed checkbox list.
- Added provider-free Core CI on every `main` push; preserved KeepAlive and Render Auto-Deploy.

## 2026-11-29 — Add a regression guard for manual-only automation (P131.23b)
- **CHANGE:** Added a category-suite assertion that every GitHub Actions workflow has only the `workflow_dispatch` trigger; scheduled, push, PR and other automatic workflow events are rejected.
- **OBSERVED:** Current repository contains four workflow YAML files; all expose manual dispatch only. Dependabot's weekly dependency-update schedule is separate from Actions workflows and does not run provider search jobs.
- **NOT_RUN:** Local test suite, hosted CI, external GitHub App/bot status and Render auto-deploy disablement.

## 2026-11-29 — Remove retired property-search implementation; disable automatic workflows (P131.23a)
- Removed legacy executable code, UI, configuration, scripts, tests, migrations, and restore fragments; retained historical diagnostic reports only.
- Made repository workflows manual-dispatch only; removed scheduled and push/PR triggers.
- Removed stale runtime guards, migration exclusions, generated inventories and documentation references; preserved existing database tables unchanged.
- Render auto-deploy state remains a separate platform setting and must be verified independently.

## 2026-11-27 — ImmoGR evidence validation hardening (P131.22)
- Require a listing-detail URL for qualified private-owner prospects.
- Remove personal phone numbers, email addresses and person-addressed contact lines from evidence quotations.
- Validate field values against the content of their own evidence quotations.

## 2026-11-27 — ImmoGR evidence-backed AI listing analysis (P131.21)
- Added Gemini analysis for user-selected local page copies; one source page can produce multiple individual listing cards.
- Validated populated facts against exact source quotations and detail URLs against observed same-domain links.
- Added conservative Direct Rental / Private Owner Prospect qualification, reason codes, confidence and owner-reviewed transfer into the notebook.

## 2026-11-27 — ImmoGR candidate and local research cards (P131.20)
- Added category-aware discovery cards, local-copy research previews and saved evidence-labelled research cards; discovery leads remain unverified and unadmitted.
- Persisted the Direct Rental / Private Owner Prospect distinction for owner-captured records; fixed the UI to submit the selected search category.

## 2026-11-27 — ImmoGR Gemini key isolation and search diagnostics (P131.19)
- Removed model-wide quota parking: each Gemini key now cools down independently per model, so a 429 from one Google project cannot suppress other project keys.
- Restricted ImmoGR discovery candidates to the selected source domains and deduplicated normalized listing URLs before returning them.
- Added a per-candidate decision journal with title, sanitized URL, host, scope decision and duplicate reason.
- Aligned migration health diagnostics with the active runner by excluding archived ImmoFinder migrations from pending checks.

## 2026-11-27 — Load dotenv before production migrations (P131.18a)
- Fixed startup ordering: load the environment file before checking DATABASE_URL, apply migrations before starting the server, and stop on migration failure.

## 2026-11-27 — ImmoGR local structured fact suggestions (P131.15)
- Added client-side JSON-LD extraction for local HTML pages; title, type, price, currency, explicit rental period, locality and availability are editable suggestions, never auto-verified.
- Switching source resets capture fields to prevent cross-listing contamination. No remote page fetch is introduced.

## 2026-11-27 — Complete ImmoGR source navigation (P131.14)
- Added verified homepage links for the remaining three registered sources; all 29 sources now have direct homepage navigation.
- Tightened the ImmoGR foundation test to require a valid HTTPS homepage for every source.

## 2026-11-27 — ImmoGR WP2 personal notebook improvements (P131.13)
- Fixed CI copy-lint and ImmoGR manual-import assertions; full verification DAG passed (18/18 stages, zero failures/timeouts).
- Added official homepage navigation for 26 registered sources and browser-local import for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON (5 MB limit).
- Aligned owner decisions, data model, source registry, acceptance criteria and product documentation with the private local-copy workflow; no separate database-capture gate.

## 2026-11-27 — ImmoGR WP2 manual research activation (P131.12)
- Activated the WP2 manual-research UI/API stage and made its locality selector independent of discovery filters.

## 2026-11-27 — ImmoGR notebook privacy hardening (P131.12)

## 2026-11-27 — ImmoGR personal research notebook (P131.12)
- Added all-source manual review UI, local HTML/HTM/TXT import, validated personal-note persistence, and additive migration 034.

## 2026-11-27 — ImmoGR locality scope correction
- Replaced municipality targeting with the owner's exact 44 localities, split into two independently selectable groups; added API validation and additive locality persistence.

## 2026-11-27 — ImmoFinder retired; ImmoGR WP1 started
- Retired ImmoFinder UI/API/workflows and removed legacy live-acceptance automation; preserved historical source and data read-only.
- Established isolated ImmoGR product entry, API status, configuration/data namespace, specifications, source research, and acceptance gates.

---

> **Property-search status — owner decision 2026-11-27:** ImmoFinder is permanently retired and must not be run, developed, or used. Any ImmoFinder material below is historical archive only: it is not a current requirement, roadmap, technical instruction, or source of decisions. ImmoGR is the sole active property-search project; its current authority is the docs/IMMOGR_*.md document set.

## P131.9a — locality pre-filter + 410 demotion + G6 push integrity (2026-11-26)
- **Problem:** last live run 0 kept (82 locality prefilter, 19 outside_target, UrbanHome 410s); connector truncation took live.ts offline.
- **Change:** `liveFilters.ts` (titleHint locality gate, tourist skip, 410 weight/block); entity-safe plainText; G6 in OPERATIONS.
- **Scope:** ImmoFinder source-first path only; hard gates unchanged.

## P131.9 production yield/diagnostics correction
- Correct preview kept flags after no-contact-route rejection; add authoritative accepted-level/provider availability counters; base CI threshold on persisted kept counts; poll completed diagnostics by runId.

## P131.9 live acceptance deploy identity
- Wait for the exact pushed commit to appear in production `/health` before starting the bounded live search.

## P131.9 — manual automation trigger
- Allow explicit `manualRun:true` for the existing secret-authenticated run endpoint to bypass only the schedule-due check; normal secret requests remain schedule ticks.

## P131.9 live trigger correction
- Distinguish explicit secret-authenticated manual automation from schedule ticks so CI can start a real production search while the scheduler remains disabled.

## P131.9 follow-up — CI contract migration
- Update the workflow contract test to validate the new CI-gated production live-acceptance job instead of the retired issue-comment workflow.

## P131.9 — live acceptance in Core CI
- Bound production live search to Core CI behind an explicit commit marker; report sanitized counts and provider-call evidence only.

## P131.9 owner-name chrome filter
- Stop contact-page UI labels (e.g. Kontaktformular) from being appended to extracted owner names on Flatfox detail pages.

## P131.9 half-room parser
- Accept Swiss `3 ½ Zimmer` with whitespace before the half-mark in the production room regex.

## P131.9 source-first CI alignment
- Align category tests to the C131 source-first runner; retire automated legacy-search payload restoration.

## P131.8w — ImmoFinder audit and CI reconciliation
- Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned.

## P131.8v — Bounded discovery and owner-evidence assist
- Rotating Serper discovery for Flatfox/Anibis/Tutti; Gemini LIGHT for borderline L1 with contact route; budget ceiling ~$0.024/run.

## P131.8u — Actionable evidence gate and pilot revalidation
- Require actionable contact route; hide pilot rows pending fresh fetch; Flatfox direct adapter; Anibis/Tutti paused after 403.

## P131.8t — Flatfox source expansion
- Flatfox direct rental search for Graubünden with price/room/advertiser extraction.

## P131.8s — Production quality correction
- Token locality matching; Swiss half-room parsing; agency/seeker/placeholder-phone gates; HappyHoliday meta descriptions.

## P131.8r — Full-canton source expansion
- 100 official communes + aliases; Anibis/Tutti adapters; classifier postcode and room fixes.

## P131.8q — Source-first production path
- Direct HappyHoliday/Ferienhausmiete indexes → bounded detail fetch → C131 gates; Serper/LLM/Jina disabled for search.

## P131.8p — Classifier and contact gates
- Deterministic rooms/locality/agency/for_sale gates; contact-route required for keep.

## P131.8o — Diagnostics and preview reporting
- Per-run diagnostics JSON; rejection taxonomy; preview of examined pages.

## P131.8n — UrbanHome / swiss-classified adapter
- Shared classified adapter for UrbanHome and related portals.

## P131.8m — HappyHoliday / Ferienhausmiete adapters
- Direct index scrape and detail extract for Graubünden holiday rentals.

## P131.7a — Closed reject taxonomy and source-yield audit
- qualityAudit on every run report; R7 codes closed. RELIABILITY.

## Session governance and documentation consolidation
- AGENTS.md, ROADMAP, TECHNICAL_REPORT, CHANGELOG remain single source of truth; append-only history.

## 2026-11-27 — ImmoGR WP2 owner decisions and manual research mode
- Approved all-29-source user-initiated manual research independent of automation eligibility; documented “Ручной просмотр”, structured capture, provenance and no-bypass boundaries.
- Added owner-approved rule-conflict escalation to AGENTS.md and expanded WP2 acceptance, data and architecture contracts.

## C132 — P132.4r: reconcile roadmap and data model
- Updated the active roadmap and data model to reflect the sole five-condition result gate, optional owner/contact metadata, separate discovery/manual research entities and asynchronous foreground/background execution.

## C132 — P132.4q: bind qualification to deterministic page classification
- The normalizer now receives the independently classified page type for both deterministic and model extraction; a model cannot promote a catalogue by returning `listing_detail`.
- The LLM interpretation fallback is restricted to actual detail pages with missing mandatory facts/evidence; it does not run on catalogue pages or already disproven over-budget/out-of-range candidates.
- Listing title is no longer a hidden admission condition; only the five owner-approved facts gate publication.

## C132 — P132.4p: align database qualification-state constraint
- Added the missing `qualified_candidate` state to the database CHECK constraint; without it, valid strict-gate candidates could fail at persistence even after passing extraction.

## C132 — P132.4o: make historical discovery archival FK-safe
- Legacy snapshot leads are copied to the unverified discovery queue; the original placeholder listing rows are marked rejected rather than deleted, preserving foreign-key audit history.

## C132 — P132.4n: complete multilingual room evidence and version alignment
- Room evidence validation now recognizes French `pièces` and Italian `locali`, matching the deterministic extractor's localized room parsing.

## C132 — P132.4m: finish evidence, archival and async policy alignment
- Detail-page classification, not URL slug heuristics, is the positive proof of a specific listing; direct candidate URL must equal the fetched final URL.
- French/Italian room and rental evidence matching fixed; legacy snapshot cards migrate into the unverified discovery queue, not listings.
- Clarified the five-minute foreground budget versus durable provider-free background continuation.

## C132 — P132.4l: align legacy fixtures with strict result contract
- Updated deterministic extractor fixtures to explicit rental wording, 3.5–5.5 rooms and apartment/house-only results; seasonal/chalet and non-monthly examples now reject.
- Updated foundation assertions for four-field cards, separate saved result loading and strict SQL gate; restored the full CI workflow to manual dispatch only while the provider-free Core CI remains push-triggered.

## C132 — P132.4k: deterministic rental-offer evidence
- Added a page-grounded `rentalOffer` evidence quote to visible-text, microdata and JSON-LD extraction so deterministic candidates can satisfy the same five-fact gate without relying on owner/contact metadata.

## C132 — P132.4j: close type contract and run Core CI on push
- Added the missing `rentalOffer` value to normalized candidate output, made empty-evidence candidates fail closed, aligned regression tests with the five-condition rule and enabled the authorized Core CI on main pushes.

## C132 — P132.4i: align publication contract and evidence integrity
- Fixed the locality schema reference, required all five same-page evidence facts and exact fetched detail URL, removed owner/contact gates, and separated discovery from Search Results.
- Reconciled normative specifications, decision IDs, regression fixtures and package patch metadata.

## C132 — P132.4h: exact locality evidence fixture
- Corrected the strict-gate positive fixture so its locality quote is an exact substring of the fetched page text.

## C132 — P132.4g: strict detail-page test repair
- Marked the strict positive fixture as a concrete detail page; synced package and lock patch metadata.

## C132 — P132.4f: CI fixture and lock metadata repair
- Synced root lock patch metadata and made the strict-gate positive fixture explicitly evidence a rental offer.

## C132 — P132.4e: strict-result UI typing
- Added the evidenced locality ID to the result-card type; no runtime change.

## C132 — P132.4d: rental signal regex correction
- Corrected rental-title signal word boundaries; no other behavior change.

## C132 — P132.4b: locality schema alignment
- Match the strict admission query and migration to the production locality column `canton_code`.

## C132 — P132.4a: evidence fixture alignment
- Corrected property-type evidence fixtures for the strict five-condition rental gate; no runtime change.

## C132 — P132.4: fail-closed rental result gate
- Search cards now require all five Owner criteria; unverified leads stay internal and non-matching saved rows are excluded.
- Added migration 054 and boundary regression coverage.

## C132 — P132.3c: snapshot and regression alignment
- Tablet snapshots now capture the same four card facts and original link instead of removed title/badge elements.
- Scope the card regression assertion to rendered JSX rather than legacy CSS class definitions.

## C132 — P132.3b: card contract test alignment
- Updated UI regression tests to enforce the new four-field card contract and remove obsolete assertions for deleted card metadata.

## C132 — P132.3a: card price formatting correction
- Ensure the currency and numeric amount render together in the minimal card.

## C132 — P132.3: minimal listing cards
- Result cards now contain exactly locality, price, room count and the original listing link; removed title, snippets, property type, advertiser, freshness, status and evidence from cards.
- Persist and return the already-extracted room count through PostgreSQL and the listings API.

## C132 — P132.2a: lock metadata correction
- Correct malformed package-lock patch metadata from P132.2; no runtime behavior change.

## C132 — P132.2: truthful continuation diagnostics
- Report foreground retry budget as zero and identify provider-free background queue resumption explicitly.

## C132 — P132.1: Live testing reliability
- Bound foreground discovery to one 15-second attempt per selected source (16 concurrent workers); timed-out queues remain checkpointed for provider-free background continuation.
- Product version raised to 132; real-source outcome validation remains open.

## 2026-11-30 — Scheduled ImmoGR source coverage sweep
- Replaced the health-only KeepAlive visit with one provider-free direct-public source probe every 10–12 minutes, round-robin across all 32 sources for Chur and Tschiertschen; unfinished source queues resume before advancing.

## 2026-11-29 — ImmoGR audit recommendations 1–7
- **CHANGE:** Separate unverified discovery leads/snippets from listing rows; add page-type/locality admission, structured catalogue handling, observed locality seeds for ImmoScout24/Newhome/RealAdvisor/UrbanHome, prioritized traversal, persistent crawl checkpoints, cross-search session reuse, provider-free continuation and diagnostics.
- **NOT_RUN:** post-deploy live search and source-yield verification.

## P131.31 — 2026-11-29
- Reject locality/canton catalogue and informational pages as listing candidates; require a specific property-detail URL.
- Hide previously saved catalogue false positives from the live feed and mark known historical catalogue rows rejected during migration.
- Add regression tests for RealAdvisor, Homegate, ImmoScout24 and Graubünden Tourism catalogue pages.

## P131.30 — 2026-11-29
- Extract publication dates from listing metadata and structured data; use first-seen date only when no publication date is provided.

## P131.29 — 2026-11-29
- Backfill rental cards from earlier saved ImmoGR UI snapshots during migration, excluding sale-result pages.

## P131.28 — 2026-11-29
- Persist every accepted discovery URL immediately, including public-index-only results and pages that cannot be fetched.
- Restore up to 100 saved results after restart and keep prior cards visible when a new search returns fewer results.
- Sort by publication date when available, otherwise by first-seen date.

## 2026-11-29 — ImmoGR detail-link expansion and single-column results (P131.27)
- Expand locality rental catalogues into bounded same-host detail-page fetches; prevent catalogue content from supplying listing facts. Force results into a vertical one-column list.

## 2026-11-29 — Direct-first ImmoGR discovery (P131.26)
- Added robots-compliant direct source polling before Serper and Gemini; partial candidate URLs remain visible, and empty discovery is recorded instead of aborting.

## 2026-11-29 — Persist Android/browser layout snapshots for ImmoGR runs (P131.25)
- Added authenticated, run-linked UI layout snapshot storage and retrieval; captures viewport/device metrics, filters, scroll, expanded sections and visible card geometry without raw HTML.
- Explicitly marks physical screenshot capture unavailable in the browser-only flow.

## 2026-11-29 — Unified locality selection and per-commit Core CI (P131.24)
- Removed group labels from the locality controls; all 45 targets remain available in one collapsed checkbox list.
- Added provider-free Core CI on every `main` push; preserved KeepAlive and Render Auto-Deploy.

## 2026-11-29 — Add a regression guard for manual-only automation (P131.23b)
- **CHANGE:** Added a category-suite assertion that every GitHub Actions workflow has only the `workflow_dispatch` trigger; scheduled, push, PR and other automatic workflow events are rejected.
- **OBSERVED:** Current repository contains four workflow YAML files; all expose manual dispatch only. Dependabot's weekly dependency-update schedule is separate from Actions workflows and does not run provider search jobs.
- **NOT_RUN:** Local test suite, hosted CI, external GitHub App/bot status and Render auto-deploy disablement.

## 2026-11-29 — Remove retired property-search implementation; disable automatic workflows (P131.23a)
- Removed legacy executable code, UI, configuration, scripts, tests, migrations, and restore fragments; retained historical diagnostic reports only.
- Made repository workflows manual-dispatch only; removed scheduled and push/PR triggers.
- Removed stale runtime guards, migration exclusions, generated inventories and documentation references; preserved existing database tables unchanged.
- Render auto-deploy state remains a separate platform setting and must be verified independently.

## 2026-11-27 — ImmoGR evidence validation hardening (P131.22)
- Require a listing-detail URL for qualified private-owner prospects.
- Remove personal phone numbers, email addresses and person-addressed contact lines from evidence quotations.
- Validate field values against the content of their own evidence quotations.

## 2026-11-27 — ImmoGR evidence-backed AI listing analysis (P131.21)
- Added Gemini analysis for user-selected local page copies; one source page can produce multiple individual listing cards.
- Validated populated facts against exact source quotations and detail URLs against observed same-domain links.
- Added conservative Direct Rental / Private Owner Prospect qualification, reason codes, confidence and owner-reviewed transfer into the notebook.

## 2026-11-27 — ImmoGR candidate and local research cards (P131.20)
- Added category-aware discovery cards, local-copy research previews and saved evidence-labelled research cards; discovery leads remain unverified and unadmitted.
- Persisted the Direct Rental / Private Owner Prospect distinction for owner-captured records; fixed the UI to submit the selected search category.

## 2026-11-27 — ImmoGR Gemini key isolation and search diagnostics (P131.19)
- Removed model-wide quota parking: each Gemini key now cools down independently per model, so a 429 from one Google project cannot suppress other project keys.
- Restricted ImmoGR discovery candidates to the selected source domains and deduplicated normalized listing URLs before returning them.
- Added a per-candidate decision journal with title, sanitized URL, host, scope decision and duplicate reason.
- Aligned migration health diagnostics with the active runner by excluding archived ImmoFinder migrations from pending checks.

## 2026-11-27 — Load dotenv before production migrations (P131.18a)
- Fixed startup ordering: load the environment file before checking DATABASE_URL, apply migrations before starting the server, and stop on migration failure.

## 2026-11-27 — ImmoGR local structured fact suggestions (P131.15)
- Added client-side JSON-LD extraction for local HTML pages; title, type, price, currency, explicit rental period, locality and availability are editable suggestions, never auto-verified.
- Switching source resets capture fields to prevent cross-listing contamination. No remote page fetch is introduced.

## 2026-11-27 — Complete ImmoGR source navigation (P131.14)
- Added verified homepage links for the remaining three registered sources; all 29 sources now have direct homepage navigation.
- Tightened the ImmoGR foundation test to require a valid HTTPS homepage for every source.

## 2026-11-27 — ImmoGR WP2 personal notebook improvements (P131.13)
- Fixed CI copy-lint and ImmoGR manual-import assertions; full verification DAG passed (18/18 stages, zero failures/timeouts).
- Added official homepage navigation for 26 registered sources and browser-local import for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON (5 MB limit).
- Aligned owner decisions, data model, source registry, acceptance criteria and product documentation with the private local-copy workflow; no separate database-capture gate.

## 2026-11-27 — ImmoGR WP2 manual research activation (P131.12)
- Activated the WP2 manual-research UI/API stage and made its locality selector independent of discovery filters.

## 2026-11-27 — ImmoGR notebook privacy hardening (P131.12)

## 2026-11-27 — ImmoGR personal research notebook (P131.12)
- Added all-source manual review UI, local HTML/HTM/TXT import, validated personal-note persistence, and additive migration 034.

## 2026-11-27 — ImmoGR locality scope correction
- Replaced municipality targeting with the owner's exact 44 localities, split into two independently selectable groups; added API validation and additive locality persistence.

## 2026-11-27 — ImmoFinder retired; ImmoGR WP1 started
- Retired ImmoFinder UI/API/workflows and removed legacy live-acceptance automation; preserved historical source and data read-only.
- Established isolated ImmoGR product entry, API status, configuration/data namespace, specifications, source research, and acceptance gates.

---

> **Property-search status — owner decision 2026-11-27:** ImmoFinder is permanently retired and must not be run, developed, or used. Any ImmoFinder material below is historical archive only: it is not a current requirement, roadmap, technical instruction, or source of decisions. ImmoGR is the sole active property-search project; its current authority is the docs/IMMOGR_*.md document set.

## P131.9a — locality pre-filter + 410 demotion + G6 push integrity (2026-11-26)
- **Problem:** last live run 0 kept (82 locality prefilter, 19 outside_target, UrbanHome 410s); connector truncation took live.ts offline.
- **Change:** `liveFilters.ts` (titleHint locality gate, tourist skip, 410 weight/block); entity-safe plainText; G6 in OPERATIONS.
- **Scope:** ImmoFinder source-first path only; hard gates unchanged.

## P131.9 production yield/diagnostics correction
- Correct preview kept flags after no-contact-route rejection; add authoritative accepted-level/provider availability counters; base CI threshold on persisted kept counts; poll completed diagnostics by runId.

## P131.9 live acceptance deploy identity
- Wait for the exact pushed commit to appear in production `/health` before starting the bounded live search.

## P131.9 — manual automation trigger
- Allow explicit `manualRun:true` for the existing secret-authenticated run endpoint to bypass only the schedule-due check; normal secret requests remain schedule ticks.

## P131.9 live trigger correction
- Distinguish explicit secret-authenticated manual automation from schedule ticks so CI can start a real production search while the scheduler remains disabled.

## P131.9 follow-up — CI contract migration
- Update the workflow contract test to validate the new CI-gated production live-acceptance job instead of the retired issue-comment workflow.

## P131.9 — live acceptance in Core CI
- Bound production live search to Core CI behind an explicit commit marker; report sanitized counts and provider-call evidence only.

## P131.9 owner-name chrome filter
- Stop contact-page UI labels (e.g. Kontaktformular) from being appended to extracted owner names on Flatfox detail pages.

## P131.9 half-room parser
- Accept Swiss `3 ½ Zimmer` with whitespace before the half-mark in the production room regex.

## P131.9 source-first CI alignment
- Align category tests to the C131 source-first runner; retire automated legacy-search payload restoration.

## P131.8w — ImmoFinder audit and CI reconciliation
- Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned.

## P131.8v — Bounded discovery and owner-evidence assist
- Rotating Serper discovery for Flatfox/Anibis/Tutti; Gemini LIGHT for borderline L1 with contact route; budget ceiling ~$0.024/run.

## P131.8u — Actionable evidence gate and pilot revalidation
- Require actionable contact route; hide pilot rows pending fresh fetch; Flatfox direct adapter; Anibis/Tutti paused after 403.

## P131.8t — Flatfox source expansion
- Flatfox direct rental search for Graubünden with price/room/advertiser extraction.

## P131.8s — Production quality correction
- Token locality matching; Swiss half-room parsing; agency/seeker/placeholder-phone gates; HappyHoliday meta descriptions.

## P131.8r — Full-canton source expansion
- 100 official communes + aliases; Anibis/Tutti adapters; classifier postcode and room fixes.

## P131.8q — Source-first production path
- Direct HappyHoliday/Ferienhausmiete indexes → bounded detail fetch → C131 gates; Serper/LLM/Jina disabled for search.

## P131.8p — Classifier and contact gates
- Deterministic rooms/locality/agency/for_sale gates; contact-route required for keep.

## P131.8o — Diagnostics and preview reporting
- Per-run diagnostics JSON; rejection taxonomy; preview of examined pages.

## P131.8n — UrbanHome / swiss-classified adapter
- Shared classified adapter for UrbanHome and related portals.

## P131.8m — HappyHoliday / Ferienhausmiete adapters
- Direct index scrape and detail extract for Graubünden holiday rentals.

## P131.7a — Closed reject taxonomy and source-yield audit
- qualityAudit on every run report; R7 codes closed. RELIABILITY.

## Session governance and documentation consolidation
- AGENTS.md, ROADMAP, TECHNICAL_REPORT, CHANGELOG remain single source of truth; append-only history.

## 2026-11-27 — ImmoGR WP2 owner decisions and manual research mode
- Approved all-29-source user-initiated manual research independent of automation eligibility; documented “Ручной просмотр”, structured capture, provenance and no-bypass boundaries.
- Added owner-approved rule-conflict escalation to AGENTS.md and expanded WP2 acceptance, data and architecture contracts.
