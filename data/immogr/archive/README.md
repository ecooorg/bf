# ImmoGR locality archive

The ImmoGR button searches only this checked-in GitHub archive. It never calls external search engines or remote discovery providers.

Each locality folder contains `manifest.json` (coverage and counts), `source-registry.json` (validated sources), `documents.jsonl` (document/page provenance and extracted text or references), and `properties.jsonl` (one record per independent residential unit, rental episodes, roles, contacts and evidence). Optional `blobs/` may contain permitted small originals. Large originals are represented by source/archive URLs and SHA-256 checksums.

A missing locality folder means its archive has not been initialized, not that no sources or properties exist. Only property records become result cards. Public accessibility is not a blanket redistribution licence; respect access controls, copyright, privacy, retention and source terms.
