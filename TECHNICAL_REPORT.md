## P132.25a — Archive snapshot test correction (2026-12-02)
- **OBSERVED:** Core CI run 46825423198 failed only because the archive test expected 20 provisional records; current checked-in data has 10 provisional and 10 `needs_review` records.
- **CHANGE:** Align the category test with the committed archive snapshot; no property statuses or records changed. Hosted CI will verify the commit.

## P132.9 — Manual PDF intake indexing (2026-12-02)
- **CHANGE:** Added locality-aware, cached PDF text extraction from `manual_uploads/`; document search and exact property-name/address/alias supporting evidence now include those uploads. Binary files remain unchanged; rights remain unassessed.
- **VERIFIED:** CI passed typecheck, core tests, registered-source smoke and production build (run 46818770285, commit `660ef22`). Render `immogr` is LIVE on that commit (deploy `dep-dc7qucbrjlhs73bq7o40`, 2026-12-02 05:41:22Z).
- **NOT_RUN:** Authenticated live UI/API smoke and visual verification of which manual PDF passages attach to each card; scanned-page OCR remains unavailable.

## P132.8p — Expanded Tschiertschen item-level archive coverage (2026-12-01)

- **NEW RECORDS:** Added 11 direct Porta Cultura / Staatsarchiv item records: A I/20b 122 municipal dossier; FR I/kl/2125 Skihaus Furklis photo; FR XXIV/053 Zeznas aerial photo; FN XXII/050, 052, 053, 057, 058, 086 Schmidli hotel photos; N10.498 and N10.504 Hurler Café Weisshorn photos. Records include date ranges, formats, access and rights notes. Images are not copied where copyright/internal restrictions apply.
- **COLLECTION STATUS:** 92 source leads total: Tschiertschen 62, Praden 10, Passugg 8, Chur 12. Overall statuses: 64 pending, 23 metadata-only, 3 manual review (Render HTTP 403), 2 captured-text. Tschiertschen has 34 pending leads remaining before moving to Praden.
- **ARCHIVE COUNTS:** Tschiertschen 75 documents, 72 source records, 232 structured entries; 32 property records remain unchanged and no property discovery has been performed.
- **STORAGE:** Measured working-tree total for the four localities plus inventory/budget files: 338,908 bytes (0.323 MiB) against 500,000,000 bytes. This is working-tree size, not Git history.
- **AUTOMATION:** Render KeepAlive is configured for 12–14 minute visits. Latest deployed code `65577fc` passed TypeScript, core tests, public-page smoke and production build. The subsequent binary-persistence fix is deployed in `65577fc` and its CI run is green.
- **LIMITATIONS:** OCR engine not yet wired; scanned PDFs remain flagged OCR-required/manual-review. External HTTP 403 and catalogue rights restrictions are logged, not bypassed.
- **VERSION:** package metadata synchronized to 132.8p.

## P132.8o follow-up — Complete binary persistence (2026-12-01)

- **CI FINDING:** TypeScript passed. Two core tests failed: one fixture expected root-relative URLs despite the page-relative link form, and the binary persistence static assertion exposed that the collector had not yet inserted `originalPath` into the updates map.
- **FIX:** Use `Record<string, any>` for update payloads; add `updates[originalPath] = { base64: capture.originalBase64 }`; include open-rights originals for selectable-text PDFs as well as scanned PDFs and non-text images. The persistence layer writes base64 Git blobs and counts decoded bytes against the cap.
- **TEST:** Correct URL fixtures to match relative href resolution; verify binary update path and byte accounting. Package metadata synchronized to 132.8o.

## P132.8o — Rights-aware original storage, IIIF images and 12–14 minute cadence (2026-12-01)

- **CADENCE:** Render KeepAlive is set to 12–14 minutes. The collector processes one source per visit in locality priority order.
- **RIGHTS:** Original PDF/image bytes may be committed only for explicit Public Domain, CC0, CC BY, CC BY-SA or Open Government Data reuse rights. NC/ND, internal, restricted, permission-required and all-rights-reserved records are excluded; CC BY-SA-NC/ND and NonCommercial/NoDerivatives variants are explicitly rejected.
- **BINARY PERSISTENCE:** Permitted originals are stored under `data/immogr/archive/<locality>/originals/` with SHA-256, original byte count and extension. Binary byte length is included in the 500 MB cap check. Selectable-text PDFs are eligible too; scanned PDFs are stored only if rights allow and are marked OCR-required/manual-review.
- **IIIF:** Same-host image/canvas links from IIIF manifests are eligible child sources; parent rights status is inherited so open-rights images can be retained and NC/ND/internal images remain excluded.
- **TYPECHECK FIX:** `updates` and `additions` maps use `Record<string, any>` so base64 blob payloads are correctly typed. The previous P132.8m CI failure was this TypeScript inference issue.
- **OCR LIMITATION:** No OCR engine is wired yet. Scanned PDFs with no selectable text are retained only where rights allow and remain explicitly flagged for OCR/manual review; no claim of OCR completion.
- **VERSION:** Package metadata synchronized to 132.8o. CI and Render deployment pending.

## P132.8n — Collector build correction and rights classifier hardening (2026-12-01)

- **BUILD FAILURE:** Render rejected P132.8m TypeScript at `archive-collector.ts(274,174)` because the blob content was inferred as `never` after narrowing a string-only record. Widen the additions map to `Record<string, any>` for the documented UTF-8/base64 payload union.
- **RIGHTS FIX:** Replace over-escaped word-boundary expressions with explicit licence matching; reject CC-NC and CC-ND in addition to internal/restricted/no-derivatives terms. Add CC-NC regression coverage.
- **STATUS:** P132.8m did not deploy; P132.8n is the corrected candidate. Render build, CI, and live SHA must be verified.

## P132.8m — Rights-aware original capture and expanded text extraction (2026-12-01)

- **AUTOMATED CAPTURE:** The collector now retains original PDF and non-text files only when the source's explicit rights statement permits redistribution (Public Domain Mark, CC0, CC BY or CC BY-SA). NC/ND, internal, restricted and unknown-rights sources remain metadata/text-only or manual review. Original files carry archive path, measured byte count and SHA-256 in the document record.
- **TEXT EXTRACTION:** Increase retained selectable text to 100,000 characters per source, bounded to 250 PDF pages and 15 MB per response. This materially reduces truncation compared with the former 1,200-character limit.
- **LINK DISCOVERY:** Decode HTML entities in href attributes before following public document links, fixing common `&amp;` query-string download links.
- **SCHEDULING:** Keep the existing KeepAlive callback and set its jittered interval to 12–14 minutes (below the Render 15-minute idle threshold); no separate scheduler added.
- **SAFETY:** Existing locality order, source-only phase, 500,000,000-byte aggregate cap, non-force GitHub-main writes, and isolation of Simple Direct / Expert / Project Mode remain unchanged. CI and Render live SHA must be verified before calling this active.

## P132.8n — Correct cross-locality link discovery (2026-12-01)

- **DORFVEREIN LINK FIX:** The shared Tschiertschen/Praden history page exposed a skip-to-content anchor and two linked PDFs. The previous collector retained `&amp;` query separators, treated the anchor as a separate source and assigned the Praden PDF to Tschiertschen.
- **CORRECTION:** Removed the false anchor lead; decoded query parameters; normalized the Tschiertschen PDF URL; moved `Geschichte_Praden.pdf` to locality `praden` and family `historical_local_history`. Collector code now decodes HTML attributes, strips fragments, deduplicates URLs and infers locality from link labels/URLs. Regression tests cover all three cases.
- **LIVE COLLECTION:** KeepAlive cycles at 10–12 minute intervals are active. The 17:22:59 cycle captured the Dorfverein Tschiertschen history page (953 characters) and committed it. First two archive leads returned HTTP 403 from Render and were marked manual review; Nossaistorgia 1944 photo metadata is retained with CC BY-NC-ND rights, image not copied.
- **CURRENT COUNTS:** 80 leads (Tschiertschen 50, Praden 10, Passugg 8, Chur 12); Tschiertschen archive 63 documents, 59 source records, 221 structured entries. Working-tree size 304,196 bytes (0.290 MiB) against 500,000,000-byte cap.
- **VERSION:** package metadata synchronized to 132.8n. CI and Render deployment pending.

## P132.8l — Source-first isolation test baseline update (2026-12-01)

- **CI RESULT:** The latest completed Core CI run passed TypeScript and 137 of 138 tests. The only failure was `tests/immogr-source-first-isolation.test.mjs`, which hard-coded the original archive totals (18 sources, 18 documents, 31 entries) despite the archive now containing 57 sources, 61 documents and 221 entries.
- **FIX:** Assert minimum baseline counts (`sources >= 18`, `documents >= 18`, `entries >= 31`) and exact consistency between `documents.length` and `manifest.totals.documents`. Preserve exact property count assertions (32) and the no-external-provider isolation checks.
- **LIVE CODE:** CAS retry implementation `29b047a` is live on Render. A later main commit is rebuilding; this test-only change awaits CI/Render verification.
- **CURRENT ARCHIVE:** 78 leads (Tschiertschen 49, Praden 9, Passugg 8, Chur 12); Tschiertschen 61 documents, 57 sources, 221 structured entries; aggregate archive size 295,012 bytes (0.281 MiB).
- **VERSION:** package metadata synchronized to 132.8l.

## P132.8k — TypeScript correction for concurrent archive merge (2026-12-01)

- **CI FINDING:** TypeScript rejected the first P132.8i implementation because `Map` and the `Array.isArray` narrowing inferred `unknown` for inventory records.
- **FIX:** Explicitly type the URL map as `Map<string, any>` and the incoming record list as `any[]`; merge behavior is unchanged.
- **VERSION:** package metadata synchronized to 132.8k. CI and Render deployment pending.

## P132.8j — Archive growth test baseline correction (2026-12-01)

- **CI FINDING:** Core CI on the concurrent `main` update failed in `tests/immogr-archive-budget.test.mjs`: the fixture asserted exactly 18 Tschiertschen documents, the original baseline, while the archive now contains 52. TypeScript typecheck passed; remaining test suite was stopped by this assertion.
- **FIX:** Change the documents assertion to `>=18` so source archive enrichment does not require editing the baseline each time. Keep the 32 property-record count exact to preserve the property dataset and mode-isolation guard.
- **CONCURRENCY FIX:** P132.8i adds a bounded one-retry merge on GitHub non-fast-forward 422, preserving latest-only leads/docs/registry/manifest and never force-pushing. Regression test added.
- **VERSION:** package metadata synchronized to 132.8j. CI and Render deploy pending.

## P132.8i — Concurrent GitHub-main update recovery (2026-12-01)

- **OBSERVED RACE:** The second scheduled KeepAlive visit ran while manual archive catalogue commits were advancing GitHub `main`. The collector's expected parent SHA became stale; GitHub correctly rejected the non-force update with HTTP 422 `Update is not a fast forward`. No existing archive data was overwritten; that cycle did not commit and will be retried on a later visit.
- **FIX:** `persistArchiveChanges` now catches this specific non-fast-forward response once, fetches the latest ref/tree, merges latest-only inventory leads, JSONL document records, source-registry records and manifest family/count metadata, preserves property counts, recalculates the storage measurement, rebuilds the tree on the latest parent and retries the compare-and-swap update. It remains bounded to one retry; no force push.
- **TEST:** Added a merge regression test proving latest-only leads survive while the current source update is applied. CI and Render deployment pending.
- **SCOPE:** No locality-priority, cadence, property-search or other-mode changes. Archive commits still skip Render/CI.
- **VERSION:** package metadata synchronized to 132.8i.

## P132.8h — Complete FN XXII Schmidli Tschiertschen subset indexed (2026-12-01)

- **SOURCE:** Public 23-page State Archive PDF `FN_XXII_Schmidli.pdf`, Fotoarchiv Josef Schmidli (1889–1973), processed by Elisabeth Bantli (2010). Pages 13–18 enumerate signatures FN XXII/001–131, all explicitly catalogued as Tschiertschen photographs. Most are ca. 1953; selected views are dated 03.10.1939.
- **CAPTURE:** Added `catalogues/fn-xxii-schmidli-tschiertschen-items.json` with all 131 item signatures and descriptions. Topics include village panoramas, church/street scenes, Hotel Jäger, Hotel Alpina, Gasthaus Central, Pension Brüesch/Gürgaletsch, Pension Erika, Alp Farur, Ochsenalp, maiensäss, barns, winter landscapes and garden restaurants. No image binaries copied or OCR performed; rights are marked internal, reproduction reserved by State Archive.
- **CURRENT COUNTS:** 69 four-locality source leads — Tschiertschen 40, Praden 9, Passugg 8, Chur 12. Tschiertschen archive: 52 documents, 49 source records, 214 structured entries (52 N10 Hurler + 131 FN XXII + other structured entries). Aggregate working-tree size 266,729 bytes (0.254 MiB), below the 500,000,000-byte cap.
- **RUNTIME:** Collector code SHA `27e2ac8` is live; Core CI passed. First scheduled visit returned health 200 and processed the first Tschiertschen lead, which was moved to manual review after Render received HTTP 403 on both the SWA item page and IIIF fallback. Metadata is retained manually. Subsequent KeepAlive cycles continue at 10–12 minutes.
- **VERSION:** Package metadata synchronized to 132.8h; no runtime code change.

## P132.8g — Tschiertschen historical research source expansion (2026-12-01)

- **NEW SOURCES:** Added e-periodica records for Chr. Tarnuzzer's 1924 article on Güdaspitz and Tschiertschen's alpine landscape; a 1983 scholarly social-history study of Tschiertschen and Valzeina marriage networks (1850–1970); a 1941 archaeological report of a Hadrian aureus found below the Tschiertschen cemetery; and a 1933 bibliographic notice for the 1929 municipal constitution.
- **CURRENT COUNTS:** 69 four-locality source leads — Tschiertschen 40, Praden 9, Passugg 8, Chur 12. Tschiertschen archive: 51 documents, 49 source-registry records, 83 structured entries, including a 52-item N10 Hurler catalogue subset. Working-tree size 235,875 bytes (0.225 MiB) against the 500,000,000-byte cap.
- **RUNTIME:** Live collector code remains `27e2ac8`; scheduled 10–12 minute KeepAlive callback remains active. The first Tschiertschen SWA lead is manual-review due HTTP 403; manual metadata capture exists. No property discovery/card generation.
- **VERSION:** Package metadata synchronized to 132.8g. This source/index update changes no runtime behavior.

## P132.8f — Tschiertschen N10 Hurler catalogue enrichment (2026-12-01)

- **NEW FINDING:** The State Archive N10 Hurler finding aid is an 84-page catalogue for 751 photographs from 1915–ca. 1950. It identifies Richard Hurler as living in Tschiertschen 1916–1926, operating Hotel Weisshorn and a postcard outlet near Café Weisshorn. The collection contains many explicit Tschiertschen village, hotel, alpine and landscape images.
- **ARCHIVE CAPTURE:** Added `catalogues/n10-hurler-tschiertschen-items.json` with 52 item-level catalogue entries explicitly/probably related to Tschiertschen, including N10.359, N10.369–374, N10.397, N10.444–448, N10.451, N10.453–455, N10.458–459, N10.471–473, N10.476, N10.497–501, N10.503–504, N10.546–558, N10.560, N10.563–567, N10.572, N10.575 and N10.583. Original image files were not copied; the archive's rights of use are marked internal.
- **CURRENT COUNTS:** Four-locality inventory 65 leads (Tschiertschen 36, Praden 9, Passugg 8, Chur 12). Tschiertschen archive: 47 documents, 45 source records and 83 structured entries. Aggregate working-tree size 223,702 bytes (0.213 MiB) including shared inventory/budget, below the 500,000,000-byte cap.
- **RUNTIME:** Live code SHA remains `27e2ac8`; first KeepAlive collection attempt marked the SWA Jäger item manual-review after HTTP 403 on both item page and IIIF fallback. Metadata captured manually; subsequent cycles remain scheduled every 10–12 minutes. No property search or card creation.
- **VERSION:** Package metadata synchronized to 132.8f. This documentation/index update does not change runtime code.

## P132.8e — Live collector and first source outcomes (2026-12-01)

- **DEPLOYMENT:** Collector code commit `27e2ac8cf111cba4016a2b085aeaa0974cdcec5f` is live on Render. GitHub Core CI succeeded: TypeScript typecheck, core tests, registered source-first public-page smoke and production build all passed. KeepAlive logs show the service started with cadence 10–12 minutes; first visit completed with health HTTP 200 and invoked the archive callback.
- **FIRST CYCLE:** Tschiertschen's SWA Hotel Pension Jäger record was attempted. The public item page returned HTTP 403 from Render; the IIIF manifest fallback also failed with HTTP 403. The worker immediately moved the lead to `manual_review`, rather than wasting three 10–12 minute cycles. No access controls were bypassed. Public bibliographic metadata was captured manually from the publicly accessible archive page; the 10-page PDF binary and OCR remain pending.
- **SOURCE EXPANSION:** Added 14 additional Tschiertschen seed leads (municipal history PDF, 1956 periodical advertisement, State Archive N10 Hurler 751-photo collection, Schmidli finding aid and Porta Cultura item-level photo records), plus three additional Schmidli catalogue items. Current source inventory: 54 leads — Tschiertschen 25, Praden 9, Passugg 8, Chur 12.
- **ARCHIVE STATE:** Tschiertschen contains 35 indexed documents and 34 source-registry records. The four-locality working tree, including the shared inventory and budget files, measures 176,693 bytes (0.169 MiB) against the 500,000,000-byte cap. Existing property records were preserved; no new property discovery or card generation was performed.
- **PIPELINE:** Collector data commits now carry `[skip render] [skip ci]`; Render events confirmed the data-only commits were ignored for deployment. The currently live application code SHA is `27e2ac8`; later `main` commits only update archive data and measurement files.
- **LIMITATIONS:** This is an active, resumable first collection pass, not proof of exhaustive source coverage. Image-only sources still need OCR/rights review, and independent source-family discovery remains open. Next locality order remains Tschiertschen → Praden → Passugg → Chur.

## P132.8d — TypeScript failure-classification correction (2026-12-01)

- **CI FINDING:** The new permanent-error classifier passed an `unknown` inventory field to `RegExp.test`.
- **FIX:** Normalize the exception to a local string variable and use that for classification and stored error text.
- **VERSION:** package metadata synchronized to 132.8d. CI and Render deployment pending.

## P132.8c — IIIF fallback parser correction (2026-12-01)

- **CI FINDING:** TypeScript caught an over-escaped slash in the e-manuscripta fallback URL ID expression before deployment.
- **FIX:** Extract the trailing path segment and validate it as numeric before constructing the public IIIF manifest URL. No network/access behavior is broadened.
- **VERSION:** package metadata synchronized to 132.8c. CI and Render deployment pending.

## P132.8b — Archive data commit pipeline isolation (2026-12-01)

- **ISSUE:** The first archive checkpoint commit carried Render's `[skip render]` phrase but omitted GitHub Actions `[skip ci]`, so it correctly avoided a Render redeploy but still triggered Core CI.
- **FIX:** Collector data commits now carry both `[skip render] [skip ci]`. This preserves the 10–12 minute collection cadence without generating a full CI run and Render build for every source capture. Code commits continue to trigger CI and Render normally.
- **TEST:** Added a regression assertion for both commit directives. CI and Render deploy for this code correction pending.
- **VERSION:** `package.json` and `package-lock.json` set to 132.8b.

## P132.8a — IIIF fallback and faster failure progression (2026-12-01)

- **OBSERVATION:** The first live KeepAlive collection tick reached Tschiertschen's e-manuscripta Hotel Pension Jäger record but the app's direct page request returned HTTP 403. The record is publicly viewable through the archive's IIIF manifest and its item page identifies Public Domain Mark usage.
- **FIX:** On this host only, a 403 on a record page triggers a request to the corresponding public IIIF manifest endpoint. The collector extracts title, description, date, institution, DOI and canvas count and queues the public scan-page references. It does not bypass authentication or access controls.
- **RETRY POLICY:** Permanent HTTP 401/403/404/410, challenge and blocked-redirect failures now go to manual review immediately; transient failures retain bounded retries. Successful capture clears prior retry state.
- **SCOPE:** Still one public source per KeepAlive visit, strict Tschiertschen → Praden → Passugg → Chur order, no property extraction, no OCR claims for image-only scans, and 500,000,000-byte aggregate cap.
- **VALIDATION:** New CI and Render deploy pending. Current main includes the first collection attempt checkpoint; first capture was not successful until this fallback is deployed.

## P132.7z — Archive collector typecheck correction (2026-12-01)

- **CI FINDINGS:** The first Core CI run for P132.7y correctly caught two TypeScript issues: missing `extractLinks` import and an incomplete local capture-result type.
- **FIX:** Import `extractLinks` from `unpdf` and include `discoveredLinks` in the cycle-level capture type. No behavior change beyond making the already-implemented PDF/link discovery path type-safe.
- **VERSION:** `package.json` and `package-lock.json` patch metadata synchronized to `132.7z`.
- **VALIDATION:** New Core CI and Render deploy are pending; the previous P132.7y check failed at TypeScript typecheck and did not run later CI steps.

## P132.7y — KeepAlive archive collection integration (2026-12-01)

- **DISCOVERY:** `server/keepAlive.ts` already schedules a bounded self-visit every 10–12 minutes and invokes the callback returned by `registerImmoGRRoutes`. That callback was a no-op. No separate cron is required.
- **IMPLEMENTATION:** Added `server/immogr/archive-collector.ts` and connected it to the existing callback. One pending public source lead is processed per tick; relevant same-site links to public historical documents are added as new pending leads in the fixed order Tschiertschen → Praden → Passugg → Chur. HTML/PDF text is extracted into compact, rights-conscious text records; scanned PDFs/non-text material become manual-review records rather than pretending OCR succeeded. Checkpoint/status changes, source/document records, manifest updates and measured aggregate budget are committed directly to `main` with a non-force ref update.
- **DEPLOY SAFETY:** Archive commits carry `[skip render]` and `[skip ci]`, avoiding a Render redeploy and CI run on every collection tick. Render documents `[skip render]` as an auto-deploy suppression phrase. Code changes still deploy normally.
- **SCOPE:** Source collection only; the worker does not create or update property cards. The 500,000,000-byte cap is checked before writes. Existing property records are preserved in manifests. No changes to Simple Direct, Expert or Project Mode.
- **LIMITATIONS:** This first collector pass starts from the 37 currently registered source leads and expands through validated linked archive/document pages; it does not prove source-universe exhaustion and does not yet perform OCR for image-only PDFs. The next phase must expand validated source discovery and item-level catalogue enumeration. A successful build/deploy and first live cycle are not claimed until verified.

## P132.7x — Four-locality source-only archive checkpoint (2026-12-01)

- **OWNER SCOPE:** only source archiving; property discovery explicitly paused. Priority Tschiertschen, then Praden, Passugg, Chur. Four-locality cap: 500 MB.
- **CHANGE:** 37 source leads recorded with metadata and short summaries in `data/immogr/archive/source-inventory-4localities.json` (8/9/8/12). Leads include archive finding aids, history sources, Porta Cultura, museum catalogs, historic postcard/photo records, GIS maps, AV portal, HLS, and digitized hotel/archive records.
- **NOT DONE:** source-by-source full capture, PDF download/extraction/OCR, item-level enumeration, Wayback/Common Crawl, license assessment, completeness. Property research intentionally not performed. Storage not yet measured.
- **VALIDATION:** pending CI and Render live SHA.

## P132.7w — CI count assertion repair (2026-12-01)

- **DIAGNOSIS:** Archive isolation test had both stale 17-source/17-document assertions and updated 18-record assertions; stale assertion failed. Current archive counts are 18 sources, 18 documents, 31 historic listings, 32 unit candidates.
- **CHANGE:** Remove obsolete duplicate assertion; refresh storage measurement and status docs in this batch.

## P132.7u — Independent-unit reconciliation (2026-12-01)

- **CHANGE:** Montalin current listing reveals two separate apartments; split the historic whole-house candidate into upper/lower unit cards with current room/area/capacity details. Preserve the historic whole-house rental episode without attributing it to each unit.
- **COUNTS:** 31 historical directory entries, 32 unit candidate records; 12 cross-checked with current listings, 20 historical-only; 18 source/doc records.
- **LIMITS:** Legal ownership/current availability unverified; old listing original not visually checked. CI/Render for this batch pending.

## P132.7t — Historical/current listing cross-check (2026-12-01)

- **CHANGE:** Archive expanded to 18 source/document records. Current Chur Tourism listing index showed 32 results; 10 named matches yielded 11 unit cross-checks (Sunnegga 2 apartments). Current rental addresses and public contacts captured for 10 of the 11 units; Tscheppa street address not shown. UI labels historical-only candidates versus historic/current corroboration.
- **LIMITS:** Current directory is supporting corroboration, not discovery seed; it does not prove legal ownership or availability. Original 2015/16 catalogue remains unverified. 20 of 31 candidates still historic-only; 44 locality archives empty. CI/deploy for this batch pending.

## P132.7s — Status documentation and measured archive size (2026-12-01)

- **CHANGE:** Refresh archive storage/architecture status to 17 sources/documents, 31 provisional candidates, 45 locality index, and measured archive size 109,395 bytes. CI budget/schema gate implemented. Explicitly note the full Git history is not measured and collector/OCR/44 locality coverage remain outstanding.
- **VALIDATION:** Core CI for commit P132.7r: typecheck and Core tests passed; public-page smoke passed; production build passed. Render deployment SHA verification pending.

## P132.7r — CI assertion correction (2026-12-01)

- **DIAGNOSIS:** Core CI failed because the archive-isolation test's document count remained 12 after the source inventory was expanded to 17; property count assertion was already 31.
- **CHANGE:** Assert 17 sources, 17 documents, 31 catalogue entries and 31 candidates. Commit fix; rerun CI.

## P132.7q — Archive size measurement (2026-12-01)

- **CHANGE:** Text extract synchronized with document-level extraction. Current committed archive measured at approximately 105 KB; the storage budget file records exact tree measurement. Git history/object storage not measured in full.
- **VALIDATION:** Archive budget gate/Core CI and Render deployment for latest data commit pending verification.

## P132.7p — Archive source-family expansion (2026-12-01)

- **CHANGE:** Tschiertschen has 17 source/document records across historical accommodation, tourism, public documents, local associations and historical articles. The 2015/16 brochure text now records 31 listings and 31 provisional unit candidates (two Sunnegga units); historic phone/contact mailing addresses and legible attributes are retained with provenance. Five contextual sources added (2003 HLS, 2008/09 fusion report, 1956 hotel advertisement, 1992 tourism concept reference, 2017 village history PDF).
- **LIMITS:** Original directory not visually checked; OCR bed columns unclear, prices omitted. All 31 are provisional, owner/legal status and current contact validity unverified. Wayback/Common Crawl and 44 other localities remain unresearched. CI pending.

## P132.7o — Historical catalogue extraction expansion (2026-12-01)

- **CHANGE:** Source transcription now includes 30 directory entries, historic phone/contact postal addresses and partly legible room/area/bed attributes. Sunnegga appears as two separate apartment units; archive holds 31 provisional unit candidates. Cards retain historic-contact labels and do not treat mailing addresses as property addresses.
- **LIMITS:** OCR/text view only; original brochure and page images not checked. Capacities have OCR ambiguity, daily prices omitted. All candidates are provisional, current contacts unverified and legal owner status unknown. Coverage incomplete; 44 other localities empty.
- **VALIDATION:** Update archive integrity and isolation tests for 31 records; CI rerun required.

## P132.7n — CI test follow-up (2026-12-01)

- **DIAGNOSIS:** Core CI now has one failure: the archive isolation test split property JSONL correctly but left the documents JSONL regex over-escaped.
- **CHANGE:** Fix both JSONL split expressions. TypeScript passed; other Core tests passed at prior run. Rerun required.

## P132.7m — CI test repair (2026-12-01)

- **DIAGNOSIS:** CI Core failed because the new budget workflow violated the manual-only workflow policy and the archive isolation test used an escaped literal delimiter and stale 8-document count.
- **CHANGE:** Budget workflow is now manual-only (audit also runs in Core CI). Correct JSONL split and expect 12 documents. Candidate labeling remains asserted.
- **VALIDATION:** Typecheck passed; 2 Core tests failed in commit P132.7l. Repair committed; CI rerun required.

## P132.7l — Archive infrastructure and candidate labeling (2026-12-01)

- **CHANGE:** Tschiertschen archive: 12 source/document records, 30 provisional directory-derived candidates. Context reports/articles are not used as property discovery seeds. UI explicitly labels candidates as unverified. Added 2 GB archive byte/schema audit, npm test and weekly/manual GitHub Actions gate.
- **LIMITS:** Original brochure not checked. Unit addresses/legal owner roles unverified. 44 locality archives empty. Collector and OCR pipeline not implemented. CI gate measures committed working-tree archive files; it does not attribute historic Git object storage. CI/Render verification pending.

## P132.7k — CI regression repair (2026-12-01)

- **DIAGNOSIS:** Core CI failed on the new archive-storage document not being in the `docs/` prose allowlist, and the archive-isolation test still asserted that every locality source family was `not_started` after research had populated Tschiertschen.
- **CHANGE:** Add the storage policy document to the allowlist and replace stale empty-archive assertion with checks for incomplete coverage, 30 provisional property records, 8 documents and evidence pointers.
- **VALIDATION:** TypeScript passed on the failing commit; 130/132 Core tests passed, 2 failed. Repair committed; re-run CI required.

## P132.7j — 45-locality archive index (2026-12-01)

- **CHANGE:** Added canonical locality index for all 45 target names and groups, marking research state. Tschiertschen seeded; other 44 explicitly empty/not researched. Aliases, postal codes and boundary review pending rather than guessed.
- **LIMITS:** Collector, source discovery pipeline, OCR, size measurement/enforcement are not implemented. Tschiertschen directory candidates remain provisional. CI and Render deployment for this commit not yet verified.

## P132.7i — Initial locality archive research (2026-12-01)

- **CHANGE:** Tschiertschen archive seeded with 8 source records, 8 document records, and 30 provisional entries from a 2015/16 accommodation-directory transcription. Supporting discoveries: official brochure index, tourism law, Guest ABC, resort planning report, village-history index, and archive/antiquarian historical brochure records.
- **LIMITS:** Text transcription only; original directory issue/images not checked. Candidate names are provisional; property unit/address and owner status are not verified. No full PDFs copied. Source family coverage remains incomplete. The 2 GB storage cap is a policy target and is not yet measured or enforced. Other 44 locality archives are not populated.
- **VALIDATION:** Search/source review from public text pages completed; tests/CI for this commit NOT_RUN. Render live SHA NOT_VERIFIED.

## C132 — P132.7h
- **ARCHIVE SEARCH:** Local button now searches both normalized property records and full extracted document text (including contained textPath files); document matches remain distinct from property cards.
- **VERIFICATION:** P132.7g CI and Render deploy passed; full-text enhancement pending CI/deploy.

## C132 — P132.7g
- **TEST UPDATE:** Archive-only UI/route contracts replace retired external-search assumptions; reusable legacy page/PDF parser unit tests remain isolated from the active ImmoGR button.
- **VERIFICATION:** TypeScript passed on P132.7f repair commit; core tests exposed five stale contracts, now updated. Final CI/deploy pending.

## C132 — P132.7f
- **CHANGE:** ImmoGR button now reads only `data/immogr/archive/<locality>/`; external search adapter removed from ImmoGR registration.
- **ARCHIVE:** Added manifest/source/document/property contracts and an empty Tschiertschen 2006–2026 workspace; no legacy cards imported.
- **NOT_IMPLEMENTED:** Automated source discovery/collection worker, PDF/OCR ingestion and archive population; no property results are claimed.
- **SCOPE:** Simple Direct, Expert and Project Mode handlers unchanged; CI/deploy/live verification pending.

## C132 — ImmoGR patches 2–6 documentation correction
- **CHANGE:** Added locality-profile historical discovery seeds, property/rental-episode candidate extraction, public-contact role classification, and the prospect-register UI with source evidence and coverage filters.
- **KNOWN:** Candidate records are currently run-report based; migrations 059–060 define durable property/episode/contact tables, but automatic registry persistence and verified owner resolution are not implemented. Contact-page crawling and outreach CRM are also absent.
- **OBSERVED:** The implementation files and migrations are present on main; this entry records the verified code scope without claiming those pending capabilities.

> **ImmoGR historical record notice — current directive D-IMMOGR-049:** Entries below document earlier implementation and crawler experiments. Their run counts, benchmark matches, portal/agency source yields, old qualification rules, and source-first technical behavior are historical diagnostics only. They do not define the current product mission, do not prove owner/contact research, and must not be used as seeds, hints, validation, or current acceptance evidence. Current mission/method: `docs/IMMOGR_MISSION_AND_METHOD.md`. Do not infer current implementation status from these historical entries; inspect code and current live evidence.

## C132 — P132.7
- **OBSERVED:** Run `08ba47e2` fetched 108/120 pages, created 13 cards, matched 11/28 benchmark labels and left 3,144 URLs pending; `resumedUrls=0`.
- **CHANGE:** Persist cumulative cards/visited/pending state on `immogr-data`; preserve prior UI cards, skip recent seeds and raise the bounded page cap to 160.
- **NOT_RUN:** Post-change CI, deployment and live continuation.

## C132 — P132.6a
- **OBSERVED:** P132.6 CI typecheck passed; three Core tests failed (two duplicate-title fixtures, one lockfile patch field).
- **CHANGE:** Corrected fixtures and synchronized root/package lock metadata; runtime code unchanged.
- **NOT_RUN:** Follow-up Core CI and Render deployment.

## C132 — P132.6
- **CHANGE:** Added detail-first pagination and bounded same-locality pending-URL continuation; card admission unchanged.
- **TEST:** Added pagination, variant-rejection and checkpoint/resume regressions; hosted CI and live yield **NOT_RUN** at commit creation.

## C132 — P132.5
- **OBSERVED:** Core CI run #670 failed at TypeScript parsing in `tests/immogr-source-first-isolation.test.mjs:26`; the assertion separator contained literal `\n` text.
- **CHANGE:** Replaced the escaped text with a real line break; runtime behavior unchanged. Patch 132.5.
- **NOT_RUN:** Local test/build execution; hosted Core CI will run on this commit.

## C132 — P132.4s
- **RUN ISOLATION:** Fresh foreground run ID is generated before discovery and bound to a new durable session. Acquisition rejects mismatched run/session pairs; historical discovery rows are not replayed.
- **DISCOVERY:** Removed TESTING MODE and combined user-search category. Intent targets apartment/house rental, 3.5–5.5 rooms and monthly CHF rent <= 2,000.
- **CLASSIFICATION:** Rejects WG, parking, hotel/hospitality, price-statistics and catalogue pages. Locality matching uses exact tokens from fetched content, not URL slugs.
- **QUEUE:** Added transaction-serialized global cap of 20,000 pending URLs, per-source cap of 5,000, seven-day stale-session cleanup and additive migration 058.
- **VERSION:** 132.4s.
- **VERIFIED:** Core CI run #335 passed after code changes; run #336 passed on the final documentation commit. TypeScript, all core tests, provider-free public-page smoke test and production build succeeded.
- **PRODUCTION:** Code commit b6bc497 deployed LIVE on Render at 2026-11-30 12:03:09 UTC; documentation-preserving follow-up dd7bc63 deployed LIVE at 12:04:29 UTC. Production startup logs report 45 localities.
- **DATABASE:** Migration 058 applied at 2026-11-30 11:47:01 UTC. Read-only production verification at 12:03 UTC showed the run-ID column present and exactly 20,000 pending URLs across active sessions.
- **SCOPE:** No new user search was launched by the Assistant; no paid Serper/Gemini calls were made. Third-party 403 responses from prior user runs remain external access limitations, not bypassed.

## C132 — P132.4r
- **DOCS:** Reconciled the ImmoGR roadmap and data model with the current owner-approved five-condition contract and D-IMMOGR-037 async execution model.
- **VERSION:** 132.4r.
- **PENDING:** Current commit Core CI and exact Render deployment/migration verification.

## C132 — P132.4q
- **SECURITY/QUALIFICATION:** The independent page classifier is now authoritative for deterministic and LLM normalization. Model output cannot relabel catalogue pages as listing details.
- **PIPELINE:** Model interpretation is considered only for detail pages with missing facts/evidence; clear hard failures do not trigger extra model calls.
- **FIX:** Removed title presence as an undocumented sixth admission condition.
- **VERSION:** 132.4q.
- **PENDING:** Core CI and exact Render deployment verification.

## C132 — P132.4p
- **SCHEMA FIX:** Migration 057 extends `immogr_listings.qualification_state` CHECK to allow `qualified_candidate`, the exact state used by the strict normalizer and public result query.
- **TEST:** Added migration contract regression coverage.
- **VERSION:** 132.4p.
- **PENDING:** CI and Render deploy/migration verification.

## C132 — P132.4o
- **MIGRATION:** Historical snapshot imports are copied to `immogr_discovery_leads` as unverified leads; source placeholder rows are marked rejected (not deleted) to preserve event/review foreign-key history. Invalid locality IDs are nulled before insert.
- **VERSION:** 132.4o.
- **PENDING:** Core CI and production migration/deploy verification.

## C132 — P132.4n
- **FIX:** Added French and Italian room-unit support to evidence verification so extracted room counts are not silently discarded.
- **VERSION:** 132.4n.
- **PENDING:** Core CI, migration and exact-commit Render deployment verification.

## C132 — P132.4m
- **CHANGE:** Replaced positive URL-pattern proof with fetched page classification plus exact final-URL identity; catalogues remain explicitly rejected.
- **CHANGE:** Archived historical UI-snapshot backfills as unverified discovery leads and removed their placeholder listing rows.
- **CHANGE:** Clarified D-IMMOGR-030 as superseded by D-IMMOGR-037; foreground timeout and durable background continuation are separate.
- **TEST:** Added French/Italian room-unit evidence and snapshot archival coverage.
- **VERSION:** 132.4m.
- **PENDING:** Core CI and exact-commit Render deployment verification.

## C132 — P132.4l
- **TEST:** Aligned deterministic extraction and legacy foundation tests with the five-condition admission contract.
- **POLICY:** Preserved provider-free `core-ci.yml` push checks and restored full `ci.yml` to manual dispatch only.
- **VERSION:** 132.4l.
- **PENDING:** Latest Core CI outcome and exact Render deployment verification.

## C132 — P132.4k
- **CHANGE:** Deterministic text, microdata and structured-data extraction now emits an exact page quote and boolean for the rental-offer fact required by the strict result gate.
- **VERSION:** 132.4k.
- **PENDING:** Core CI and Render build/deploy verification.

## C132 — P132.4j
- **FIX:** Completed the typed candidate contract for the `rentalOffer` evidence field; empty evidence now rejects rather than remaining review-only.
- **TEST:** Replaced obsolete owner/contact and weekly/nightly prospect assertions; added room-boundary coverage.
- **CI:** Enabled provider-secret-free Core CI on every push to main plus manual dispatch.
- **VERSION:** 132.4j.
- **PENDING:** Hosted Core CI and Render deploy verification.

## C132 — P132.4i
- **CHANGE:** Corrected `canton_code`; strict API publication now requires all seven field-evidence records from one retrieved `listing_detail` source page whose final URL equals the listing URL.
- **CHANGE:** Qualification checks rental evidence anywhere on the fetched page, exact locality, apartment/house, 3.5–5.5 rooms and CHF/month <= 2,000; owner/contact/seasonal metadata are not gates.
- **CHANGE:** Replaced contradictory normative specs, corrected duplicate decision ID, simplified search UI categories and added owner/contact independence plus room-boundary tests.
- **VERSION:** 132.4i.
- **PENDING:** Hosted CI and exact-commit Render verification; no paid provider calls or live search run.

## C132 — P132.4h
- **CHANGE:** Aligned the positive test's locality quote with exact page evidence; patch metadata synced.
- **KNOWN:** 13 tests still assert superseded contracts; CI must be rerun.

## C132 — P132.4g
- **CHANGE:** Corrected the positive detail-page fixture and kept package/lock patch identity aligned.
- **KNOWN:** 14 legacy-contract test failures remain from superseded result rules.

## C132 — P132.4f
- **CHANGE:** Fixed the lockfile patch mismatch and the positive rental-gate fixture; 14 other failures remain to classify.
- **NOT_RUN:** Local test execution; hosted CI pending.

## C132 — P132.4e
- **CHANGE:** Added `localityId` to the typed search-result card contract; patch 132.4e.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4d
- **CHANGE:** Corrected regex word-boundary escaping in the explicit rental-title gate; patch 132.4d.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4b
- **CHANGE:** Aligned the five-condition locality check with the live `immogr_localities.canton_code` schema; patch 132.4b.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4a
- **CHANGE:** Aligned regression evidence quotes with minimum evidence validation; patch 132.4a.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4
- **CHANGE:** Enforced five-condition rental admission, removed unverified leads from result cards, and marked historical non-matches rejected; version 132.4.
- **OBSERVED:** Production listing table contained 64 rows; inspected rows had no normalized room/rent pair, so none could be confirmed as matching.
- **NOT_RUN:** CI, production migration/deploy, and 41-card-specific live review; DB connector is read-only.

## C132 — P132.3c
- **CHANGE:** Updated UI snapshot extraction for the four-field card; corrected regression assertion scope.
- **NOT_RUN:** CI and deployment for this correction.

## C132 — P132.3b
- **CHANGE:** Aligned legacy UI assertions with the four-field card contract; patch 132.3b.
- **NOT_RUN:** CI and deployment for this test correction.

## C132 — P132.3a
- **CHANGE:** Corrected price expression precedence so cards show e.g. CHF 1’850, not currency alone.
- **NOT_RUN:** CI and deployment for this correction.

## C132 — P132.3
- **CHANGE:** Reduced ImmoGR result cards to the four requested fields; added additive rooms persistence/API field. Product patch 132.3.
- **NOT_RUN:** CI, production build, deployment and visual browser verification.

## C132 — P132.2a
- **CHANGE:** Corrected malformed lockfile patch strings after CI install failure; non-product correction.
- **NOT_RUN:** CI/deploy verification for this correction.

## C132 — P132.2
- **CHANGE:** Diagnostics now distinguish deferred provider-free continuation from foreground retries; patch 132.2.
- **NOT_RUN:** New live UI search; P132.1 CI and deployment were successful.

## C132 — P132.1
- **CHANGE:** Foreground discovery now makes a bounded first pass; unfinished queues remain checkpointed for provider-free continuation. Version 132.
- **NOT_RUN:** Core CI, production build, Render deploy and live search validation.

## 2026-11-29 — ImmoGR audit recommendations 1–7
- **CHANGE:** Discovery lead separation, page/locality admission, locality seeds for ImmoScout24/Newhome/RealAdvisor/UrbanHome, resumable queue checkpoints, cross-search session reuse, provider-free continuation and run diagnostics implemented in source.
- **NOT_RUN:** post-deploy live search and real-source yield validation. No paid provider calls initiated.

## 2026-11-29 — ImmoGR detail-page extraction and vertical result list (P131.27)
- **CHANGE:** Catalogues enqueue locality-matched same-host detail URLs within the run page budget; catalogue pages are not extracted as listings. Result cards use one column.
- **NOT_RUN:** Core CI, production build, Render deployment and live search.

## 2026-11-29 — ImmoGR direct-first discovery (P131.26)
- **CHANGE:** Added bounded direct polling of selected source homepages before Serper and Gemini; preserved partial leads and returned diagnosable empty results.
- **NOT_RUN:** Core CI, production build, hosted deployment, and live search result verification.

## 2026-11-29 — ImmoGR run-linked tablet UI snapshot (P131.25)
- **CHANGE:** Added immogr_ui_snapshots, authenticated run-scoped write/read endpoints, and client capture after page-acquisition completion. Snapshot is bounded to 48 KB and stores structured viewport/layout metadata and visible card geometry only.
- **LIMITATION:** Browser-side capture does not produce a physical Android screenshot; the snapshot explicitly records that no screenshot was captured.
- **NOT_RUN:** Core tests, production build, hosted CI, database migration on Render, and live Android tablet verification.

## 2026-11-29 — Unified locality selection and authorized Core CI (P131.24)
- **CHANGE:** Removed locality group labels from the manual selector; the collapsed checkbox menu continues to expose all 45 targets. KeepAlive unchanged.
- **NOT_RUN:** Core CI, full tests/build and browser/mobile smoke pending workflow activation.

## 2026-11-29 — Automation shutdown regression guard (P131.23b)
- **OBSERVED:** Render workspace inventory contains one web service (`immogr`), no Render Workflows, and no additional services/cron jobs in the accessible workspace. ImmoGR service is live; `autoDeploy=yes` remains enabled.
- **OBSERVED:** Repository workflow inventory contains four YAML workflows; all are manual-dispatch only. The only repository `schedule:` match is weekly Dependabot dependency updates, not a provider-consuming workflow.
- **CHANGE:** Added a regression test requiring every workflow's only top-level trigger to be `workflow_dispatch`.
- **NOT_RUN / NOT_VERIFIABLE:** External `biforge-control` GitHub App or Render service outside the accessible workspace; cannot assert that external bot commits are disabled. Render service auto-deploy setting cannot be changed with the available Render actions. Tests/build/CI not run.

## 2026-11-29 — Retired property-search cleanup and workflow shutdown
- **CHANGE:** Removed legacy executable property-search files and database migration files 020–030; preserved historical diagnostic run reports and the archived log ZIP. Removed stale runtime/UI/API references and refreshed generated inventories.
- **CHANGE:** GitHub workflows are manual-dispatch only; no push, pull-request, or schedule triggers remain in the workflow definitions.
- **DATABASE:** Existing legacy tables were not queried, changed, or dropped.
- **NOT_RUN:** Local tests/build, hosted CI, production deploy, and Render auto-deploy disablement. Render service metadata still reported `autoDeploy=yes` at inspection time.

## 2026-11-27 — ImmoGR candidate and local research cards
- **CHANGE:** Discovery now renders category-aware unverified candidate cards; locally imported pages preview editable human-observed facts and saved notes render as research cards. Added category persistence migration 036.
- **NOT_RUN:** CI, migration 036 on production PostgreSQL, browser/mobile smoke, live user-value validation and production deploy.

## 2026-11-27 — Production startup migration ordering
- **OBSERVED:** Render build succeeded but app exited because jobs was missing; schema_migrations was absent, confirming the migration runner never started.
- **CHANGE:** Startup now loads dotenv before environment validation and migration, then starts the server only after migrations succeed.
- **NOT_RUN:** CI and production deploy verification pending.

## 2026-11-27 — Local JSON-LD extraction
- **CI PASS:** run `45991635659`, commit `acd1629cea85b466f17cf8fbe99ac8ce46ea9866`; verification DAG success, secret scan success and evidence gate success.
- **CHANGE:** `src/immogr/local-schema.ts` parses local `application/ld+json` blocks into editable candidate facts. The Owner must review every suggestion; unknowns remain unknown. Manual capture resets when changing source.
- **NOT_RUN:** live production PostgreSQL migration, authenticated browser/mobile end-to-end smoke, scanned-image OCR and production deploy verification.

## 2026-11-27 — Complete 29-source navigation
- **CHANGE:** All 29 source registry entries now include verified HTTPS homepage links; the manual research UI exposes the direct source-homepage action for every source.
- **TEST:** Added an exact 29/29 HTTPS homepage assertion. CI run to be verified after this commit.

## 2026-11-27 — ImmoGR CI recovery and WP2 local import
- **CI PASS:** run `45990529842`, commit `8441df5397bdcdded7d3d66b355a851eb6707519`; verification DAG 18 PASS, 0 FAIL, 0 TIMEOUT, 0 BLOCKED, 0 policy skips. `lint:copy` and `test:core` passed; secret scan passed; evidence gate passed.
- **CHANGE:** manual research UI now has verified source homepage links for 26 sources and client-side extraction for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON. The original file is not uploaded; selected notes are saved explicitly.
- **NOT_RUN:** live PostgreSQL migration 034, authenticated browser/mobile end-to-end smoke, OCR for scanned images, and production deploy verification.

## 2026-11-27 — ImmoGR WP2 activation
- **CHANGE:** UI/API now report `WP2_MANUAL_RESEARCH`; manual capture exposes all 44 target localities independently of discovery filters.
- **NOT_RUN:** CI/typecheck, migration 034 on PostgreSQL, browser smoke and deployment verification.

## 2026-11-27 — ImmoGR notebook follow-up
- **CHANGE:** Notebook routes now fail closed without app authentication; source-specific saved-note history is visible in the UI.
- **NOT_RUN:** CI, typecheck, live migration, browser smoke and deployment verification.

## 2026-11-27 — ImmoGR personal research notebook
- **CHANGE:** Added source registry API, manual capture UI/API, browser-side local HTML/HTM/TXT extraction (5 MB cap), and `immogr_manual_reviews` migration 034; Owner clarified private local-copy processing scope.
- **NOT_RUN:** Typecheck, test suite, migration against live PostgreSQL, browser/mobile smoke, hosted CI and production deploy verification.

## 2026-11-27 — ImmoGR owner-defined locality scope
- **CHANGE:** Added 22+22 exact locality groups, browser-persisted group selection, locality-only discovery validation, CSV authority, and additive migration 033; retired the municipality priority sheet/runtime catalogue.
- **NOT_RUN:** Local/hosted tests, exact-commit Render deployment, and production migration 033.

## 2026-11-27 — ImmoFinder decommission and ImmoGR WP1 foundation
- **CHANGE:** ImmoFinder manual/scheduled execution and production routes have been retired; old code/data remain read-only archive. ImmoGR receives an isolated namespace and sole active property-search authority.
- **OBSERVED:** Render service bf is configured for auto-deploy from main; exact-commit deployment and CI must be verified after this change.

---

> **Property-search status — owner decision 2026-11-27:** ImmoFinder is permanently retired and must not be run, developed, or used. Any ImmoFinder material below is historical archive only: it is not a current requirement, roadmap, technical instruction, or source of decisions. ImmoGR is the sole active property-search project; its current authority is the docs/IMMOGR_*.md document set.

## P131.9 production run d13257a3 — below acceptance
- **OBSERVED:** Completed production run: 9 index pages, 87 candidates, 19 fetched detail pages, 2 kept, 0 new, 2 updated, 0 Serper calls, 2 Gemini calls, 0 infra failures. HappyHoliday 90 hits/62 candidates/12 fetched/0 kept; Ferienhausmiete 69 hits/25 candidates/7 fetched/2 kept; Flatfox index 1/hits 0; remaining portals 0 queries. Rejections: locality mismatch 28, below rooms 9, no contact route 6, unknown rooms 1, agency 1.
- **OBSERVED:** Preview showed 8 kept=true rows while authoritative counts.kept=2 because no-contact-route rejection did not update preview. Diagnostics endpoint returns only completed reports and has no result.status; CI's terminal-status poll therefore waits forever.
- **INFERRED:** Serper not invoked (0 calls), likely SERPER_API_KEY absent/disabled. Direct source run produced no new records.
- **CHANGE PLANNED:** Fix preview rejection state, add accepted L1/L2/provider-availability counters, use counts.kept for CI threshold, poll completed diagnostics by runId only. Do not relax contact, locality or room gates.
- **NOT_RUN:** post-fix run with Serper, >=3 accepted unique records, owner review and actual billing spend.

## P131.9 live acceptance deployment gate
- **OBSERVED:** A generic production health HTTP 200 can come from the previous Render revision while the new commit is still deploying; it is not sufficient release identity evidence.
- **CHANGE PLANNED:** Gate the live job on `/health.commit == GITHUB_SHA[0:7]` before posting `manualRun:true`.
- **NOT_RUN:** post-fix CI, exact-commit health match, production search, provider calls and leads.

## P131.9 live trigger correction implemented
- **CHANGE:** Secret-authenticated automation may request `manualRun:true` to run as manual; secret calls without this flag remain schedule ticks. The CI live job now sends the flag and still requires 202 + runId. Scheduler remains `manual`.
- **NOT_RUN:** post-fix CI/live job, provider calls, accepted L1/L2 records and owner review.

## P131.9 live trigger — schedule/manual auth mismatch
- **OBSERVED:** Core CI #45867166358: Verification DAG SUCCESS. Production `/health` HTTP 200. The CI live job POST received HTTP 200 `{success:true, skipped:manual_only}`; Render logs show the secret-auth request was classified as `trigger=schedule` and skipped because schedule mode is manual. No runId, no search execution, no provider spend.
- **CHANGE PLANNED:** Distinguish secret-authorized manual automation (`manualRun:true`) from schedule ticks; update the CI request and route contract tests.
- **NOT_RUN:** actual production search, provider availability/calls, quality leads and owner review.

## P131.9 follow-up — 962a00b CI evidence
- **OBSERVED:** Core CI #45865962339 on d5abb14 SUCCESS. Core CI #45866668380 on 962a00b failed one test-only contract: it still read the deleted `.github/workflows/immofinder-test-search.yml`. The conditional live job was correctly skipped because its `needs: check-and-build` dependency failed.
- **CHANGE:** Update the contract test to assert the new `ci.yml` live-acceptance job, explicit commit marker, production service URL, run secret and removal of the old workflow.
- **NOT_RUN:** live production run via the new CI job.

## P131.9 — Technical CI green, live acceptance pending
- **OBSERVED:** Core CI #45865962339 on d5abb14 SUCCESS. Render deploy `dep-dc46hmq9lscs73dukgn0` LIVE. The issue-comment live-run workflow did not execute from the connector-created comment and has zero-job push failures.
- **CHANGE PLANNED:** Replace it with a bounded live acceptance job in Core CI, gated by an explicit commit marker and dependent on Core CI success. Report only sanitized listing evidence, result counts and actual provider-call counters.
- **NOT_RUN:** post-change live run, >=3 unique L1/L2 leads, owner review and actual billing spend.

## P131.9 follow-up — 4bb7de3 CI evidence
- **OBSERVED:** Core CI #45865555998 passed all checks except the Flatfox owner-name assertion: parser returned `Herr Max Muster Kontaktformular` instead of `Herr Max Muster`. The Swiss `3 ½ Zimmer` parser regression passed. Production build for 4bb7de3 succeeded; deployment is rolling out.
- **CHANGE:** Add a negative stop-token boundary for contact-page chrome in owner-name extraction; retain exact page-grounded name extraction.
- **NOT_RUN:** CI on this correction and live production search.

## P131.9 follow-up — 316b476 CI evidence
- **OBSERVED:** Core CI #45865131559 passed all checks except one `test:core` assertion: Flatfox's fetched detail had one candidate and one successful detail fetch, but classifier returned `rooms_unknown` for the Swiss half-room form `3 ½ Zimmer`. Other live adapter tests (HappyHoliday, Anibis SERP-only, dry-run, Gemini) passed.
- **CHANGE:** Extend the production room regex to accept whitespace before `½`; add an explicit classifier regression test. Remove the conditional from the workflow's push no-op so it always has a successful non-production job.
- **NOT_RUN:** CI on this correction and live production search.

## P131.9 follow-up — 6afd6a0 CI evidence
- **OBSERVED:** Core CI #45864768627: docs-integrity passed; test:core failed on two undefined test imports, one test's missing fetched binding and a default source-toggle assertion. The Anibis SERP-only test passed. Render build for 6afd6a0 succeeded; deploy is in progress.
- **CHANGE:** Add explicit test imports and local diagnostics, correct the dry-run binding and default source-count expectation; make the production-run workflow's push event a successful no-op.
- **NOT_RUN:** CI on this correction and live production source search.

## P131.9 follow-up — bcfb7f9 CI and production deployment
- **OBSERVED:** Render deploy `dep-dc46a58ae00c73d9km40` is LIVE; build and server TypeScript compilation succeeded, 30 DB migrations were already applied. Core CI #45863548736: 16/18 checks PASS; docs-integrity and test:core FAIL. Exact failures are recorded in the run log; do not report CI green.
- **CHANGE:** restore canonical docs sections, correct canonical URL fixtures and SERP-only Anibis test, detect natural-language seeker intent, and expose provider-call counts for live diagnostics.
- **NOT_RUN:** CI on the follow-up commit and live production search.

## P131.9 — C131 source-first CI and recovery retirement
- **OBSERVED:** #45862026277 on d8aa670: 15 ImmoFinder failures; 17 other DAG stages passed. Render `bf` is auto-deploy-on-push from `main`.
- **CHANGE:** align current category tests to the production source-first path; remove automated legacy-search payload restoration and backup artifacts.
- **NOT_RUN:** post-change CI, live source workflow, production health identity, provider spend and >=3 owner-reviewed leads.

## P131.8w — ImmoFinder audit and CI reconciliation
- **OBSERVED:** Core CI run 45857907223 failed at 5875c9a on a stale Davos assertion and lock patch mismatch; both are corrected on main @ d8298f1.
- **CHANGE:** Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned to 131.8w.
- **NOT_RUN:** hosted CI on d8298f1 and this commit; P131.8v deployment, provider spend, post-change yield and owner review.

## P131.8v — Bounded discovery and owner-evidence assist
- Live runner adds rotating Serper discovery for Flatfox, Anibis and Tutti. Six communes are selected per run from the persisted full 121-locality scope; at most 18 queries/run with a minimum 3s interval. Only detail URLs passing the portal allowlist and configured detail pattern are fetched.
- Gemini LIGHT review is limited to 3 borderline L1 candidates/run, only when an actionable contact route already exists. An L2 promotion requires an exact quote present in the fetched page and a deterministic private-owner phrase check.
- Estimated maximum per-run provider cost: $0.018 Serper + $0.006 Gemini = $0.024. This is a configured estimate, not an observed charge. Schedule and notifications remain off.
- **Deployment/live result:** PENDING. **Yield acceptance:** OPEN until at least 3 unique L1/L2 listings are reviewed. **Hosted Core CI:** NOT_CONFIRMED; no workflow status is available through the current connector.

## P131.8u — Actionable evidence gate and pilot revalidation
- Earlier live runs exposed weak rows: 14 cards were visible but included title/navigation-only HappyHoliday shells, placeholder phone numbers and wrong locality/room counts. These are not counted as quality leads.
- P131.8u hides all exploratory rows pending fresh fetch, clears their seen-cache, and only allows recovery when the new detail passes classifier and write-time hard gates. The new pipeline also requires an actionable direct or platform contact route.
- Added named-host extraction, platform enquiry/contact-details recognition, parsed price/currency storage and UI display; fixed "Schlafzimmer" being parsed as total rooms; added Flatfox direct rental adapter.
- Active sources: HappyHoliday, Ferienhausmiete, Flatfox. Anibis/Tutti and all unsupported legacy/paid sources disabled. Serper/LLM/Jina calls remain 0; local browser fallback capped at 3 pages/run.
- Render `KEEP_ALIVE=false` confirmed in production logs; schedule manual and delivery off.
- **P131.8u live revalidation:** PENDING after deploy. **Hosted Core CI:** NOT_CONFIRMED; GitHub status connector returns no check statuses. Do not mark WP5 acceptance complete yet.

## P131.8t — Flatfox source expansion
- Added Flatfox direct rental index/detail adapter, price/rooms/advertiser parsing and host allowlist. Active direct sources are now HappyHoliday, Ferienhausmiete and Flatfox; Anibis/Tutti paused after 403.
- Manual-only, no delivery, no Serper/LLM/Jina. Local Chromium cap 3 renders/run on allowlisted hosts only.
- **Flatfox live pilot:** NOT_RUN at report time. **Second full-canton revalidation run:** pending. **Hosted Core CI:** NOT_CONFIRMED; connector reports no check statuses.

## P131.8s — Production quality correction
- **P131.8r live run:** 87 candidates, 24 detail fetches, 16 rows written hidden by write-time quality rules; 0 visible verified leads. HappyHoliday 12/12 classifier-kept but hidden by quality repair (holiday/locality/room reasons); Ferienhausmiete 4/4 classifier-kept but hidden (three false seeker flags, one agency/list page). Anibis and Tutti both HTTP 403; no detail fetches. Estimated paid-provider cost: $0.00.
- Reviewed records exposed locality substring errors (Solavers/Avers, Haus Katrin/Trin, Tga Davos Nord/Savognin), Swiss half-room parsing and a placeholder phone number. No bad rows were presented as visible leads.
- P131.8s fixes token-aware locality in both classifiers and write-time gates, prioritizes description locality, parses 2 1/2 and 4 1/2 rooms, requires substantive page detail, rejects agency listings and placeholder numbers, and removes the generic seeker-nav false positive.
- HappyHoliday/Flatfox short pages can use at most 3 local Chromium renders per run; only those two hosts are allowlisted. Fresh defaults and migration enable only HappyHoliday/Ferienhausmiete/Flatfox; Serper, LLM, Jina, recurring schedules and all notifications remain disabled. Anibis/Tutti paused after 403.
- **Second live run:** NOT_RUN at report time. **Hosted Core CI:** NOT_CONFIRMED; GitHub status connector returned no check statuses. Render build/TypeScript succeeded for P131.8r.

## P131.8r — Full-canton source expansion
- Configured all 100 official Graubünden municipalities (14.09.2026 list) plus 19 locality aliases. Saved production settings are migrated once to full scope, 2+ rooms, all configured sources enabled, manual schedule and delivery disabled.
- Fixed locality matching for Swiss postcode commas, hyphenated Zimmer labels and broad false agency matches. Paid search/LLM/Jina/browser fallback remains off.
- Production deployment, real source fetchability, accepted lead yield, hosted CI: NOT_RUN at report time.

## P131.8q — Source-first production path (EXPERIMENT)
- Added bounded live runner in `server/immofinder/live.ts`; production route now uses it. Only direct HappyHoliday/Ferienhausmiete source adapters; no Serper, LLM, Jina or browser fallback. Strict fetched-page evidence, locality/rooms/agency/seeker gates; max 12 detail fetches and 180s/run; recent results cached and blocked sources stopped early.
- Runtime GitHub commits disabled; DB/Render logs remain. Diagnostics/health Actions manual-only; health commits use `[skip render] [skip ci]`. Idle worker polling reduced to 15s. Production deployment and CI/user-value: NOT_RUN at report time.

## P131.8p — Preflight immutability
- **OBSERVED in source:** Preflight patched `immofinderRepair.ts` and invoked a test-restoration script. Both mutations removed; regression guard added. Hosted CI: NOT_RUN.

## P131.8o — Single roadmap
- **CHANGE:** `docs/ROADMAP_C131.md` retired from the allowlists; `ROADMAP.md` is the only roadmap.
- **NOT_RUN:** hosted CI after the manual deletion.

## P131.8n — Roadmap consolidation
- **CHANGE:** C131 log and ordered quality plan recorded in `ROADMAP.md`; version metadata 131.8n.
- **NOT_RUN:** hosted CI for 131.8j–131.8n; Render commit identity; live yield (last short tests: 0 kept).

## P131.8m — SERP pipelining
- **OBSERVED:** run `d470cbb4`: 12/17 queries, 0 kept; resolve latency fixed 15-23 s per goto query; P131.8l parallel resolve not confirmed as cause of the gain.
- **CHANGE:** next Serper call prefetched during candidate processing.
- **NOT_RUN:** live re-measure; hosted CI.

## P131.8l — Parallel Serper resolve
- **OBSERVED:** run `b8e86208` (c78fa4e): resolve ≈93 s of 142.6 s, 8/17 queries, 0 kept; HappyHoliday 82/82 geo skips, no early stop.
- **CHANGE:** per-row parallel `/resolve`.
- **NOT_RUN:** live re-measure; hosted CI.

## P131.8k — Early-stop streak excludes prefetch geo skips
- **OBSERVED:** HappyHoliday 738 candidates / 20 fetched / 0 kept over 4 runs; early stop after 14 skips.
- **CHANGE:** URL/title geo skips no longer count toward `consecutiveBad`.
- **NOT_RUN:** live yield change; hosted CI.

## C131 state snapshot (docs only)
- **OBSERVED:** WP0 done; WP1-WP4 partial; WP5-WP7 not started; new engine under `server/immofinder/` exists but legacy is live.
- **CHANGE:** roadmap status and open-work list recorded in `docs/ROADMAP_C131.md`.
- **NOT_RUN:** hosted CI and production deploy identity on main @ 0413898.

## CURRENT EVIDENCE NOTE
Evidence is run-scoped and labelled OBSERVED / INFERRED / NOT_RUN. Hosted CI, live search yield and owner review are reported separately from local unit results.

## Evidence boundary
This report records implementation and verification state only. It does not assign the next session task and does not claim user value from green unit tests alone.

## P131.8g — Source-first HappyHoliday pilot
- **OBSERVED:** index `happyholiday.ch/area/graubuenden/` → 25 unique detail URLs; 6 fetched; new engine kept 4 (2× L2 private+direct Lenzerheide, 2× L1). Seeker false-positive from «suchen/Suche» chrome fixed.
- **CHANGE:** tighter SEEKER_RE; `scripts/immofinder-source-pilot.mjs`; patch 131.8g.
- **NOT_RUN:** hosted Core CI green on this head; production deploy; Serper-backed discovery.

## P131.8d — Preflight exception for server/immofinder/
- **OBSERVED:** test:models flagged WP3 paths as nested folders.
- **CHANGE:** allow server/immofinder and sources; delete empty placeholder.

## 2026-11-27 — ImmoGR WP2 scope and manual research decision
- **CHANGE:** Documented all-29-source manual research regardless of automation status; separated manual observations from fetched pages; specified user-initiated review/capture, provenance, evidence and access boundaries. Added AGENTS owner-confirmed rule-amendment process.
- **NOT_RUN:** Manual inspection of 29 sources, five-page samples, implementation tests, CI for this commit, and production deployment verification.

## C132 — P132.4r
- **DOCS:** Reconciled the ImmoGR roadmap and data model with the current owner-approved five-condition contract and D-IMMOGR-037 async execution model.
- **VERSION:** 132.4r.
- **PENDING:** Current commit Core CI and exact Render deployment/migration verification.

## C132 — P132.4q
- **SECURITY/QUALIFICATION:** The independent page classifier is now authoritative for deterministic and LLM normalization. Model output cannot relabel catalogue pages as listing details.
- **PIPELINE:** Model interpretation is considered only for detail pages with missing facts/evidence; clear hard failures do not trigger extra model calls.
- **FIX:** Removed title presence as an undocumented sixth admission condition.
- **VERSION:** 132.4q.
- **PENDING:** Core CI and exact Render deployment verification.

## C132 — P132.4p
- **SCHEMA FIX:** Migration 057 extends `immogr_listings.qualification_state` CHECK to allow `qualified_candidate`, the exact state used by the strict normalizer and public result query.
- **TEST:** Added migration contract regression coverage.
- **VERSION:** 132.4p.
- **PENDING:** CI and Render deploy/migration verification.

## C132 — P132.4o
- **MIGRATION:** Historical snapshot imports are copied to `immogr_discovery_leads` as unverified leads; source placeholder rows are marked rejected (not deleted) to preserve event/review foreign-key history. Invalid locality IDs are nulled before insert.
- **VERSION:** 132.4o.
- **PENDING:** Core CI and production migration/deploy verification.

## C132 — P132.4n
- **FIX:** Added French and Italian room-unit support to evidence verification so extracted room counts are not silently discarded.
- **VERSION:** 132.4n.
- **PENDING:** Core CI, migration and exact-commit Render deployment verification.

## C132 — P132.4m
- **CHANGE:** Replaced positive URL-pattern proof with fetched page classification plus exact final-URL identity; catalogues remain explicitly rejected.
- **CHANGE:** Archived historical UI-snapshot backfills as unverified discovery leads and removed their placeholder listing rows.
- **CHANGE:** Clarified D-IMMOGR-030 as superseded by D-IMMOGR-037; foreground timeout and durable background continuation are separate.
- **TEST:** Added French/Italian room-unit evidence and snapshot archival coverage.
- **VERSION:** 132.4m.
- **PENDING:** Core CI and exact-commit Render deployment verification.

## C132 — P132.4l
- **TEST:** Aligned deterministic extraction and legacy foundation tests with the five-condition admission contract.
- **POLICY:** Preserved provider-free `core-ci.yml` push checks and restored full `ci.yml` to manual dispatch only.
- **VERSION:** 132.4l.
- **PENDING:** Latest Core CI outcome and exact Render deployment verification.

## C132 — P132.4k
- **CHANGE:** Deterministic text, microdata and structured-data extraction now emits an exact page quote and boolean for the rental-offer fact required by the strict result gate.
- **VERSION:** 132.4k.
- **PENDING:** Core CI and Render build/deploy verification.

## C132 — P132.4j
- **FIX:** Completed the typed candidate contract for the `rentalOffer` evidence field; empty evidence now rejects rather than remaining review-only.
- **TEST:** Replaced obsolete owner/contact and weekly/nightly prospect assertions; added room-boundary coverage.
- **CI:** Enabled provider-secret-free Core CI on every push to main plus manual dispatch.
- **VERSION:** 132.4j.
- **PENDING:** Hosted Core CI and Render deploy verification.

## C132 — P132.4i
- **CHANGE:** Corrected `canton_code`; strict API publication now requires all seven field-evidence records from one retrieved `listing_detail` source page whose final URL equals the listing URL.
- **CHANGE:** Qualification checks rental evidence anywhere on the fetched page, exact locality, apartment/house, 3.5–5.5 rooms and CHF/month <= 2,000; owner/contact/seasonal metadata are not gates.
- **CHANGE:** Replaced contradictory normative specs, corrected duplicate decision ID, simplified search UI categories and added owner/contact independence plus room-boundary tests.
- **VERSION:** 132.4i.
- **PENDING:** Hosted CI and exact-commit Render verification; no paid provider calls or live search run.

## C132 — P132.4h
- **CHANGE:** Aligned the positive test's locality quote with exact page evidence; patch metadata synced.
- **KNOWN:** 13 tests still assert superseded contracts; CI must be rerun.

## C132 — P132.4g
- **CHANGE:** Corrected the positive detail-page fixture and kept package/lock patch identity aligned.
- **KNOWN:** 14 legacy-contract test failures remain from superseded result rules.

## C132 — P132.4f
- **CHANGE:** Fixed the lockfile patch mismatch and the positive rental-gate fixture; 14 other failures remain to classify.
- **NOT_RUN:** Local test execution; hosted CI pending.

## C132 — P132.4e
- **CHANGE:** Added `localityId` to the typed search-result card contract; patch 132.4e.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4d
- **CHANGE:** Corrected regex word-boundary escaping in the explicit rental-title gate; patch 132.4d.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4b
- **CHANGE:** Aligned the five-condition locality check with the live `immogr_localities.canton_code` schema; patch 132.4b.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4a
- **CHANGE:** Aligned regression evidence quotes with minimum evidence validation; patch 132.4a.
- **NOT_RUN:** CI/deploy pending.

## C132 — P132.4
- **CHANGE:** Enforced five-condition rental admission, removed unverified leads from result cards, and marked historical non-matches rejected; version 132.4.
- **OBSERVED:** Production listing table contained 64 rows; inspected rows had no normalized room/rent pair, so none could be confirmed as matching.
- **NOT_RUN:** CI, production migration/deploy, and 41-card-specific live review; DB connector is read-only.

## C132 — P132.3c
- **CHANGE:** Updated UI snapshot extraction for the four-field card; corrected regression assertion scope.
- **NOT_RUN:** CI and deployment for this correction.

## C132 — P132.3b
- **CHANGE:** Aligned legacy UI assertions with the four-field card contract; patch 132.3b.
- **NOT_RUN:** CI and deployment for this test correction.

## C132 — P132.3a
- **CHANGE:** Corrected price expression precedence so cards show e.g. CHF 1’850, not currency alone.
- **NOT_RUN:** CI and deployment for this correction.

## C132 — P132.3
- **CHANGE:** Reduced ImmoGR result cards to the four requested fields; added additive rooms persistence/API field. Product patch 132.3.
- **NOT_RUN:** CI, production build, deployment and visual browser verification.

## C132 — P132.2a
- **CHANGE:** Corrected malformed lockfile patch strings after CI install failure; non-product correction.
- **NOT_RUN:** CI/deploy verification for this correction.

## C132 — P132.2
- **CHANGE:** Diagnostics now distinguish deferred provider-free continuation from foreground retries; patch 132.2.
- **NOT_RUN:** New live UI search; P132.1 CI and deployment were successful.

## C132 — P132.1
- **CHANGE:** Foreground discovery now makes a bounded first pass; unfinished queues remain checkpointed for provider-free continuation. Version 132.
- **NOT_RUN:** Core CI, production build, Render deploy and live search validation.

## 2026-11-29 — ImmoGR audit recommendations 1–7
- **CHANGE:** Discovery lead separation, page/locality admission, locality seeds for ImmoScout24/Newhome/RealAdvisor/UrbanHome, resumable queue checkpoints, cross-search session reuse, provider-free continuation and run diagnostics implemented in source.
- **NOT_RUN:** post-deploy live search and real-source yield validation. No paid provider calls initiated.

## 2026-11-29 — ImmoGR detail-page extraction and vertical result list (P131.27)
- **CHANGE:** Catalogues enqueue locality-matched same-host detail URLs within the run page budget; catalogue pages are not extracted as listings. Result cards use one column.
- **NOT_RUN:** Core CI, production build, Render deployment and live search.

## 2026-11-29 — ImmoGR direct-first discovery (P131.26)
- **CHANGE:** Added bounded direct polling of selected source homepages before Serper and Gemini; preserved partial leads and returned diagnosable empty results.
- **NOT_RUN:** Core CI, production build, hosted deployment, and live search result verification.

## 2026-11-29 — ImmoGR run-linked tablet UI snapshot (P131.25)
- **CHANGE:** Added immogr_ui_snapshots, authenticated run-scoped write/read endpoints, and client capture after page-acquisition completion. Snapshot is bounded to 48 KB and stores structured viewport/layout metadata and visible card geometry only.
- **LIMITATION:** Browser-side capture does not produce a physical Android screenshot; the snapshot explicitly records that no screenshot was captured.
- **NOT_RUN:** Core tests, production build, hosted CI, database migration on Render, and live Android tablet verification.

## 2026-11-29 — Unified locality selection and authorized Core CI (P131.24)
- **CHANGE:** Removed locality group labels from the manual selector; the collapsed checkbox menu continues to expose all 45 targets. KeepAlive unchanged.
- **NOT_RUN:** Core CI, full tests/build and browser/mobile smoke pending workflow activation.

## 2026-11-29 — Automation shutdown regression guard (P131.23b)
- **OBSERVED:** Render workspace inventory contains one web service (`immogr`), no Render Workflows, and no additional services/cron jobs in the accessible workspace. ImmoGR service is live; `autoDeploy=yes` remains enabled.
- **OBSERVED:** Repository workflow inventory contains four YAML workflows; all are manual-dispatch only. The only repository `schedule:` match is weekly Dependabot dependency updates, not a provider-consuming workflow.
- **CHANGE:** Added a regression test requiring every workflow's only top-level trigger to be `workflow_dispatch`.
- **NOT_RUN / NOT_VERIFIABLE:** External `biforge-control` GitHub App or Render service outside the accessible workspace; cannot assert that external bot commits are disabled. Render service auto-deploy setting cannot be changed with the available Render actions. Tests/build/CI not run.

## 2026-11-29 — Retired property-search cleanup and workflow shutdown
- **CHANGE:** Removed legacy executable property-search files and database migration files 020–030; preserved historical diagnostic run reports and the archived log ZIP. Removed stale runtime/UI/API references and refreshed generated inventories.
- **CHANGE:** GitHub workflows are manual-dispatch only; no push, pull-request, or schedule triggers remain in the workflow definitions.
- **DATABASE:** Existing legacy tables were not queried, changed, or dropped.
- **NOT_RUN:** Local tests/build, hosted CI, production deploy, and Render auto-deploy disablement. Render service metadata still reported `autoDeploy=yes` at inspection time.

## 2026-11-27 — ImmoGR candidate and local research cards
- **CHANGE:** Discovery now renders category-aware unverified candidate cards; locally imported pages preview editable human-observed facts and saved notes render as research cards. Added category persistence migration 036.
- **NOT_RUN:** CI, migration 036 on production PostgreSQL, browser/mobile smoke, live user-value validation and production deploy.

## 2026-11-27 — Production startup migration ordering
- **OBSERVED:** Render build succeeded but app exited because jobs was missing; schema_migrations was absent, confirming the migration runner never started.
- **CHANGE:** Startup now loads dotenv before environment validation and migration, then starts the server only after migrations succeed.
- **NOT_RUN:** CI and production deploy verification pending.

## 2026-11-27 — Local JSON-LD extraction
- **CI PASS:** run `45991635659`, commit `acd1629cea85b466f17cf8fbe99ac8ce46ea9866`; verification DAG success, secret scan success and evidence gate success.
- **CHANGE:** `src/immogr/local-schema.ts` parses local `application/ld+json` blocks into editable candidate facts. The Owner must review every suggestion; unknowns remain unknown. Manual capture resets when changing source.
- **NOT_RUN:** live production PostgreSQL migration, authenticated browser/mobile end-to-end smoke, scanned-image OCR and production deploy verification.

## 2026-11-27 — Complete 29-source navigation
- **CHANGE:** All 29 source registry entries now include verified HTTPS homepage links; the manual research UI exposes the direct source-homepage action for every source.
- **TEST:** Added an exact 29/29 HTTPS homepage assertion. CI run to be verified after this commit.

## 2026-11-27 — ImmoGR CI recovery and WP2 local import
- **CI PASS:** run `45990529842`, commit `8441df5397bdcdded7d3d66b355a851eb6707519`; verification DAG 18 PASS, 0 FAIL, 0 TIMEOUT, 0 BLOCKED, 0 policy skips. `lint:copy` and `test:core` passed; secret scan passed; evidence gate passed.
- **CHANGE:** manual research UI now has verified source homepage links for 26 sources and client-side extraction for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON. The original file is not uploaded; selected notes are saved explicitly.
- **NOT_RUN:** live PostgreSQL migration 034, authenticated browser/mobile end-to-end smoke, OCR for scanned images, and production deploy verification.

## 2026-11-27 — ImmoGR WP2 activation
- **CHANGE:** UI/API now report `WP2_MANUAL_RESEARCH`; manual capture exposes all 44 target localities independently of discovery filters.
- **NOT_RUN:** CI/typecheck, migration 034 on PostgreSQL, browser smoke and deployment verification.

## 2026-11-27 — ImmoGR notebook follow-up
- **CHANGE:** Notebook routes now fail closed without app authentication; source-specific saved-note history is visible in the UI.
- **NOT_RUN:** CI, typecheck, live migration, browser smoke and deployment verification.

## 2026-11-27 — ImmoGR personal research notebook
- **CHANGE:** Added source registry API, manual capture UI/API, browser-side local HTML/HTM/TXT extraction (5 MB cap), and `immogr_manual_reviews` migration 034; Owner clarified private local-copy processing scope.
- **NOT_RUN:** Typecheck, test suite, migration against live PostgreSQL, browser/mobile smoke, hosted CI and production deploy verification.

## 2026-11-27 — ImmoGR owner-defined locality scope
- **CHANGE:** Added 22+22 exact locality groups, browser-persisted group selection, locality-only discovery validation, CSV authority, and additive migration 033; retired the municipality priority sheet/runtime catalogue.
- **NOT_RUN:** Local/hosted tests, exact-commit Render deployment, and production migration 033.

## 2026-11-27 — ImmoFinder decommission and ImmoGR WP1 foundation
- **CHANGE:** ImmoFinder manual/scheduled execution and production routes have been retired; old code/data remain read-only archive. ImmoGR receives an isolated namespace and sole active property-search authority.
- **OBSERVED:** Render service bf is configured for auto-deploy from main; exact-commit deployment and CI must be verified after this change.

---

> **Property-search status — owner decision 2026-11-27:** ImmoFinder is permanently retired and must not be run, developed, or used. Any ImmoFinder material below is historical archive only: it is not a current requirement, roadmap, technical instruction, or source of decisions. ImmoGR is the sole active property-search project; its current authority is the docs/IMMOGR_*.md document set.

## P131.9 production run d13257a3 — below acceptance
- **OBSERVED:** Completed production run: 9 index pages, 87 candidates, 19 fetched detail pages, 2 kept, 0 new, 2 updated, 0 Serper calls, 2 Gemini calls, 0 infra failures. HappyHoliday 90 hits/62 candidates/12 fetched/0 kept; Ferienhausmiete 69 hits/25 candidates/7 fetched/2 kept; Flatfox index 1/hits 0; remaining portals 0 queries. Rejections: locality mismatch 28, below rooms 9, no contact route 6, unknown rooms 1, agency 1.
- **OBSERVED:** Preview showed 8 kept=true rows while authoritative counts.kept=2 because no-contact-route rejection did not update preview. Diagnostics endpoint returns only completed reports and has no result.status; CI's terminal-status poll therefore waits forever.
- **INFERRED:** Serper not invoked (0 calls), likely SERPER_API_KEY absent/disabled. Direct source run produced no new records.
- **CHANGE PLANNED:** Fix preview rejection state, add accepted L1/L2/provider-availability counters, use counts.kept for CI threshold, poll completed diagnostics by runId only. Do not relax contact, locality or room gates.
- **NOT_RUN:** post-fix run with Serper, >=3 accepted unique records, owner review and actual billing spend.

## P131.9 live acceptance deployment gate
- **OBSERVED:** A generic production health HTTP 200 can come from the previous Render revision while the new commit is still deploying; it is not sufficient release identity evidence.
- **CHANGE PLANNED:** Gate the live job on `/health.commit == GITHUB_SHA[0:7]` before posting `manualRun:true`.
- **NOT_RUN:** post-fix CI, exact-commit health match, production search, provider calls and leads.

## P131.9 live trigger correction implemented
- **CHANGE:** Secret-authenticated automation may request `manualRun:true` to run as manual; secret calls without this flag remain schedule ticks. The CI live job now sends the flag and still requires 202 + runId. Scheduler remains `manual`.
- **NOT_RUN:** post-fix CI/live job, provider calls, accepted L1/L2 records and owner review.

## P131.9 live trigger — schedule/manual auth mismatch
- **OBSERVED:** Core CI #45867166358: Verification DAG SUCCESS. Production `/health` HTTP 200. The CI live job POST received HTTP 200 `{success:true, skipped:manual_only}`; Render logs show the secret-auth request was classified as `trigger=schedule` and skipped because schedule mode is manual. No runId, no search execution, no provider spend.
- **CHANGE PLANNED:** Distinguish secret-authorized manual automation (`manualRun:true`) from schedule ticks; update the CI request and route contract tests.
- **NOT_RUN:** actual production search, provider availability/calls, quality leads and owner review.

## P131.9 follow-up — 962a00b CI evidence
- **OBSERVED:** Core CI #45865962339 on d5abb14 SUCCESS. Core CI #45866668380 on 962a00b failed one test-only contract: it still read the deleted `.github/workflows/immofinder-test-search.yml`. The conditional live job was correctly skipped because its `needs: check-and-build` dependency failed.
- **CHANGE:** Update the contract test to assert the new `ci.yml` live-acceptance job, explicit commit marker, production service URL, run secret and removal of the old workflow.
- **NOT_RUN:** live production run via the new CI job.

## P131.9 — Technical CI green, live acceptance pending
- **OBSERVED:** Core CI #45865962339 on d5abb14 SUCCESS. Render deploy `dep-dc46hmq9lscs73dukgn0` LIVE. The issue-comment live-run workflow did not execute from the connector-created comment and has zero-job push failures.
- **CHANGE PLANNED:** Replace it with a bounded live acceptance job in Core CI, gated by an explicit commit marker and dependent on Core CI success. Report only sanitized listing evidence, result counts and actual provider-call counters.
- **NOT_RUN:** post-change live run, >=3 unique L1/L2 leads, owner review and actual billing spend.

## P131.9 follow-up — 4bb7de3 CI evidence
- **OBSERVED:** Core CI #45865555998 passed all checks except the Flatfox owner-name assertion: parser returned `Herr Max Muster Kontaktformular` instead of `Herr Max Muster`. The Swiss `3 ½ Zimmer` parser regression passed. Production build for 4bb7de3 succeeded; deployment is rolling out.
- **CHANGE:** Add a negative stop-token boundary for contact-page chrome in owner-name extraction; retain exact page-grounded name extraction.
- **NOT_RUN:** CI on this correction and live production search.

## P131.9 follow-up — 316b476 CI evidence
- **OBSERVED:** Core CI #45865131559 passed all checks except one `test:core` assertion: Flatfox's fetched detail had one candidate and one successful detail fetch, but classifier returned `rooms_unknown` for the Swiss half-room form `3 ½ Zimmer`. Other live adapter tests (HappyHoliday, Anibis SERP-only, dry-run, Gemini) passed.
- **CHANGE:** Extend the production room regex to accept whitespace before `½`; add an explicit classifier regression test. Remove the conditional from the workflow's push no-op so it always has a successful non-production job.
- **NOT_RUN:** CI on this correction and live production search.

## P131.9 follow-up — 6afd6a0 CI evidence
- **OBSERVED:** Core CI #45864768627: docs-integrity passed; test:core failed on two undefined test imports, one test's missing fetched binding and a default source-toggle assertion. The Anibis SERP-only test passed. Render build for 6afd6a0 succeeded; deploy is in progress.
- **CHANGE:** Add explicit test imports and local diagnostics, correct the dry-run binding and default source-count expectation; make the production-run workflow's push event a successful no-op.
- **NOT_RUN:** CI on this correction and live production source search.

## P131.9 follow-up — bcfb7f9 CI and production deployment
- **OBSERVED:** Render deploy `dep-dc46a58ae00c73d9km40` is LIVE; build and server TypeScript compilation succeeded, 30 DB migrations were already applied. Core CI #45863548736: 16/18 checks PASS; docs-integrity and test:core FAIL. Exact failures are recorded in the run log; do not report CI green.
- **CHANGE:** restore canonical docs sections, correct canonical URL fixtures and SERP-only Anibis test, detect natural-language seeker intent, and expose provider-call counts for live diagnostics.
- **NOT_RUN:** CI on the follow-up commit and live production search.

## P131.9 — C131 source-first CI and recovery retirement
- **OBSERVED:** #45862026277 on d8aa670: 15 ImmoFinder failures; 17 other DAG stages passed. Render `bf` is auto-deploy-on-push from `main`.
- **CHANGE:** align current category tests to the production source-first path; remove automated legacy-search payload restoration and backup artifacts.
- **NOT_RUN:** post-change CI, live source workflow, production health identity, provider spend and >=3 owner-reviewed leads.

## P131.8w — ImmoFinder audit and CI reconciliation
- **OBSERVED:** Core CI run 45857907223 failed at 5875c9a on a stale Davos assertion and lock patch mismatch; both are corrected on main @ d8298f1.
- **CHANGE:** Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned to 131.8w.
- **NOT_RUN:** hosted CI on d8298f1 and this commit; P131.8v deployment, provider spend, post-change yield and owner review.

## P131.8v — Bounded discovery and owner-evidence assist
- Live runner adds rotating Serper discovery for Flatfox, Anibis and Tutti. Six communes are selected per run from the persisted full 121-locality scope; at most 18 queries/run with a minimum 3s interval. Only detail URLs passing the portal allowlist and configured detail pattern are fetched.
- Gemini LIGHT review is limited to 3 borderline L1 candidates/run, only when an actionable contact route already exists. An L2 promotion requires an exact quote present in the fetched page and a deterministic private-owner phrase check.
- Estimated maximum per-run provider cost: $0.018 Serper + $0.006 Gemini = $0.024. This is a configured estimate, not an observed charge. Schedule and notifications remain off.
- **Deployment/live result:** PENDING. **Yield acceptance:** OPEN until at least 3 unique L1/L2 listings are reviewed. **Hosted Core CI:** NOT_CONFIRMED; no workflow status is available through the current connector.

## P131.8u — Actionable evidence gate and pilot revalidation
- Earlier live runs exposed weak rows: 14 cards were visible but included title/navigation-only HappyHoliday shells, placeholder phone numbers and wrong locality/room counts. These are not counted as quality leads.
- P131.8u hides all exploratory rows pending fresh fetch, clears their seen-cache, and only allows recovery when the new detail passes classifier and write-time hard gates. The new pipeline also requires an actionable direct or platform contact route.
- Added named-host extraction, platform enquiry/contact-details recognition, parsed price/currency storage and UI display; fixed "Schlafzimmer" being parsed as total rooms; added Flatfox direct rental adapter.
- Active sources: HappyHoliday, Ferienhausmiete, Flatfox. Anibis/Tutti and all unsupported legacy/paid sources disabled. Serper/LLM/Jina calls remain 0; local browser fallback capped at 3 pages/run.
- Render `KEEP_ALIVE=false` confirmed in production logs; schedule manual and delivery off.
- **P131.8u live revalidation:** PENDING after deploy. **Hosted Core CI:** NOT_CONFIRMED; GitHub status connector returns no check statuses. Do not mark WP5 acceptance complete yet.

## P131.8t — Flatfox source expansion
- Added Flatfox direct rental index/detail adapter, price/rooms/advertiser parsing and host allowlist. Active direct sources are now HappyHoliday, Ferienhausmiete and Flatfox; Anibis/Tutti paused after 403.
- Manual-only, no delivery, no Serper/LLM/Jina. Local Chromium cap 3 renders/run on allowlisted hosts only.
- **Flatfox live pilot:** NOT_RUN at report time. **Second full-canton revalidation run:** pending. **Hosted Core CI:** NOT_CONFIRMED; connector reports no check statuses.

## P131.8s — Production quality correction
- **P131.8r live run:** 87 candidates, 24 detail fetches, 16 rows written hidden by write-time quality rules; 0 visible verified leads. HappyHoliday 12/12 classifier-kept but hidden by quality repair (holiday/locality/room reasons); Ferienhausmiete 4/4 classifier-kept but hidden (three false seeker flags, one agency/list page). Anibis and Tutti both HTTP 403; no detail fetches. Estimated paid-provider cost: $0.00.
- Reviewed records exposed locality substring errors (Solavers/Avers, Haus Katrin/Trin, Tga Davos Nord/Savognin), Swiss half-room parsing and a placeholder phone number. No bad rows were presented as visible leads.
- P131.8s fixes token-aware locality in both classifiers and write-time gates, prioritizes description locality, parses 2 1/2 and 4 1/2 rooms, requires substantive page detail, rejects agency listings and placeholder numbers, and removes the generic seeker-nav false positive.
- HappyHoliday/Flatfox short pages can use at most 3 local Chromium renders per run; only those two hosts are allowlisted. Fresh defaults and migration enable only HappyHoliday/Ferienhausmiete/Flatfox; Serper, LLM, Jina, recurring schedules and all notifications remain disabled. Anibis/Tutti paused after 403.
- **Second live run:** NOT_RUN at report time. **Hosted Core CI:** NOT_CONFIRMED; GitHub status connector returned no check statuses. Render build/TypeScript succeeded for P131.8r.

## P131.8r — Full-canton source expansion
- Configured all 100 official Graubünden municipalities (14.09.2026 list) plus 19 locality aliases. Saved production settings are migrated once to full scope, 2+ rooms, all configured sources enabled, manual schedule and delivery disabled.
- Fixed locality matching for Swiss postcode commas, hyphenated Zimmer labels and broad false agency matches. Paid search/LLM/Jina/browser fallback remains off.
- Production deployment, real source fetchability, accepted lead yield, hosted CI: NOT_RUN at report time.

## P131.8q — Source-first production path (EXPERIMENT)
- Added bounded live runner in `server/immofinder/live.ts`; production route now uses it. Only direct HappyHoliday/Ferienhausmiete source adapters; no Serper, LLM, Jina or browser fallback. Strict fetched-page evidence, locality/rooms/agency/seeker gates; max 12 detail fetches and 180s/run; recent results cached and blocked sources stopped early.
- Runtime GitHub commits disabled; DB/Render logs remain. Diagnostics/health Actions manual-only; health commits use `[skip render] [skip ci]`. Idle worker polling reduced to 15s. Production deployment and CI/user-value: NOT_RUN at report time.

## P131.8p — Preflight immutability
- **OBSERVED in source:** Preflight patched `immofinderRepair.ts` and invoked a test-restoration script. Both mutations removed; regression guard added. Hosted CI: NOT_RUN.

## P131.8o — Single roadmap
- **CHANGE:** `docs/ROADMAP_C131.md` retired from the allowlists; `ROADMAP.md` is the only roadmap.
- **NOT_RUN:** hosted CI after the manual deletion.

## P131.8n — Roadmap consolidation
- **CHANGE:** C131 log and ordered quality plan recorded in `ROADMAP.md`; version metadata 131.8n.
- **NOT_RUN:** hosted CI for 131.8j–131.8n; Render commit identity; live yield (last short tests: 0 kept).

## P131.8m — SERP pipelining
- **OBSERVED:** run `d470cbb4`: 12/17 queries, 0 kept; resolve latency fixed 15-23 s per goto query; P131.8l parallel resolve not confirmed as cause of the gain.
- **CHANGE:** next Serper call prefetched during candidate processing.
- **NOT_RUN:** live re-measure; hosted CI.

## P131.8l — Parallel Serper resolve
- **OBSERVED:** run `b8e86208` (c78fa4e): resolve ≈93 s of 142.6 s, 8/17 queries, 0 kept; HappyHoliday 82/82 geo skips, no early stop.
- **CHANGE:** per-row parallel `/resolve`.
- **NOT_RUN:** live re-measure; hosted CI.

## P131.8k — Early-stop streak excludes prefetch geo skips
- **OBSERVED:** HappyHoliday 738 candidates / 20 fetched / 0 kept over 4 runs; early stop after 14 skips.
- **CHANGE:** URL/title geo skips no longer count toward `consecutiveBad`.
- **NOT_RUN:** live yield change; hosted CI.

## C131 state snapshot (docs only)
- **OBSERVED:** WP0 done; WP1-WP4 partial; WP5-WP7 not started; new engine under `server/immofinder/` exists but legacy is live.
- **CHANGE:** roadmap status and open-work list recorded in `docs/ROADMAP_C131.md`.
- **NOT_RUN:** hosted CI and production deploy identity on main @ 0413898.

## CURRENT EVIDENCE NOTE
Evidence is run-scoped and labelled OBSERVED / INFERRED / NOT_RUN. Hosted CI, live search yield and owner review are reported separately from local unit results.

## Evidence boundary
This report records implementation and verification state only. It does not assign the next session task and does not claim user value from green unit tests alone.

## P131.8g — Source-first HappyHoliday pilot
- **OBSERVED:** index `happyholiday.ch/area/graubuenden/` → 25 unique detail URLs; 6 fetched; new engine kept 4 (2× L2 private+direct Lenzerheide, 2× L1). Seeker false-positive from «suchen/Suche» chrome fixed.
- **CHANGE:** tighter SEEKER_RE; `scripts/immofinder-source-pilot.mjs`; patch 131.8g.
- **NOT_RUN:** hosted Core CI green on this head; production deploy; Serper-backed discovery.

## P131.8d — Preflight exception for server/immofinder/
- **OBSERVED:** test:models flagged WP3 paths as nested folders.
- **CHANGE:** allow server/immofinder and sources; delete empty placeholder.

## 2026-11-27 — ImmoGR WP2 scope and manual research decision
- **CHANGE:** Documented all-29-source manual research regardless of automation status; separated manual observations from fetched pages; specified user-initiated review/capture, provenance, evidence and access boundaries. Added AGENTS owner-confirmed rule-amendment process.
- **NOT_RUN:** Manual inspection of 29 sources, five-page samples, implementation tests, CI for this commit, and production deployment verification.
