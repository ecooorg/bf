# ImmoGR locality archives

Archive contents are locality-scoped. The button searches only committed archive data; research/collection is separate. Prefer metadata, cleaned text and structured evidence; keep originals selectively and only where permitted. See `docs/IMMOGR_ARCHIVE_STORAGE.md`.


## Collection throughput
The Render collector runs in bounded batches across all 45 localities in locality-index.json. It drains already admitted downloads before expanding the queue, requires whole-word locality evidence before admission, and rejects known navigation/foreign-title noise. Owner-supplied PDFs are extracted locally and fed into the same property-candidate processor; candidates remain review-required until independently verified. Original binaries remain subject to their recorded reuse rights. Collection is resumable and does not imply complete coverage for any configured locality research period. `queue-summary.json` records pending/captured/metadata-only/manual-review counts by locality and family, plus explicit publication-year and source-period coverage for each configured locality period.

## 45-locality collection

The original four pilot archives remain the calibration baseline. Forty-one additional locality workspaces have been created and enabled. Their source leads are locality-specific: 24 new localities have a direct official municipal portal, 17 have a parent-municipality candidate restricted to exact locality-name paths, and all 41 have Swiss newspaper archive query leads.

The scheduled source-discovery worker probes three locality profiles per successful 3–4 minute cycle against Wayback CDX, E-Periodica, SwissCollections, Internet Archive and OpenAlex. Each 3–4 minute scheduled cycle probes three locality profiles, then processes up to eight admitted source leads within a four-minute budget. GitHub API rate-limit responses pause writes until the reset/retry window. The source inventory also retains the pilot's supporting providers (Porta Cultura, Memobase, Wikimedia, Google Books and related catalogues) for link-based expansion.

New folders start empty. Empty means evidence is not yet captured, not that a locality has no rental properties or historical accommodation sources. Only source-backed records that pass locality and residential-unit qualification are promoted into property cards.
