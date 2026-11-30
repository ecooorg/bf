> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product. This document is part of the current ImmoGR authority set.

# ImmoGR — Quality and Evidence Standard

## Non-negotiable evidence rules
- Every admitted listing has a fetched, specific detail page and a canonical URL match.
- Every mandatory fact is supported by an exact page quote or structured-data path.
- A snippet, search title, related-listing card, menu, footer, or page-level boilerplate cannot be used as listing evidence. Discovery leads are not listings and are never admitted or persisted as such.
- Contact ownership is explicit: platform contact, advertiser contact, property manager, and owner contact are distinct.
- Direct Rental requires positive evidence of a private owner and an actionable direct contact route; agency/intermediary listings remain review-only or rejected.
- Private Owner Prospect may include short-term/seasonal inventory. Three-year suitability is a prospect hypothesis for discussion, never a claim that the owner has committed to a long lease.
- Conflicting values are retained and marked unresolved; do not silently select one.
- Deterministic JSON-LD and visible-text extraction runs before any model call. LLM output is a hypothesis until independently checked against page evidence.
- No invented facts, no contact guessing, no false claim of private ownership.

Evidence coverage is mandatory for every required fact on every admitted result.

## Runtime quality gates

- Zero invented facts or fabricated URLs.
- Every qualified field has exact page evidence; unsupported fields remain unknown.
- Direct Rental is never qualified without private-owner and direct-contact evidence.
- Weekly, nightly and seasonal prices are never silently converted into monthly rent.
- Search leads remain visibly unverified until page retrieval and evidence checks complete.
- Failed sources are isolated and expose a concrete reason; one failure cannot erase results from another source.
- Old records are not described as currently available merely because they remain in the database.
- A production-ready release requires a successful real public-page retrieval and extraction path, not only a green unit-test suite.

## Owner classification
Classes: private owner, agency, management company, tour operator, intermediary, unknown. A personal name or phone number is not sufficient proof of private ownership. Company legal names, UID/imprint data, agency branding, platform syndication, and contact-page ownership are relevant evidence. Unknown must remain unknown rather than defaulting to private.

## Prospect score
The long-term suitability score is an explicitly labeled estimate based on property type, size, seasonal availability signals, local use, direct-owner evidence, and contact route. It must not imply a confirmed three-year lease offer or owner willingness.

## Human review
The UI must expose the evidence behind every mandatory fact, show unresolved conflicts, and record approve/reject/correct actions. Corrections become labeled evaluation data only after review; the system's own generated output is not a gold label.

## Manual observation evidence class

Manual research observations must be explicitly labelled `human_observed` and include the original URL, reviewer, timestamp, capture method and concise supporting notes. Do not label user-entered facts as server-fetched or machine-verified. Record unknowns as unknown; separate direct page statements from reviewer interpretation. Manual research evidence is sufficient to compare source value and prioritize follow-up, but any final Direct Rental admission must still meet its specific page-level evidence and source-access requirements.


## Retrieval and freshness controls

The remote page fetcher checks robots.txt before each origin, including redirect targets, and fails closed on denied or unavailable policy. It rejects private, reserved and non-global IPv6 targets. A successful detail-page fetch updates `last_checked_at`; a stale listing is eligible for a bounded recheck on later searches. Only explicit page removal (404/410) changes availability to unavailable. Rate limits, robots denial and access-control responses remain distinct failure reasons.

Cross-source deduplication requires evidenced identity anchors and preserves all source-page/evidence provenance. If anchors are insufficient or conflict, keep records separate rather than risk merging different homes.

## Hard result gate (Owner decision 2026-11-30)

No search-result card is returned or rendered unless the same concrete public detail page evidences all five facts: rental of an apartment or house; one of the exact 45 Graubünden targets; 3.5–5.5 rooms inclusive; CHF rent per month <= 2,000; and a direct detail URL for that property. Unknown or unsupported fields fail closed. Search snippets, catalogue pages, locality pages, category pages, sale offers and discovery leads cannot appear as results. Do not add private-owner or direct-contact requirements to this gate; the Owner's five criteria are exhaustive for search-result admission.
