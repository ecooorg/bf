# ImmoGR — Product and Engineering Roadmap

**North-star outcome:** an evidence-backed direct-to-owner rental prospect register. Historical rental discovery and owner/contact intelligence take precedence over current portal inventory.

## P0 — Research foundation
- Implement a locality profile with exact boundaries, historic names, address renumbering, local language vocabulary, and research period.
- Build independent source discovery for local tourist-office archives, accommodation brochures, historical PDFs, municipal documents, local classifieds, Wayback snapshots, and owner sites.
- Create a source/page coverage ledger with issue, page, pagination, attachment, retrieval, and extraction status.
- Fully parse every entry in high-value historical catalogues.

## P1 — Property and rental-history resolution
- Model Property, SourceRecord, RentalOffer, Person/Organisation, PropertyRole, ContactPoint, Evidence, and ProspectAssessment separately.
- Verify self-contained residential unit and exact locality.
- Reconcile historical/current addresses.
- Preserve each rental episode with dates, season, format, and price period if stated.
- Deduplicate physical units without merging separate apartments.

## P2 — Owner/contact intelligence
- Attribute owner/landlord only with evidence.
- Separate owner/landlord from host, manager, agency, platform, and tourism office.
- Discover public direct contact points and classify direct vs intermediary-only.
- Preserve unknowns and confidence.
- Apply privacy, lawful-access, and retention controls.

## P3 — Prospect assessment and reporting
- Record bounded current marketing status without claiming universal absence.
- Prioritise historical-only prospects with strong rental history and direct owner contact as a hypothesis.
- Report properties, offers, owner attributions, direct contacts, intermediary-only contacts, no-contact cases, unresolved candidates, exclusions, and source/page coverage separately.
- Put property cards before methodology commentary.

## Explicitly not roadmap priorities
- More aggregator/portal integrations as the primary discovery strategy.
- Agency inventory expansion or agency lead lists.
- Monthly rent / CHF 2,000 / 3.5–5.5 room qualification.
- Current availability filters.
- Benchmark-driven discovery or optimization to a fixed historical list.

## Implementation status (code inspected 2026-12-01, `main` 53e2f18)
This is a target plan. Status per phase:
- **IMPLEMENTED:** bounded public fetch with robots, redirect, size and SSRF checks; a source-first crawler that builds cards from fetched HTML and PDF text (PDF up to 40 pages); catalogue expansion for the Chur Tourismus shop.
- **PARTIAL:** cumulative saved discoveries and resumable crawling (unverified against the mission).
- **NOT_IMPLEMENTED:** locality profile; discovery of historical brochures, archives and Wayback snapshots; entry-by-entry brochure extraction; Property, RentalOffer, Person, ContactPoint and Evidence entities; owner and contact extraction; admission-before-queue and the three queues (run 89ca15fc on build 9d1ba8c discovered 3,461 links and left 3,356 unfetched); register UI.
Do not mark a phase complete without code inspection, regression tests and a run on the deployed commit.
