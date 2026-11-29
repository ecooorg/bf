# ImmoGR — Source Inventory

This document describes the source inventory as technical input to the search engine. The structured inventory is maintained in `config/immogr/sources.json`.

Each entry identifies a source, its category, canonical homepage and known product characteristics. The inventory is extensible: new sources can be added with technical metadata. Source usefulness is determined by repeatable technical retrieval and extraction tests, with results recorded as observations.

The source inventory is not the search engine itself. It supplies source identity and technical metadata to the discovery, retrieval, parsing and evaluation stages.

## Current operational source set

The registry currently contains 32 source entries, including ImmoScout24, Ron Orp and Facebook Marketplace/public groups. Facebook automation is restricted to public, unauthenticated pages returned by ordinary discovery. Private groups, login-gated listings and other restricted content are never bypassed; owner-initiated local capture remains available.

Generic deterministic JSON-LD and visible-text extraction is the baseline for every registered source. Source-specific selectors/adapters are added only for observed page structures and remain isolated by source ID. A registry entry is not evidence that the site is reachable or that it contains suitable inventory; every run records its actual retrieval and extraction outcome.


## Automated search eligibility

Every source declares `searchMode` in `config/immogr/sources.json`: `search_index` participates in the primary simple/direct discovery stage; `public_index_only` is restricted to public search-result leads (Facebook, Tutti, Homegate and ImmoScout24; detail retrieval is disabled); `manual_or_feed` is excluded from generic site-search until a real feed/API adapter is configured. These sources are reported explicitly instead of generating empty search queries.

**Binding provider sequence (Owner decision):** (1) simple/direct retrieval from selected eligible sources and their verified public listing/search/feed entry points; (2) Serper only when direct retrieval completes with zero usable candidate URLs; (3) Google Search via Gemini only when both direct retrieval and Serper complete with zero usable candidate URLs. Strictly sequential; never parallel, eager, or reordered. If an earlier stage returns any usable URL, preserve/show it and stop fallback progression. Homepage-only probing is not an adequate substitute when a source has a known public catalogue/search entry point. The CI public-page smoke test makes a small number of direct, robots-compliant HTTP requests to public listing/search pages. It does not call Serper or Gemini and does not persist page contents.
