# ImmoGR — Source Inventory

This document describes the source inventory as technical input to the search engine. The structured inventory is maintained in `config/immogr/sources.json`.

Each entry identifies a source, its category, canonical homepage and known product characteristics. The inventory is extensible: new sources can be added with technical metadata. Source usefulness is determined by repeatable technical retrieval and extraction tests, with results recorded as observations.

The source inventory is not the search engine itself. It supplies source identity and technical metadata to the discovery, retrieval, parsing and evaluation stages.

## Current operational source set

The registry currently contains 32 source entries, including ImmoScout24, Ron Orp and Facebook Marketplace/public groups. Facebook automation is restricted to public, unauthenticated pages returned by ordinary discovery. Private groups, login-gated listings and other restricted content are never bypassed; owner-initiated local capture remains available.

Generic deterministic JSON-LD and visible-text extraction is the baseline for every registered source. Source-specific selectors/adapters are added only for observed page structures and remain isolated by source ID. A registry entry is not evidence that the site is reachable or that it contains suitable inventory; every run records its actual retrieval and extraction outcome.
