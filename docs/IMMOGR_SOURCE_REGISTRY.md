# ImmoGR — Source Inventory

> **Status 2026-11-30 (D-IMMOGR-046/047):** `config/immogr/sources.json` (32 sources) belongs to the retired legacy engine and Surface B; the source-first search does not read it. Tschiertschen seeds for Surface A live in `config/immogr/tschiertschen-source-seeds.json` (20 seeds: Chur Tourismus catalogue and search pages, Tschiertschen tourism pages, e-domizil, municipality, Expydoc brochure archive, five public owner sites, seven public web-search result pages). Seeds that are a benchmark object's own page must be labelled `origin: benchmark_derived` (OPEN). The sections below describe the legacy registry unless they say otherwise.

This document describes the source inventory as technical input to the search engine. The structured inventory is maintained in `config/immogr/sources.json`.

Each entry identifies a source, its category, canonical homepage and known product characteristics. The inventory is extensible: new sources can be added with technical metadata. Source usefulness is determined by repeatable technical retrieval and extraction tests, with results recorded as observations.

The source inventory is not the search engine itself. It supplies source identity and technical metadata to the discovery, retrieval, parsing and evaluation stages.

## Current operational source set

The registry currently contains 40 source entries, including property portals, classified marketplaces, community sources, tourism inventories and public data/feed endpoints. Every selected source is polled directly; no source category is excluded by a source-mode flag. Automated retrieval operates on public pages and does not bypass authentication or technical access controls.

Generic deterministic JSON-LD and visible-text extraction is the baseline for every registered source. Source-specific selectors/adapters are added only for observed page structures and remain isolated by source ID. A registry entry is not evidence that the site is reachable or that it contains suitable inventory; every run records its actual retrieval and extraction outcome.


## Owner-selected source polling

Every registered source is available for direct polling when its checkbox is selected by the Owner. Source-mode flags are not used and cannot exclude any selected source from direct discovery or page retrieval. The search begins at the source homepage and follows publicly linked catalogue, category, search and feed sections on that source and enumerates public XML sitemap/index URLs. Source-specific adapters may improve extraction, but the absence of an adapter is not a reason to skip a selected source.

Discovery is locality-first: each page is considered independently, and a page is surfaced when one of its own semantic content blocks mentions a selected locality. On feed pages, the agent extracts and evaluates individual article, card, post or list-item blocks; it must not concatenate unrelated entries and accidentally attribute one entry's locality to another. Matching blocks are the evidence/snippet shown for the feed page.

The Owner controls source participation exclusively through the source checkboxes. A source with its checkbox cleared is not polled; the engine does not apply subscription-based source exclusions. Automated retrieval is limited to publicly accessible pages; it does not log in, bypass subscriptions/paywalls, solve CAPTCHAs or circumvent robots/access controls.

**Foreground discovery methods:** direct polling, Serper, Gemini Google Search and any other configured/approved methods may run independently within the search deadline. Merge and deduplicate candidate URLs while retaining method/source provenance; no method's success suppresses another. Provider candidates need not mention locality in snippets; page-level locality verification occurs after retrieval. Paid calls remain cost/quota bounded and user-initiated. Scheduled/background source coverage remains provider-free.


## Scheduled two-locality source coverage

An Owner-authorized provider-free monitor runs every 10–12 minutes as part of the Render KeepAlive visit. It polls one source at a time in round-robin order across the complete 40-source registry, with the fixed locality scope Chur + Tschiertschen and category `both`. The scheduled cursor advances on every tick to guarantee a first-pass poll of all sources in approximately 5.3–6.4 hours. Unfinished queues are continued separately by the provider-free one-source-at-a-time queue worker. Per-run outcomes are retained for coverage and yield analysis. The monitor never invokes Serper/Gemini and remains subject to the same public-access, robots, authentication and anti-bypass rules as manual discovery.


Sitemap expansion is bounded to 5,000 queued URLs per source checkpoint, uses canonical Set-based deduplication, prioritizes locality-bearing URLs, and yields to the event loop every 250 entries. Migration 051 deactivates the audited stalled session and clears its persisted queue.


## Locality-first search entry points

Sources can define reusable `searchUrlTemplates` and exact `searchUrlTemplatesByLocality` routes keyed by canonical locality ID. Discovery expands these URLs and queues exact locality routes first, reusable source/regional search pages second, and only then the source homepage and sitemap indexes. The homepage is a navigation fallback, not the first page to poll when a search route is configured. Routes must be credential-free HTTPS URLs on the registered source host. Never invent query parameters or claim a route is locality-filtered unless the source's URL/page behavior confirms it. Sources without a verified search route retain the public homepage/sitemap fallback. The current verified route set covers Ferienhausmiete (Tschiertschen), Flatfox, Tutti, Anibis, Flatradar, ImmoScout24, Homegate, Newhome, Comparis, immobilier.ch, UrbanHome, RealAdvisor and Homematch (Chur); regional routes may still require the page-level locality check. Tourism and reference-data feeds are discovery leads, not automatically qualifying long-term rentals.


## Owner decision D-IMMOGR-040 — expanded locality seeds and retrieval (2026-11-30)

Maintain verified public source-search routes, regional/category seeds and locality-specific templates, prioritizing exact locality seeds for Chur and Tschiertschen. Queue locality-specific routes before reusable regional/search routes and homepage/sitemap fallbacks. URL locality terms (name, canonical ID, postcode) are queue-priority hints only; content matching and listing qualification remain independent. Route inventory should record verified status, exact-locality versus regional scope, locality coverage, and source host. Add templates only after confirming the public route; do not guess URL/query conventions.

For a configured locality seed, allow up to 30 seconds or two bounded attempts (cold-source default remains 15 seconds), subject to the overall deadline, fairness, cancellation and diagnostics. Concurrency should scale to selected sources (up to 32 configured sources) without unbounded fanout. For JS-heavy permitted public pages, use Jina Reader as a fallback only when ordinary retrieval is incomplete; store retrieval-method provenance and never use it to bypass robots, login, paywall, CAPTCHA, denial or technical restrictions.

Foreground searches may use all configured and approved search methods, including direct source search, Serper, Google Search grounding via Gemini and other integrations/scripts. Preserve candidate provenance and per-method outcomes, deduplicate without losing provenance, and keep provider costs/quotas bounded. Scheduled/background coverage remains provider-free unless separately approved. Provider output is discovery evidence only; it does not relax the same-page five-fact Search Result gate.


## Implemented discovery behavior (D-IMMOGR-040/041)
Configured exact locality routes are prioritized, then reusable/regional seeds, then homepage and sitemap. Source templates support locality slug/name/canonical ID. Locality-bearing URLs receive queue priority. Seed attempts have a bounded 30-second exception; ordinary source attempts remain 15 seconds. Selected-source workers scale to 32. Sparse JS shells may use Jina Reader only after direct public fetch and robots approval, and the retrieval method is recorded. Foreground discovery methods are additive; selected-source URL leads are not discarded merely because snippets omit locality. Locality is verified on acquired page content before evidence extraction. CI and production live search validation are pending.


## Additional verified locality seeds (2026-11-30)

The registry now includes public Chur entry points for Flatli, Lookmove (both duplicate registry IDs share the same public portal), and WGZimmer, plus the public Tschiertschen destination page for e-domizil. Lookmove and Flatli also have Graubünden-wide rental/category seeds. These are search/category pages, not qualifying listing evidence. WGZimmer is a room-share source and e-domizil is holiday inventory; the downstream rental/detail-page classifier rejects non-target categories. The remaining sources without verified locality routes use their homepage/sitemap fallback and configured Serper/Gemini domain queries; route coverage is tracked as open work, and unverified URL conventions are not guessed.

## Empty-result recovery update (2026-11-30)
Production diagnostics: the latest search attempted 58 candidate URLs; 24 retrieved pages, 14 were rejected as non-listing page types, and 10 were catalog pages (all RealAdvisor) that yielded zero detail links. The other 34 retrieval failures included robots restrictions/unavailability and HTTP 403 responses. Candidate noise included sale, parking, tourism, WG/room, press, agency and general homepage/catalogue URLs; Gemini Search was quota-exhausted. 
The discovery source list now excludes holiday-rental/tourism/public-social/room-share categories from long-term rental search, while preserving them in the registry/manual notebook. Search queries add explicit rental terms, selected locality and postcode, and negative filters. RealAdvisor's individual listing route is recognized; locality catalogs may expand to same-host detail URLs, which are then independently locality/evidence-checked. Sparse targets add nearby owner-defined localities in lower-priority fallback queries after primary localities, and cards are clearly labelled; primary locality remains the UI selection. Qualification criteria are unchanged.


## Tschiertschen accommodation benchmark sources (D-IMMOGR-044)

The registry includes the public Chur Tourismus Tschiertschen accommodation catalogue (`shop.churtourismus.ch/Tschiertschen/ukv`), selected public owner accommodation websites, the Tschiertschen-Praden municipal site and a public document archive. Holiday-rental and tourism-directory sources are eligible for unverified discovery leads. The Chur Tourismus `/ukv` route is a catalogue; individual `/ukv/house/<id>` URLs are detail candidates and must be fetched separately. The reference inventory in `data/tschiertschen_rentals.md` is evaluation-only and is never loaded into runtime search or result data.
