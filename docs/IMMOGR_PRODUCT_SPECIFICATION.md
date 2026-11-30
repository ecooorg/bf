> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product.

# ImmoGR — Product Specification

> **Current benchmark search UI override (Owner decision 2026-11-30):** The user-facing Tschiertschen search is now source-first, not a long-term-rental filter. It renders cards from actual public property-detail pages fetched in the current run. Unknown price, price period, rooms or rental term never suppress a source card. The old strict five-condition result contract below is retired for this benchmark and may not be called by the foreground search.


**Status:** Owner-approved search-result contract, 2026-11-30.

## Purpose
ImmoGR discovers public property pages from Owner-selected sources and publishes only evidence-backed rental listings that satisfy the exact five-condition contract below. Discovery, acquisition, qualification and publication are separate stages.

## Historical long-term-rental qualification category (not used by benchmark foreground search)
The main Search Results list contains only apartments or houses offered for rent. A listing is admitted if and only if its own fetched public detail page proves all five conditions simultaneously:

1. The property is an apartment or house and is explicitly offered for rent.
2. Its locality is exactly one of the 45 Owner-defined Graubünden localities.
3. It has 3.5–5.5 rooms inclusive.
4. Its explicit price is CHF per month and no more than CHF 2,000.
5. The displayed URL is the direct URL of that specific property's fetched detail page.

Every condition is mandatory. Missing, ambiguous, inferred, conflicting or unsupported facts fail closed. A catalogue, search result, feed, homepage, generic locality page, sale listing, room, chalet, other canton, out-of-range room count, unknown/non-CHF/non-monthly price, or over-budget offer is never published as a Search Result.

Private-owner identity, advertiser identity, contact route, seasonal classification and minimum rental term are not additional admission conditions. They may be retained as separate research metadata where lawfully and appropriately available, but must never promote, demote or block an otherwise qualifying listing.

## Historical exact long-term-rental card
Each card contains exactly four elements and no other text:
- Locality
- Price
- Number of rooms
- Direct link to the specific listing

No title, description, badge, owner, contact, availability, source name, score, evidence snippet or explanatory text may appear on the Search Result card.

## Discovery and internal research
Discovery may collect locality-relevant public URLs and snippets as internal unverified leads. They are not Search Results and must not be rendered in the main result list. The pipeline is: discovery lead → public-page retrieval → page classification → extraction → evidence validation → five-condition qualification → persistence/publication. A lead becomes a result only after all gates pass.

Manual observations, local-page imports, seasonal prospects and personal research notes belong in a separate authenticated notebook. They must not be mixed into Search Results or count as qualified listings.

## Geography
The scope is exactly the 45 canonical localities in `server/immogr/localities.ts`, `config/immogr/localities.csv` and the aligned database seed. Chur is one of the 45 in the same unified selector.

## Evidence and safety
- Each of the five facts must have its own exact quotation or structured-data evidence from the same fetched detail page.
- The stored source-page final URL must equal the listing's canonical URL.
- Never invent facts or URLs; preserve conflicts and reject unresolved mandatory facts.
- Respect robots.txt, public access boundaries, SSRF protections, redirects, response-size and timeout limits. Never bypass login, paywalls, CAPTCHA or other technical access controls.
- Foreground search may invoke all configured/approved discovery methods; provider candidates remain unverified and must not replace fetched-page evidence. Paid calls remain cost/quota bounded and are limited to Owner-triggered searches.

## Non-goals
- Reusing or repairing ImmoFinder.
- Publishing unverified leads, research notes or catalogue pages as listings.
- Automated outreach, applications or contact.
- Claiming live availability solely because a listing remains stored.


## Discovery method policy
Foreground searches may use all configured approved search methods and merge their unverified candidates. Direct source polling prioritizes verified locality routes. Candidate snippets/URL text are discovery hints, not locality evidence; fetched pages are checked before result qualification. Paid calls remain cost/quota bounded and limited to user-triggered searches. Jina Reader fallback is limited to sparse JS-rendered public pages after robots/access checks.
