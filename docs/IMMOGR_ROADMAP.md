# ImmoGR — Engineering Roadmap

## Owner Prospects and Tschiertschen benchmark (D-IMMOGR-044 to 047) — status 2026-11-30
- **In source (OBSERVED in code):** standalone source-first crawler; independent seed registry; post-run benchmark comparison; PDF text extraction; legacy endpoints return 410.
- **P132.6 IMPLEMENTED / LIVE YIELD OBSERVED:** pagination and queue expansion discovered 3,249 links; the 2026-12-01 06:26 run fetched 108/120 pages, produced 13 cards, matched 11/28 benchmark labels and left 3,144 URLs pending. Continuation was not durable because the archive write to `main` triggered Render auto-deploy and the next run did not resume.
- **P132.7 CODE COMMITTED / VALIDATION PENDING:** cumulative saved cards, durable locality queue/visited state on `immogr-data`, seven-day seed refresh, and 160-page bounded user-triggered continuation. Exact-commit CI/deploy and next live continuation remain pending.
- **OPEN (Owner-approved by D-IMMOGR-047):** `origin` labels on seeds; per-identity report categories (independent / benchmark-derived / not found / historical-only / commercial); owner, contact and owner-type fields on prospect cards; manual review list for live objects outside the 28; enrichment of reference data from fetched pages; second-locality generalization check.
- **NOT_RUN:** live benchmark run on the exact deployed commit. No benchmark-completion claim until then.

## C132 — Live testing (in progress)
- **P132.3:** Minimal result cards: locality, price, room count, original listing link only. Room count is persisted and returned by the listings API.
- **P132.4:** Strict five-condition qualification, same-page evidence, direct detail URL, exact 45-locality allowlist, owner/contact gate removal, historical snapshot archival, and database qualification-state alignment.
- **P132.4q:** The independent fetched-page classifier is authoritative for deterministic and model extraction; title is not an admission condition.
- **ACCEPTANCE OPEN:** Verify the latest exact-commit Render deployment and migration application. A real user-triggered search remains separately authorized.


## C132 — Live testing (in progress)
- **P132.1 DEPLOYED:** Foreground discovery makes one bounded attempt per selected source (16 concurrent workers); unfinished queues resume in the provider-free background worker.
- **P132.2:** Diagnostics explicitly report deferred continuation, not a foreground retry budget.
- **ACCEPTANCE OPEN:** Owner-triggered production search must show partial results without `502`; verify continued queue progress and persisted new leads. No paid provider calls are part of this validation.


## Shipped in the current engine

- Owner-authenticated direct-first source discovery, then Serper and Gemini only under the sequential fallback contract.
- Unverified URL/snippet leads are persisted separately from listing rows with source and stage provenance.
- Bounded public-page retrieval with DNS/redirect checks, timeouts and response-size limits.
- HTML, JSON-LD, Open Graph, embedded application/json and microdata parsing plus deterministic multilingual visible-text extraction and source adapter profiles.
- Robots.txt-compliant public page retrieval with DNS/IPv6/redirect safety checks.
- Every selected source is polled; verified locality-search seeds supplement homepage/sitemap traversal. Blocked sources remain blocked.
- Provider queries, provider/model status and live page-acquisition events are visible in the search diagnostics/journal.
- Conservative cross-source deduplication with provenance preservation, last-check timestamps, stale rechecks and 404/410 unavailability state.
- Optional Gemini interpretation only for incomplete or ambiguous page results.
- Evidence quote validation, one five-condition Search Result gate, optional owner/contact metadata, PostgreSQL persistence and run history.
- Authenticated live event journal streamed to the UI.
- Exactly 45 owner-selected localities and 32 registered sources, including ImmoScout24, Ron Orp and public Facebook Marketplace/group discovery.

## Remaining implementation work

1. **Source adapters:** harden actual detail-page parsing for Flatfox, Homegate, ImmoScout24, RealAdvisor, Tutti, Anibis and Ron Orp. Facebook remains public-page-only; private groups and login-gated pages use manual owner capture.
2. **Source-specific selectors:** harden detail-page extraction from observed Flatfox, Homegate, ImmoScout24, RealAdvisor, Tutti, Anibis and Ron Orp page structures; generic JSON-LD/microdata/OG/text extraction is already active.
3. **Source diagnostics:** report per-source queries, discovered URLs, fetched pages, parser outcomes, duplicates and explicit reasons for zero results.
4. **Reliability:** isolate failures, bound retries and concurrency, and ensure partial results remain visible.
5. **Production acceptance:** run the no-provider public-page smoke test and verify deployed UI, DB persistence, stale rechecks and live journal. Do not claim a source is supported until its real detail-page extraction path has been observed.

No academic benchmark programme or research phase is required. Engineering changes are driven by real page structures, runtime failures and concrete user outcomes.


## Audit remediation (2026-11-29)
- **Implemented in source:** page-type/locality admission; discovery lead/snippet separation; JSON-LD and embedded application/json extraction; observed locality seeds for ImmoScout24, Newhome, RealAdvisor and UrbanHome; prioritized traversal; persistent queue checkpoints, cross-search session reuse and provider-free one-source-per-tick continuation; saved discovery diagnostics/per-source outcomes; bounded foreground response with durable provider-free background continuation; closed-source robots/403 handling.
- **NOT_RUN:** post-deploy live search and source-yield verification.


## Owner-approved discovery reliability requirements (D-IMMOGR-040; OPEN)
- Verify and expand locality-specific source search seeds for Chur, Tschiertschen and other canonical targets; exact locality routes must precede regional, homepage and sitemap seeds.
- Prioritize locality-bearing URLs; provide bounded 30-second/two-attempt seed exceptions, fair source scheduling and concurrency up to selected-source count (32 configured).
- Use eligible Jina Reader fallback for JS-rendered public pages, recording provenance and respecting all access controls.
- Permit all configured discovery methods in foreground searches, with bounded provider cost/quotas and no paid calls in provider-free scheduled/background sweeps.
- Add regression tests and verify live source coverage/yield. This is a documented decision, not evidence that the implementation or deployed behavior is complete.


## D-IMMOGR-040/041 implementation status (2026-11-30)
- Runtime code now prioritizes locality seeds ahead of regional, homepage and sitemap fallbacks, supports locality slug/name/ID template expansion, locality-bearing URL queue priority, 30-second locality seed timeout exceptions, and up to 32 source workers.
- Eligible sparse client-rendered pages use Jina Reader fallback after successful direct retrieval and robots validation; retrieval method is recorded.
- Foreground direct/Serper/Gemini candidate sources are additive, host-scoped and deduplicated; snippet locality is no longer a hard lead filter. Fetched page locality remains mandatory downstream.
- Regression assertions added. CI and post-deploy real-source yield verification are still pending; do not claim quality improvement before that evidence.


## Verified seed route coverage follow-up
Flatli, Lookmove, WGZimmer and e-domizil seeds were added after verifying public route behavior. The remaining unseeded sources require verified public search/category URLs; until then they remain covered by same-host homepage/sitemap crawl and foreground domain-query providers. Do not infer route templates.


## Superseded discovery filters
The old D-IMMOGR-035 requirement that provider result title/snippet/URL mention a selected locality is removed for discovery leads. Candidates from selected registered hosts are retained (except identifiable personal Facebook profiles and scope/safety rejections); fetched page content must independently establish locality. This does not relax Search Result qualification.

## Empty-result recovery implementation (2026-11-30)
A production run had 58 URLs attempted, 24 retrieved, 14 non-listing pages rejected, 10 catalog pages with zero detail links, 34 retrieval failures, zero verified detail pages and zero qualified listings. All 10 retrieved catalog pages were RealAdvisor; its listing route pattern was missing from the catalog-link adapter. Provider candidates included non-rental categories, and Gemini was quota-exhausted.
Implemented code changes: long-term-rental source/category eligibility, explicit rental-intent/locality/postcode search terms, rejection of obvious sale/parking/WG/tourism/press/statistics noise, RealAdvisor detail-link expansion, Tschiertschen-Praden locality alias, deduplication of direct crawl candidates, and nearby owner-defined localities in lower-priority fallback queries, with UI labels. Strict result criteria remain unchanged.
**Validation:** Render production build and server TypeScript compilation passed for the recovery code; the deployment reached live. A focused GitHub Actions regression workflow now triggers on main pushes, but its test-run status is not available through the connected GitHub API. The next live search must confirm detail pages and qualified candidates. Results cannot be guaranteed if current listings do not meet the selected criteria.
