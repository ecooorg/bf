> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product.

# ImmoGR — Product Specification

**Status:** Owner-approved, 2026-11-30 (D-IMMOGR-047). The five-condition contract below governs Surface B only.

## Product purpose

ImmoGR helps the Owner persuade owners who rent accommodation short-term to offer it on long-term leases. The first task is to find those owners' public offers in the 45 Graubünden localities. The 28 Tschiertschen objects in `data/tschiertschen_rentals.md` are the original reference set of such offers and are used for evaluation only (D-IMMOGR-044/047).

## Result surfaces

- **Surface A — Owner Prospects (formerly "Private Owner Prospect").** Primary surface; active for Tschiertschen through the source-first search. Public accommodation detail pages fetched in the current run. Short-term pricing (night, week, season, on request) is expected. Unknown values are shown as unknown and never hide a card.
- **Surface B — Long-term rentals (formerly "Direct Rental").** The five-condition contract below, unchanged. Separate list; never mixed with Surface A.

Rules written for one surface must not be applied to the other.

## Surface A — Owner Prospect card

Built only from the title, text and URL of a page fetched during the current run; benchmark labels are never card titles.
Implemented in `SourceCard`: title, URL, host, locality, price text/amount/currency/period, rooms, excerpt, source ID, HTTP status, fetch time, all merged source URLs.
Required, OPEN: accommodation type; capacity; owner name, phone and e-mail exactly as published on the fetched public page; owner-type evidence (private, agency, platform or unknown, only when the page states it); retrieval method; classification as live, historical-only or commercial/hotel. Missing values stay unknown. Duplicates merge and keep every source URL; a fetched detail page outranks a brochure or search-result URL as the primary link.
Publicly published owner and contact data may be stored (Owner decision, D-IMMOGR-047); automated outreach or contact is prohibited.


## Surface B purpose
On Surface B, ImmoGR discovers public property pages and publishes only evidence-backed rental listings that satisfy the exact five-condition contract below. Discovery, acquisition, qualification and publication are separate stages.

## Surface B — long-term-rental qualification (five-fact contract)
The main Search Results list contains only apartments or houses offered for rent. A listing is admitted if and only if its own fetched public detail page proves all five conditions simultaneously:

1. The property is an apartment or house and is explicitly offered for rent.
2. Its locality is exactly one of the 45 Owner-defined Graubünden localities.
3. It has 3.5–5.5 rooms inclusive.
4. Its explicit price is CHF per month and no more than CHF 2,000.
5. The displayed URL is the direct URL of that specific property's fetched detail page.

Every condition is mandatory. Missing, ambiguous, inferred, conflicting or unsupported facts fail closed. A catalogue, search result, feed, homepage, generic locality page, sale listing, room, chalet, other canton, out-of-range room count, unknown/non-CHF/non-monthly price, or over-budget offer is never published as a Search Result.

Private-owner identity, advertiser identity, contact route, seasonal classification and minimum rental term are not additional admission conditions. They may be retained as separate research metadata where lawfully and appropriately available, but must never promote, demote or block an otherwise qualifying listing.

## Surface B — exact card
Each card contains exactly four elements and no other text:
- Locality
- Price
- Number of rooms
- Direct link to the specific listing

No title, description, badge, owner, contact, availability, source name, score, evidence snippet or explanatory text may appear on the Search Result card.

## Surface B — discovery and internal research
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
- Presenting a Surface A prospect as a long-term rental offer, or applying the five-condition gate to Surface A.
- Publishing unverified leads, research notes or catalogue pages as listings.
- Automated outreach, applications or contact.
- Claiming live availability solely because a listing remains stored.


## Discovery method policy (legacy engine and Surface B)
Foreground searches may use all configured approved search methods and merge their unverified candidates. Direct source polling prioritizes verified locality routes. Candidate snippets/URL text are discovery hints, not locality evidence; fetched pages are checked before result qualification. Paid calls remain cost/quota bounded and limited to user-triggered searches. Jina Reader fallback is limited to sparse JS-rendered public pages after robots/access checks.
