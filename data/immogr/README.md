# ImmoGR persistence and processing

## Canonical property registry

`data/immogr/registry/properties.jsonl` is the only runtime source of property cards for every ImmoGR screen, search endpoint and internal card tool. It is strict JSONL: one complete JSON object per physical line. `manifest.json` records the source counts, legacy migration counts, final residential-unit count and build timestamp.

The per-locality `archive/<locality>/properties.jsonl` files are ingestion staging and provenance inputs only. They are never served directly as property cards. The legacy `saved-cards.json` file is read only by the one-time canonical migration/build process; it is not a runtime read source and new runs do not write to it.

The scheduled extraction workflow rebuilds the canonical registry after evidence and contact enrichment. The manual locality extraction path also updates the canonical registry atomically with its archive writes. A successful registry update must commit both `properties.jsonl` and `manifest.json` to GitHub `main`.

## Recovery source and export

The immutable original 401-card source is `data/immogr/recovery/PROPERTY_CARDS_ARCHIVE_401.original.md`. Every canonical-registry rebuild re-reads this file and merges its recoverable residential cards with locality staging and already-canonical records. Never overwrite or delete the original. The root-level `data/PROPERTY_CARDS_ARCHIVE_401.md` is a generated, user-facing export of the canonical registry; it is not an ingestion source. The export script reads only `registry/properties.jsonl`.

The recovery manifest records the total source-section count, imported residential count, excluded records and source SHA-256. Unclassified records remain in the immutable source and are listed for manual review; known non-residential records are not admitted to the residential registry. Shared brochure/catalogue URLs are evidence only and cannot be used as dwelling identity.

## Identity and residential admission rules

- Admit only independently identifiable apartments, houses and chalets. Reject hotel rooms, parking, garages, lift access, offices, commercial premises, generic accommodation search results and other non-dwellings.
- Normalize and merge only on strong dwelling identity: the same actual listing-detail URL, a unique GWR dwelling EWID, or the same address plus an explicit unit identifier and compatible dwelling characteristics.
- Agency contact pages, impressum pages, generic locality search/category pages, street address alone, EGID and EGAID alone are not dwelling identifiers.
- Do not merge separate apartments in the same building. If same-address/same-size records lack a unit identifier, retain them separately and mark them for manual duplicate review.

## Contact and evidence preservation

When records are merged, union unique public phone numbers, email addresses, contact roles, evidence, aliases and rental episodes. Preserve each contact's source URL, role, directness and review status. A public agency contact is not promoted to owner/landlord status. Legacy contacts extracted from saved source text remain marked as unverified and require confirmation.

## Diagnostic runs

Durable diagnostic runs live under `runs/<timestamp>_<runId>/`, each with `result.json` and `diagnostic.log`. Exactly the 10 newest complete run folders are retained. Diagnostic run snapshots are not a second property-card registry.
