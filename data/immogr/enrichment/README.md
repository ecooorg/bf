# ImmoGR official public-data enrichment

This directory stores compact, locality-scoped snapshots from official Swiss public datasets. It is an enrichment/reference layer; it does **not** rewrite property cards or claim that a GWR building is a historically rented holiday property.

## Current dataset

- `official/gwr-units.jsonl.gz` (gzip-compressed JSONL; decompress with gzip): public GWR level-A building entrances and dwelling facts for target locality names.
- `official/manifest.json`: retrieval time, source attribution, per-locality counts/status, and SHA-256 checksum.

The downloader queries the Federal Register of Buildings and Dwellings (GWR) public MADD interface for exact locality names from `data/immogr/archive/locality-index.json`. It is rate-limited to fewer than 20 requests per minute. A monthly GitHub Actions workflow refreshes the snapshot and commits only changed outputs to `main`.

## Fields

- Address identity: locality, postcode, street, house number, entrance coordinates (LV95).
- Stable join identifiers: EGID (building), EGAID (entrance), EWID (dwelling), EGRID (real-estate identifier) and parcel number where present.
- Building facts: category, class, construction year, footprint area and floors.
- Dwelling facts: room count, dwelling area, construction year, floor code and dwelling status.

A GWR unit is not automatically an ImmoGR prospect. Join to an ImmoGR property only with a defensible address/identifier match and preserve the original source evidence. Never infer ownership from GWR.

## Legal and privacy boundary

Only public GWR access level A is requested. The BFS requires attribution (publisher, dataset title and dataset link). Restricted level-B data, owner identities, occupants, private contact details and land-register queries are not requested. Commercial portals, private owner details, and datasets without a confirmed redistribution/API permission are not bulk-scraped.

## Official sources

- Swiss Federal Statistical Office, [Federal Register of Buildings and Dwellings — public data](https://www.gwr.admin.ch/de/data/supply/public_content.html)
- Swiss Federal Statistical Office, [Administrative GWR data and access levels](https://www.bfs.admin.ch/de/administrative-daten-gwr)
- swisstopo, [Official directory of building addresses](https://www.swisstopo.admin.ch/en/official-directory-of-building-addresses)
- swisstopo, [Official directory of towns and cities](https://www.swisstopo.admin.ch/en/official-directory-of-towns-and-cities)

## Run and verify

GitHub Actions workflow: `.github/workflows/immogr-gwr-enrichment.yml`.

The workflow can be run manually or refreshes monthly. It writes the compact snapshot to GitHub `main`. The action summary reports records per locality, empty results and errors. Empty results are explicitly not treated as proof of absence.

## Separate property review output

The GWR workflow also writes `review/gwr-property-candidates.jsonl`: exactly one review row for every current canonical `propertyId`, in canonical order. It joins the public snapshot only on exact locality, postcode, street and house number. Candidate dwelling rows and their building/entrance identifiers are preserved as review evidence; the output never writes to the canonical registry, never attributes an individual unit or owner, and labels unmatched/incomplete addresses without treating them as proof of absence. This file is a separate comparison dataset and must be reviewed before any later integration.
