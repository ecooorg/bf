> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product. This document defines technical and product-quality acceptance only.

# ImmoGR — Acceptance Criteria

## Foundation
- ImmoGR has independent UI, API, code, configuration, data and tests.
- The source inventory contains technical identifiers, names, categories and canonical homepages.
- Adding a source requires technical metadata and an adapter or generic retrieval path.

## Search engine
- Search accepts any selection from the final 45 owner-defined localities and the configured source inventory. Chur is included in the same selector.
- Retrieval records requested/final URL, HTTP status, content type, response size, timing and content fingerprint.
- The engine supports ordinary HTML, JSON-LD, and deterministic visible-text extraction before model interpretation; unknown fields remain unknown.
- The UI receives unverified discovery leads before page retrieval completes and shows a live authenticated event journal for each search run.
- Direct Rental cannot qualify without explicit private-owner evidence and a direct contact route.
- Seasonal Private Owner Prospects do not require fabricated evidence of a three-year commitment; long-term suitability is presented as a discussion hypothesis.
- Search results are deduplicated and linked to source provenance.
- Retrieval failures are recorded as technical outcomes and do not silently suppress unrelated sources.

## Source usefulness test
- Every registered source can be run through the same short technical test.
- The report records request outcome, page type, number of concrete property candidates, locality coverage, price/rooms/area fields, owner/contact signals, freshness and parsing quality.
- Sources are compared by useful unique information and measured technical reliability.
- The report separates transport failures, empty results, irrelevant content and successful useful extraction.

## Technical safeguards
- Validate URL schemes and reject embedded credentials.
- Resolve hostnames and reject private, loopback, link-local, reserved and non-global IP addresses to prevent SSRF.
- Revalidate redirect destinations, apply timeouts and response-size limits, and bound concurrency and resource use.
- Keep application authentication, secret handling, logging redaction and database integrity controls.
- Do not implement mechanisms to defeat authentication, CAPTCHA, paywalls or other technical access controls.

## Direct Rental admission
- Concrete long-term residential listing, target locality, normalized monthly rent ≤ CHF 2,000, private advertiser/owner evidence, actionable contact route, current page and complete mandatory provenance.

## Private Owner Prospect admission
- Concrete seasonal/holiday property, target locality, private-owner evidence, direct public contact route, source freshness and an explicitly separate long-term suitability estimate.
- Do not claim willingness to rent long-term without owner confirmation.

## Production quality
- At least one real public-page end-to-end retrieval and extraction succeeds for each adapter claimed as supported; unsupported/restricted sources are explicitly marked.
- Every admitted fact carries page-level evidence.
- A live run emits `run_started`, per-page retrieval/parsing/extraction outcomes, listing persistence events and a terminal run event through the authenticated journal.
- At least three consecutive full runs complete without data corruption, duplicate promotion or uncontrolled provider spend.
- Practical usefulness is confirmed from actual unique results before the search is described as accepted.

- Serper is attempted before Gemini when its key is configured; provider failure is isolated and surfaced with an explicit reason.
- A discovery/provider failure must not erase leads already discovered or successful page results from other sources.

- HTML parser extracts Open Graph, JSON-LD, embedded application/json and microdata while retaining source quotes for evidence validation.
- Page retrieval honors robots.txt for each origin and redirect; denied, unavailable or malformed robots policy fails closed.
- Reserved/private IPv4 and IPv6 targets are rejected before network retrieval.
- Cross-source duplicates merge only with evidenced identity anchors; all source URLs/evidence remain linked.
- Saved listings show last successful check and freshness; stale listings are rechecked in bounded batches on later searches.
- HTTP 404/410 marks a single-source listing unavailable; HTTP 403/429 and robots denial never mark a listing unavailable.
- Search-only/feed-only sources are explicitly distinguished; no fake search requests are sent to API documentation or unconfigured feeds.
- Private Owner Prospect does not require proof of a three-year commitment; short-term CHF weekly/nightly offers qualify only when the monthly equivalent is <= CHF 2,000. Unknown price/currency/period remains review-only.
- Public-page smoke checks use no Serper/Gemini calls and do not persist raw page content.

- Every selected source is directly polled and eligible for public detail-page retrieval; no source-mode flag may skip a selected source. A cleared checkbox excludes that source from all requests.

- After each completed page-acquisition run, the client persists a bounded, authenticated UI layout snapshot linked to the same runId; it captures Android/browser viewport metrics, scroll, filters, expanded sections and visible result-card geometry.
- The snapshot can be retrieved by run ID, contains no raw HTML or listing-page text, and clearly distinguishes unavailable physical screenshots from structured layout evidence.

## Mandatory search-result admission gate (Owner decision 2026-11-30)

- Every displayed search result simultaneously proves: apartment/house rental, one of the 45 exact target localities, 3.5–5.5 rooms, CHF monthly rent <= 2,000, and a direct specific-property detail URL.
- Any unknown/missing/ambiguous fact rejects the card from the results list.
- Discovery leads may be retained internally but are not rendered as result cards before page-level qualification.
- Saved-listings API returns only rows satisfying every gate; historical non-matching rows are marked rejected, not physically deleted.
- Regression tests cover each boundary and prove unverified discovery leads never render as results.
