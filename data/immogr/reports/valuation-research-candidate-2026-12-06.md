# Valuation research candidate — 2026-12-06

Review-only full candidate for 563 cards; canonical registry unchanged; all 563 property IDs and ordering preserved.

| Measure | Count |
|---|---:|
| cards | 563 |
| uniquePropertyIds | 563 |
| withRooms | 435 |
| withAreaSqm | 377 |
| withBuildingYear | 191 |
| withBuildingAreaSqm | 274 |
| withBuildingFloors | 283 |
| withDwellingFloor | 115 |
| withRenovationYear | 8 |
| withAskingRent | 6 |
| featureLeadCards | 184 |
| featureLeadMentions | 306 |
| oneGwrDwellingCandidate | 18 |
| multipleGwrCandidates | 232 |
| noExactGwrBuildingMatch | 117 |
| addressNotParseable | 196 |
| uniqueRoomsAreaSignalCards | 8 |
| withOfficialGwrBuilding | 263 |

Property types: apartment 547; chalet 2; house 14.

## Work
- Carried forward the prior 82-card official GWR building-level overlay.
- Added per-card dwelling/building/parcel scope, unit-attribution state, candidate EWID summaries and valuation-field gaps.
- Parsed existing evidence quotations for balcony, terrace, garden, parking, renovation, heating, view, furnished, lift and pool leads. These are not verified facts.
- Retained all GWR dwelling candidates. A unique address or matching rooms+area tuple is not proof of unit identity.
- Kept building footprint separate from dwelling living area and parcel area.

## GWR caution
The FSO attribute catalogue defines EGID + EWID as the dwelling identifier and separately describes building and dwelling attributes. Exact address match alone does not prove that a rental card is a particular GWR dwelling. Official catalogue: https://www.gwr.admin.ch/catalog/index.html?final=true&lang=en&version=4.2

## Limitations
This is not a new public-web verification pass across every card. Existing facts retain original provenance and review status. Amenity terms may occur in a broad catalogue or adjacent entry and need exact-entry review. No plot area, house living area, heating, energy certificate or renovation history was inferred. The two historical audits docs/audit.md and docs/audit301126.md concern search-run reliability, not apartment valuation data.
