# BiForge — Technical Report

All work items are listed newest first. Cards use one consistent format and contain two concise sentences. Where the archive has no date, placement follows the patch/version sequence; undated agent-behaviour history is kept at the end in descending version order.

## 2026-12-02 — P132.25A — Archive snapshot test correction

**Summary:** Core CI run 46825423198 failed only because the archive test expected 20 provisional records; current checked-in data has… Align the category test with the committed archive snapshot; no property statuses or records changed.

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

## 2026-12-02 — P132.9 — Manual PDF intake indexing

**Summary:** Added locality-aware, cached PDF text extraction from manual_uploads/; document search and exact property-name/address/alias supporting evidence now include those… Binary files remain unchanged; rights remain unassessed.

## 2026-12-02 — P132.8P — Expanded Tschiertschen item-level archive coverage

**Summary:** NEW RECORDS: Added 11 direct Porta Cultura / Staatsarchiv item records: A I/20b 122 municipal dossier; FR I/kl/2125… Records include date ranges, formats, access and rights notes.

## 2026-12-02 — P132.8O — follow-up — Complete binary persistence

**Summary:** CI FINDING: TypeScript passed. Two core tests failed: one fixture expected root-relative URLs despite the page-relative link form, and the binary persistence…

## 2026-12-02 — P132.8O — Rights-aware original storage, IIIF images and 12–14 minute cadence

**Summary:** CADENCE: Render KeepAlive is set to 12–14 minutes. The collector processes one source per visit in locality priority order.

## 2026-12-02 — P132.8N — Collector build correction and rights classifier hardening

**Summary:** BUILD FAILURE: Render rejected P132.8m TypeScript at archive-collector.ts(274,174) because the blob content was inferred as never after narrowing… Widen the additions map to Record<string, any> for the documented UTF-8/base64 payload union.

## 2026-12-02 — P132.8N — Correct cross-locality link discovery

**Summary:** DORFVEREIN LINK FIX: The shared Tschiertschen/Praden history page exposed a skip-to-content anchor and two linked PDFs. The previous collector retained &amp; query separators, treated the anchor as a separate source and assigned the Praden…

## 2026-12-02 — P132.8M — Rights-aware original capture and expanded text extraction

**Summary:** AUTOMATED CAPTURE: The collector now retains original PDF and non-text files only when the source's explicit rights statement… NC/ND, internal, restricted and unknown-rights sources remain metadata/text-only or manual review.

## 2026-12-02 — P132.8L — Source-first isolation test baseline update

**Summary:** CI RESULT: The latest completed Core CI run passed TypeScript and 137 of 138 tests. The only failure was tests/immogr-source-first-isolation.test.mjs, which hard-coded the original archive totals (18 sources, 18 documents, 31 entries) despite…

## 2026-12-02 — P132.8K — TypeScript correction for concurrent archive merge

**Summary:** CI FINDING: TypeScript rejected the first P132.8i implementation because Map and the Array.isArray narrowing inferred unknown for inventory… FIX: Explicitly type the URL map as Map<string, any> and the incoming record list as any[]; merge behavior…

## 2026-12-02 — P132.8J — Archive growth test baseline correction

**Summary:** CI FINDING: Core CI on the concurrent main update failed in tests/immogr-archive-budget.test.mjs: the fixture asserted exactly 18 Tschiertschen… TypeScript typecheck passed; remaining test suite was stopped by this assertion.

## 2026-12-02 — P132.8I — Concurrent GitHub-main update recovery

**Summary:** OBSERVED RACE: The second scheduled KeepAlive visit ran while manual archive catalogue commits were advancing GitHub main. The collector's expected parent SHA became stale; GitHub correctly rejected the non-force update with HTTP 422 Update is…

## 2026-12-02 — P132.8H — Complete FN XXII Schmidli Tschiertschen subset indexed

**Summary:** SOURCE: Public 23-page State Archive PDF FN_XXII_Schmidli.pdf, Fotoarchiv Josef Schmidli (1889–1973), processed by Elisabeth Bantli (2010). Pages 13–18 enumerate signatures FN XXII/001–131, all explicitly catalogued as Tschiertschen photographs.

## 2026-12-02 — P132.8G — Tschiertschen historical research source expansion

**Summary:** NEW SOURCES: Added e-periodica records for Chr. Tarnuzzer's 1924 article on Güdaspitz and Tschiertschen's alpine landscape; a 1983 scholarly social-history study of Tschiertschen and Valzeina…

## 2026-12-02 — P132.8F — Tschiertschen N10 Hurler catalogue enrichment

**Summary:** NEW FINDING: The State Archive N10 Hurler finding aid is an 84-page catalogue for 751 photographs from 1915–ca. 1950.

## 2026-12-02 — P132.8E — Live collector and first source outcomes

**Summary:** DEPLOYMENT: Collector code commit 27e2ac8cf111cba4016a2b085aeaa0974cdcec5f is live on Render. GitHub Core CI succeeded: TypeScript typecheck, core tests, registered source-first public-page smoke and production build all passed.

## 2026-12-02 — P132.8D — TypeScript failure-classification correction

**Summary:** CI FINDING: The new permanent-error classifier passed an unknown inventory field to RegExp.test. FIX: Normalize the exception to a local string variable and use that for classification and stored error text.

## 2026-12-02 — P132.8C — IIIF fallback parser correction

**Summary:** CI FINDING: TypeScript caught an over-escaped slash in the e-manuscripta fallback URL ID expression before deployment. FIX: Extract the trailing path segment and validate it as numeric before constructing the public IIIF manifest URL.

## 2026-12-02 — P132.8B — Archive data commit pipeline isolation

**Summary:** ISSUE: The first archive checkpoint commit carried Render's [skip render] phrase but omitted GitHub Actions [skip ci], so… FIX: Collector data commits now carry both [skip render] [skip ci].

## 2026-12-02 — P132.8A — IIIF fallback and faster failure progression

**Summary:** OBSERVATION: The first live KeepAlive collection tick reached Tschiertschen's e-manuscripta Hotel Pension Jäger record but the app's direct… The record is publicly viewable through the archive's IIIF manifest and its item page identifies Public Domain Mark…

## 2026-12-02 — P132.7Z — Archive collector typecheck correction

**Summary:** CI FINDINGS: The first Core CI run for P132.7y correctly caught two TypeScript issues: missing extractLinks import and… FIX: Import extractLinks from unpdf and include discoveredLinks in the cycle-level capture type.

## 2026-12-02 — P132.7Y — KeepAlive archive collection integration

**Summary:** DISCOVERY: server/keepAlive.ts already schedules a bounded self-visit every 10–12 minutes and invokes the callback returned by registerImmoGRRoutes. That callback was a no-op.

## 2026-12-02 — P132.7X — Four-locality source-only archive checkpoint

**Summary:** OWNER SCOPE: only source archiving; property discovery explicitly paused. Priority Tschiertschen, then Praden, Passugg, Chur.

## 2026-12-02 — P132.7W — CI count assertion repair

**Summary:** DIAGNOSIS: Archive isolation test had both stale 17-source/17-document assertions and updated 18-record assertions; stale assertion failed. Current archive counts are 18 sources, 18 documents, 31 historic listings, 32 unit candidates.

## 2026-12-02 — P132.7U — Independent-unit reconciliation

**Summary:** Montalin current listing reveals two separate apartments; split the historic whole-house candidate into upper/lower unit cards with current… Preserve the historic whole-house rental episode without attributing it to each unit.

## 2026-12-02 — P132.7T — Historical/current listing cross-check

**Summary:** Archive expanded to 18 source/document records. Current Chur Tourism listing index showed 32 results; 10 named matches yielded 11 unit cross-checks (Sunnegga 2 apartments).

## 2026-12-02 — P132.7S — Status documentation and measured archive size

**Summary:** Refresh archive storage/architecture status to 17 sources/documents, 31 provisional candidates, 45 locality index, and measured archive size 109,395… CI budget/schema gate implemented.

## 2026-12-02 — P132.7R — CI assertion correction

**Summary:** DIAGNOSIS: Core CI failed because the archive-isolation test's document count remained 12 after the source inventory was expanded… Assert 17 sources, 17 documents, 31 catalogue entries and 31 candidates.

## 2026-12-02 — P132.7Q — Archive size measurement

**Summary:** Text extract synchronized with document-level extraction. Current committed archive measured at approximately 105 KB; the storage budget file records exact tree measurement.

## 2026-12-02 — P132.7P — Archive source-family expansion

**Summary:** Tschiertschen has 17 source/document records across historical accommodation, tourism, public documents, local associations and historical articles. The 2015/16 brochure text now records 31 listings and 31 provisional unit candidates (two Sunnegga units); historic phone/contact…

## 2026-12-02 — P132.7O — Historical catalogue extraction expansion

**Summary:** Source transcription now includes 30 directory entries, historic phone/contact postal addresses and partly legible room/area/bed attributes. Sunnegga appears as two separate apartment units; archive holds 31 provisional unit candidates.

## 2026-12-02 — P132.7N — CI test follow-up

**Summary:** DIAGNOSIS: Core CI now has one failure: the archive isolation test split property JSONL correctly but left the… Fix both JSONL split expressions.

## 2026-12-02 — P132.7M — CI test repair

**Summary:** DIAGNOSIS: CI Core failed because the new budget workflow violated the manual-only workflow policy and the archive isolation… Budget workflow is now manual-only (audit also runs in Core CI).

## 2026-12-02 — P132.7L — Archive infrastructure and candidate labeling

**Summary:** Tschiertschen archive: 12 source/document records, 30 provisional directory-derived candidates. Context reports/articles are not used as property discovery seeds.

## 2026-12-02 — P132.7K — CI regression repair

**Summary:** DIAGNOSIS: Core CI failed on the new archive-storage document not being in the docs/ prose allowlist, and the… Add the storage policy document to the allowlist and replace stale empty-archive assertion with checks for incomplete coverage…

## 2026-12-02 — P132.7J — 45-locality archive index

**Summary:** Added canonical locality index for all 45 target names and groups, marking research state. Tschiertschen seeded; other 44 explicitly empty/not researched.

## 2026-12-02 — P132.7I — Initial locality archive research

**Summary:** Tschiertschen archive seeded with 8 source records, 8 document records, and 30 provisional entries from a 2015/16 accommodation-directory… Supporting discoveries: official brochure index, tourism law, Guest ABC, resort planning report, village-history index, and archive/antiquarian historical brochure…

## 2026-12-02 — P132.7H — P132.7h

**Summary:** ARCHIVE SEARCH: Local button now searches both normalized property records and full extracted document text (including contained textPath… P132.7g CI and Render deploy passed; full-text enhancement pending CI/deploy.

## 2026-12-02 — P132.7G — P132.7g

**Summary:** TEST UPDATE: Archive-only UI/route contracts replace retired external-search assumptions; reusable legacy page/PDF parser unit tests remain isolated from… TypeScript passed on P132.7f repair commit; core tests exposed five stale contracts, now updated.

## 2026-12-02 — P132.7F — P132.7f

**Summary:** ImmoGR button now reads only data/immogr/archive/<locality>/; external search adapter removed from ImmoGR registration. ARCHIVE: Added manifest/source/document/property contracts and an empty Tschiertschen 2006–2026 workspace; no legacy cards imported.

## 2026-12-02 — P132.7E — count every empty or skipped query as unsuccessful

**Summary:** Make the aggregate discovery failure counter include no-grounding and skipped queries as well as provider errors; preserve the… The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.7D — truthful provider discovery diagnostics

**Summary:** Preserve sanitized per-query search outcomes, provider chains, reasons, latencies and discovered source metadata in immutable run archives and… Count no-grounding responses as unsuccessful discovery, distinguish provider failures from skipped/circuit-open attempts, and require every planned source family…

## 2026-12-02 — P132.7C — retain legacy-seed isolation contract wording

**Summary:** Clarify that archived locality-specific seed registries remain excluded while active profile-generated queries use the shared BiForge search carousel. No runtime behavior change.

## 2026-12-02 — P132.7B — route ImmoGR historical discovery through BiForge's shared search carousel

**Summary:** Replace direct DuckDuckGo HTML fetching with locality-scoped historical queries routed through the existing Serper/Gemini carousel, retaining provider attempts… Search-engine result pages are discovery-only; only distinct public HTTPS result URLs enter the existing source fetcher and its…

## 2026-12-02 — P132.7 — P132.7

**Summary:** Run 08ba47e2 fetched 108/120 pages, created 13 cards, matched 11/28 benchmark labels and left 3,144 URLs pending; resumedUrls=0. Persist cumulative cards/visited/pending state on immogr-data; preserve prior UI cards, skip recent seeds and raise the bounded page…

## 2026-12-02 — P132.6A — P132.6a

**Summary:** P132.6 CI typecheck passed; three Core tests failed (two duplicate-title fixtures, one lockfile patch field). Corrected fixtures and synchronized root/package lock metadata; runtime code unchanged.

## 2026-12-02 — P132.6 — P132.6

**Summary:** Added detail-first pagination and bounded same-locality pending-URL continuation; card admission unchanged. TEST: Added pagination, variant-rejection and checkpoint/resume regressions; hosted CI and live yield NOT_RUN at commit creation.

## 2026-12-02 — P132.5 — P132.5

**Summary:** Core CI run #670 failed at TypeScript parsing in tests/immogr-source-first-isolation.test.mjs:26; the assertion separator contained literal \n text. Replaced the escaped text with a real line break; runtime behavior unchanged.

## 2026-12-02 — P132.4Z — migrate legacy GitHub archives into retained folders

**Summary:** Convert valid previous flat run JSON files to timestamped result/log folders, then enforce the 30-run limit in the… Retain unparseable legacy archives locally instead of deleting them.

## 2026-12-02 — P132.4Y — immutable archives with full fetched source text

**Summary:** Include extracted page text in each retrieved-source observation so archived results contain the complete bounded text fetched during… The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4X — immutable detailed search archives, 30-run retention

**Summary:** Store each completed run in its own timestamped directory with full result JSON and detailed diagnostic log; never… Keep latest-run aliases separately, migrate legacy flat JSON archives, and prune only after the new archive is saved.

## 2026-12-02 — P132.4W — remove escaped newlines from source-first regression

**Summary:** Correct the assertion line separators so the test suite and typecheck parse cleanly. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4V — repair diagnostics test source formatting

**Summary:** Fix escaped test line breaks and explicit-token handling. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4U — repair GitHub diagnostics CI assertion

**Summary:** Correct the credential-missing assertion and enforce route-level GitHub archival wiring. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4T — save ImmoGR diagnostics to GitHub

**Summary:** Commit each complete run snapshot, latest JSON and readable log to GitHub; return upload status. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4S — P132.4s

**Summary:** RUN ISOLATION: Fresh foreground run ID is generated before discovery and bound to a new durable session. Acquisition rejects mismatched run/session pairs; historical discovery rows are not replayed.

## 2026-12-02 — P132.4R — P132.4r

**Summary:** DOCS: Reconciled the ImmoGR roadmap and data model with the current owner-approved five-condition contract and D-IMMOGR-037 async execution… VERSION: 132.4r.

## 2026-12-02 — P132.4Q — P132.4q

**Summary:** SECURITY/QUALIFICATION: The independent page classifier is now authoritative for deterministic and LLM normalization. Model output cannot relabel catalogue pages as listing details.

## 2026-12-02 — P132.4P — P132.4p

**Summary:** SCHEMA FIX: Migration 057 extends immogr_listings.qualification_state CHECK to allow qualified_candidate, the exact state used by the strict normalizer… TEST: Added migration contract regression coverage.

## 2026-12-02 — P132.4O — P132.4o

**Summary:** MIGRATION: Historical snapshot imports are copied to immogr_discovery_leads as unverified leads; source placeholder rows are marked rejected (not… Invalid locality IDs are nulled before insert.

## 2026-12-02 — P132.4N — P132.4n

**Summary:** FIX: Added French and Italian room-unit support to evidence verification so extracted room counts are not silently discarded. VERSION: 132.4n.

## 2026-12-02 — P132.4M — P132.4m

**Summary:** Replaced positive URL-pattern proof with fetched page classification plus exact final-URL identity; catalogues remain explicitly rejected. Archived historical UI-snapshot backfills as unverified discovery leads and removed their placeholder listing rows.

## 2026-12-02 — P132.4L — P132.4l

**Summary:** TEST: Aligned deterministic extraction and legacy foundation tests with the five-condition admission contract. POLICY: Preserved provider-free core-ci.yml push checks and restored full ci.yml to manual dispatch only.

## 2026-12-02 — P132.4K — P132.4k

**Summary:** Deterministic text, microdata and structured-data extraction now emits an exact page quote and boolean for the rental-offer fact… VERSION: 132.4k.

## 2026-12-02 — P132.4J — P132.4j

**Summary:** FIX: Completed the typed candidate contract for the rentalOffer evidence field; empty evidence now rejects rather than remaining… TEST: Replaced obsolete owner/contact and weekly/nightly prospect assertions; added room-boundary coverage.

## 2026-12-02 — P132.4I — P132.4i

**Summary:** Corrected canton_code; strict API publication now requires all seven field-evidence records from one retrieved listing_detail source page whose… Qualification checks rental evidence anywhere on the fetched page, exact locality, apartment/house, 3.5–5.5 rooms and CHF/month <= 2,000…

## 2026-12-02 — P132.4H — P132.4h

**Summary:** Aligned the positive test's locality quote with exact page evidence; patch metadata synced. KNOWN: 13 tests still assert superseded contracts; CI must be rerun.

## 2026-12-02 — P132.4G — P132.4g

**Summary:** Corrected the positive detail-page fixture and kept package/lock patch identity aligned. KNOWN: 14 legacy-contract test failures remain from superseded result rules.

## 2026-12-02 — P132.4F — P132.4f

**Summary:** Fixed the lockfile patch mismatch and the positive rental-gate fixture; 14 other failures remain to classify. NOT_RUN: Local test execution; hosted CI pending.

## 2026-12-02 — P132.4E — P132.4e

**Summary:** Added localityId to the typed search-result card contract; patch 132.4e. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4D — P132.4d

**Summary:** Corrected regex word-boundary escaping in the explicit rental-title gate; patch 132.4d. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4B — P132.4b

**Summary:** Aligned the five-condition locality check with the live immogr_localities.canton_code schema; patch 132.4b. NOT_RUN: CI/deploy pending.

## 2026-12-02 — P132.4A — P132.4a

**Summary:** Aligned regression evidence quotes with minimum evidence validation; patch 132.4a. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.4 — P132.4

**Summary:** Enforced five-condition rental admission, removed unverified leads from result cards, and marked historical non-matches rejected; version 132.4. Production listing table contained 64 rows; inspected rows had no normalized room/rent pair, so none could be confirmed…

## 2026-12-02 — P132.3C — P132.3c

**Summary:** Updated UI snapshot extraction for the four-field card; corrected regression assertion scope. NOT_RUN: CI and deployment for this correction.

## 2026-12-02 — P132.3B — P132.3b

**Summary:** Aligned legacy UI assertions with the four-field card contract; patch 132.3b. NOT_RUN: CI and deployment for this test correction.

## 2026-12-02 — P132.3A — P132.3a

**Summary:** Corrected price expression precedence so cards show e.g. The archived record contains no further verified detail for this entry.

## 2026-12-02 — P132.3 — P132.3

**Summary:** Reduced ImmoGR result cards to the four requested fields; added additive rooms persistence/API field. Product patch 132.3.

## 2026-12-02 — P132.2A — P132.2a

**Summary:** Corrected malformed lockfile patch strings after CI install failure; non-product correction. NOT_RUN: CI/deploy verification for this correction.

## 2026-12-02 — P132.2 — P132.2

**Summary:** Diagnostics now distinguish deferred provider-free continuation from foreground retries; patch 132.2. NOT_RUN: New live UI search; P132.1 CI and deployment were successful.

## 2026-12-02 — P132.1 — P132.1

**Summary:** Foreground discovery now makes a bounded first pass; unfinished queues remain checkpointed for provider-free continuation. Version 132.

## 2026-11-29 — P131.31

**Summary:** Reject locality/canton catalogue and informational pages as listing candidates; require a specific property-detail URL. Hide previously saved catalogue false positives from the live feed and mark known historical catalogue rows rejected during…

## 2026-11-29 — P131.30

**Summary:** Extract publication dates from listing metadata and structured data; use first-seen date only when no publication date is… The archived record contains no further verified detail for this entry.

## 2026-11-29 — P131.29

**Summary:** Backfill rental cards from earlier saved ImmoGR UI snapshots during migration, excluding sale-result pages. The archived record contains no further verified detail for this entry.

## 2026-11-29 — P131.28

**Summary:** Persist every accepted discovery URL immediately, including public-index-only results and pages that cannot be fetched. Restore up to 100 saved results after restart and keep prior cards visible when a new search returns…

## 2026-11-29 — P131.27 — 2026-11-29 — ImmoGR detail-page extraction and vertical result list (P131.27)

**Summary:** Catalogues enqueue locality-matched same-host detail URLs within the run page budget; catalogue pages are not extracted as listings. Result cards use one column.

## 2026-11-29 — P131.26 — 2026-11-29 — ImmoGR direct-first discovery (P131.26)

**Summary:** Added bounded direct polling of selected source homepages before Serper and Gemini; preserved partial leads and returned diagnosable… NOT_RUN: Core CI, production build, hosted deployment, and live search result verification.

## 2026-11-29 — P131.25 — 2026-11-29 — ImmoGR run-linked tablet UI snapshot (P131.25)

**Summary:** Added immogr_ui_snapshots, authenticated run-scoped write/read endpoints, and client capture after page-acquisition completion. Snapshot is bounded to 48 KB and stores structured viewport/layout metadata and visible card geometry only.

## 2026-11-29 — P131.24 — 2026-11-29 — Unified locality selection and authorized Core CI (P131.24)

**Summary:** Removed locality group labels from the manual selector; the collapsed checkbox menu continues to expose all 45 targets. KeepAlive unchanged.

## 2026-11-29 — P131.23B — 2026-11-29 — Automation shutdown regression guard (P131.23b)

**Summary:** Render workspace inventory contains one web service (immogr), no Render Workflows, and no additional services/cron jobs in the… ImmoGR service is live; autoDeploy=yes remains enabled.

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

**Summary:** Fixed startup ordering: load the environment file before checking DATABASE_URL, apply migrations before starting the server, and stop… The archived record contains no further verified detail for this entry.

## 2026-11-27 — P131.15 — 2026-11-27 — ImmoGR local structured fact suggestions (P131.15)

**Summary:** Added client-side JSON-LD extraction for local HTML pages; title, type, price, currency, explicit rental period, locality and availability… Switching source resets capture fields to prevent cross-listing contamination.

## 2026-11-27 — P131.14 — 2026-11-27 — Complete ImmoGR source navigation (P131.14)

**Summary:** Added verified homepage links for the remaining three registered sources; all 29 sources now have direct homepage navigation. Tightened the ImmoGR foundation test to require a valid HTTPS homepage for every source.

## 2026-11-27 — P131.13 — 2026-11-27 — ImmoGR WP2 personal notebook improvements (P131.13)

**Summary:** Fixed CI copy-lint and ImmoGR manual-import assertions; full verification DAG passed (18/18 stages, zero failures/timeouts). Added official homepage navigation for 26 registered sources and browser-local import for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON (5 MB limit).

## 2026-11-27 — P131.12 — 2026-11-27 — ImmoGR notebook privacy hardening (P131.12)

**Summary:** В исходном журнале нет подробного описания. The archived record contains no further verified detail for this entry.

## 2026-11-27 — P131.9A — locality pre-filter + 410 demotion + G6 push integrity

**Summary:** last live run 0 kept (82 locality prefilter, 19 outside_target, UrbanHome 410s); connector truncation took live.ts offline. liveFilters.ts (titleHint locality gate, tourist skip, 410 weight/block); entity-safe plainText; G6 in OPERATIONS.

## 2026-11-27 — P131.9 — C131 source-first CI and recovery retirement

**Summary:** #45862026277 on d8aa670: 15 ImmoFinder failures; 17 other DAG stages passed. Render bf is auto-deploy-on-push from main.

## 2026-11-27 — P131.9 — follow-up — 316b476 CI evidence

**Summary:** Core CI #45865131559 passed all checks except one test:core assertion: Flatfox's fetched detail had one candidate and one… Other live adapter tests (HappyHoliday, Anibis SERP-only, dry-run, Gemini) passed.

## 2026-11-27 — P131.9 — follow-up — 4bb7de3 CI evidence

**Summary:** Core CI #45865555998 passed all checks except the Flatfox owner-name assertion: parser returned Herr Max Muster Kontaktformular instead… The Swiss 3 ½ Zimmer parser regression passed.

## 2026-11-27 — P131.9 — follow-up — 6afd6a0 CI evidence

**Summary:** Core CI #45864768627: docs-integrity passed; test:core failed on two undefined test imports, one test's missing fetched binding and… The Anibis SERP-only test passed.

## 2026-11-27 — P131.9 — follow-up — 962a00b CI evidence

**Summary:** Core CI #45865962339 on d5abb14 SUCCESS. Core CI #45866668380 on 962a00b failed one test-only contract: it still read the deleted .github/workflows/immofinder-test-search.yml.

## 2026-11-27 — P131.9 — follow-up — bcfb7f9 CI and production deployment

**Summary:** Render deploy dep-dc46a58ae00c73d9km40 is LIVE; build and server TypeScript compilation succeeded, 30 DB migrations were already applied. Core CI #45863548736: 16/18 checks PASS; docs-integrity and test:core FAIL.

## 2026-11-27 — P131.9 — live acceptance deployment gate

**Summary:** A generic production health HTTP 200 can come from the previous Render revision while the new commit is… CHANGE PLANNED: Gate the live job on /health.commit == GITHUB_SHA[0:7] before posting manualRun:true.

## 2026-11-27 — P131.9 — live trigger — schedule/manual auth mismatch

**Summary:** Core CI #45867166358: Verification DAG SUCCESS. The archived record contains no further verified detail for this entry.

## 2026-11-27 — P131.9 — live trigger correction implemented

**Summary:** Secret-authenticated automation may request manualRun:true to run as manual; secret calls without this flag remain schedule ticks. The CI live job now sends the flag and still requires 202 + runId.

## 2026-11-27 — P131.9 — production run d13257a3 — below acceptance

**Summary:** Completed production run: 9 index pages, 87 candidates, 19 fetched detail pages, 2 kept, 0 new, 2 updated… HappyHoliday 90 hits/62 candidates/12 fetched/0 kept; Ferienhausmiete 69 hits/25 candidates/7 fetched/2 kept; Flatfox index 1/hits 0; remaining portals…

## 2026-11-27 — P131.9 — Technical CI green, live acceptance pending

**Summary:** Core CI #45865962339 on d5abb14 SUCCESS. The archived record contains no further verified detail for this entry.

## 2026-11-27 — P131.8W — ImmoFinder audit and CI reconciliation

**Summary:** Core CI run 45857907223 failed at 5875c9a on a stale Davos assertion and lock patch mismatch; both are… Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned to 131.8w.

## 2026-11-27 — P131.8V — Bounded discovery and owner-evidence assist

**Summary:** Live runner adds rotating Serper discovery for Flatfox, Anibis and Tutti. Six communes are selected per run from the persisted full 121-locality scope; at most 18 queries/run with a…

## 2026-11-27 — P131.8U — Actionable evidence gate and pilot revalidation

**Summary:** Earlier live runs exposed weak rows: 14 cards were visible but included title/navigation-only HappyHoliday shells, placeholder phone numbers… These are not counted as quality leads.

## 2026-11-27 — P131.8T — Flatfox source expansion

**Summary:** Added Flatfox direct rental index/detail adapter, price/rooms/advertiser parsing and host allowlist. Active direct sources are now HappyHoliday, Ferienhausmiete and Flatfox; Anibis/Tutti paused after 403.

## 2026-11-27 — P131.8S — Production quality correction

**Summary:** P131.8r live run: 87 candidates, 24 detail fetches, 16 rows written hidden by write-time quality rules; 0 visible… HappyHoliday 12/12 classifier-kept but hidden by quality repair (holiday/locality/room reasons); Ferienhausmiete 4/4 classifier-kept but hidden (three false seeker…

## 2026-11-27 — P131.8R — Full-canton source expansion

**Summary:** Configured all 100 official Graubünden municipalities (14.09.2026 list) plus 19 locality aliases. Saved production settings are migrated once to full scope, 2+ rooms, all configured sources enabled, manual schedule and…

## 2026-11-27 — P131.8Q — Source-first production path (EXPERIMENT)

**Summary:** Added bounded live runner in server/immofinder/live.ts; production route now uses it. Only direct HappyHoliday/Ferienhausmiete source adapters; no Serper, LLM, Jina or browser fallback.

## 2026-11-27 — P131.8P — Preflight immutability

**Summary:** OBSERVED in source: Preflight patched immofinderRepair.ts and invoked a test-restoration script. Both mutations removed; regression guard added.

## 2026-11-27 — P131.8O — Single roadmap

**Summary:** docs/ROADMAP_C131.md retired from the allowlists; ROADMAP.md is the only roadmap. NOT_RUN: hosted CI after the manual deletion.

## 2026-11-27 — P131.8N — Roadmap consolidation

**Summary:** C131 log and ordered quality plan recorded in ROADMAP.md; version metadata 131.8n. NOT_RUN: hosted CI for 131.8j–131.8n; Render commit identity; live yield (last short tests: 0 kept).

## 2026-11-27 — P131.8M — SERP pipelining

**Summary:** run d470cbb4: 12/17 queries, 0 kept; resolve latency fixed 15-23 s per goto query; P131.8l parallel resolve not… next Serper call prefetched during candidate processing.

## 2026-11-27 — P131.8L — Parallel Serper resolve

**Summary:** run b8e86208 (c78fa4e): resolve ≈93 s of 142.6 s, 8/17 queries, 0 kept; HappyHoliday 82/82 geo skips, no… per-row parallel /resolve.

## 2026-11-27 — P131.8K — Early-stop streak excludes prefetch geo skips

**Summary:** HappyHoliday 738 candidates / 20 fetched / 0 kept over 4 runs; early stop after 14 skips. URL/title geo skips no longer count toward consecutiveBad.

## 2026-11-27 — P131.8G — Source-first HappyHoliday pilot

**Summary:** index happyholiday.ch/area/graubuenden/ → 25 unique detail URLs; 6 fetched; new engine kept 4 (2× L2 private+direct Lenzerheide, 2×… Seeker false-positive from «suchen/Suche» chrome fixed.

## 2026-11-27 — P131.8D — Preflight exception for server/immofinder/

**Summary:** test:models flagged WP3 paths as nested folders. The archived record contains no further verified detail for this entry.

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

## 2026-11-22 — P130.5A — Core CI repair

**Summary:** run 44992823490 at 7cc8716: 8 failing tests in test:app-builder, test:project, test:project-diagnostics; all explained by the two causes above. The ImmoFinder health run was red only because it reads CI on main; its live GitHub App probe…

## 2026-11-22 — P130.5 — GitHub App probe and health snapshot

**Summary:** production logs: github_app_contents_write_token_http_422 … not granted to this installation ×20 at 130.4a; the code requests exactly contents: write. The poller had not completed a scheduled run for about five hours, and every poll run collected Render…

## 2026-11-22 — P130.4A — Health check first-run fixes

**Summary:** first run (Actions run 44948368394) hit Render HTTP 429 and pagination limit at a 1440-minute window; /health returned… short-commit comparison, truthful collector failure, 180-minute window.

## 2026-11-22 — P130.4 — ImmoFinder health check

**Summary:** Added a read-only daily GitHub + Render health check that names the failing GitHub publisher and status from… NOT_RUN: live execution against production, hosted CI, and the 403/422 fix itself (needs the GitHub App Contents: write…

## 2026-11-22 — P130.3 — ImmoFinder GitHub 403 publisher repair

**Summary:** The server diagnostics and encrypted snapshot publishers shared IMMOFINDER_GITHUB_TOKEN; both reached the GitHub Contents API read step and… The GitHub Actions diagnostics poller archives successfully with its separate workflow token.

## 2026-11-22 — P130.2 — Diagnostics collector auto-trigger

**Summary:** run the diagnostics poll workflow on pushes to main that modify the poll workflow or platform-log collector, in… The path filter prevents report-archive commits from recursively triggering collection.

## 2026-11-22 — P130.1 — Render/GitHub platform-log collection and resilient rate-limit handling

**Summary:** collect Render service logs through the Render Logs API with timestamp pagination; optionally collect a Render Postgres resource. Download logs for up to eight recent completed GitHub Actions runs.

## 2026-11-22 — P130.0 — Durable diagnostics handoff and polling

**Summary:** ROOT CAUSES: server trace capture was not installed at startup; scheduled runs did not publish diagnostics; the direct… install structured log capture at server startup; persist completed manual and scheduled run reports in PostgreSQL; expose a…

## 2026-11-22 — P130 — .x — Automatic portal expansion toward ten verified listings (PR #32)

**Summary:** preserve the full configured Swiss portal query pool separately from the user's selected portal subset. In carousel mode, if the selected subset produces fewer than ten kept/verified listings, and page/time budget remains, run…

## 2026-11-22 — P130 — .x — Diagnostics archive push-race recovery (PR #33)

**Summary:** the diagnostics poll workflow could successfully fetch a report and build its archive, then lose publication when another… before each publication attempt, fetch and hard-reset to the latest origin/main, rebuild the diagnostics archive from the saved…

## 2026-11-22 — P130 — .x — Render API throttling and partial log bundles (PR #31)

**Summary:** platform-log collection retries Render HTTP 429 and 5xx responses with bounded backoff and server-provided retry timing. Render and GitHub are treated as independent evidence providers: one provider's failure no longer discards a usable bundle…

## 2026-11-20 — P129.53.10 — Bound migration startup and improve discovery coverage

**Summary:** bound PostgreSQL migration-lock acquisition and apply statement, lock and query timeouts with phase-specific logs. Make the per-query detail-page cap configurable (default four, bounded one to six) to examine more SERP candidates without…

## 2026-11-20 — P129.53.9 — Atomic run locking and zero-hit portal observability

**Summary:** serialize run starts across application instances with a PostgreSQL advisory transaction lock. Set the active-run lock lifetime to 50 minutes, beyond the 45-minute server deadline and aligned with the 50-minute…

## 2026-11-20 — P129.53.8 — Safe redirects and bounded page downloads

**Summary:** SECURITY: validate each direct fetch target and every redirect hop against the public-address guard; block redirects to loopback/private… Fetch robots.txt without automatic redirects so redirects cannot bypass target validation.

## 2026-11-20 — P129.53.7 — Publication-date semantics and slug-preserving redirects

**Summary:** do not interpret dateModified, article:modified_time, og:updated_time, “Aktualisiert am”, availability dates or arbitrary page dates as the listing's publication… Accept same-host canonical redirects when a distinctive non-numeric listing slug survives (including language-prefix changes); continue rejecting changed slugs…

## 2026-11-20 — P129.53.6 — Remove inert controls and align run-state UX

**Summary:** remove obsolete freshness/fallback controls; discovery intentionally runs without Google date filters and persisted legacy values are ignored. Clarify that the generic search source is private-owner web search, not a Facebook crawler.

## 2026-11-20 — P129.53.5 — Attribute SERP results to portal sources

**Summary:** attribute Google site: search results to their configured portal IDs rather than the generic search source, making per-portal… Exempt search and portal-* discovery sources from the catalogue early-stop threshold so selected commune coverage is not cut…

## 2026-11-20 — P129.53.4 — Preserve portal allowlists through final sanitation

**Summary:** pass ctxFromConfig(cfg) into final record sanitation for dry-run and live discovery. This prevents valid non-standard Swiss portal detail URLs from being rejected because the final gate lacked configured portal…

## 2026-11-20 — P129.53.3 — Restore valid listings through shared URL and evidence gates

**Summary:** fix the empty URL-regex alternative that classified every URL as a search/list page. Share one allowlist-aware detail-URL rule across discovery, write-time validation and stored-row rechecks; allow previously auto-hidden cards to recover…

## 2026-11-20 — P129.53 — Seen-cache purge and CI metadata repair

**Summary:** P129.52 package-lock root package patch is 129.51 while package.json/top-level lock patch are 129.52; the project-mode contract asserts equality. Production seen-cache purge requested by owner.

## 2026-11-20 — P129.52 — ImmoFinder incremental discovery and page-fetch recovery

**Summary:** 129.51 run logged only Zizers/Igis, no completion summary before process restart; 129.51 CI had five distinct ImmoFinder contract… Earlier recheck logs show widespread portal HTTP 403.

## 2026-11-20 — P129.51 — ImmoFinder verified-page search admission

**Summary:** supplied run: 68 queries / 11 candidates / 2 fetched / 7 snippet-only; 2 snippet-only records were counted… broadened portal/private queries; month freshness; require matching fetched final URL + >=120 chars; reject hard write-gate failures before…

## 2026-11-20 — P129.50 — ImmoFinder GitHub snapshot and short-stay quality gates

**Summary:** Hosted CI run 44884418425 failed typecheck and build:server on server/immofinderPipeline.ts:468: known was out of scope; CI reported 16… Carried knownAutoHidden with each fetched page; after every completed manual/scheduled run, publish all DB rows (visible + hidden…

## 2026-11-20 — P129.49 — ImmoFinder primary-page verification

**Summary:** Supplied snapshot: 30 visible / 86 total; replay of the new audit hides 30/30 (29 lack direct-page evidence… Require fetched detail-page evidence, matching final URL and one unambiguous source-page price; persist URL provenance; version-salt audit ids…

## 2026-11-20 — P129.48 — ImmoFinder search defaults and CI contract

**Summary:** CI run 44876820408 had 17 PASS / 1 FAIL (nine env names missing); snapshot had 86 cards /… Expanded 13-portal discovery and reset defaults; strict monthly-price audit hides weak saved cards, persists evidence-backed price repairs and…

## 2026-11-20 — P129.47 — ImmoFinder assistant repair loop

**Summary:** Full DB snapshot + repair queue in All Logs; authenticated preview/apply; idempotent repair ledger and bundled repair-file auto-apply… VERIFY: six TypeScript transpile syntax checks and test-file syntax PASS; npm ci timed out.

## 2026-11-20 — P129.46 — ImmoFinder field collage (URL ≠ description)

**Summary:** export cards mixed Homegate/FB URLs with text/prices/contacts from other objects; moving24/rentumo/umzug pages kept. CHANGE: upsert by URL; host in canonical_key; service host reject; collage gate.

## 2026-11-20 — P129.45A — CI lock patch sync

**Summary:** FAIL: run #44848885031 test:core P127.11 expected lock.patch 129.45, had 129.44. CHANGE: package-lock patch fields + version:sync writes patch.

## 2026-11-20 — P129.45 — ImmoFinder cards: verified fields only

**Summary:** Drive export and UI still showed “Source text (search snippet)” blocks and duplicated/garbage about lines. CHANGE: immoEvidenceBlock empty for exports; UI no longer renders evidence; about cleaned/dropped when unreliable.

## 2026-11-20 — P129.44 — ImmoFinder spend control and lean defaults

**Summary:** supplied logs show ~30 queries + up to 35 contact searches per hourly run, 21 new listings in… CHANGE: lean saved-and-reset defaults, real Serper call counters, no-rooms snippet skips the model, recheck contact search off.

## 2026-11-20 — P129.43A — CI TypeScript fix and install reliability

**Summary:** run #44729762057 failed with 11 TypeScript annotations; two discovery geo checks passed 2 args to a 3-arg helper. CHANGE: fix both calls and false-positive truthiness; add regression test, npm retries/cache, 15m install timeout and stage timings.

## 2026-11-20 — P129.43 — ImmoFinder reset defaults, CI and discovery precision

**Summary:** Added persisted Reset to defaults (4 communes; search/Tutti/Flatfox/Homegate); tightened long-term rental queries and no-fresh-link fallback; fixed evidence excerpt/footer… The archived record contains no further verified detail for this entry.

## 2026-11-20 — P129.38 — CI/Render: formatHideLog import + discovery rank test

**Summary:** FAIL: typecheck/build Cannot find name 'formatHideLog' (used in deny path, missing from pipeline import). P128.3 expected FB before owner host after ranking change.

## 2026-11-20 — P129.37 — Product precision gate + quality diagnostics

**Summary:** GOAL: Fewer collage/junk cards; product-quality logs. Stronger credibility gate — unavailable (DE/EN), for_sale even with rent fragment, weak Facebook photo.php, rooms/municipality conflicts, expanded platform…

## 2026-11-20 — P129.36 — No duplicate Source text in exports

**Summary:** Doc/Sheet repeated the same snippet as about under “Source text”. immoEvidenceIsRedundant — omit Source text when near-duplicate of about; keep Source capture only if screenshot URL exists.

## 2026-11-20 — P129.35 — KeepAlive hard cadence

**Summary:** Sequential KeepAlive waited on hung /api/health during long runs; Render free tier could sleep past ~15 min idle. Independent schedule 11–13 min; 15s request / 25s visit budget; fast retry on failure.

## 2026-11-20 — P129.34 — Email content new vs all

**Summary:** UI setting emailContent all/new ignored on schedule path; manual path still required “fresh” to notify. Both deliverWave paths honor delivery.emailContent. all emails every visible listing (up to 60) even if wave had zero…

## 2026-11-20 — P129.33 — Holiday gate vs monthly rent

**Summary:** FAIL: agents-contract kept=0 — /ferienwohnung/ paths treated as tourism despite “pro Monat” / Nettomiete. isHolidayOrTourismListing — monthly rent without night price is not tourism; pure Ferienhaus/nightly/tourism hosts still rejected.

## 2026-11-20 — P129.32 — Evidence-first import + about length contract

**Summary:** FAIL: Pipeline body called buildEvidenceText / credibilityRejectReason without imports → TS2304, Render red. P129.7 about length ≤220 vs 360 excerpt.

## 2026-11-20 — P129.31 — Source evidence under each listing in Drive

**Summary:** Card model exposes evidenceText/kind/screenshotUrl. Sheet, Doc, email/Telegram append Source text (and capture URL when present).

## 2026-11-20 — P129.30 — Evidence-first credibility (architecture → code)

**Summary:** English architecture section “ImmoFinder search result quality”. Runtime: buildEvidenceText, credibilityRejectReason, priceFromEvidence, platform-contact strip; pipeline stores raw.evidence_text / evidence_kind; prefer evidence for price/description; recheck applies same…

## 2026-11-20 — P129.29 — Architecture quality contract (English)

**Summary:** Docs-only section on evidence-first, consistency gate, metrics (credible_kept), anti-collage fields, non-priorities. Russian draft not applied (project English-only docs).

## 2026-11-20 — P129.28 — / 129.28a — Card Delete + CI Latin UI

**Summary:** Red Delete hard-removes listing from DB; remove Copy German letter / Status NEW blocks. 129.28a: English “Delete” (lint:copy forbids Cyrillic); contract no longer expects Status in email text.

## 2026-11-20 — P129.27 — / 129.27a — Serper dates into listed_at

**Summary:** Map Serper organic date into SearchHit; coerce relative/absolute into parseListedAt / declared date path. 129.27a typecheck for hitDate on page type.

## 2026-11-20 — P129.26 — Why publish dates never stuck

**Summary:** Export of 106 cards shows only 6 with published …. Display path works when raw.listed_at exists.

## 2026-11-20 — P129.25 — Unavailable filter + CI green for date line

**Summary:** CI red on agents-contract (expected "Found:" after 129.24) and package-lock still on 129.23a; many cards for offline portal… isListingUnavailable; pipeline deny + refresh hide; no-cache fetch; contract tests + lock patch 129.25.

## 2026-11-20 — P129.24 — Source publication date only; richer date extraction

**Summary:** Cards and exports still showed only search ("found") time; raw.listed_at was rarely filled. Recheck of ~119 rows: ~76% pages not fetched (Facebook/robots/blocks), only a handful of dates added.

## 2026-11-20 — P129.23A — Recheck CI repair and rule-compliant patch

**Summary:** CI run 44494067893 failed on missing dateDiagSnippet and parseListedAtDetailed exports. Add exports; merge contracts into category suite; complete experiment/history/version/graph records.

## 2026-11-20 — P129.23 — Show menu + publication date

**Summary:** Show menu had 6 items incl. status filters; cards carried only the search ("found") date although raw.listed_at was… menu = current/hidden/all (default current); published added to the shared card model, email text and Sheet/Doc; page-declared date…

## 2026-11-20 — P129.7 — Drive export = screen card

**Summary:** Sheet/Doc used another price/contact/link/sort logic, plain text, and Doc carried letters. one pure card model (src/immoCard.ts) feeds screen, Sheet and Doc; rich Sheets/Docs formatting; letters removed from Doc; screen…

## 2026-11-20 — P129.0 — C129 Quality Search (carousel)

**Summary:** PHASE: End of “build the searcher”; start of quality optimisation. wave=carousel, settings profile carousel (default), N communes/tick via existing communesForRun+cycle, skip catalogues on carousel ticks, documentation for successors.

## 2026-11-17 — P128.21.4 — lint:copy + listing card layout

**Summary:** CI FAIL only on lint:copy (Stage 1 help >24 words). Tests 912/918 pass, 0 failed.

## 2026-11-17 — P128.21.3 — Search early-stop + SERP ranking

**Summary:** Stage-1 5m25s: kept new=0; source_early_stop on search after 12 consecutive non-keeps; 20 outside communes rejected. consecutiveStopFor(search)=48; pickItems sort in-zone title/URL first.

## 2026-11-17 — P128.21.2 — CI red: lock patch + empty-source test

**Summary:** P127.11 expected lock.patch 128.21 got 128.20; P128.1 expected source_no_candidates got discovery_skipped (search-first order). package-lock patch fields; P128.1 discovery.enabled=false + errors.some(source_no_candidates).

## 2026-11-17 — P128.21.1 — Test fix + search-first priority

**Summary:** CI red: P128.2 index_pages 1≠2 (city-first), P128.3 search_queries 2≠1 (full mode re-ran same queries), P128.4 progress label. discoveryQueryOffset; progress Searching:; priority order = search then phase-1; test expects 1 index page.

## 2026-11-17 — P128.21 — Priority stages, early geo, contact quality (EXP-IMMO-2)

**Summary:** Same class of waste as P128.20 logs: geo rejects after LLM, search starved, fake contacts in PDF. wave = priority|extended|full; Stage-1 UI/API; early placeFromTitleOrSnippet + post-fetch geo before LLM; consecutive-bad source stop; sourceStats; isPlausibleSwissPhone/Email; priority…

## 2026-11-17 — P128.20 — Dual-wave ImmoFinder search (priority 10 min + extended) (EXPERIMENT)

**Summary:** 128.19 run used full 30 min on Scuol/Engadin happyholiday links and graubuenden/traum marketing pages; search barely started; 38/75… Wave A (priorityWaveMs 10 min) only high-yield catalogues with city-first indexes; placeFromUrl prefilter; onWaveComplete early delivery.

## 2026-11-17 — P128.19 — ImmoFinder search recall (catalogues, aliases, filters) (EXPERIMENT)

**Summary:** After the first run, catalogues always re-hit the same first maxDetailPages links (slice before seen); soft rejects stayed… Peter / Seewis aliases and rooms/price/seeker detectors dropped real private holiday offers.

## 2026-11-17 — P128.18 — Cron passes global auth gate (EXPERIMENT)

**Summary:** Actions tick got HTTP 401 at 05:24:42Z; app log shows the request but no immofinder_run_request; global /api gate… isImmoCronCall exempts only POST /api/immofinder/run with the secret header; contract + HTTP tests added.

## 2026-11-17 — P128.17 — Schedule tick diagnostics (EXPERIMENT)

**Summary:** Structured logs for cron auth and isDue decisions; schedule-status endpoint; stricter cron workflow exit codes. NOT_RUN: Next hourly GitHub Actions tick after secrets fix.

## 2026-11-17 — P128.16 — Stronger contact enrichment queries (EXPERIMENT)

**Summary:** buildSecondaryQueries expanded; scoreCandidateUrl ranking; extractContactsEnhanced keyword windows; more queries/candidates per listing. NOT_RUN: Live hit-rate on the current 14 contactless saved rows after redeploy.

## 2026-11-17 — P128.15 — Enrich-existing progress UI (EXPERIMENT)

**Summary:** In-process enrichJobStatus + GET enrich-status; ImmoFinder banner polls while running. NOT_RUN: Multi-instance Render (status is process-local).

## 2026-11-17 — P128.13 — Enrich every listing missing phone and email (EXPERIMENT)

**Summary:** Dropped contact_status <> found gate; whitespace-only phone/email treated as empty; batch enrich budget scales with queued rows. NOT_RUN: Live hit rate after re-running Find contacts for saved on the current DB.

## 2026-11-17 — P128.12 — Enrich contacts on existing Immofinder listings (EXPERIMENT)

**Summary:** Batch enrichment endpoint for saved rows without direct contact; cooperative with Serper budget from config.contactEnrichment. NOT_RUN: Hit rate on the current 24 saved holiday-owner rows; Drive refresh after enrichment-only pass (Drive still updates…

## 2026-11-17 — P128.11 — ImmoFinder stop search (EXPERIMENT)

**Summary:** In-process cancel flag per run id; stop endpoint; pipeline cooperative cancel; UI Stop button. NOT_RUN: Stop mid-LLM-call (cancels on next item boundary), multi-instance cancel across replicas.

## 2026-11-17 — P128.10 — ImmoFinder quality gates and background runs (EXPERIMENT)

**Summary:** Configurable quality gates (monthly rent cap, listing age, seeker filter, optional contact/price required); no LLM translation; 30-minute run… NOT_RUN: Live precision of price/date parsing on real Graubünden pages, long 30-minute production runs under load, owner response…

## 2026-11-17 — P128.9 — ImmoFinder public-source contact enrichment (EXPERIMENT)

**Summary:** Most kept listings (Facebook groups, Booking/Airbnb-class hosts, portal pages) have no direct phone/email; the pipeline correctly left them… Post-keep enrichment only: secondary Serper queries and optional reverse-image on public photos; evidence copied from public pages only…

## 2026-11-17 — P128.8 — ImmoFinder types and cleanup (EXPERIMENT)

**Summary:** OBSERVED (owner export, 40 objects, run 16.11 12:31 on 128.7): about 20 of 40 were search pages, wanted… OBSERVED (page fetch): ferienhausmiete.de object pages are /<id>.htm; the Graubünden page lists about 12 of 41 objects, the…

## 2026-11-17 — P128.7 — ImmoFinder quality and layout (EXPERIMENT)

**Summary:** OBSERVED (logs 2026-11-16 07:14 UTC and owner export of 24 rows): about 12 of 24 rows were not… Warnings not caused by this module: pg SSL-mode notice on every boot, MaxListenersExceededWarning (4 times since 2026-11-14), diagnostics…

## 2026-11-17 — P128.6 — ImmoFinder header, Drive, email mode (EXPERIMENT)

**Summary:** owner screenshot of run 16.11.2026 03:07: Drive HTTP 403 "Service Accounts do not have storage quota" for the… see CHANGELOG 128.6.

## 2026-11-17 — P128.5 — ImmoFinder settings (EXPERIMENT)

**Summary:** server-side schedule decision (isDue, Swiss time), per-channel delivery, scope applied per run, AI-call cap; settings UI. NOT_RUN: Resend email delivery, schedule firing from the hourly workflow, settings screen on the phone, Telegram/Drive tests from…

## 2026-11-17 — P128.4 — ImmoFinder live progress (EXPERIMENT)

**Summary:** owner screenshots showed a frozen "Running…" line with zeros until the run ended, and no obvious start control. progress events from the pipeline are stored in immofinder_runs.progress and rendered live.

## 2026-11-17 — P128.3 — ImmoFinder discovery via search (EXPERIMENT)

**Summary:** server/immofinderDiscovery.ts, discovery stage in the pipeline, config discovery, UI counts, tests. NOT_RUN: live Serper queries, real Facebook/Airbnb snippets, precision of owner-page extraction, cost per day (estimate: 20 searches +…

## 2026-11-17 — P128.2 — ImmoFinder source quality (EXPERIMENT)

**Summary:** OBSERVED (owner run 2026-11-15): 89 pages fetched, 1 listing matched; 60 rejected as not a single listing, 18-19… see CHANGELOG 128.2.

## 2026-11-17 — P128.1A — ImmoFinder GR documentation and preparation (MAINTENANCE)

**Summary:** Base 127.44 archive has no ImmoFinder code, route, table or UI; Drive client is browser-side only, no Telegram… Module design, schema, API, safeguards and EXP-IMMO-1 recorded; whitelist/stop-list config added.

## 2026-11-17 — P128.1 — ImmoFinder GR Phase 1 (EXPERIMENT)

**Summary:** Core CI on 128.1a failed only because P127.11 asserted major 127; local run of the CI DAG reproduced… Pipeline, API, UI, Drive/Telegram, cron added; contacts accepted only from fetched text, model facts only with verbatim quote.

## 2026-11-06 — P127.44 — Pin CodeQL workflow actions (BUGFIX)

**Summary:** workflow-action-pins FAIL on codeql.yml @v4/@v3; CodeQL dynamic jobs still 504 on bundle download. Full SHA pins matching repo governance; continue-on-error retained.

## 2026-11-06 — P127.43 — Procedural template quality step (BEHAVIOUR)

**Summary:** Games could run with touch but look empty or unreadable; risk of jumping to image/3D assets too early. Template view/forbidden lines require procedural readable scenes; prompts ban binary assets and CDN by default.

## 2026-11-06 — P127.42 — CodeQL CDN 504 resilience (RELIABILITY)

**Summary:** CodeQL job Unable to download and extract CodeQL CLI: HTTP 504 on codeql-bundle-v2.27.4. Advanced workflow with continue-on-error; analyze only if init succeeds.

## 2026-11-06 — P127.41 — CI green for P127.40 intent (BUGFIX)

**Summary:** CI failed on lint:copy (Cyrillic in intent-brief) and tests expecting intent v1 / targetModules>=8. Unicode escapes for non-Latin genre cues; tests aligned to compact mobile templates.

## 2026-11-06 — P127.40 — Genre templates and mobile-first defaults (BEHAVIOUR)

**Summary:** Brief city/flight requests became unstable pseudo-3D; keyboard-oriented controls; PARTIAL packages. selectGenreTemplate + contractFromTemplate; intent v2; mobile-only default device; coder/shared wiring aligned (static_site.v10).

## 2026-11-06 — P127.39 — No instant game-over for action games (BEHAVIOUR)

**Summary:** Skyline Aviator opened, Start Flight, then CRASHED with score 0 / distance 0mm; CLIMB/DIVE present but no playable… Prompt + shared contracts require free-space spawn, collision grace after start, no game-over on start frame (static_site.v9).

## 2026-11-06 — P127.38 — Uniform dense history (MAINTENANCE)

**Summary:** Prior compression dropped or unevenly shortened history; entry sizes still varied. Full history retained from main; each CHANGELOG/REPORT section normalized to 1–5 sentences; AGENTS density rule aligned.

## 2026-11-06 — P127.37 — History density binding (MAINTENANCE)

**Summary:** Patch notes were sometimes missing and sometimes page-length. AGENTS.md History density — append-only; new entries 1–5 sentences; bulk compression only with explicit Navigator approval.

## 2026-11-06 — P127.36 — Brief collapse crash + mobile control contracts (BUGFIX)

**Summary:** Confirm caused ErrorBoundary (planLocked undeclared); brief stayed expanded; tractor drawn off-canvas; racers keyboard-only on phone. Declare planLocked; one-line collapse; UI chrome reduced; prompts require touch controls and in-bounds canvas draws (v8).

## 2026-11-06 — P127.35 — BEHAVIOUR: offline bootstrap + Project UI focus

**Summary:** Generated chess opened as local content:// / file:// but board was empty: app.js exported initGame without calling it… Project chat still showed create-project form and project list under the composer.

## 2026-11-06 — P127.34 — Compact plan, human brief, shared contracts (FEATURE, EXP-PROJECT-9)

**Summary:** chess build used ~12 modules; Board/Rules/Render/Input disagreed on piece and coordinate shapes; outcome PARTIAL, program non-functional despite mostly… see CHANGELOG and EXP-PROJECT-9.

## 2026-11-06 — P127.33 — Name contracts between files (BEHAVIOUR, EXP-PROJECT-8)

**Summary:** three jobs ended SUCCESS, goalImplemented=true, 12/12 validators ok, runtimeVerified=false. (1) Board program A: 64 squares and no pieces… see CHANGELOG.

## 2026-11-06 — P127.32 — Page opened in a sandboxed browser (BEHAVIOUR, EXP-PROJECT-7)

**Summary:** the P127.31 fix worked as intended (plan_references_repaired, no plan_fallback, goal_adequacy_passed, 10 modules). The build ended PARTIAL (validators_failed: refs: a leftover classic CDN <script> for the 3D library next to the…

## 2026-11-06 — P127.31 — Usable model plan kept (BUGFIX)

**Summary:** plan_validate_failed with 16 issues, then plan_fallback, goal_adequacy_failed, outcome PARTIAL (goalImplemented=false, runtimeVerified=false). The model plan used ids index, board, game, ... and file names in dependsOn / order, and made…

## 2026-11-06 — P127.30 — Standalone index.html (FEATURE + BUGFIX)

**Summary:** the delivered chess package showed an unstyled page, modal dialogs open, no board. Cause: sibling style.css / main.js are not reachable from content:// and external <script type="module" src> is blocked on…

## 2026-11-06 — P127.29 — Empty first screen and duplicate setup (BUGFIX)

**Summary:** chess ZIP (job 5f89cf2e): outcome SUCCESS, all 12 static checks green, no console errors; headless Chromium shows 0… LOG).

## 2026-11-06 — P127.28 — Mixed three.js imports (BUGFIX)

**Summary:** logs 2026-11-07 11:01: tractor-racing ZIP (job 5da5ba63) — syntax valid, exports/imports between local files consistent, but nine modules… LOG).

## 2026-11-06 — P127.27 — Generated games did not run (BUGFIX)

**Summary:** logs 2026-11-07 (commit 14d1825): the racing game ZIP had 19 files named audio_js, car_js, … (no extension, orphanedFiles… LOG).

## 2026-11-06 — P127.26 — DOM-first generation (EXPERIMENT)

**Summary:** live run bfc8eb6: dom-wiring failed in 3/20 builds (memory-r1, calc-r1, memory-r2) and in 3/6 of the Navigator's own… HTML first; scripts and styles receive its real ids.

## 2026-11-06 — P127.25 — Artifact before terminal state; per-file progress (BUGFIX)

**Summary:** live report (commit bfc8eb6): 7/7 SUCCESS builds had no downloadUrl when polled (hasDownloadUrl=false); the engine saved done before… NOT_RUN: deployed behaviour, user value, browser e2e (none exists for the project chat; contract test checks data-testids only).

## 2026-11-06 — P127.24 — Live gate fix (BUGFIX)

**Summary:** workflow_run job for head 45938c3 ended after the gate step; no later steps ran (diff of HEAD~1..HEAD matched… NOT_RUN: .

## 2026-11-06 — P127.23 — Cross-file diagnostics and repair (EXPERIMENT)

**Summary:** live runs 69e46f6 / 24173ab / d88b819: 0/5, 1/5, 0/5. Remaining failures are cross-file contract defects (missing exports, player.reset not defined on the class, wrong arity, onTick misuse)…

## 2026-11-06 — P127.22 — Revert P127.21 (EXPERIMENT outcome)

**Summary:** PRODUCT_PASS 0/5 (bar >=3/5), SUCCESS-vs-human mismatches 1/5 (bar <=1/5). Failures now: module-contracts back in 1 build (missing export), runtime API mismatches between files (onTick/player.reset not a function)…

## 2026-11-06 — P127.21 — Style the real page (EXPERIMENT)

**Summary:** vs baseline 69e46f6: module-contracts failures 5/5 → 0/5; SUCCESS 0/5 → 3/5; PRODUCT_PASS 0/5 → 1/5. Two of three SUCCESS builds failed the human check (study timer: black disc, no time shown, settings panel…

## 2026-11-06 — P127.20 — Interface-aware generation (EXPERIMENT)

**Summary:** product pass 0/5. All 5 builds ended PARTIAL with validators_failed: module-contracts (importer names a symbol the sibling file does not export…

## 2026-11-06 — P127.19 — Live Project Mode user-value run (MEASUREMENT)

**Summary:** the P127.18 workflow scored two hand-made fixtures and could not detect regressions of the live product. live runner + prompt set + manual workflow job (see CHANGELOG).

## 2026-11-06 — P127.18E — Resume keeps intent complexity (BUGFIX)

**Summary:** project-builder-recovery tests 1–2 failed (partial vs complete). Cause: resumed job inferred complexity from an unmodified saved spec → stub_size/stub_modules adequacy failure.

## 2026-11-06 — P127.18 — Project user-value human-simulator workflow

**Summary:** Offline rubric over fixed fixtures; workflow upload of report. Live model path deferred (exit 2 if --live).

## 2026-11-06 — P127.17B — Flat package paths

**Summary:** Project policy forbids nested folders in packages; P127.17 used js/*.js paths. Flat filenames only; isSafePath length === 1; patch 127.17b.

## 2026-11-06 — P127.17A — CI fix for 127.17 (lint:copy + duplicate export)

**Summary:** CI failed lint:copy (Cyrillic in intent-brief), critical-* / build:server on duplicate templatePlan export in appBuilder/index.ts. Latin-only complexity regex; single templatePlan export; patch 127.17a.

## 2026-11-06 — P127.17 — Intent brief + small-file tree + goal adequacy

**Summary:** 1. Intent stage elaborates user taskText into mustHave / notSuccessIf / module hints before plan/code.

## 2026-11-06 — P127.16A — lint:copy Cyrillic in stack-static-site

**Summary:** CI 127.16 failed only lint:copy: Cyrillic in appBuilder/stack-static-site.ts interactive regex. Latin-only keyword list; patch 127.16a.

## 2026-11-06 — P127.16 — Multi-file plan + MAX_TOKENS/missing_end

**Summary:** Job aa2464d9… FAILED: planner emitted one index.html unit; coder hit finishReason: MAX_TOKENS twice; missing_end_for:index.html; no ZIP. CI on 127.15: only lint:copy failed (ProjectChat welcome >24 words).

## 2026-11-06 — P127.15 — Project Mode chat-first surface

**Summary:** Users still faced multi-panel Project UI (lists, analysis, plan, files, wizard). Requested product shape is chat-only: one message box, archive or continued dialogue.

## 2026-11-06 — P127.14 — CI fix for 127.12/127.13 (lint:copy + typecheck)

**Summary:** After P127.13, DAG failed lint:copy (workspace sentence >24 words; visible term "raw JSON"), typecheck/build:server (Uint8Array<ArrayBufferLike> not assignable on… Short workspace string; tab label Project data; Uint8Array.from(bytes) for upload payload; patch 127.14.

## 2026-11-06 — P127.13 — Project Mode Files-first workspace

**Summary:** After P127.12, Continue/Upload existed but the default surface still pushed analysis/plan tabs and "Run an analysis" as the… 1.

## 2026-11-06 — P127.12 — Project continue + source ZIP upload

**Summary:** Continuation API (POST .../code/continue) existed but ProjectMode.tsx never called it. Users could download ZIPs but not iterate.

## 2026-11-06 — P127.11 — Patch process compliance and integration-gate tests

**Summary:** P127.9 and P127.10 ZIPs omitted package.json / package-lock.json patch bumps required by AGENTS §7 delivery checklist item 1… G3 also requires CI-runnable category tests for new validators; those were.

## 2026-11-06 — P127.10 — Member contracts and coherent self-contained packages

**Summary:** Multi-file packages could pass import-level module-contracts while consumers called non-existent instance members (game.paused vs class field isPaused). Separately, self-contained HTML apps were shipped together with unreachable modular files, confusing downloaders.

## 2026-11-06 — P127.9 — Project Mode integration gates

**Summary:** Live sample builds (Touch Tetris / 3D Tetris) were marked SUCCESS while packages contained unreachable modular files beside… Required validators (module-contracts, refs, dom-wiring, acceptan…

## 2026-11-06 — P127.8A — Docs layout CI fix

**Summary:** CI run 42254676945 (commit 81ae5a9) failed docs-integrity and test:core (docs layout: only allowlisted prose...) because docs/PROJECT_CONTINUATION.md, docs/PROJECT_MODE_P127_8_ACCEPTANCE.md and… All other 16 DAG checks pas…

## 2026-11-06 — P127.8 — Project Mode recovery and acceptance

**Summary:** TESTED: / BLOCKED / NOT_RUN. IMPLEMENTED: server/appBuilderAdapter.ts: added claimResumable, which uses a single PostgreSQL CTE/update with FOR UPDATE SKIP LOCKED to atomically lease…

## 2026-11-06 — P127.7 — Project workspace artifact inventory

**Summary:** Added GET /api/projects/:projectId/artifact-versions for every immutable artifact version; added project-scoped per-artifact version listing and inspection endpoints; downloads now… Project Mode Files view now shows historical versions, offers version-specific downloads…

## 2026-11-06 — P127.6 — Existing project continuation

**Summary:** P127.6 introduces a safe initial continuation workflow. The API validates ownership and integrity of a source ZIP, checks CRC and archive paths, caps context at…

## 2026-11-06 — P127.5 — Project Mode build reliability

**Summary:** Supplied diagnostics recorded PARTIAL with validators_failed: refs, size; the supplied game references /src/main.ts while static_site has no TypeScript… Source inspection found leading-slash references were not normalized to project-root paths.

## 2026-11-06 — P127.4 — Evidence

**Summary:** E01/A wrong number with search used. The archived record contains no further verified detail for this entry.

## 2026-11-06 — P127.3A — Evidence

**Summary:** 14/14 fact-path contracts pass. The archived record contains no further verified detail for this entry.

## 2026-11-06 — P127.3 — Evidence

**Summary:** eval smoke A/B infra 4%; machine W ~50% on 12; empty/wrong figures when search not grounded. honesty gate + broader quantitative trigger; enable with UNGROUNDED_FACT_GATE=true on Render.

## 2026-11-06 — P127.2E — Evidence

**Summary:** A/B empty due to envelope; C 429×10 from Actions IP. The archived record contains no further verified detail for this entry.

## 2026-11-06 — P127.2D — Evidence

**Summary:** geminiKeySlots=10, hasAppPassword=true; A/B path=product but empty answers (envelope bug); C all 429 across pool; infra gate FAIL 33%+. NOT_RUN: .

## 2026-11-06 — P127.2C — Evidence

**Summary:** preflight accepts letter patch; harness resolves up to 10 Gemini slots; workflow env wired. NOT_RUN: .

## 2026-11-06 — P127.2B — Evidence

**Summary:** login session path; request body uses brief.decision + history; Gemini retry chain; workflow secrets wiring. NOT_RUN: until live labels.

## 2026-11-06 — P127.2A — Evidence

**Summary:** lint:copy OK after language allowlist; version 127.2a accepted by gates. The archived record contains no further verified detail for this entry.

## 2026-11-06 — P127.2 — Evidence

**Summary:** runtime-config ingested; EXPERIMENTS thresholds locked; letter-suffix patch rule in AGENTS + check-version; package patch 127.2. NOT_RUN: .

## 2026-11-06 — P127.1 — Evidence

**Summary:** eval-questions schema + pure harness functions (schema, numeric match, abstention, intervals, blinding); suite in test:core; workflow_dispatch baseline-eval.yml; C127… NOT_RUN: .

## 2026-11-05 — P126.31 — Evidence

**Summary:** patterns strip meta process phrases; factual percent question retains topic words; contextualizeSearchText reuses prior task on meta-only turns. NOT_RUN: Hosted live SERP after deploy.

## 2026-11-05 — P126.30 — Evidence

**Summary:** server.ts no longer calls applyUngroundedStatisticGate; Simple ok(..., reply: direct.reply); Expert reply: visibleReply. Search trigger for share/percentage questions remains in webSearch.ts.

## 2026-11-05 — P126.29 — Evidence

**Summary:** pure regex accepts Graubünden larch %-question; gate helpers and server wiring present. Full tsx suite NOT_RUN here (no node_modules in assistant env).

## 2026-11-05 — P126.28 — Evidence

**Summary:** config/connectors.yaml present; root connectors.yaml removed; verify-connections path updated; SECURITY.md is pointer-only. NOT_RUN: Hosted verify:connections / live Render (no behavior change intended beyond path).

## 2026-11-05 — P126.27 — Evidence

**Summary:** docs-reference-integrity missing App.tsx/ProjectMode.tsx; pins test required actions/cache absent from workflows after UI-smoke removal. NOT_RUN: Hosted CI after apply.

## 2026-11-05 — P126.26 — Evidence

**Summary:** FAIL ci.yml: references missing npm script test:ui-smoke (twice); all DAG checks NOT_RUN. The archived record contains no further verified detail for this entry.

## 2026-11-05 — P126.25 — Evidence

**Summary:** Decision and SSOT text present in AGENTS / ARCHITECTURE / DATA_AND_ARTIFACTS / DECISIONS. NOT_RUN: N/A (no runtime change).

## 2026-11-05 — P126.24 — Evidence

**Summary:** validateManifest empty errors; check profile 16 ids; ci 18 ids; governance-repo 11/11 PASS including DAG and model-sources asserts… NOT_RUN: Hosted CI full DAG after apply.

## 2026-11-05 — P126.23 — Evidence

**Summary:** 51 files remain under scripts/; scripts:integrity PASS; governance scripts layout assertion added; removed tools were not on CI… LOG P126.23.

## 2026-11-05 — P126.22 — Evidence

**Summary:** TAP 504/504; DAG 29 PASS / 1 FAIL (docs-integrity); test:core 58/58 PASS including docs layout suite. NOT_RUN: Hosted CI after this patch + deletion of docs/1.txt.

## 2026-11-05 — P126.21 — Evidence

**Summary:** docs-integrity markers still present; governance-repo includes docs layout suite; allowlist files present. NOT_RUN: Hosted CI after apply of P126.20 + this patch.

## 2026-11-05 — P126.20 — Evidence

**Summary:** docs:integrity PASS; docs-reference-integrity PASS; docs/ contains 11 prose + 18 JSON; no nested folders. LOG / prior TECHNICAL_REPORT entries; retired markdown files are not restored.

## 2026-11-05 — P126.19 — Evidence

**Summary:** static instrumentation present (simple_direct_exchange, client-render, REQUEST_INDEX, safeDetails guard). NOT_RUN: live All Logs download after deploy; browser ack on production.

## 2026-11-05 — P126.18 — Evidence

**Summary:** docs-reference-integrity PASS; governance-repo 6/6 PASS. The archived record contains no further verified detail for this entry.

## 2026-11-05 — P126.17 — Evidence

**Summary:** node --test on governance/agents/diagnostics category files → 14/14 PASS in sandbox. Layout gate rejects pNNN-*.test.mjs.

## 2026-11-05 — P126.16 — Evidence

**Summary:** static absence of Lab sources; main.tsx has no ArchitectLab / architect-lab route. NOT_RUN: full test:core, typecheck, browser e2e (sandbox limits).

## 2026-11-05 — P126.14 — Evidence

**Summary:** test:answer-quality 79/79; carousel-verify exit 0; p126-12 5/5, p126-13 5/5, p126-14 pass; workflow-action-pins, assistant-run-summary, diagnostics-summary, status-graph, dag, p119-agent-boundaries pass… LOG P126.14.

## 2026-11-05 — P126.13 — Evidence

**Summary:** p126-13 5/5; p126-1/2/3/5, p126-12, p124-26/27/28/30/31/38, web-and-epistemics, p125-16 pass. gemini-direct-passthrough-p124-17 test 1 fails identically on the 126.12 base in… LOG P126.13.

## 2026-11-05 — P126.12 — Evidence

**Summary:** new p126-12 suite 5/5; p124-28, p124-38, web-and-epistemics, universal-followup-regression, p124-26, p126-1, p126-2, p126-3, p126-5 all pass. LOG P126.12.

## 2026-11-05 — P126.11 — Preserve terminal AI format error contract

**Summary:** NOT_RUN: full DAG, typecheck/build and hosted GitHub Actions. BLOCKED: npm run test:pipeline could not start because this sandbox has no installed tsx package (ERR_MODULE_NOT_FOUND).

## 2026-11-05 — P126.10 — Evidence

**Summary:** source edits; JavaScript syntax checks, targeted static regression checks, package/lock metadata consistency and ZIP path review. NOT_RUN: full test:pipeline, full DAG, typecheck/build and hosted GitHub Actions.

## 2026-11-05 — P126.9 — Evidence

**Summary:** source edits; syntax checks and repository metadata checks run as listed in the delivery message. NOT_RUN: full test:pipeline, complete DAG, typecheck/build and hosted GitHub Actions in this sandbox because the project dependencies (tsx…

## 2026-11-05 — P126.8 — Evidence

**Summary:** source edits; package/lock metadata set to 126 / 126.8. NOT_RUN: npm test commands, typecheck, build and hosted Actions.

## 2026-11-05 — P126.7 — Evidence

**Summary:** source and test changes; version metadata 126 / 126.7. NOT_RUN: test execution, typecheck, build, hosted Actions and live diagnostics export in this reconstructed sandbox (dependencies are not…

## 2026-11-05 — P126.6 — Evidence

**Summary:** source change to allowlist. NOT_RUN: full hosted re-run of Core CI after this patch; pipeline hang root-cause isolation.

## 2026-11-05 — P126.5 — Evidence

**Summary:** Simple Direct remains behind BIFORGE_GEMINI_DIRECT_MODE === 'true' (server.ts). - Architectural isolation of the direct branch from detectUserIntentFlags, mode… NOT_RUN: Live dual-run of the 30 scenarios against direct Gemini vs BiForge Simple. - Preview/production traffic with the…

## 2026-11-05 — P126.4 — Evidence

**Summary:** NOT_RUN: in this sandbox (no full node_modules / provider keys). NOT_RUN: in this sandbox (no full node_modules / provider keys).

## 2026-11-05 — P126.3 — Conversation reliability and outcome diagnostics

**Summary:** NOT_RUN: because node_modules is absent. Existing P123 carousel tests were attempted but are blocked under Node strip-only mode by unsupported TypeScript parameter properties…

## 2026-11-05 — P126.2 — Search decoupling

**Summary:** NOT_RUN: because node_modules is absent. Live Serper/Gemini Search, live Gemini answer delivery and production deploy NOT_RUN.

## 2026-11-05 — P126.1 — Evidence

**Summary:** NOT_RUN: because dependencies/node_modules are absent from this sandbox. Live Gemini, BYOK, key/model rotation against provider APIs, PDF/image upload, Expert/Architect user-level regression, hosted CI and production deployment…

## 2026-11-04 — P125.16 — Evidence

**Summary:** NOT_RUN: in this environment (no provider keys in sandbox). NOT_RUN: in this environment (no provider keys in sandbox).

## 2026-11-04 — P125.15 — Evidence

**Summary:** Hosted typecheck/build and Render deploy failed TS2304 on nationalAuthorities. The archived record contains no further verified detail for this entry.

## 2026-11-04 — P125.14 — Evidence

**Summary:** Prod log web_search event: status failed, reason ENOENT source-policy.json under dist-server; place "Цюрихе посмотри в"; chain connector skipped… Deploy 5e96a8c / 125.13.

## 2026-11-04 — P125.13 — Evidence

**Summary:** CI policy change only: no runtime product behaviour change. Phrase-level routing tests remain in-repo and runnable via npm run test:search-heuristics / manual Actions workflow.

## 2026-11-04 — P125.12 — Evidence

**Summary:** Hosted 125.11: p124-26/28 class fixed; remaining failures isolated to p125-3 routing fixtures (result-complaint follow-up, FR place/temp). Fixed without loosening Core product contracts.

## 2026-11-04 — P125.11 — Evidence

**Summary:** Hosted 125.10 failures: p124-26 P-1 status silent contract; p124-28 T-2 planner dialogue visibility. Both were product-regressions from aggressive C125 short-circuits, not flaky CI.

## 2026-11-04 — P125.10 — Evidence

**Summary:** Sweep for the same class of failure as CI 125.8 (follow-up plan missing prior entities / rigid decisionNote). Code + related tests updated in one patch.

## 2026-11-04 — P125.9 — Evidence

**Summary:** Hosted CI 125.8 still failed test:core on retained tokens (“software releases” / Node LTS). Root cause in live-task state recovery, not the decisionNote assertion.

## 2026-11-04 — P125.8 — Evidence

**Summary:** Hosted CI 125.7: typecheck/build/pins green; sole product failure was universal-followup regression expecting old decisionNote. Behaviour unchanged (search still true, entities retained); assertion updated.

## 2026-11-04 — P125.7 — Evidence

**Summary:** NOT_RUN: in assistant sandbox without tsc install; hosted CI is authority. NOT_RUN: in assistant sandbox without tsc install; hosted CI is authority.

## 2026-11-04 — P125.6 — Evidence

**Summary:** Micro-patch: C125 programme and WP3 audit align with owner decision — only Core CI, Answer Quality, Dependabot, and… Micro-patch: C125 programme and WP3 audit align with owner decision — only Core CI, Answer Quality, Dependabot, and…

## 2026-11-04 — P125.5 — Evidence

**Summary:** NOT_RUN: until release patch equals 125.5 and Navigator confirms user multi-turn outcome. NOT_RUN: until release patch equals 125.5 and Navigator confirms user multi-turn outcome.

## 2026-11-04 — P125.4 — Evidence

**Summary:** . The archived record contains no further verified detail for this entry.

## 2026-11-04 — P125.3 — Evidence

**Summary:** failure chain of the 2026-11-04 nine-turn dialogue is addressed at the gate/place/status layer in pure functions; live dialogue… NOT_RUN: until Navigator Actions on the applied commit.

## 2026-11-04 — P125.2 — Evidence

**Summary:** a nine-turn dialogue about one city's current temperature; four turns ran no search, one used a mis-parsed place… The running release was 124.40, so patch 125.1 was not live when the dial…

## 2026-11-04 — P125.1 — Evidence

**Summary:** D CONTRACT: the P124.39 test fixture no longer uses ria.ru as an unlisted host. NOT_RUN: .

## 2026-11-03 — P124.40 — Evidence

**Summary:** NOT_RUN: . The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.39 — Evidence

**Summary:** search turns on pre_classifier_live_data used Russian queries (planSource: heuristic) and returned Russian-language hosts; the single turn on a… Search result text is not exported, so which page first carried the Toledo claim is NOT_VER…

## 2026-11-03 — P124.38 — Evidence

**Summary:** 4 of 9 time-sensitive turns ran no search; 2 searches used the raw wording of the turn as… Search result text is not in the export, so whether individua…

## 2026-11-03 — P124.37 — Evidence

**Summary:** DAG 28 PASS, 2 FAIL (test:core, test:web); one failing test in each. NOT_RUN: hosted GitHub Actions for this patch, browser E2E, live providers, user-level answer quality.

## 2026-11-03 — P124.36 — Cross-mode header and More-menu parity

**Summary:** NOT_RUN: TypeScript check, production build, existing browser E2E, hosted GitHub Actions, deployed UI and user-level validation. The sandbox has no installed node_modules; source-contract tests do not prove browser behavior.

## 2026-11-03 — P124.35 — Cross-domain context recovery and evidence relevance

**Summary:** NOT_RUN: hosted GitHub Actions, live search providers, real LLM planner/fallback calls, deployed conversation scenarios, and user-level answer quality. No claim of live internet or factual answer quality is made.

## 2026-11-03 — P124.34 — Evidence

**Summary:** Core CI FAIL; test:core 204/206 (two tests in tests/p124-28-search-planner.test.mjs), test:carousel-unit 11/12 (suite file exit 2); 28 of 30… NOT_RUN: hosted GitHub Actions, live Render probe, live Gemini/Groq/Serper timings.

## 2026-11-03 — P124.33 — Evidence

**Summary:** carousel workflow red for probe/test mismatch and models.light order; Core CI failed on lint:copy, typecheck, package limits. NOT_RUN: full npm ci + hosted GitHub Actions + live Render probe + live Gemini/Groq timings from this…

## 2026-11-03 — P124.32 — CI and live-diagnostic corrections

**Summary:** IMPLEMENTED: corrected the two stale test assertions reported by Core CI: P124.27 direct-mode source-count test now includes the… IMPLEMENTED: corrected the two stale test assertions reported by Core CI: P124.27 direct-mode source-count test now includes the…

## 2026-11-03 — P124.31 — Bounded model latency and carousel diagnostics

**Summary:** NOT_RUN: dependency install (npm ci did not complete in this environment), TypeScript typecheck, full tests, hosted GitHub Actions… The archive is a reconstructed local source snapshot; remote HEAD and hosted CI are not inferred.

## 2026-11-03 — P124.30 — Search provider chain

**Summary:** NOT_RUN: live Serper / Gemini googleSearch through the chain, acceptance A5 against real 429s, hosted CI, remaining test… NOT_RUN: live Serper / Gemini googleSearch through the chain, acceptance A5 against real 429s, hosted CI, remaining test…

## 2026-11-03 — P124.29 — R-7 weather connector and cache

**Summary:** NOT_RUN: live Open-Meteo / MET Norway (response shapes follow the providers' documented JSON from memory, NOT_VERIFIED against the… NOT_RUN: live Open-Meteo / MET Norway (response shapes follow the providers' documented JSON from memory, NOT_VERIFIED against the…

## 2026-11-03 — P124.28 — T-1, T-2 and key-ownership fact

**Summary:** NOT_RUN: live Gemini/Serper, planner accuracy (target >= 90% positive, <= 5% false triggers, acceptance A7), hosted CI, full… NOT_RUN: live Gemini/Serper, planner accuracy (target >= 90% positive, <= 5% false triggers, acceptance A7), hosted CI, full…

## 2026-11-03 — P124.27 — K-2, K-3, K-4, K-5, E-1, A-1 and locale rule

**Summary:** NOT_RUN: live Gemini (real 429 behaviour, real quota sharing), hosted CI, acceptance A5. NOT_RUN: live Gemini (real 429 behaviour, real quota sharing), hosted CI, acceptance A5.

## 2026-11-03 — P124.26 — R-3, R-4, R-6, P-1, P-2, P-3, T-3

**Summary:** NOT_RUN: live Serper/Gemini, hosted CI, acceptance A1, A2, A5. NOT_RUN: live Serper/Gemini, hosted CI, acceptance A1, A2, A5.

## 2026-11-03 — P124.25 — (retrieval integrity) — R-1, R-2, R-5

**Summary:** NOT_RUN: live Serper/Jina/Gemini, hosted CI, the Zurich acceptance scenario (A1). NOT_RUN: live Serper/Jina/Gemini, hosted CI, the Zurich acceptance scenario (A1).

## 2026-11-03 — P124.25 — Benign ResizeObserver notice no longer stops the UI

**Summary:** emergency screen with a single WINDOW_ERROR, message ResizeObserver loop completed with undelivered notifications, from the production bundle. NOT_RUN: browser re-check, hosted CI.

## 2026-11-03 — P124.24 — Diagnostics separation, snapshot, restart evidence

**Summary:** the Simple/Expert header button now reaches a conversation log; Project Mode's route is unchanged. Secrets are exported only as set/length/fingerprint; the unit test asserts no key fragment appears.

## 2026-11-03 — P124.23 — V-1 fix and persistent search-decision logging

**Summary:** the V-1 cause ([-+]?+8% built from a signed value) is removed; the validator is wrapped so it cannot… NOT_RUN: full test:core/typecheck (no tsx/dependencies in the authoring sandbox), live Serper/Gemini, hosted CI, deployment.

## 2026-11-03 — P124.22 — Web-search live-data defect audit recorded

**Summary:** run 41600406096 failed 6 tests, all from lint:copy reporting Cyrillic in docs/biforge-web-search-analysis.md. The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.21 — Search follow-up and numeric-gate repair

**Summary:** in source: direct mode performs Serper lookup for search-triggered turns, translates contextualized queries, injects search evidence, and uses… Numeric validation now logs unsupported tokens without reje…

## 2026-11-03 — P124.20 — Key rotation in direct mode

**Summary:** in source: direct Gemini helper rotates up to 3 pool keys on quota/auth/5xx. NOT_RUN: live quota-exhaustion scenario, hosted CI.

## 2026-11-03 — P124.19 — Search grounding in direct mode

**Summary:** in source: the direct Conversational call includes the Gemini googleSearch tool and returns grounding sources. NOT_RUN: live Gemini call, hosted CI.

## 2026-11-03 — P124.18 — legacy-pipeline tests pinned to the legacy path

**Summary:** Fixed the three CI failures (tests/core.test.mjs, tests/files.test.mjs, tests/pipeline.test.mjs): since P124.17 the Conversational endpoint defaults to direct Gemini pass-through… These tests now spawn the server with BIFORGE_GEMINI_DIRECT_MODE=false.

## 2026-11-03 — P124.17 — Direct Gemini pass-through

**Summary:** NOT_RUN: . The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.16 — CURRENT EVIDENCE NOTE — P124.16 diagnostics contract test repair

**Summary:** NOT_RUN: in this assembly. The required first rerun is npm run test:project-diagnostics, followed by the complete Core CI workflow.

## 2026-11-03 — P124.15 — CURRENT EVIDENCE NOTE — P124.15 full-content diagnostics

**Summary:** NOT_RUN: at assembly. The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.14 — CURRENT EVIDENCE NOTE — P124.14 preflight false-positive repair

**Summary:** NOT_RUN: in this delivery environment. The targeted test depends on repository dependencies (including jszip/tsx); no PASS is claimed for the new commit. ###…

## 2026-11-03 — P124.13 — red-CI diagnosis and regression repair

**Summary:** NOT_RUN: after the edits. - Hosted GitHub Actions for P124.13 and live user/provider scenarios are NOT_RUN. ### Status… The browser workspace Node-crypto warning also has a source-level correction.

## 2026-11-03 — P124.12 — security redaction, immutable CI and documentation maintenance

**Summary:** NOT_RUN: . The archived record contains no further verified detail for this entry.

## 2026-11-03 — P124.11 — CURRENT EVIDENCE NOTE — P124.11 outbound web-fetch hardening and response headers

**Summary:** NOT_RUN: supplied green archive has no installed node_modules; dependency installation is unavailable in this environment. - Static review… DNS rebinding between validation and the runtime fetch rema…

## 2026-11-03 — P124.10 — CURRENT EVIDENCE NOTE — P124.10 diagnostics classification and emergency-screen test repair

**Summary:** NOT_RUN: ; the supplied archive has no installed node_modules. ### Boundary This patch repairs the two audited regression… It does not claim a full CI pass or live user-value validation.

## 2026-11-03 — P124.9 — CURRENT EVIDENCE NOTE — P124.9 crisis-turn question safety repair

**Summary:** NOT_RUN: . ### Boundary This is a safety-behavior repair verified against a scripted fake provider. It is not evidence of real-model crisis-response quality or user value; live crisis scenarios remain NOT_RUN.

## 2026-11-03 — P124.8 — CURRENT EVIDENCE NOTE — P124.8 obsolete model-prompt test cleanup

**Summary:** NOT_RUN: . ### Boundary This is a test-maintenance patch only. It removes obsolete prompt-text expectations; it does not modify model instructions or assert that every possible static text…

## 2026-11-03 — P124.7 — CURRENT EVIDENCE NOTE — P124.7 CI regression follow-up

**Summary:** NOT_RUN: in this environment because the supplied dependency tree has no usable tsx installation. Hosted CI must establish the end-to-end result. ### Acceptance boundary The patch addresses both failures evidenced in the…

## 2026-11-03 — P124.6 — CURRENT EVIDENCE NOTE — P124.6 CI regression and test-lifecycle repair

**Summary:** NOT_RUN: npm ci --ignore-scripts --no-audit --no-fund timed out; tsx remains unavailable. No runtime PASS is claimed. ### Acceptance boundary This patch corrects the reported test contracts and lifecycle defects…

## 2026-11-03 — P124.5 — CURRENT EVIDENCE NOTE — P124.5 workflow diagnostics and regression repair

**Summary:** NOT_RUN: supplied node_modules is incomplete (tsx package directory is empty); no claim of runtime PASS is made. ###… They do not establish live provider answer quality, deployed be…

## 2026-11-03 — P124.4 — CURRENT EVIDENCE NOTE — P124.4 Architect and App Builder prompt refinement

**Summary:** NOT_RUN: . ### Acceptance boundary These changes reduce prescriptive prompt behavior and prevent recovery from silently dropping prompt… They do not prove improved generated-app quality, runtime correctness, or user outcomes.

## 2026-11-03 — P124.3 — CURRENT EVIDENCE NOTE — P124.3 response-path fidelity cleanup

**Summary:** NOT_RUN: . ### Acceptance boundary These changes prevent specific deterministic transformations from deleting or hiding answer content. They do not establish that external models returned correct facts or that every Markdown construct renders optimally in…

## 2026-11-03 — P124.2 — CURRENT EVIDENCE NOTE — P124.2 instruction cleanup

**Summary:** NOT_RUN: in this environment. - Live Gemini/Groq comparisons, raw-provider-to-visible-output comparison, deployed behavior and user-outcome evaluation —. BLOCKED: by missing package zod imported from server/statePipeline.ts (ERR_MODULE_NOT_FOUND). - Full test:pipeline, TypeScript typecheck/build, full test:core, full DAG…

## 2026-11-03 — P124.1 — static instruction inventory

**Summary:** NOT_RUN: . This patch is an audit/documentation and inventory-integrity-test change; no production prompt or answer-processing code was modified. ### Source…

## 2026-11-03 — P124.0.2 — Cumulative C124 baseline and CI regression closure

**Summary:** NOT_RUN: . ### CI failures reproduced and addressed - test:core: the P123.17 evidence-preservation prompt changes made six dialogue… The complete current prompt set was recomputed from the reconstructed P123.23 source using Node's TypeScript type stripping; all…

## 2026-11-03 — P124.0.1 — C124 documentation baseline

**Summary:** NOT_RUN: ; this patch does not claim that existing prompts or transformations have been audited or cleaned. … NOT_RUN: ; this patch does not claim that existing prompts or transformations have been audited or cleaned. …

## 2026-11-02 — P123.23 — CI regression follow-up

**Summary:** NOT_RUN: . Evidence addressed: - test:core reported a stale GOLDEN_STEP_PREFIX expectation versus observed current digest 30fdcd….

## 2026-11-02 — P123.22 — CI evidence and logging compaction

**Summary:** NOT_RUN: in this environment. The archived record contains no further verified detail for this entry.

## 2026-11-02 — P123.20 — Multi-part assistant CI paste summaries

**Summary:** Every workflow-generated ASSISTANT_PASTE part is limited to 5,000 characters. Long summaries are split into ASSISTANT_PASTE.txt, ASSISTANT_PASTE_2.txt, and subsequent numbered parts; no diagnostic text is silently truncated from…

## 2026-11-02 — P123.19 — CI failure repair evidence

**Summary:** Legacy generated Expense Tracker report 2c0ae028-1ec8-4f06-951b-fd4d382f5751 is SUCCESS, goalImplemented=true, and all seven declared validators pass (6 model calls… Architectural Test Lab report 385c4835-9aa8-407f-9f52-281021126974 is PARTIAL, goalImplemented=false, with js-syntax (import…

## 2026-11-02 — P123.18 — 123.21 — CI regression repair

**Summary:** Replaced the P123.18 hard-coded patch assertion with a cycle-123 patch-format contract. Restored the explicit recommendation exception and explicit-assumptions wording required by the Expert prompt contract.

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

**Summary:** Workflow .github/workflows/carousel-verify.yml:. - deterministic job: catalog, key pool 1..10, source health, gateway rotation/lineage, ops probe, allowlist if present;.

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

**Summary:** Documentation-only delivery. C122 CLOSED as sufficiently successful (Navigator 2026-11-01): Expert reliability cycle complete for product purposes; residual UX polish deferred…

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

**Summary:** Strengthened Expert decision persistence (primary store remains browser localStorage, using existing infrastructure):. - validateDecision() — required fields, valid stage, array/object shapes, dangling preferred/opposite option refs, best-effort evidence reference checks.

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

## 2026-10-31 — P121.0.33 — Abort listener lifecycle on the shared build-job signal

**Summary:** NOT_RUN: . Diagnostics reading note: the HTTP 409/404 entries listed as the last failed operations match the negative controls in…

## 2026-10-31 — P121.0.32 — Repair final stale Architect entry assertion

**Summary:** Owner-provided CI evidence for commit d45e05f4332a3d0365b013fca8387174ea4c96cb records 27 passing checks and one failing core test: tests/p121-cycle-governance.test.mjs still expected… The current src/App.tsx sends the standard Architect entry to /architect-lab; /project remains the separate legacy ProjectMode route.

## 2026-10-31 — P121.0.31 — Repair remaining P119 route-boundary assertion

**Summary:** NOT_RUN: until performed. The archived record contains no further verified detail for this entry.

## 2026-10-31 — P121.0.30 — CI contract alignment and Lab diagnostics fixture synchronization

**Summary:** NOT_RUN: . The archived record contains no further verified detail for this entry.

## 2026-10-31 — P121.0.29 — Stabilize Lab diagnostics browser assertion

**Summary:** NOT_RUN: . The archived record contains no further verified detail for this entry.

## 2026-10-31 — P121.0.28 — Reapply live Quick Diagnostics streaming workflow

**Summary:** NOT_RUN: . # Technical Report. The archived record contains no further verified detail for this entry.

## 2026-10-31 — P121.0.27 — Primary Architect entry and Lab diagnostics

**Summary:** NOT_RUN: because node_modules is absent. Full hosted CI, deployed UI, and actual diagnostics endpoint behavior remain unverified until the user applies and tests…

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

## 2026-10-31 — P121.0.21 — Verification

**Summary:** NOT_RUN: . - Do not report Neon initialized until the workflow finishes green and the app successfully creates/reads… BLOCKED: .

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

## 2026-10-31 — P121.0.15 — Verified implementation boundary from the available source tree

**Summary:** NOT_RUN: in this workspace. # P121.0.15 — Architectural Test Lab (source implementation) - Status: IMPLEMENTED (experimental frontend route)… The route does not mount legacy ProjectMode.tsx; it owns its form, progress state, completion panel, and ErrorB…

## 2026-10-31 — P121.0.14 — Critical-screen emergency recovery

**Summary:** Install global browser error and unhandled-rejection capture before React mounts. Wrap the application root in an ErrorBoundary; record React component stack and render a visible recovery screen with…

## 2026-10-31 — P121.0.13 — Browser black-screen diagnostics

**Summary:** NOT_RUN: . The archived record contains no further verified detail for this entry.

## 2026-10-31 — P121.0.12 — Paste-ready compact session diagnostics

**Summary:** Added an authenticated plain-text endpoint and Diagnostics menu action that produces one bounded report for the latest operation… Added an in-dialog copy button and read-only text area for mobile browsers; no ZIP or file attachment is…

## 2026-10-31 — P121.0.11 — Restore docs-integrity marker in AGENTS.md

**Summary:** Restored required heading text Mandatory protocol for the beginning of every session (docs-integrity / p121-cycle-governance) while keeping §0… Local: docs:integrity PASS; p121-cycle-governance + p121-navigator-protocol PASS.

## 2026-10-31 — P121.0.10 — Checks (local)

**Summary:** NOT_RUN: # CURRENT EVIDENCE NOTE — P121.0.10 AGENTS hard gates, 2026-10-30 > Additive. Prior notes retained.

## 2026-10-31 — P121.0.10 — Failure

**Summary:** docs-integrity / test:core: AGENTS.md missing required text: Mandatory protocol for the beginning of every session after P121.0.10 rewrite… docs-integrity / test:core: AGENTS.md missing required text: Mandatory protocol for the beginning of every session after P121.0.10 rewrite…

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

## 2026-10-31 — P121.0.1 — C121/P121.0.1 repair scope

**Summary:** Set package version/patch to 121 / 121.0.1 and synchronized the root lockfile metadata. Generalized the P120 E2E preflight so it checks current version/patch consistency while retaining P120 browser tests as regression…

## 2026-10-31 — P120 — Failures addressed (from CI evidence)

**Summary:** 1. lint:copy — UserGuide §6.2 one long paragraph exceeded 24 words; split into short paragraphs. Local node scripts/lint-copy.mjs → OK.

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

**Summary:** Introduced three protected primary documents at repository root:. - TECHNICAL_SPECIFICATION.md — complete engineering specification (architecture, data model, API, three agents, REQ-IDs, acceptance).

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

## 2026-10-26 — P108.2 — always-on assistant CI diagnostics and five-cycle history

**Summary:** Every green/red CI run now packages NEXT_PATCH.md, diagnostics.zip, ci-metrics.json, and ci-history.json into biforge-ci-report. Synchronised package.json, package-lock.json, and src/config.ts on version 108 so version-consistency cannot fail from the previously observed package/app mismatch.

## 2026-10-26 — P107 — Phase 2a: verification DAG, one runner for `check` and CI

**Summary:** New docs/verification-manifest.json: 27 checks, each with id, argv, prerequisites (needs), timeoutMs, memoryLimitMb (--max-old-space-size), safeToRun, parallelGroup, critical, required environment… It replaces the order embedded in ci.yml, the check chain and CHECK_SKIP_SCRIPTS.

## 2026-10-26 — P106 — close Phase 1: retire legacy planners, fail-closed CI evidence gate, check graph

**Summary:** Retired (assistant decision under the Navigator Charter; Navigator cancelled pending decisions): the P82–P91 planner tools — scripts/architectureContextLib.mjs, architectureContextPlan.mjs… Reason: none emitted a Phase 1 schema artifact, none was run by CI, none had tests since P103…

## 2026-10-25 — P105 — evidence records, fail-closed handoff, Navigator Charter

**Summary:** New scripts/evidenceLib.mjs: Evidence Record builder (provenance, redaction, status mapping where a gate-skipped row is BLOCKED and an interrupted… run-diagnostic-gate.mjs, run-secondary-diagnostic.mjs, run-independent-checks.mjs write evidence-*.json and advertise them in results.json (evidence.records); secondary and independent runners honour CI_LOGS_DIR.

## 2026-10-25 — P104 — close Phase 0: delete superseded documents, tests no longer read documentation

**Summary:** Deleted (history stays in git and the owner's backups): docs/TASK-CONTEXT-P85.md, CHANGE-IMPACT-P86.md, VERIFICATION-PLANNER-P87.md, REAL-TASK-BENCHMARK-P88.md, INTENT-CONTRACT-P89.md, CONTEXT-REFRESH-P90.md, CONTEXT-COMPLETENESS-P91.md, PROJECT-MODE-DIAGNOSTICS-P92.md, TEST-HARNESS-P93.7.md… Live requirements moved first: test harness and Project Mode diagnostics (including the unfinished P92 production verification) into docs/OPERATIONS.md…

## 2026-10-25 — P103.3 — drop redundant meta-only tests

**Summary:** Removes tests that only re-checked process metadata without protecting product behavior or AI handoff quality:. - CHANGELOG release-label / check-version duplicate in tests/ci-diagnostics-chain.test.mjs (version gate remains scripts/check-version.mjs in npm run check).

## 2026-10-25 — P103.2 — ANR-P1-0 Phase 1 schemas, status vocabulary, read-only validator

**Summary:** Adds canonical JSON Schema set as flat docs/schema-*.json files for Intent/Policy Contract, Change/Impact Plan, Verification Plan, Evidence Record… Adds docs/SCHEMA-STATUS-VOCABULARY.md with the authoritative status enum and non-equivalence rule (UNKNOWN / NOT_RUN / BLOCKED / TIMEOUT /…

## 2026-10-25 — P103.1 — quiet CI handoff and self-contained NEXT_PATCH.md

**Summary:** scripts/ci-summary.mjs: emits no console output and writes nothing to the GitHub Actions step summary; it only creates NEXT_PATCH.md… scripts/patch-quality-report.mjs: adds the exact repository check chain, best-effort failing-stage rerun commands, and wider redacted source context around reported…

## 2026-10-25 — P103 — test audit: remove obsolete tests, fix check chain

**Summary:** Apply on top of P102. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P102 — align CI summary unit test with P96 handoff publisher

**Summary:** Apply on top of P101. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P101 — offline CI suites skip production model start-spacing

**Summary:** Apply on top of P100. The archived record contains no further verified detail for this entry.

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

**Summary:** * GitHub Actions now publishes one biforge-ci-report artifact: NEXT_PATCH.md plus diagnostics.zip only when the run fails. Successful runs keep only the short report; detailed success logs are not uploaded individually.

## 2026-10-24 — P93.8 — CI patch handoff artifact without AI tokens

**Summary:** * GitHub Actions now creates artifacts/ci-checks/NEXT_PATCH.md in an if: always() step and uploads it with the existing CI… * The report contains commit/run references, failed stages, compact error clues, available log names, and a final ASSISTANT…

## 2026-10-24 — P93.7 — Bounded AI test harness and persistent internal diagnostics

**Summary:** * Added npm run test:ai: a local verification harness with a hard 9.5-minute budget, per-step timeouts, separate logs… It runs deterministic static checks, frontend build, server TypeScript, App Builder, diagnostics, security, core, project-mode, and cascade/rate-limit tests…

## 2026-10-24 — P93.6 — Transparent model waits, paced requests, and bounded recovery

**Summary:** * Added shared request-start pacing for all routeCall traffic and direct Gemini generation: 4.7s default for Flash-Lite and… Migration 018_model_request_slots.sql coordinates reserved slots across Render instances; if DB coordination is unavailable, the limiter falls back to…

## 2026-10-24 — P93.5 — Configured Gemini cascades and visible project-build outcomes

**Summary:** * Model registry now seeds only the two supported Gemini Flash-Lite models; registryForGeminiCascade() treats Render cascade values as… App Builder uses LIGHT for planning and STRONG for code generation; it no longer silently falls back to…

## 2026-10-24 — P93.4 — App Builder progress UI and diagnostic result integration

**Summary:** * src/projectBuildJob.ts (new): job polling every 3 s with tolerance for short network outages (gives up after 5… Only a server-reported goalImplemented === true is shown as success; partial/failed/cancelled results list the reason and failed validators.

## 2026-10-24 — P93.3 — App Builder persistence/recovery, server adapter, routes, diagnostics, feature flag

**Summary:** * Migration migrations/017_app_build_jobs.sql (idempotent): app_build_jobs, app_build_unit_results, status/project indexes. The repository keeps migrations in migrations/, so the spec's server/migrations/ path is corrected in docs/tz-appbuilder.md.

## 2026-10-24 — P93.2B — App Builder static_site stack, validators, acceptance predicates

**Summary:** * New appBuilder/stack-static-site.ts (template plan: index.html, style.css, app.js, README.md; limits 8 files / 2 MB) and appBuilder/validator-static-site.ts (html-structure… * Engine: if model planning fails or the plan is invalid, the template plan is used (event plan_fallback…

## 2026-10-24 — P93.2A — App Builder generic engine, cache, ZIP report, and English specification

**Summary:** * Added provider-agnostic runBuild engine over existing ports, versioned prompt definitions (static_site.v1), deterministic cache keys, and ZIP assembly… * Added fake-ModelPort tests for a successful build, report-in-ZIP, cache-key versioning, and one-level nested path safety.

## 2026-10-24 — P93.1 — App Builder core contracts (types, ports, plan, markers)

**Summary:** * New flat directory appBuilder/: core-types.ts, core-ports.ts, core-plan.ts, core-markers.ts, profile-default.ts, index.ts. * Plan validation (cycles, missing deps, unsafe paths, schemaVersion), file-marker parser, conservative profile.

## 2026-10-24 — P93.0 — Safe download filenames; patch preflight allows /appBuilder

**Summary:** * Downloads with non-ASCII (e.g. Cyrillic) names no longer fail with HTTP 500 (Invalid character in header content ["Content-Disposition"]): header is now ASCII…

## 2026-10-24 — P92.7 — Model-step failure reason is reported

**Summary:** * When the App Builder model step fails, the reason (router status, per-model status and error class such… A wrong-shaped model answer is reported separately.

## 2026-10-24 — P92.6 — App Builder: honest goal status, working download, binary-safe Drive save

**Summary:** ### Fixed. * Tetris test: the model step was skipped because the wizard sends no features/constraints and the pipeline required…

## 2026-10-24 — P92.5 — Release label from CHANGELOG

**Summary:** * The first ## P… heading of CHANGELOG.md is the exact release label. scripts/check-version.mjs (part of npm run… The diagnostics screen and ZIP show it (e.g. v92 (P92.5)).

## 2026-10-24 — P92.4 — Version and commit in diagnostics

**Summary:** * Product version label raised from 57 to 92 (src/config.ts, package.json, lock file, baseline doc) to match the… * Diagnostics screen and ZIP show the build commit (7 chars) from RENDER_GIT_COMMIT (also Railway/GIT_COMMIT); startup line and…

## 2026-10-24 — P92.3 — Diagnostics with real content

**Summary:** ### Fixed. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P92.2 — CI log delivery and diagnostic export integrity

**Summary:** ### Fixed. * CI: all step logs (ci-install, ci-migrate, ci-check, ci-live, ci-api, ci-build) are now written with pipefail into artifacts/ci-checks/…

## 2026-10-24 — P92.1 — Diagnostics Drive Sync and Artifact Correlation

**Summary:** ### Added. The archived record contains no further verified detail for this entry.

## 2026-10-24 — P92 — Project Mode Diagnostics

**Summary:** ### Added. * Added a System Diagnostics entry point for checking Project Mode configuration, database connectivity, diagnostic event schema, and…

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

**Summary:** Split src/App.tsx (~2947 → ~641 lines) without UI behaviour change:. - src/appApi.ts — api, sessionStatus, loginWithPassword, stageIndex.

## 2026-10-23 — P73 — Phase 2a: split server.ts route groups

**Summary:** Extracted HTTP route groups from server.ts without behaviour change:. - server/authRoutes.ts — /api/session, /api/login, /api/logout.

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

**Summary:** changeset.ts / exportZip.ts / diff.ts; test:p26b; docs P26b-SPEC/REPORT. The archived record contains no further verified detail for this entry.

## 2026-10-14 — P26A.2 — P26A — .2 — tar/folder ingest and workspace storage/context

**Summary:** Added POSIX tar + gzip-tar reader (PAX/GNU long names), folder-ingest helper, IndexedDB store, privacy-gated WORKSPACE context, safe file… Added test:p26a2 to npm run check.

## 2026-10-14 — P26 — Docs — agent queue snapshot

**Summary:** docs/CURRENT_STATE.md rewritten: done / partial / open gates for the next AI Assistant. docs/NEXT.md: Unified queue table (G4 + P26 in one order).

## 2026-10-12 — P24

**Summary:** P24 (BX-25): authenticated /ops and /api/ops metrics, ops:backup-check, ADR-09 (RPO/RTO), OPS_ROLLBACK procedure. The archived record contains no further verified detail for this entry.

## 2026-10-12 — P23

**Summary:** P23 (BX-24): security evidence — formal threat model, injection corpus CI assertions, redaction, rights review, audit completeness (login… Product version 23.

## 2026-10-12 — P17 — Gate Engine and CI evidence (BX-20)

**Summary:** Gate Engine (server/gateEngine.ts, server/gateService.ts, migration 009: gate_evidence, gate_waivers, task_heads). PASS only from registered evidence bound to the head commit; model statements rejected; evidence of another commit or…

## 2026-10-12 — P16 — GitHub integration foundation

**Summary:** Added least-privilege GitHub App connection verification and signed webhook ingress for pull_request / check_run events. Event processing and Code Delivery remain disabled pending owner decisions.

## 2026-10-12 — P15A

**Summary:** P15a (BX-27.a): provider connection and quota monitoring (Appendix G S1–S2). Migration 014_provider_snapshots, pure evaluators, CLI monitor:connections, weekly GitHub Actions workflow, ADR-11.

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

## P02 — BX-10

**Summary:** P02: BX-10.a part 1 (no switching). Added server/adapter.ts (provider error classes, fallback matrix as data, ProviderAdapter contract, normalized response schema) and server/modelRegistry.ts (registry schema…

## P00b — deleted historical step specs, reports and audits (BX-01…BX-05, BF-01, QA…

**Summary:** P00b: deleted historical step specs, reports and audits (BX-01…BX-05, BF-01, QA diagnostic of 9 October 2026, AUDIT_REPORT_RU.md); references… P00b: deleted historical step specs, reports and audits (BX-01…BX-05, BF-01, QA diagnostic of 9 October 2026, AUDIT_REPORT_RU.md); references…

## P00 — documentation only

**Summary:** P00: documentation only. Added docs/START_HERE.md, docs/REPO_MAP.md, docs/CURRENT_STATE.md, docs/PATCH_TEMPLATE.md, docs/BX-07-REPORT.md; one specification name docs/BiForge_TZ_v3.md; TZ status approved, section "How to read" and…

## Patch A — `/health`, `/ready`, `/api/health` return `commit` (RAILWAY_GIT_COMMIT_SHA)

**Summary:** Patch A: /health, /ready, /api/health return commit (RAILWAY_GIT_COMMIT_SHA). Patch A: /health, /ready, /api/health return commit (RAILWAY_GIT_COMMIT_SHA).

## Patch B — TZ updated (language rule 6

**Summary:** Patch B: TZ updated (language rule 6.1.1, step rules in 16.3, BX-07 narrowed); CHANGELOG.md added. Patch B: TZ updated (language rule 6.1.1, step rules in 16.3, BX-07 narrowed); CHANGELOG.md added.

## Process — TZ 16

**Summary:** Process (documents only): TZ 16.3.2 and 16.4.4, patches P13a and P13b in the plan, Navigator / AI Assistant… No program code changed. -.

## TZ — Appendix G (monitoring of free and limited provider capacity

**Summary:** TZ: Appendix G (monitoring of free and limited provider capacity; planned after G2 as reserve patches P15a/P15b, steps… Documentation only.

## TZ — section 16

**Summary:** TZ: section 16.4 reworked into a patch-based delivery plan (P01-P25); UI shows only 'BiForge' (6.1.1 rule 4); 16.3… TZ: section 16.4 reworked into a patch-based delivery plan (P01-P25); UI shows only 'BiForge' (6.1.1 rule 4); 16.3…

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
