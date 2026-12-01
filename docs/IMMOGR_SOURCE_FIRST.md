# ImmoGR — Independent source-first research

## Active search contract

The foreground Search button calls only `POST /api/immogr/source-first-benchmark`.

Runtime retrieval starts from `config/immogr/tschiertschen-source-seeds.json`, a registry of independent locality/catalogue pages and public search-result pages. It does **not** load the 28 benchmark object URLs or titles as search seeds. Sources currently include the Chur Tourismus accommodation catalogue/search pages, locality/tourism pages, owner websites, public portals and public DuckDuckGo result pages for locality-based queries.

Crawler behavior:
- fetch registered sources live under SSRF/DNS checks, robots.txt, bounded redirects, timeouts, byte limits and host pacing;
- expand catalogues to public property/detail links; follow only explicit next-page links or numbered pages on the same catalogue route, after detail pages, while skipping sort/language/navigation variants;
- retain unprocessed discovered URLs in the run archive as a bounded checkpoint (maximum 5,000); the next user-initiated search for the same locality resumes that checkpoint in addition to the registered seeds;
- follow relevant external listing links discovered from public catalogue/search pages;
- retrieve bounded PDF documents and extract text plus links; textual accommodation records in a retrieved brochure may become evidence cards;
- cards use page-derived title/text/locality/price/rooms only. Missing price, rooms, term, availability or owner facts remain unknown and do not hide a discovery;
- merge duplicates and retain source URL evidence. When a live detail page is later found, prefer it over a brochure as the primary card URL;
- continuation changes only which public URLs are fetched; it does not change card-admission rules, suppress existing cards, or apply price/room/availability filters;
- utility pages (prices, contact, booking, calendar, gallery, downloads, etc.) are evidence pages, not standalone property cards;
- the old search engine/provider path is retired and must never be invoked.

## Benchmark isolation and evaluation

`config/immogr/tschiertschen-benchmark-targets.json` is an evaluation set only. After live retrieval finishes, benchmark titles are compared with the independently created cards and a coverage report shows matched targets, missing targets, similarity scores and extra cards. The manifest's target URLs and titles must not be passed into the crawl, used to create cards, or used to fill gaps.

A benchmark match is an evaluation signal, not proof of an exact object identity. Each match must be reviewable against the card's retrieved title and source evidence. Extra candidates must remain visible.

## Result semantics

A card is a candidate supported by public page content retrieved during this run. It is not a claim of long-term rental availability, current vacancy, private ownership, or qualification. The crawler does not require monthly price, room count, rental period, owner identity, or a long-term lease in order to discover a candidate.

A focused test workflow runs source-first contracts and production build. A separate live-research workflow performs an independent crawl on source/registry changes and uploads a JSON artifact containing per-URL observations, cards and benchmark comparison. A successful build, HTTP 200, or number of fetched pages is not proof of benchmark coverage. Per-URL observations and the post-run comparison are the acceptance evidence.
