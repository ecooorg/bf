> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product. This document is part of the current ImmoGR authority set.

# ImmoGR — Product Specification

**Status:** working search engine implementation · **Owner-approved:** 2026-11-27 · **Product:** independent replacement for retired ImmoFinder.

## Purpose
ImmoGR directly searches every Owner-selected source across its publicly linked catalogue, search, category and feed sections for the 45 target localities in Graubünden. It is an evidence-first property discovery and review product, not a continuation of ImmoFinder.

## Result categories

### Direct Rental
A specific apartment or house offered for long-term rental. Admission requires a target commune, a real listing detail page, an explicit monthly rent normalized to CHF, monthly rent no higher than CHF 2,000, evidence that the advertiser is a private owner (not an agency or intermediary), and a usable direct contact route. Every displayed fact must have page-level evidence. Unknown price, period, advertiser identity, or location means the record is not an admitted Direct Rental.

### Private Owner Prospect
A specific seasonal or holiday apartment/house in a target commune. Admission requires evidence of the actual property, private-owner status, and a direct public contact route. The property's suitability for a long-term rental of three years or more is a scored prospect hypothesis, not a fact or offer. CHF 2,000 is a negotiation reference only; it must never be shown as the object's published rent unless the page explicitly states it.

## Internal discovery and manual research stages
Live discovery may return current search-engine URLs as unverified leads. This is an intermediate queue, not a third admitted result category. Titles and snippets are not listing evidence.

The search engine polls every selected source, retrieves publicly accessible pages, parses structured and unstructured content, and extracts evidence-backed property candidates. On feed pages it matches individual article/card/post/list-item blocks against the selected locality and never combines unrelated feed entries. Source checkboxes are the sole owner control for whether a source is polled. Manual observations remain available as a separate owner-reviewed path and retain source URL and reviewer/timestamp provenance.

## Non-goals
- Reusing or repairing ImmoFinder.
- Treating search snippets, portal index pages, aggregators, or generic category pages as listings.
- Guessing owners, contacts, prices, rent periods, addresses, or willingness to rent long-term.
- Sending messages, emails, or applications automatically.
- Treating an HTTP response or a model-generated extraction as proof of current availability.

## Product principles
1. One candidate equals one concrete property and one canonical detail URL.
2. Discovery and evidence acquisition are separate stages.
3. Each fact has source URL, exact supporting quote or structured-data path, extraction method, and timestamp.
4. Owner identity and contact attribution are separate facts; a platform contact is not proof of private ownership.
5. Conflicts remain visible and lower confidence; the system never silently chooses a convenient value.
6. No record is promoted because a model says it is likely. Hard admission gates remain deterministic and inspectable.
7. The interface distinguishes verified facts, inferences, unknowns, and human-reviewed decisions.

## Geography
The final owner-approved scope is exactly 45 target localities in Graubünden, including Chur in the same unified selector. The canonical runtime/configuration/seed list is server/immogr/localities.ts, config/immogr/localities.csv, and migrations 033/035. Do not split Chur into a separate UI mode or change this scope without a new owner decision.

## User outcomes
The user can review concrete rental opportunities and credible private-owner prospects, understand why each result passed, inspect original evidence, and decide independently whether to contact the owner.


### Short-term private-owner prospects

Seasonal, weekly and nightly offers may appear in the separate Private Owner Prospect category when the advertiser is explicitly evidenced as a private owner and a direct contact route exists. A three-year commitment is not required or implied; the UI must state that long-term conversion requires owner confirmation. The budget gate uses a conservative monthly equivalent for CHF prices (weekly × 4.345, nightly × 30.4375) and admits only values at or below CHF 2,000/month. Unknown currency, period or price remains review-only.

## Owner hard rule — search-result admission (2026-11-30)

A card may enter the user-facing search-results list only when **all** conditions are positively established from the specific property's own public detail page: (1) apartment or house offered for rent; (2) exactly one of the 45 owner-defined Graubünden localities; (3) 3.5–5.5 rooms inclusive; (4) explicit CHF monthly rent no higher than CHF 2,000; and (5) a direct URL to that one property's detail page. Missing, ambiguous, inferred, catalogue, search/feed, sale, other property type, out-of-area, out-of-range room count, unknown/non-monthly/non-CHF price, or over-budget facts fail closed. Discovery URLs/snippets remain internal acquisition leads and are never search-result cards. Private-owner identity and contact-route status are not additional gates under this newer Owner rule.
