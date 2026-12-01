# ImmoGR — Research Workflow Contract

## Current product contract
ImmoGR builds a direct-to-owner rental prospect register. It discovers independent residential units with rental history in the selected locality and identifies owners/landlords and public direct contact routes. Historical tourist/seasonal rental evidence is a primary discovery path. A current listing is not required.

## Required sequence
1. Build the locality profile and address-history map.
2. Discover local historical source families independently.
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
