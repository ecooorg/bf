# ImmoGR — Independent discovery acceptance criteria

ImmoFinder and its legacy qualification search are retired. ImmoGR is a single source-first research flow.

## A. Independent search

- Search starts from the independent locality/source seed registry, not from benchmark object URLs/titles.
- Registered public catalogue/search pages are fetched live and their links expanded to individual property pages.
- Public search-result pages and public source directories may be used as seeds.
- Respect public access policy, robots.txt, SSRF protections, redirect bounds, timeouts, byte limits and pacing.
- Never inject benchmark targets into cards, crawl seeds or search results.
- Keep unknown fields unknown. Missing price, room count, rental term, availability or ownership does not filter a discovery.

## B. Card validity

A card is based on content actually retrieved during the current run:
- source title and page text establish that the page describes a named accommodation/property;
- catalogue, contact, price, booking, calendar, gallery, download and generic pages are not standalone cards;
- catalogue pages are expanded to child listing/detail links;
- duplicate records merge while retaining all source URLs; a verified detail URL outranks a brochure/search-result URL as the primary link;
- PDF text is extracted when available. A brochure can provide source evidence and record-level candidates, but scanned/unreadable PDFs are reported unsupported;
- no invented card titles, facts or URLs. Benchmark labels are not used as fallback titles.

## C. Benchmark evaluation (post-search only)

The 28-object Tschiertschen benchmark is used only after crawling has completed:
- compare each benchmark label with the live card title and retrieved text;
- report matched, missing and extra candidates with similarity scores;
- show the retrieved source evidence for every candidate match;
- a match score is a fuzzy label comparison, not an assertion of identity;
- evaluation may not modify crawler cards or create missing results.

## D. Operational report

Every run exposes:
- seed and unique URL counts;
- retrieved, failed, blocked/unsupported, catalogue and detail-link counts;
- cards created and merged;
- per-URL status and reason;
- benchmark coverage (matched / 28), missing targets, extra candidates;
- whether legacy search was invoked (must be false).

A successful build or HTTP 200 alone is not evidence of search quality.

## E. UI and delivery

- Cards are rendered as structured property candidates, never as raw diagnostic text.
- Each card links to its actual retrieved source and displays unknown price/rooms explicitly.
- Diagnostics remain behind a collapsible report.
- The exact deployed commit must pass production build/typecheck before release claims.
- A real live run must be performed and benchmark comparison inspected before claiming benchmark reproduction.
