# ImmoGR — module instructions

**Scope:** ImmoGR code, UI, API, archive, data, research, tests and all ImmoGR documentation. These rules are module-specific and supplement repository-root `AGENTS.md`. They do not define a fourth BiForge agent.

## 1. Mission and authority

The mission is a Potential Landlord Register: independently identify residential units with rental history in a selected locality, preserve evidence and rental episodes, and research evidenced owner/landlord/host/manager roles and public contact routes. The canonical mission and method are `docs/IMMOGR_MISSION_AND_METHOD.md`; read it for product/research tasks. The remaining domain authorities are mapped in `docs/DOCUMENTATION_HIERARCHY.md`.

## 2. Explicit task-mode matrix

| Mode | Trigger / scope | Network policy | Allowed work | Forbidden work |
|---|---|---|---|---|
| Code, UI and API | Implementing or using the ImmoGR application, including the **New search** button | No external search-engine/provider calls from the button. The button reads only the selected locality's checked-in archive. | Local archive parsing, validation, persistence, rendering and diagnostics. | DuckDuckGo, Serper, Gemini grounding or shared BiForge carousel from the button; remote fallback when archive is empty. |
| Scheduled archive collection | Approved collector/workflow, separate from the button | Only the source/provider adapters and public endpoints explicitly registered and permitted by the current source strategy/configuration. | Discover/capture sources, persist source/page coverage and extracted evidence; bounded and resumable processing. | Unregistered provider expansion, access-control bypass, unbounded crawling, automated outreach. |
| Manual public-web enrichment | Explicit Owner request to research/enrich a defined set of current cards or contacts | Open-web search is permitted for the requested manual research, subject to law, privacy, source terms and access controls. | Inspect public pages, property detail pages, official agency/manager pages, public business directories and contact/imprint pages; capture role, directness, provenance and date checked. | Treating snippets as evidence; crawling onward indiscriminately; inferring ownership from a contact; calls/messages/forms/outreach; sensitive or non-public data. |
| Local archive review / audit | Inspect existing archive, source, card or evidence records | Local/repository data only unless separately authorized as manual enrichment. | Validate provenance, coverage, parser output, conflicts and gaps. | Using benchmark/reference property lists as discovery seeds or enrichment inputs. |

If the task does not clearly identify a network mode, default to the least network-capable mode that can complete it. Do not let the manual-enrichment permission leak into the application button or scheduled collector.

## 3. Canonical archive and card flow

- The button operates only on the selected locality's checked-in archive. Empty archive means “not yet collected”, never “no properties exist”.
- The canonical user-facing property-card registry is `data/immogr/registry/properties.jsonl`. Locality archives are ingestion/provenance material; `excluded-properties.jsonl` is audit metadata only.
- Selecting a locality loads existing saved cards. New search extracts from already captured documents for that locality, persists evidence and refreshes cards; it does not discover external sources.
- Scheduled collection and extraction are separate resumable processes. Respect bounded batch, memory, time and cache budgets recorded in the current architecture/operations docs.
- Keep source records, physical properties, rental offers, people/organisations, roles, contacts, evidence and prospect assessments as separate entities.

## 4. Non-destructive identity and preservation invariant

This rule supersedes every earlier merge, deduplication, exclusion or aggregate-handling rule wherever it conflicts.

1. Every existing `propertyId` must remain represented after every successful write, migration, canonicalization, export and UI projection.
2. Distinct `propertyId` values are distinct cards. Never merge, collapse, overwrite, suppress, hide or omit one ID because address, URL, title, rooms, area, building or other attributes appear similar.
3. For the exact same `propertyId`, enrich additively: union new evidence, aliases, rental episodes, roles and contacts with provenance; preserve prior values and conflicts.
4. Similarity, exact-address matches, listing URLs, EWID, unit references and aggregate/building heuristics may generate review annotations or candidate links only. They are not permission to merge distinct IDs.
5. Incomplete, ambiguous, aggregate-looking, building-level or questionable records remain in the canonical registry and rendered inventory if they are already saved or are plausible residential leads. Add review flags and uncertainty; do not delete them.
6. A definitely non-residential newly extracted item may be classified as non-property only before it is admitted as a plausible residential lead. That classification must not remove or hide an existing saved `propertyId`.
7. The exclusion ledger is never a substitute for a user-facing record and never suppresses the same record from the canonical registry or compact HTML.
8. Every registry write must compare pre-write and post-write `propertyId` sets and fail closed if any pre-existing ID is missing. Regression tests cover incomplete, ambiguous, aggregate-looking, building-level, flagged and same-address/different-ID cases.
9. Every locality archive write must union the worker proposal with the latest remote snapshot before commit; stale workers must not overwrite newer records.

Do not describe this as “deduplication of cards”. Identity resolution may suggest that two records refer to the same real-world dwelling, but until an explicit Owner-approved migration policy says otherwise, preserve both IDs and annotate the possible relationship.

## 5. Research and evidence rules

- The research unit is an independent self-contained residential unit, not a URL, page, listing, source or agency.
- Historical-only rental evidence is valid. Current availability, monthly rent, price, room count, capacity, known owner/contact and live detail-page status are not admission gates.
- Preserve every relevant catalogue page and entry with source, page/entry locator, quotation/field, publication/retrieval dates and confidence.
- Separate owner, landlord, former owner, host, co-host, manager, agency, platform, broker and tourism-office roles. A contact is not automatically an owner.
- Keep unknown facts unknown. Do not invent property addresses from contact postal addresses.
- Report source/page/entry coverage, candidates, verified units, unresolved records, owner-role attributions and direct/intermediary contacts separately. Never count URLs or pages as properties.
- Reference lists and benchmark targets are not search inputs. Any post-hoc comparison requires explicit Owner authorization after the result set is frozen.

## 6. External access, privacy and outreach

Use lawful public retrieval only. Respect robots, authentication, paywalls, CAPTCHA, rate limits, privacy, copyright, retention and technical controls. No sensitive-data inference. No automated outreach, enquiries, bookings or contact submissions. Manual research means reading public material, not contacting people.

## 7. Evidence recency gate for search-quality claims

For every claim that a code change improved/worsened search results, first establish the exact deployed commit and live timestamp. Only runs started after that deployment and tied to that exact commit/environment qualify as post-change evidence. Otherwise label them historical or NOT_VERIFIED. Do not mix cached cards, pre-deploy runs or old counters into post-change totals.

## 8. UI and delivery

- Application cards and compact HTML use the same canonical display model.
- Property identity and uncertainty must not be hidden by presentation filters. Collapsed detail sections may hide supplementary fields, not the existence of a saved card.
- Distinguish code status, tests, CI, deployment, archive coverage and user-value outcomes.
- For any manual research task, deliver the requested records/results before ending; do not force a “Next actions” block on every response.
