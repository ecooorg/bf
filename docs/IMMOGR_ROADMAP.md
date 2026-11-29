# ImmoGR — Roadmap

## Current execution status (2026-11-29)
- Legacy ImmoFinder workers and schedulers: stopped by Owner in the former Render environments. The retired encrypted snapshot was removed from the active branch; historical diagnostic reports/logs remain read-only.
- Documentation retirement and authority cleanup: in progress. No old ImmoFinder publisher or scheduled diagnostics should be re-enabled.
- Current implementation: authenticated source-scoped search, Serper-first discovery with Gemini fallback, bounded public-page retrieval, SSRF/redirect controls, HTML/JSON-LD parsing, evidence-checked listing interpretation, database persistence, run history and source diagnostics.
- Immediate engineering priorities: deterministic extraction before model calls; incrementally expose discovery leads and per-page events; isolate source failures; add source-specific adapters only where actual page structures require them. Do not restart planning or a research-only pilot.
- Source usefulness evaluation must include private/local channels as a distinct class (public Facebook Marketplace/groups where lawfully accessible, local classified/community boards, Tutti and Anibis) alongside specialist property portals. This is an evaluation proposal; access restrictions must be respected and no source is assumed fetchable.

## Objective
Build a complete, reliable search engine for rental properties and private-owner prospects in the selected Graubünden localities. The engine must be technically capable of discovering, retrieving, parsing, deduplicating and evaluating information from the configured source inventory.

## Active delivery — Make the existing search engine useful end to end
- Implement a unified discovery and retrieval pipeline.
- Support generic HTML retrieval, structured data, JavaScript-rendered pages where technically appropriate, and source-specific adapters where they add measurable value.
- Preserve page snapshots or bounded evidence extracts, response metadata and provenance.
- Normalize locality, property type, rooms, area, price and period, availability, advertiser class and contact route.
- Deduplicate results across sources and keep source lineage.
- Provide diagnostics for each stage, provider, request and parser.
- Keep transport security, SSRF prevention, secret handling, timeouts, response-size limits and bounded concurrency.

## WP1 / Phase 2 — Short technical and usefulness test of every source
- Run the same small test set against every registered source.
- Determine whether each source responds, what page formats it returns, and whether it contains useful property information.
- Measure concrete listing yield, locality coverage, completeness of key fields, freshness, duplicate rate and extraction quality.
- Separate transport failures, empty inventories, irrelevant pages and successful useful extraction.
- Produce a comparable source scorecard based on observed usefulness and technical reliability.

## Phase 3 — Select useful sources
- Compare measured source yield and unique contribution.
- Retain the sources that provide useful information for the target search.
- Deprioritize sources that repeatedly return irrelevant or duplicate material.
- Confirm the selected source set before expanding test volume or operating frequency.

## Phase 4 — Formal source relationships
- After the useful source set is established, assess formal interaction options for those sources.
- Consider APIs, feeds, subscriptions, contracts and other arrangements only for sources that demonstrate practical value.
- Record the resulting decisions separately from the engine's technical capability and source-quality measurements.

## Quality gates
- Every extracted fact must retain its source URL and supporting evidence.
- Search results remain distinguishable from verified listings until the evidence and qualification stages pass.
- Source failures must be observable and must not silently disable unrelated sources.
- The engine must pass deterministic tests and a real-page evaluation set before production use.
