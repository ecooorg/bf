# ImmoGR — Source Inventory

This document describes the source inventory as technical input to the search engine. The structured inventory is maintained in `config/immogr/sources.json`.

Each entry identifies a source, its category, canonical homepage and known product characteristics. The inventory is extensible: new sources can be added with technical metadata. Source usefulness is determined by repeatable technical retrieval and extraction tests, with results recorded as observations.

The source inventory is not the search engine itself. It supplies source identity and technical metadata to the discovery, retrieval, parsing and evaluation stages.

## Current operational source set

The registry currently contains 32 source entries, including ImmoScout24, Ron Orp and Facebook Marketplace/public groups. Facebook automation is restricted to public, unauthenticated pages returned by ordinary discovery. Private groups, login-gated listings and other restricted content are never bypassed; owner-initiated local capture remains available.

Generic deterministic JSON-LD and visible-text extraction is the baseline for every registered source. Source-specific selectors/adapters are added only for observed page structures and remain isolated by source ID. A registry entry is not evidence that the site is reachable or that it contains suitable inventory; every run records its actual retrieval and extraction outcome.


## Owner-selected source polling

Every registered source is available for direct polling when its checkbox is selected by the Owner. No registry mode such as `search_index`, `public_index_only` or `manual_or_feed` may exclude a selected source from direct discovery or page retrieval. The search begins at the source homepage and follows publicly linked catalogue, category, search and feed sections on that source. Source-specific adapters may improve extraction, but the absence of an adapter is not a reason to skip a selected source.

Discovery is locality-first: each page is considered independently, and a page is surfaced when one of its own semantic content blocks mentions a selected locality. On feed pages, the agent extracts and evaluates individual article, card, post or list-item blocks; it must not concatenate unrelated entries and accidentally attribute one entry's locality to another. Matching blocks are the evidence/snippet shown for the feed page.

The Owner controls source participation exclusively through the source checkboxes. A source with its checkbox cleared is not polled. The Owner is responsible for selecting only sources they are entitled to access. Automated retrieval is limited to publicly accessible pages; it does not log in, bypass subscriptions/paywalls, solve CAPTCHAs or circumvent robots/access controls.

**Provider sequence remains binding:** (1) direct polling of every selected source; (2) Serper only if the direct stage completes with zero usable candidate URLs; (3) Google Search via Gemini only if both earlier stages complete with zero usable candidate URLs. Stages are sequential. If any earlier stage yields a usable URL, retain and show it and stop fallback progression. Paid provider calls remain user-initiated and require explicit authorization.
