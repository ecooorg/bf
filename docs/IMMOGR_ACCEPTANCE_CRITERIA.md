# ImmoGR — Independent discovery acceptance criteria

ImmoFinder and its legacy qualification search are retired. ImmoGR is a single source-first research flow.

## A. Independent search

- Search starts from the independent locality/source seed registry, not from benchmark object URLs/titles.
- Registered public catalogue/search pages are fetched live and their links expanded to individual property pages. Explicit same-route pagination is followed after discovered property-detail URLs; sort, language and generic navigation variants are excluded.
- Pending discovered URLs are checkpointed (maximum 5,000) on the durable `immogr-data` branch and resumed by the next user-initiated search for the same locality; visited seeds are skipped for seven days and refreshed thereafter.
- Previously fetched cards remain visible across runs and merge by canonical detail URL; new cards retain source/run provenance. A run never erases the cumulative locality catalogue.
- Public search-result pages and public source directories may be used as seeds.
- Respect public access policy, robots.txt, SSRF protections, redirect bounds, timeouts, byte limits and pacing.
- Never inject benchmark targets into cards or search results. A crawl seed that is a benchmark object's own page must carry `origin: benchmark_derived` and is reported separately (D-IMMOGR-047).
- Keep unknown fields unknown. Missing price, room count, rental term, availability or ownership does not filter a discovery.

## B. Card validity

A card is based on content actually retrieved during the current run:
- source title and page text establish that the page describes a named accommodation/property;
- catalogue, contact, price, booking, calendar, gallery, download and generic pages are not standalone cards;
- catalogue pages are expanded to child listing/detail links;
- duplicate records merge while retaining all source URLs; a verified detail URL outranks a brochure/search-result URL as the primary link;
- PDF text is extracted when available. A brochure can provide source evidence and record-level candidates, but scanned/unreadable PDFs are reported unsupported;
- no invented card titles, facts or URLs. Benchmark labels are not used as fallback titles;
- continuation must not alter card admission, card fields, or previously valid discovery semantics; compare card counts and benchmark matches against the pre-change run before claiming a quality gain.

## C. Benchmark evaluation (post-search only)

The 28-object Tschiertschen benchmark is used only after crawling has completed:
- compare each benchmark label with the live card title and retrieved text;
- assign each of the 28 identities exactly one category: found from independent seeds, found only from benchmark-derived seeds, not found, historical-only (#7, #10, #19), or commercial/hotel (#17);
- report matched, missing and extra candidates with similarity scores; extra live objects (for example from the Chur Tourismus list) go to manual review and are not errors;
- show the retrieved source evidence for every candidate match;
- a match score is a fuzzy label comparison, not an assertion of identity;
- evaluation may not modify crawler cards or create missing results.

## D. Operational report

Every run exposes:
- seed and unique URL counts;
- retrieved, failed, blocked/unsupported, catalogue and detail-link counts;
- cards created and merged;
- per-URL status and reason;
- benchmark coverage per identity and per category above (a total alone is not accepted), missing targets, extra candidates;
- per card: price period, rooms, owner, contact and owner-type fields, each known or unknown;
- whether legacy search was invoked (must be false).

A successful build or HTTP 200 alone is not evidence of search quality.

## E. UI and delivery

- Cards are rendered as structured property candidates, never as raw diagnostic text.
- Each card links to its actual retrieved source and displays unknown price/rooms explicitly.
- Diagnostics remain behind a collapsible report.
- The exact deployed commit must pass production build/typecheck before release claims.
- A real live run must be performed and benchmark comparison inspected before claiming benchmark reproduction.

## F. Generalization check (recommended)
After tuning on Tschiertschen, run the same method on a second locality that has its own public catalogue seed, without adding locality-specific code, and report recall there. A large drop means the tuning fitted the locality rather than the method.

## G. Surface scope
These criteria govern Surface A (Owner Prospects). Surface B (long-term rentals) keeps the five-fact acceptance of D-IMMOGR-036/038. Run dates, deployed commit SHA and run IDs follow the AGENTS.md G5 recency gate.
