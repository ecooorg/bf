# ImmoGR — Research Workflow Contract

## Current product contract
ImmoGR builds a direct-to-owner rental prospect register. It discovers independent residential units with rental history in the selected locality and identifies owners/landlords and public direct contact routes. Historical tourist/seasonal rental evidence is a primary discovery path. A current listing is not required.

## Required sequence
1. Build the locality profile and address-history map.
2. Discover local historical source families independently. Generated discovery queries target accommodation directories, brochures, public PDFs, municipal/tourism archives, old owner websites, classified archives, web archives, and historical rental offers. They must not default to portal/aggregator inventories.
3. Inventory every relevant brochure/catalogue issue, public PDF, archive, municipal/tourism source, owner site, and local classified source.
4. Fully enumerate every catalogue/document page and every individual property entry.
5. Resolve each entry to an independent residential unit and verify exact locality.
6. Attach dated rental episodes and exact source evidence.
7. Investigate owner/landlord identity and public direct contacts, distinguishing hosts, managers, agencies, and platforms.
8. Deduplicate properties and offers separately.
9. Assess current public marketing only as a bounded observation; historical-only prospects remain valid.
10. Report property cards first, then owner/contact metrics, source coverage, gaps, and pending work.

## Retired approaches
- Current portal/aggregator-first crawling is not the ImmoGR method.
- Agency and platform inventories are supporting sources, not the desired result.
- No Surface A / Surface B split exists.
- No monthly rent, CHF price, room-count, availability, or current-detail-page admission gate exists.
- Benchmark manifests and existing property lists are never search inputs.

## Implementation boundary
An earlier source-first crawler or endpoint is not proof that this workflow is implemented. Inspect current code and report each phase as implemented, partial, or not implemented. Complete method: `docs/IMMOGR_MISSION_AND_METHOD.md`.


## PATCH 2 — locality profile and historical-source query generation
The runtime derives a profile from the selected canonical locality, optional aliases, explicit excluded localities, and research-period bounds. It generates independent search seeds for the historical/local source families above. A generated search URL is only a discovery seed—not source evidence or a property card. Search-result pages are processed under the same locality containment and public-fetch rules as all other sources. The profile boundary is canonical-locality-only unless verified aliases are supplied; adjacent localities are exclusions, not fallback targets.

This is only a first discovery layer. Search-engine availability, exhaustive archive inventory, page/entry coverage accounting, source validation, and archive-specific adapters remain incomplete.

## PATCH 3 — document and catalogue coverage ledger

Each fetched observation now reports the extraction coverage class (`html_text`, `pdf_text`, or `pdf_partial`), and PDFs report detected page count plus locality-filtered entry candidates. Run summaries aggregate catalogue pages, PDF documents/pages, extracted entry candidates, pages with text, partial PDFs, and pages that produced cards. PDF text extraction page ceiling is raised from 40 to 80 pages; larger files remain explicitly unsupported rather than silently appearing complete. These are retrieval/extraction coverage indicators, not a claim that the catalogue has been exhaustively enumerated or OCR-complete.


## PATCH 4 — property identity and rental episodes

A deterministic property identity candidate groups normalized accommodation names within the exact locality, while source URLs remain attached. Rental episodes are separate source observations: observed date, historical/seasonal label if explicitly present, rental format, price and period, and a bounded source quote. This identity heuristic is not address-level verification; ambiguous matches must remain unresolved. Migration 059 adds independent property, episode, and evidence tables. The source-first run now emits `propertyCandidates` for review and diagnostics; database persistence/owner resolution remain follow-up work.


## PATCH 5 — public contact evidence and role separation

Public email/phone candidates are extracted only from retrieved public source text and linked only to properties whose evidence source URL matches. Role labels require textual evidence: owner/landlord, host, manager, agency, platform, tourism office, or source publisher. The contact record retains its source URL, source ID, observed timestamp, and contextual quote. An unclassified public contact is not promoted to an owner lead. A catalogue-wide tourism office contact remains an intermediary, not a direct owner contact. Migration 060 adds a public-contact evidence table; the run currently emits candidates, while automatic database persistence and contact-page crawling remain pending.


## PATCH 6 — prospect register UI

The ImmoGR UI now renders property identity candidates as a separate prospect register with rental episodes, period/format/price evidence, source links, public contacts, explicit owner/landlord-vs-intermediary role labels, and filters for direct owner contact, intermediary, historical rental, and no-contact records. It shows counts for properties, rental episodes, explicit owner-role contacts, intermediaries, historical prospects, and contact gaps. The UI does not claim that heuristic identity or a public contact has been verified. The candidate registry remains run-report based; database persistence is not wired yet.
