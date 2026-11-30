> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product.

# ImmoGR — Quality and Evidence Standard

> **Scope (D-IMMOGR-047, 2026-11-30):** the five-fact admission rules below govern Surface B (long-term rentals) only. Surface A (Owner Prospects) has its own section at the end. Evidence coverage and precision are reported per surface and never combined.

## Five mandatory admission facts
A Search Result is valid only when the same fetched, specific public property detail page independently evidences all of the following:
1. An apartment or house explicitly offered for rent.
2. One exact member of the canonical 45-locality Graubünden allowlist.
3. 3.5–5.5 rooms inclusive.
4. CHF monthly rent <= CHF 2,000.
5. A direct URL to that same specific property detail page.

All five facts require separate, exact, page-grounded evidence records linked to the same fetched source-page ID. The source page must have retrieval status `retrieved`, its final URL must equal the listing canonical URL, and its page classification must be `listing_detail`. A field value without matching evidence is unknown. Any missing, ambiguous, contradictory or unsupported mandatory fact means rejection, not a provisional result.

## Explicitly not admission gates
Private-owner identity, agency status, advertiser identity, contact method, seasonal/holiday classification, availability date, minimum lease term and three-year suitability are not conditions of Search Result admission. These may be optional research metadata only. Never require private ownership or direct contact to qualify an otherwise compliant listing.

## URL and page integrity
- A URL-pattern heuristic alone never proves a specific listing.
- The URL must be fetched successfully; use the final canonical URL after validated redirects.
- The page classifier must identify a listing detail page, not a catalogue, search, feed, homepage, profile, login or generic locality page.
- A candidate URL invented by a model, unrelated to the fetched page, outside the registered source boundary or not directly represented by the fetched page is rejected.
- Evidence from different pages may not be combined to manufacture one qualifying listing.

## Evidence integrity
- Store exact quotations or structured-data paths for rental offer, locality, property type, rooms, price amount, currency and price period.
- Normalize values deterministically and verify that quoted numbers, currency, room count and period support the stored values.
- Search snippets, page boilerplate, menus, footers and unrelated feed blocks are not listing evidence.
- Conflicting values remain unresolved; do not silently choose one.
- LLM output is a hypothesis until independently checked against the retrieved page.
- Surface B: do not extract or expose personal contact data unnecessarily. Surface A: owner and contact data published on the fetched public page is a purpose-bound field (D-IMMOGR-047).

## Result presentation
The main Search Result card has exactly four elements: locality, price, room count and direct property link. It must contain no title, source, badge, owner/contact details, availability, score, evidence text or prose. Unverified discovery leads and manual research notes are separate entities and surfaces.

## Runtime and source quality
- Zero fabricated facts or URLs.
- Zero publication of unverified leads.
- Exact 45-locality allowlist only.
- 3.5 and 5.5 room boundaries are inclusive; 3.4 and 5.6 fail.
- CHF monthly rent of exactly CHF 2,000 passes; CHF 2,000.01 fails.
- Failed sources are isolated and expose a sanitized reason; one failure cannot erase other results.
- Respect robots, authentication, paywalls, CAPTCHA, SSRF and other access controls.
- A production-ready release requires CI, production build, exact-commit deployment verification and a separately authorized real public-page test. A green unit suite alone is not proof of useful live results.

## Manual research
Manual observations and local-page imports remain authenticated, explicitly human-observed and separate from automated Search Results. Preserve original URL, capture time, reviewer provenance and user edits. Never label user-entered facts as server-fetched or machine-verified.


## Run isolation and discovery evidence
- A new foreground search always creates a fresh run/session pair. Historical session leads are not reused as new links.
- Snippets and URL slugs cannot establish locality. Locality must be evidenced on the fetched property page.
- WG, parking, hotel/hospitality, price-statistics and catalogue routes are rejected before property extraction.
- Foreground/background diagnostics report fresh links, historical rows loaded, fetched pages, verified detail pages and qualified listings separately.

## Surface A — Owner Prospect quality (D-IMMOGR-047)
- A card exists only for a page actually fetched in the current run; its title, locality and URL come from that page. Benchmark labels, manifest URLs and historical rows are never card sources.
- Price is stored as published (text, amount, currency) with a normalized period: night, week, month, season, on request or unknown. A nightly or weekly price is never converted into a monthly rent.
- Rooms, capacity, owner name, phone, e-mail and owner type are stored only when the fetched page states them; otherwise unknown. Owner type (private, agency, platform) needs page evidence.
- Public information may be stored in the database and repository with source URL and fetch time. No login, paywall, CAPTCHA, robots or other access-control bypass; no secrets; no automated outreach.
- Classify each card as live, historical-only (brochure or archive entry) or commercial/hotel; do not drop historical or commercial entries silently.
- Duplicates merge and keep every source URL. Same-name objects with different owners, phones or house numbers do not merge (for example "Panoramablick" and "Panoramablick-Galerie").
- Metrics, reported per benchmark identity: found from independent seeds, found only from benchmark-derived seeds, not found, historical-only, commercial/hotel. Also report precision (cards that are real objects in the target locality), extra live objects outside the reference, and how many cards carry owner, contact and price period. Retrieval failures and access denials are reported, never counted as found.
