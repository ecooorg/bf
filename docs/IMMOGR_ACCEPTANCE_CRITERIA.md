> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product.

# ImmoGR — Acceptance Criteria

## A0. Source discovery observation (separate from qualification)

A publicly retrieved accommodation or rental page may be reported as a discovery observation when its source URL is registered and the page is successfully fetched under the public-access rules. Discovery observations MUST preserve unknown values. Missing monthly price, room count, rental term, availability, or owner identity is not a reason to hide the source observation.

For the Tschiertschen benchmark, the source-first manifest is a list of retrieval targets, not preloaded results. A target counts as observed only after a successful live fetch in the current run. Report every source URL outcome, including blocked, failed and unsupported PDF targets. Never count the benchmark title or expected facts as a discovered result.

## A. Long-term rental qualification (all mandatory; not a discovery gate)
A Search Result is admitted only if its own successfully fetched public detail page proves:
- apartment or house;
- explicitly offered for rent;
- exactly one of the 45 canonical Graubünden localities;
- 3.5–5.5 rooms inclusive;
- explicit CHF monthly rent <= CHF 2,000;
- direct URL to that same specific property detail page.

The page must be classified `listing_detail`. Each mandatory fact has a separate evidence record from the same source-page ID. The source-page final URL equals the canonical listing URL. Any unknown, missing, ambiguous, conflicting or unsupported fact fails closed.

## B. Explicitly excluded gates
Private-owner identity, advertiser class, direct contact route, seasonal category, minimum lease term and three-year suitability must not be required for admission. A valid listing from an agency or with platform-only contact still passes if and only if all five admission conditions pass.

## C. Room and price boundaries
- 3.4 rooms: reject.
- 3.5 rooms: accept if all other conditions pass.
- 5.5 rooms: accept if all other conditions pass.
- 5.6 rooms: reject.
- CHF 2,000/month: accept if all other conditions pass.
- CHF 2,000.01/month: reject.
- EUR, unknown currency, weekly, nightly, seasonal or unknown period: reject.
- A non-rental or property type other than apartment/house: reject.

## D. URL and page validation
- A catalogue, search, feed, homepage, profile, login, locality or generic category page never qualifies.
- A URL regex or numeric path token alone never proves a detail page.
- The actual fetched page must be classified `listing_detail`; its final URL is the displayed property URL.
- An invented URL, unrelated supplied link or cross-source redirect is rejected.

## E. UI
- Main Search Results contain only qualified listings.
- Each result card contains exactly locality, price, room count and direct listing link; no other text or fields.
- Discovery leads remain internal/unverified and never appear as Search Result cards.
- Manual research and personal notes use a separate authenticated notebook.

## F. Regression and delivery
- Tests cover all five positive conditions, missing evidence, cross-page evidence, exact locality allowlist, catalogue rejection, invented URL rejection, room boundaries and price boundaries.
- Tests explicitly prove that owner class and contact method do not affect qualification.
- Core CI runs tests and production build on pushes to main.
- Verify CI and the exact Render deployment commit before claiming release. Live search remains separately authorized.
