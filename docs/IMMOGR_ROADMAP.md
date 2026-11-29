# ImmoGR — Engineering Roadmap

## Shipped in the current engine

- Owner-authenticated source-scoped discovery, Serper-first with Gemini fallback.
- Immediate unverified URL cards before page enrichment.
- Bounded public-page retrieval with DNS/redirect checks, timeouts and response-size limits.
- HTML and JSON-LD parsing plus deterministic structured-data and visible-text extraction.
- Optional Gemini interpretation only for incomplete or ambiguous page results.
- Evidence quote validation, separate Direct Rental and Private Owner Prospect rules, PostgreSQL persistence and run history.
- Authenticated live event journal streamed to the UI.
- Exactly 45 owner-selected localities and 32 registered sources, including ImmoScout24, Ron Orp and public Facebook Marketplace/group discovery.

## Remaining implementation work

1. **Source adapters:** harden actual detail-page parsing for Flatfox, Homegate, ImmoScout24, RealAdvisor, Tutti, Anibis and Ron Orp. Facebook remains public-page-only; private groups and login-gated pages use manual owner capture.
2. **Cross-source deduplication:** identify the same property across different portal URLs while preserving every source URL and evidence trail.
3. **Freshness:** record the last successful detail-page check, distinguish current observations from stale records, and mark confirmed 404/410 pages unavailable without treating 403/429 as proof of removal.
4. **Source diagnostics:** report per-source queries, discovered URLs, fetched pages, parser outcomes, duplicates and explicit reasons for zero results.
5. **Reliability:** isolate failures, bound retries and concurrency, and ensure partial results remain visible.
6. **Production acceptance:** verify the full pipeline on real public pages and inspect the deployed UI, database persistence and live journal. Do not claim a source is supported until its real retrieval path has been observed.

No academic benchmark programme or research phase is required. Engineering changes are driven by real page structures, runtime failures and concrete user outcomes.
