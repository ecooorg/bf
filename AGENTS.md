# ImmoGR — mandatory counted manual-enrichment runbook (Owner instruction, 2026-12-04)

This section is the execution contract for every new assistant session and every user request to find additional information for a specified number of existing property cards. It takes precedence over older ImmoGR workflow notes wherever they conflict. It does **not** authorize changes to the archive collector, the in-app New Search button, or scheduled workflows.

## Trigger and exact scope

When the user says, for example, "find additional data for the next N properties", "enrich the next N cards", or gives an equivalent explicit count:

1. Treat the number as an instruction to complete exactly that many **next not-yet-researched canonical cards**, not as a suggestion or a request for a plan. Do not ask for confirmation, propose a pilot instead, or stop after reporting findings.
2. Use `data/immogr/registry/properties.jsonl` as the sole inventory and write target. Preserve the existing canonical order. Use `data/immogr/enrichment/manual-research/progress.json` as the durable cursor and completed-card ledger. Select the next N card IDs after the cursor, skipping IDs already recorded as completed; never silently skip an unresolved card. If the ledger is missing or inconsistent, reconcile it against Git history and the canonical registry before researching; do not guess the cursor.
3. Research all N selected cards in this run. A card with no new findings still counts as researched only after the required searches and checks below have actually been performed and the outcome/limits recorded. If a source is blocked or time prevents completion, mark that card PARTIAL/BLOCKED in the ledger and continue where feasible; do not advance the completed cursor past it or claim the requested batch is complete.
4. Do not expand or shrink the batch based on data quality, locality, apparent duplicates, or ease of research. Never delete, hide, suppress, merge away, or omit a card. Preserve all 525 existing cards and every earlier contact and source.

## Per-card research procedure (mandatory)

For each selected card, independently:

1. Read the full canonical record, including display name, aliases, full/partial address, postcode, locality, property/building/project names, room/area/type, rental episodes, all contacts and roles, every evidence entry and its source IDs. Where relevant inspect the original source context in the repository; do not rely only on shortened evidence quotes.
2. Build exact and variant searches from the address, postcode/locality, title, aliases, building/project name and historical listing/source IDs. Search in the relevant local languages (German, Romansh, Italian, French and English). Search the public web for property-specific listings and archives, official owner/host/operator/manager/agency pages, tourism/accommodation directories, public business directories, official company-register-derived pages and other relevant lawful public sources.
3. Open and inspect actual detail pages and official source pages. Search snippets are discovery leads only, never sufficient evidence for extracting a name, role, phone, email, price, floor, area, availability or ownership. Check that the page refers to the exact property/unit, not merely the locality, street, neighbouring number, building, agency or a different unit in the same complex.
4. Capture all relevant public professional/business contacts evidenced as involved in renting, hosting, marketing, managing, brokering, administering or arranging the specific property, whether current or historical. Include owners/landlords where evidenced, hosts, co-hosts, named advertisers, property managers and staff, agencies, brokers, letting agents, booking intermediaries and responsible representatives. Do not narrow the search to owners.
5. For every new or corrected fact, preserve the source URL, page/document title, retrieval date, supporting concise evidence, confidence and review status. For contacts also preserve the exact published value, person/organisation, evidenced role, directness, time context and property-linkage class. Keep `property_linked`, `building_or_address_candidate`, `regional_routing_contact` and `historical_contact` distinct. Address association or project involvement alone is not proof of a current mandate.
6. Never infer legal ownership from an advertiser, host, agency, manager, developer, directory entry or contact address. Only label a person/entity owner or landlord when the source explicitly supports that relationship. Keep uncertain but plausible candidates with an appropriate candidate role, medium/lower confidence and `requires_confirmation`; do not promote them to confirmed owner.
7. Update all defensible missing fields, not only contacts: property identity and aliases, unit-level characteristics, floor, price and price period, rental dates/episodes, current marketing status, direct property URL, roles and public contacts. Do not transfer building-level GWR facts to an individual dwelling without a defensible unit match. Do not replace reliable existing facts with weaker conflicting data.
8. Record useful negative findings narrowly (which source/page/query was checked and what it did not establish). Never claim that no contact, owner or listing exists universally based on a finite search. Respect robots, terms/access controls, paywalls, CAPTCHA and rate limits. No calls, emails, messages, enquiry/form submissions, automated outreach, private-data collection, or access-control bypass.

## Write-through to GitHub main — required

1. Make additive, provenance-backed changes directly in `data/immogr/registry/properties.jsonl`. Preserve every untouched line/card, all existing evidence, contacts, roles and rental episodes. Do not use a staging branch, feature branch, fork, pull request or draft PR.
2. Update `data/immogr/enrichment/manual-research/progress.json` after each completed card (or in a small, recoverable sequence of commits): record the card ID, completion date, outcome, source families actually checked, and whether the pass is COMPLETE, PARTIAL or BLOCKED. Advance the cursor only over consecutively completed cards. A zero-finding but fully researched card may be COMPLETE with explicit searched-source coverage; a partial search is not COMPLETE.
3. Commit the canonical data and progress ledger directly to GitHub `main` as soon as the evidence is verified. Do not wait for the user to approve individual findings. The user's explicit count request authorizes these non-destructive, additive data updates. Do not create branches or PRs.
4. Before editing, fetch the current file and SHA. Before finishing, re-fetch the changed canonical records and progress ledger to verify that the commit is on `main`, the JSONL parses, exactly the intended card IDs were processed, provenance is present, no cards were lost, and prior evidence/contacts were preserved. If a write fails or concurrent changes invalidate the SHA, fetch the latest version, reconcile and retry safely; never overwrite concurrent work.
5. Do not modify Render services, application code, archive-collector behavior, scheduled workflows, or the in-app search behavior as part of a card-enrichment batch unless the user separately requests that work.

## Completion response

Report the requested N and the exact number actually completed; list each processed card by ID/address with concise new findings or "no defensible new finding" and the source/coverage limits. Separately count new owner/landlord attributions, direct contacts, intermediary contacts, unresolved candidates, partial/blocked cards and unchanged cards. State the GitHub `main` commit(s) and link to the changed registry/ledger. Never report a batch as complete if any selected card remains PARTIAL or BLOCKED. Do not substitute an essay or a proposal for the actual research and write-through.

## Durable progress and first completed batch

The initial pilot completed a research pass over the first ten canonical cards in this order: `backup-54e37c9540c46802a4`, `backup-fb13bab89fe0b2ba85`, `other-096`, `other-073`, `other-084`, `other-083`, `backup-49dc0a4a975e74879e`, `other-085`, `backup-2e4bd4ff59e11b63e1`, `other-180`. The next counted batch therefore starts at canonical position 11. The first pilot's one direct card enrichment and its research report are committed; see `data/immogr/enrichment/manual-research/pilot-first-10-2026-12-04.md`.

---

> **ImmoGR canonical-only card-source directive (2026-12-04, latest Owner instruction):** `data/immogr/registry/properties.jsonl` is the only source of property cards. The application screen, saved-card API and the single compact HTML view must be derived exclusively from this full canonical registry. Per-locality archive files are ingestion staging and source-document provenance only; they must never be used as a fallback card source. `data/immogr-properties-compact.html` is the only derived card file permitted in the repository. Do not generate or retain a Markdown card export, a second/full HTML card export, or a legacy saved-card JSON file. Every correction, split, exclusion and deduplication must be made in the canonical registry and its audit ledger first; then regenerate the compact HTML and screen from that registry. Retain plausible residential research leads even when address, room count, rent/price or dwelling area is missing. Mark them `needs_review` / `requires confirmation` and research the missing fields. Missing information is never by itself a deletion or exclusion reason. Exclusions require evidence that a record is outside the residential target or a confirmed duplicate; do not change these rules without explicit Owner approval. Use one consistent user-facing review label. This instruction supersedes any older ImmoGR directive that requires a separate final card export or allows the screen to fall back to staging data.

> **ImmoGR compact-card presentation directive (2026-12-04):** The compact HTML export and application screen use one uniform card layout: the content starts with an alphabetical four-column locality index showing object counts; cards are grouped by locality and sorted alphabetically by title. The primary visible card fields are locality via its group heading, address, property type and characteristics, a verified direct page for that exact object when available, room count, price, Google Maps link, contact information and short description. A direct object page must be a stable, property-specific detail URL whose evidence matches the card identity; never substitute a locality/category feed, portal search results, agency home page or contact/impressum page. If no qualifying URL exists, display `No direct link found`. All remaining supplementary fields and provenance stay behind a collapsed `Additional details` disclosure. All anchors and disclosure summaries use standard blue link styling. Include all 45 target localities in the index, including zero-count localities.

> **Owner deduplication override (2026-12-04):** For user-facing ImmoGR cards, merge records when locality, normalized full address, room count and dwelling area all match exactly. Title, price and portal URL do not block a merge. Union all unique evidence, aliases, rental episodes, roles and contacts with provenance. If room count or dwelling area is missing, do not merge by this rule.

> **Owner deduplication override (2026-12-04):** For user-facing ImmoGR cards, merge records when locality, normalized full address, room count and dwelling area all match exactly. Title, price and portal URL do not block a merge. Union all unique evidence, aliases, rental episodes, roles and contacts with provenance. If room count or dwelling area is missing, do not merge by this rule. This newer explicit Owner instruction supersedes earlier same-address/unit-identifier restrictions for this exact matching case.

> **ImmoGR Owner-authorized external contact research directive (2026-12-03):** For the current contact-enrichment task, manual external web research is explicitly authorized. Use the canonical `data/immogr/registry/properties.jsonl` as the target inventory and use each card's display name, aliases, address, locality and listing references as search seeds **only to discover public contacts linked to that existing property**. Search public rental portals, listing aggregators, official property/agency/manager websites, local tourism directories, public business directories and official contact/imprint pages. Inspect the underlying page, not only a search snippet. Capture all relevant named people, hosts, landlords, property managers, agencies, brokers, booking intermediaries and public tourism-office contacts, including phone, email and website. Keep exact property-linked contacts distinct from merely address-associated candidates; label the latter unverified and medium confidence. Never infer legal ownership from a listing advertiser, host, agency, directory address or contact person. Preserve exact source URL, page title, date checked, role, directness and review status. This manual workflow does not change the archive-only behavior of the ImmoGR button or scheduled archive collector; no automated outreach, calls, messages, form submissions, access-control bypass or paid search provider usage is authorized.
> **ImmoGR canonical registry owner directive (2026-12-03):** `data/immogr/registry/properties.jsonl` is the only runtime source for all ImmoGR property cards, searches, screens and internal tools. Per-locality `archive/<locality>/properties.jsonl` files are ingestion staging only; `saved-cards.json` has been retired and must not be restored. Rebuild and persist the strict JSONL canonical registry after every extraction/enrichment cycle. Admit only independent apartments, houses and chalets; exclude hotels/rooms, parking, lift access, offices, commercial premises, generic accommodation search pages and other non-dwellings. Deduplicate only by a true listing-detail URL, unique GWR dwelling EWID, or matching address plus explicit unit identifier and compatible dwelling characteristics. Agency contact/impressum pages, locality search/category pages, address alone, EGID and EGAID are not dwelling identities. Merge all unique public contacts, evidence, roles, aliases and rental episodes while preserving each contact's source, role, directness and review status. Retain ambiguous same-address units separately and flag them for manual duplicate review. All future intake must use the same canonical identity and residential-admission rules.

 > **ImmoGR recovery-source directive (2026-12-04):** The immutable original 401-card recovery document at `data/immogr/recovery/PROPERTY_CARDS_ARCHIVE_401.original.md` is audit-only provenance. Its one-time migration into the canonical registry is complete; do not read it during future rebuilds or runtime rendering. Never overwrite the original. The only source of user-facing cards is `data/immogr/registry/properties.jsonl`.

> **ImmoGR all-localities startup view (Owner-confirmed 2026-12-03):** On application startup, the ImmoGR page defaults to one combined read-only view of the canonical `data/immogr/registry/properties.jsonl` registry across all 45 target localities, including Chur. Every card is labelled with its locality. The locality selector filters to one locality. No startup read triggers source discovery or property extraction.
>
> **ImmoGR current button directive (Owner-confirmed 2026-12-02):** Selecting a locality immediately displays its saved cards. Pressing **New search** MUST synchronously invoke locality-scoped extraction over that locality's already captured archive documents, persist new/updated property records to GitHub `main`, then refresh the visible cards. Repeated presses must skip unchanged documents by parser-version + extracted-text SHA-256 and add only newly discovered properties/evidence, merging into existing property identities. The button MUST NOT perform external web search or source discovery; scheduled collection remains separate.
>
> **ImmoGR incremental processing directive (Owner update 2026-12-03):** The GitHub Actions archive collector runs every 5 minutes in sequential batches of five localities. Before each collection batch, `scripts/immogr-contact-audit.mjs` scans all 45 locality archives and writes a source-to-card contact omission report plus counts of cards still lacking captured contact data to the GitHub Actions step summary. Public rental portal landing pages expand their per-property detail links immediately, even when unrelated locality leads remain pending; detail links remain restricted to the same HTTPS host and locality-relevant archive hints. It only flags explicit phone/email/contact-address/name signals in the matching archived source context; it never invents details or treats unrelated footer contacts as property contacts. Localities with zero canonical residential cards are prioritized first; the durable discovery cursor rotates through the 45-locality target set, so nine successful batches cover all 45 in approximately 45 minutes under normal workflow/network conditions. For each selected locality, registered archival/catalogue providers are probed and up to one pending source is captured before moving to the next locality, within a 240-second budget. Scheduled property extraction remains a separate 10-minute workflow. Both workflows persist to GitHub `main` with the built-in repository token. Render KeepAlive is liveness-only by default and is not the scheduler. A manual button request bypasses scheduled cursors and processes exactly the selected locality. Wayback CDX is cooled down for 24 hours per locality.
>
> **ImmoGR binding owner directive — current (2026-12-02):** ImmoGR is a 45-locality historical-archive system. The button processes only already captured documents in the selected locality archive checked into `data/immogr/archive/<locality-id>/` on GitHub `main`; it does not discover new external sources. The 4 pilot localities remain calibration archives; 41 additional target localities are enabled in `locality-index.json`. External general search engines and provider-grounding calls remain disabled for the archive collector and the ImmoGR button; manual Owner-authorized external contact research is permitted as a separate workflow. The separate collector uses registered official locality portals, the Swiss newspaper archive, E-Periodica, SwissCollections, Internet Archive, OpenAlex and direct public archival indexes such as Wayback CDX. An empty archive means there are no documents to process yet, not that no properties exist. Results are evidence-backed independent residential units, not URLs or pages. See `docs/IMMOGR_MISSION_AND_METHOD.md`.
>
> **ImmoGR verification workflow (2026-12-02):** `.github/workflows/immogr-self-test.yml` runs focused archive parser/processor regression tests and a production build on relevant changes, daily, or manual dispatch. It is read-only against production archives and does not call external search providers. Parser changes must bump `PROPERTY_EXTRACTION_PARSER_VERSION` so prior zero-candidate checkpoints are reconsidered once.\n>\n> ImmoFinder was permanently retired on 2026-11-27. It is historical archive only and is not a source of current requirements.


> **ImmoGR absolute card-preservation and broad decision-maker contact research directive (Owner instruction, 2026-12-04):** Never delete, discard, suppress, hide, omit from the canonical registry, or remove from user-facing card inventory any existing ImmoGR property card or plausible property lead because the assistant considers the evidence insufficient to identify the dwelling, because address/unit details are incomplete, because no owner/contact is known, because data is sparse/conflicting, or because a record appears duplicative. This prohibition applies to all existing cards, including every card currently in the canonical registry. Preserve uncertain and overlapping records as separate cards and flag their uncertainty/possible relationship for review; do not resolve uncertainty by deletion or premature merging. Missing identity information is a research task, not an exclusion reason. For every saved card, actively and repeatedly investigate missing identity fields and all other gaps using every relevant accessible internal archive/document/evidence source and lawful public external source; search aliases, historical/current addresses, listing names and references, source context, rental episodes, public institutional records, tourism catalogues, property/agency/manager pages, archived pages and public directories as applicable. Do not claim exhaustive coverage unless the sources actually searched and their limits are recorded. Contact research MUST NOT be restricted to legal owners or current owners. Capture every publicly published contact of any person or organisation with evidence of having participated, now or historically, in a decision, arrangement, management, marketing, brokerage, hosting, letting or transfer of the specific property's rental: owners, former owners, landlords, lessors, hosts, co-hosts, managers, property-management staff, agencies, brokers, letting agents, booking intermediaries and other responsible representatives. Preserve historical and current contacts separately where useful; record the person's/organisation's evidenced role, whether the relationship is direct or intermediary, time/context, exact property linkage, source URL/document/page, date checked, confidence and review status. A contact need not be an owner to be relevant. Do not infer ownership or decision-making authority without evidence, do not attach unrelated footer/neighbour contacts, and do not collect or expose non-public personal contact details; use lawful publicly available contact information and respect access controls, privacy and retention requirements. Preserve all prior evidence and contacts; enrichment is additive and provenance-backed. This Owner instruction supersedes any conflicting ImmoGR rule that permits deletion/exclusion, requires merging/removal of a card, limits contact research to owners/landlords, or otherwise narrows the set of relevant rental decision-makers.

# AGENTS.md — Hard Gates, Delivery Rules, and Session Protocol

> **Owner instruction — immutable property cards and exhaustive rental decision-maker research (2026-12-04; binding):** The canonical registry currently contains 525 saved cards. All 525 are research obligations and must remain represented in the canonical registry and user-facing inventory. Never delete, discard, suppress, hide, omit, archive out of the active inventory, or merge away any card or plausible property lead because evidence is insufficient, identity/address/unit is incomplete, owner is unknown, contacts are absent, records conflict, or a record looks duplicative. Do not invent thresholds for "enough data" that exclude a card. Preserve overlapping/uncertain records separately and annotate the uncertainty. Missing information increases the research obligation; it is never an exclusion reason.

> For every saved card, perform a fresh, card-by-card research pass across all relevant accessible internal and external sources, not only the 421-card subset covered by earlier reports. Use internal archives, full source documents and surrounding text, saved listings, source indexes, locality/property archives, official public registers, historical and current web pages, tourism/accommodation catalogues, agency and property-manager sites, public directories, archived pages and search-engine-indexed material where lawfully accessible. Search names, aliases, addresses, partial addresses, building/project names, unit labels, locality/postcode combinations, historical listing references and rental episodes. Record which source classes were actually checked, the query/identity variants used, dates checked, useful negative results and access limitations. Never claim exhaustive research where coverage cannot be demonstrated.

> **Contact scope is deliberately broad and must not be narrowed to owners.** Capture publicly available contact details for every person or organisation with evidence of having participated, currently or historically, in a decision or practical arrangement to offer, market, manage, broker, host, administer, approve, negotiate, place, or transfer the specific property into rental. This includes (without limitation) current/former owners, landlords, lessors, hosts/co-hosts, property managers and their staff, management companies, letting/rental agencies, brokers, estate agents, booking/rental intermediaries, authorised representatives and other evidenced decision-makers. Any such historical or current contact is relevant even if not the owner and even if their role was temporary. Do not filter contacts by ownership, present-day involvement, or presumed seniority. Do not infer a role or property linkage: preserve evidence and label uncertain attribution for review. Do not attach unrelated footer, neighbouring-listing or generic locality contacts without a demonstrated link.

> For each contact preserve the exact public phone/email/website/business address as published, person/organisation name, evidenced role, direct/intermediary status, current/historical period if known, the specific property linkage, source URL/document/page and supporting passage, date checked, confidence and review status. Keep distinct contacts and historical roles; do not overwrite or collapse them into a generic agency record. Collect only lawfully accessible public professional/business contact information; do not bypass access controls or expose non-public personal data. Enrichment is additive: retain every prior card, contact and provenance record. This instruction supersedes any conflicting rule permitting card removal/exclusion/merging or limiting relevant contacts to owners/landlords.

This file is binding for every AI assistant and contributor. If another note, chat summary, old decision, benchmark, source list, or prior assistant message conflicts with it, this file and the latest Owner directive win.

**Before any ImmoGR task, read this file and `docs/IMMOGR_MISSION_AND_METHOD.md`. Never infer current product purpose from old code, archived reports, source registries, or benchmark manifests.**

## 0.1 ImmoGR — archive-first Owner directive (2026-12-01)

- The ImmoGR button MUST search only the checked-in GitHub archive under `data/immogr/archive/<locality-id>/`. It MUST NOT invoke Serper, Gemini grounding, DuckDuckGo, the BiForge shared search carousel, or any external search engine/provider.
- No remote-search fallback is allowed when an archive is empty or incomplete. Empty means not yet archived, not that no sources or properties exist.
- Each locality archive contains a manifest/coverage ledger, validated source registry, document/page records, extracted text or references, property records, rental episodes, owner/host/manager roles, public contacts and exact evidence provenance.
- Collection is a separate, resumable workflow. The button performs deterministic local repository search only.
- GitHub `main` is the source of truth. Large originals may be represented by stable source/archive URLs and SHA-256 checksums; do not turn Git into an unbounded binary store.
- The legacy `saved-cards.json` register has been retired. It must not be read, written or restored. Failed runs, benchmark manifests and legacy source seeds are not card sources.
- Simple Direct, Expert and Project Mode behavior MUST remain unchanged. Reuse shared BiForge infrastructure only without changing those modes.

## 0.1a Earlier ImmoGR mission requirements (retained where compatible)

- ImmoGR's sole product outcome is a **Potential Landlord Register**: one record per independent residential unit with rental history, rental episodes, owner/role evidence, public direct contacts, source evidence, bounded current marketing status, and outreach-priority hypothesis.
- Search for properties rented in the requested period, especially tourist/holiday/seasonal units. For Tschiertschen the working period is 2006–2026 unless changed by the Owner; default elsewhere is the most recent 20 years.
- Historical accommodation brochures/directories, tourist-office archives, municipal documents, old public PDFs, local classifieds, Wayback snapshots, and individual owner websites are first-class/high-priority sources. Every relevant issue/page/entry must be enumerated.
- Current portals, aggregators, booking platforms, agencies, and property managers are supporting sources only. They are not the target universe, are not owners by default, and must not dominate source discovery or the final report.
- A current listing is not required. Historical-only properties remain valuable. No price, monthly-rent, room-count, capacity, availability, current-page, or known-owner/contact gate is permitted.
- Distinguish Property, RentalOffer, SourceRecord, Person/Organisation, PropertyRole, ContactPoint, Evidence, and ProspectAssessment. Separate apartments in one building remain separate properties.
- Distinguish owner/landlord from host, manager, agency, platform, and tourism-office contact. Do not misattribute a host as legal owner.
- No automated outreach, calls, messages, or enquiry submissions. Use lawful public sources only and respect robots, access controls, authentication, paywalls, CAPTCHA, privacy, and retention requirements.
- Do not use pre-existing property lists or benchmark manifests as property-discovery seeds. For the explicitly Owner-authorized external contact-enrichment workflow only, the current canonical registry may be used as a target inventory and its names/aliases/addresses/listing references as contact-search seeds; this must not be used to admit new properties, merge identities or validate property discovery. Historical archives remain separate evidence sources.
- There is no active Surface A / Surface B split. Former five-fact CHF/month and room-count admission rules are retired and must never be applied.
- An earlier source-first crawler or endpoint is not proof that this research method is implemented. Inspect code and report implementation status honestly.

## 0.1b Mandatory answer completion and next-actions rule (Owner directive, 2026-12-01)

- Every AI assistant response to the Owner MUST end with a clearly labelled **Next actions** section containing a numbered, concrete list of the immediate next actions.
- This rule applies to every response, including search analyses, audits, diagnoses, implementation reports, explanations, partial results, and blocker reports. No response may end with generic conclusions, vague recommendations, motivational language, or phrases such as “the next step is to improve the system” without operational actions.
- Each action MUST identify the actor (Assistant or Owner), the exact task, and the expected observable outcome or verification where applicable.
- For search analysis, list urgent corrective actions in priority order; distinguish actions the Assistant can execute directly from actions that require the Owner. Never end after merely describing a failure.
- If no further action is genuinely required, the final list MUST explicitly say: “No further action required,” with the reason. Do not omit the section.
- Do not ask the Owner to perform work the Assistant can execute through available repository, connector, or deployment tools. When an external dependency blocks execution, name the exact missing access, credential, approval, or provider response and give the smallest concrete Owner action needed to unblock it.

## 0.1a Plain brief and session end (Owner requirement)

- Read `docs/IMMOGR_MISSION_AND_METHOD.md` section 0 first: it states in plain words what ImmoGR looks for and lists the mistakes assistants have repeatedly made (portal and agency analysis, URL counting, junk queues).
- ImmoGR does not look for ordinary listings. It looks for homes that are not openly offered for long-term rent but could be, and for their owners' direct public contacts. Tschiertschen is only the calibration locality; nothing may be built around it.
- **Session end:** before the final message, deliver the work: commit to `main` when write access works, otherwise a ZIP containing only the changed files at their repository paths. Never end with work left only in chat. If context is nearly exhausted, export first and summarise afterwards.

## 0.2 ImmoGR canonical authority

| Area | Current authority |
|---|---|
| Mission and binding research method | `docs/IMMOGR_MISSION_AND_METHOD.md` |
| Product outcome | `docs/IMMOGR_PRODUCT_SPECIFICATION.md` |
| Acceptance | `docs/IMMOGR_ACCEPTANCE_CRITERIA.md` |
| Architecture / implementation gap | `docs/IMMOGR_ARCHITECTURE.md` |
| Conceptual data model | `docs/IMMOGR_DATA_MODEL.md` |
| Evidence and quality | `docs/IMMOGR_QUALITY_STANDARD.md` |
| Source strategy and coverage | `docs/IMMOGR_SOURCE_REGISTRY.md` |
| Research workflow summary | `docs/IMMOGR_SOURCE_FIRST.md` |
| Owner decisions | `docs/IMMOGR_DECISIONS.md` (latest directive wins; conflicting old decisions are historical) |
| Programme priorities | `docs/IMMOGR_ROADMAP.md` |
| Compatibility methodology pointer | `data/immogr_universal_search_methodology.md` |

Historical property lists and benchmark manifests are never discovery inputs. Files in `data/archive/` are audit/reference material only, not current instructions; `data/archive/tschiertschen_rentals.md` may be read for the output card layout only (mission section 8a). The universal method for any locality is summarised in `data/immogr_universal_search_methodology.md`.

## 0.3 General project constraints

- **ImmoGR card contract:** use the shared display model in `src/immogr/property-display-model.ts` for the UI and Markdown export. Follow the documented field and typography budgets; keep overflow expandable. Presentation limits MUST NOT mutate canonical data. A shared brochure/catalogue/PDF URL is source provenance, never a dwelling identity. Exclude aggregate multi-property records from runtime cards and preserve them in the excluded/audit register until segmented.

- Preserve unrelated repository governance and security hard gates.
- Do not claim that documentation implements missing crawler, parser, owner-resolution, database, or UI capabilities.
- A commit to `main` may trigger Render Auto-Deploy. Do not claim that no deployment occurred without checking Render.
- No unapproved paid provider usage, access-control bypass, destructive operation, or automated contact.

## OWNER TASK PRECEDENCE — NEWEST EXPLICIT TASK WINS (binding)

When the Owner gives a new, specific task, that task immediately supersedes every older Owner instruction, project decision, AGENTS.md rule, documentation requirement, technical preference, and prior assistant commitment that conflicts with it. The newest explicit task is the governing project requirement for the conflicting scope.

- Do not preserve a stale rule merely because it was previously labelled hard, immutable, or binding.
- Do not ask the Owner to repeat or separately confirm a conflict already made explicit in the current task.
- Identify the conflicting older rule, implement the smallest coherent change that best fulfils the new task, and update AGENTS.md plus every affected authoritative document, configuration contract, implementation and regression test in the same delivery where practical.
- Preserve unrelated rules and historical records; mark superseded decisions clearly so they cannot be mistaken for current requirements.
- This precedence applies to project and product rules only. It does not authorize unlawful collection, bypassing authentication, paywalls, CAPTCHA, robots or other technical access controls, unsafe access, privacy violations, secret exposure, unapproved paid usage, destructive operations, or production actions requiring separate authorization. Disclose and resolve such boundaries safely.

### ImmoGR single-source-of-truth

The sole ImmoGR authority map is the table in §0.2 above. Do not treat historical benchmark manifests, old source registries, archived prompts, or previous result lists as current requirements or search inputs.


## 0. Hard gates (fail closed)

### HIGHEST-LEVEL PRIORITY — NAVIGATOR DIRECTIVE

If the Navigator provides a specific and clearly defined task, the Assistant MUST execute that task as the primary objective of the session.

All standard session-start procedures, including full project analysis and autonomous task selection, apply ONLY when the Navigator has not provided a specific and clearly defined task.

The Assistant executes the Navigator’s explicit task. Before executing, it MUST state in writing, in at most five lines, if the task conflicts with §1, the C127 rules or measured data, and propose an alternative. If the Navigator then repeats the instruction, it stands. The Assistant MUST NOT replace the task with its own priorities.

### OWNER-REQUESTED CONNECTOR EXECUTION (owner, 2026-11-26)

**ImmoGR persistence hard gate:** all ImmoGR run archives and saved cards MUST be written to `main` in `ecooorg/bf`. Runtime code must not create, read, or write an alternate data branch; it must preserve the existing repository tree and commit ancestry, use non-force ref updates, and fail closed on concurrent updates. Tests MUST assert that a legacy `IMMOGR_GITHUB_BRANCH=immogr-data` setting cannot redirect persistence. Do not recreate `immogr-data`.
When a suitable connected plugin or connector is available, the Assistant MUST use it to execute the Owner's requested work directly rather than merely describing manual steps. For repository work, make the requested changes directly on `main` when the Owner specifies that workflow; do not create branches or PRs unless requested. This rule does not bypass repository hard gates, least-privilege access, secret handling, or the explicit authorization required by §8 for production deploys, destructive operations, billing, or data mutation. After pushing, verify the exact commit's CI and deployment; a successful trigger is not a successful release.

### A gate is **failed** if any MUST/MUST NOT below is violated. 

**MUST NOT** deliver a patch ZIP, claim a task complete, or give Navigator procedures until failed gates are fixed.

### Audience labels (required on procedure blocks)

| Label | Who | Allowed actions |
|---|---|---|
| `FOR_NAVIGATOR` | Human on Android tablet via GitHub website / Actions / mobile browser | View/edit files on GitHub, commit, open Actions, read logs, optional UI smoke on a URL |
| `FOR_ASSISTANT` | AI/dev with terminal or sandbox | Local commands, tests, builds, ZIP packing |
| `FOR_CI` | GitHub Actions | Workflows and automated checks |

**MUST** mark multi-step procedures with exactly one label.  
**MUST NOT** put shell, Terminal, `npm`, `node`, or local IDE steps inside a `FOR_NAVIGATOR` block.

### G1 — Direct repository delivery

- When repository write access is available and the Owner requests implementation, edit the requested branch directly; do not create patch ZIPs, handoff bundles, apply guides, or ask the Owner to perform work the Assistant can perform.
- Group related code, tests, configuration, and documentation into a coherent commit. Prefer one atomic Git tree/commit for a delivery.
- Verify the resulting commit, CI run, and deployment. A push, green unit suite, or successful deploy trigger alone is not proof of a useful search result.
- Use a patch bundle only when the Owner explicitly requests one or direct repository access is unavailable.

### G2 — Navigator channel

**MUST** write every `FOR_NAVIGATOR` procedure assuming: Android tablet, GitHub web UI, Actions tab, workflow logs, optional mobile browser on a deployed/preview URL.

**MUST NOT** require a computer, local terminal, or local `npm`/`node` for the Navigator.

Pass/fail for Navigator **MUST** be stated in terms of what they can **see** (file text on GitHub, green/red Actions, log lines, on-screen UI).

### G3 — Automate when possible

**MUST** add or update `tests/` and/or `.github/workflows/` when a check can run in CI so the Navigator can rely on **Actions** instead of manual technical steps.

**MUST NOT** assign “run `test:core` locally” as a Navigator obligation.

### G4 — UI flow and browser tests (same delivery)

Before delivering a change that alters agent **entry**, **mounting**, **routing**, or **completion** UI (including Architect):

**MUST** list affected user-visible steps and `data-testid`s.  
**MUST** state whether existing browser e2e still reaches the completion surface after the change.  
**MUST** fix code or e2e in the **same** delivery if the completion surface would unmount or the test would time out.

**MUST NOT** ship “behavior fixed, e2e later” for that class of change.

### Retired ImmoGR discovery instructions — do not apply

All former ImmoGR instructions about multi-provider portal discovery, generic aggregator crawling, monthly-rent qualification, 3.5–5.5 room filters, the two-surface model, benchmark-seeded retrieval and scheduled source polling are withdrawn and were deleted from the project documentation. Do not look for them in old commits in order to apply them. The only current workflow is in `docs/IMMOGR_MISSION_AND_METHOD.md`.


### G5 — Evidence honesty

**MANDATORY SEARCH-RECENCY GATE — ImmoGR (Owner decision 2026-11-29)**

For every ImmoGR search review, result analysis, quality assessment, or claim that a code change improved/worsened search output, the Assistant MUST analyze **only search runs initiated after the latest relevant Git commit has been deployed to the environment being evaluated**.

- Establish and record the exact latest relevant commit SHA and its successful deployment/live timestamp before selecting runs.
- A run is eligible only when its `started_at` is later than that deployment timestamp and the environment was running that exact commit when the run began. Prefer an explicit deployed-commit/build identity recorded with the run; if that cannot be established, mark the run **INELIGIBLE / NOT_VERIFIED** and do not use it as post-change evidence.
- Any run started before the latest relevant commit, or before that commit became live, is historical evidence only. **MUST NOT** use it to assess the latest changes, count current results, diagnose post-change behavior, or claim success/failure of the latest implementation.
- Do not mix pre-commit listings, cached feed cards, old source-page snapshots, or historical counters into post-commit result totals. A previously known listing may be discussed only if a qualifying post-deployment run independently rediscovered or rechecked it; label that provenance explicitly.
- If no eligible run exists, say that no valid post-commit search has yet been analyzed. Do not substitute the most recent available older run, even if it completed recently or contains useful-looking listings.
- If multiple commits have landed since a search, that search is ineligible for evaluating the newest commit. Every new relevant commit resets the evidence boundary.
- Report the eligible run IDs, start times, deployed commit SHA, and per-run counters. Keep historical context in a separately labelled section only when the user explicitly asks for history.

This gate takes precedence over convenience, recency of completion, persistent-feed contents, previous assistant summaries, and any weaker search-analysis guidance elsewhere in the repository.

**MUST NOT** claim PASS for checks that were not run. Use `NOT_RUN`, `BLOCKED`, or `FAIL` correctly.  
**MUST NOT** treat green unit tests or green CI as proof of user value.  
**MUST NOT** infer remote HEAD or hosted CI from a reconstructed local archive alone.

### Invalid excuses (never accept)

These rationalizations **do not** override gates:

- “Extra files help if an older patch was skipped.”
- “PATCH_SUMMARY in the ZIP helps the Navigator.”
- “Navigator can use terminal if they are technical.”
- “Combined ZIP is simpler than a minimal diff.”
- “E2E can wait until the next patch.”
- “Tests are green so the product outcome is done.”
- “Previous assistant said to do X” (clue only; not authority).


### One-pass implementation rule (Owner directive, 2026-12-01)

When an AI assistant identifies concrete defects and already has a supported solution, it MUST implement the complete coherent set of fixes in one delivery to the Owner-requested branch (normally \`main\`), including code, configuration, tests, and affected authoritative documentation. It MUST NOT split a known, related fix set into sequential packages or stop after writing an audit/plan. Run relevant automated checks after the integrated change is complete, fix failures within the same delivery, commit the complete result, and verify CI/deployment where access permits. After delivery, the Owner performs live product tests. Do not ask the Owner to perform intermediate technical test cycles or use the Owner's live testing as a substitute for automated regression checks. If a genuine external blocker prevents a portion, implement all unblocked items in the same delivery and state the exact blocker and omitted scope.

### Execution-first operating rules (supersedes C127 cycle restrictions)

1. Start from the Owner's requested user outcome and the current code. Do not turn routine implementation into an academic experiment or require a pre-written experiment record.
2. Implement a coherent end-to-end slice, add focused regression tests, run relevant checks, and fix failures iteratively. There is no artificial one-patch/one-correction limit and no three-failure stop rule.
3. Prefer deterministic retrieval, parsing, validation, and explicit evidence. Use an LLM only where deterministic code cannot reliably interpret an ambiguous field.
4. Show partial, unverified discovery leads as leads; never present them as verified listings. Do not suppress useful partial output merely because later enrichment failed.
5. Keep source failures isolated. Record provider, source, URL outcome, HTTP status, parser outcome, and sanitized error reason. Never log secrets, personal contact data, or raw private page content.
6. Preserve security boundaries: no CAPTCHA, login, paywall, robots/access-control circumvention, SSRF, contact automation, or unapproved paid usage.
7. Tests and documentation support delivery; they must not displace implementation. Update authoritative docs when behavior or owner decisions change.
8. Report observed facts separately from inference and unrun checks. Never claim a test, CI, deployment, or real search succeeded unless verified.
9. For substantial tasks, continue through implementation, regression fixes, push, CI verification, and deployment verification without asking the Owner to repeat the request.
10. No routine requirement to read historical evaluation archives or write docs/EXPERIMENTS.md entries before bug fixes and product implementation.


---

## 1. Product principle

BiForge succeeds when a real user completes a meaningful task and receives a correct, useful, understandable result. Tests, CI, architecture, documentation, and evidence support that outcome; **none** replaces it.

**Locale rule (owner, 2026-11-03).** At present the developers and users are in Switzerland and metric units are used (°C, km, kg, CHF unless stated otherwise). The product MUST NOT be tied to Switzerland or to the United States: no country, city, host, currency or unit is hard-coded as a default in code or prompts. The deployment's home country is configuration (`WEB_SEARCH_DEFAULT_COUNTRY`, ISO alpha-2, e.g. `CH`), used only when a request names no place; a place named by the user always wins (country from the search plan / source domain), and units follow the place's country (`unitsForCountry`). Tests and examples must not assume one country.

---

## 2. Single-source-of-truth map

| Topic | Sole authority | Boundaries |
|---|---|---|
| Assistant rules, hard gates, session protocol, obligation map | `AGENTS.md` | Does not replace product requirements or claim implementation status. |
| Normative product outcomes, agent behavior, requirements, acceptance | `TECHNICAL_SPECIFICATION.md` | Changes to mandatory user outcomes need explicit owner approval. |
| Ordered programme plan, phases | `ROADMAP.md` | Preserve history. Re-evaluate each session; do not blindly execute a stale next task. |
| Project history, implementation facts, and verification evidence | `CHANGELOG.md` | The single canonical history. Preserve all existing records; add each new patch record at the top, with concise change and technical/evidence subsections. Do not create a separate report. |
| Architecture | `docs/ARCHITECTURE.md` | Must agree with spec and source. |
| API behavior | `docs/API_CONTRACTS.md` | Verify against routes and tests. |
| Test strategy and acceptance | `docs/TESTING_AND_ACCEPTANCE.md` | Tests are evidence, not the product outcome. |
| User-value evidence | `docs/USER_VALUE_EVALUATION.md` | Label OBSERVED / INFERRED / NOT_RUN. |
| Security and privacy | `docs/SECURITY_AND_PRIVACY.md` | Binding. |
| Operations and releases | `docs/OPERATIONS_AND_RELEASES.md` | Live/destructive actions need authorization. |
| Data, schemas, artifacts | `docs/DATA_AND_ARTIFACTS.md` | Respect schemas and delivery contract. |
| Client workspace (local files) | `docs/ARCHITECTURE.md`, `docs/DATA_AND_ARTIFACTS.md`, `docs/DECISIONS.md` | **Keep.** Browser-side file workspace: ingest, IndexedDB, attachments to agents, ChangeSet apply/export. Not optional noise; do not propose removal. |
| Google Drive backup/save | `docs/ARCHITECTURE.md`, `docs/DATA_AND_ARTIFACTS.md`, `docs/DECISIONS.md` | **Keep.** User backup and cloud file persistence. Distinct from client workspace; do not propose removal. |
| Active decisions | `docs/DECISIONS.md` | Supersede explicitly; do not erase history. |
| Test category map | `docs/TEST_MAP.md` | Where to put a check; category suites only. |
| Model registry / allowlist summary | `docs/MODEL_REGISTRY.md` | Prose summary; code and `config/model-sources.json` are runtime authority. |
| Language policy | `TECHNICAL_SPECIFICATION.md`, `docs/DECISIONS.md` | English-only repo artifacts; user languages are a separate contract. |
| Long-horizon strategy | `docs/VIX-CONCEPT.md` | Context only; **open only on explicit Navigator request**. Not implementation authorization; not session-default reading. |
| Version and patch identity | `package.json` (`version`, `patch`) | No duplicate authority. |

If sources conflict, this table wins. Historical roadmap/report/changelog text is not a current instruction when superseded.

### Client file systems (binding)

- **`src/workspace/` + `WorkspacePanel` — keep.** Local browser workspace (folder/archive/files → IndexedDB → privacy-gated attachments for Simple/Expert/Project → agent ChangeSet parse/apply/export). Product surface, not disposable experiment.
- **Google Drive client (`src/drive*.ts`, `useDrive`) — keep.** Backup and cloud save of user files. Does **not** replace workspace; workspace does **not** replace Drive.
- **MUST NOT** recommend deleting, freezing, or “cleaning up” either subsystem without an explicit Navigator decision that supersedes `docs/DECISIONS.md` (D-2026-11-05-01).

`PATCH_EVIDENCE.md` / `BIForge-PATCH-EVIDENCE.md` are run-scoped CI diagnostics only. **MUST NOT** treat them as planning docs or next-session assignments. **MUST NOT** keep a root `NEXT_PATCH.md` or equivalent.

### Cycle, version, and patch identity

Cycle `C<major>` uses product `version` `<major>`. Patch identifiers are `P<major>.<n>` stored in `package.json` `"patch"`.

- **Product patches** (behaviour, measurement instrument that advances the plan, user-visible work): numeric only — `127.1`, `127.2`, … `127.99`. Never insert an extra `.0`.
- **Non-product patches** (CI green, allowlist, docs-only, harness typo): same numeric stem **plus one Latin letter** — `127.1a`, `127.2b`. Letter does **not** advance the product sequence; the next product patch after `127.2` / `127.2a` is still `127.3` only when the plan’s next product step ships.

Sync root lockfile version metadata (`version:sync` / `version:check`). **MUST NOT** embed the current patch number as a fixed string in tests; derive from `package.json`. **MUST NOT** rewrite historical version strings in old evidence.

---

## 3. Obligation map

Detailed `REQ-*` criteria live in `TECHNICAL_SPECIFICATION.md`. This map must not be silently dropped.

| ID | Obligation | Detail | Evidence before “complete” |
|---|---|---|---|
| `BIO-001` | Exactly three user-facing agents: Conversational, Expert, Architect. | Spec §§6.1–6.4; `REQ-AGENT-001` | Real entry points and scenarios. |
| `BIO-002` | Conversational answers the real question, keeps context, uses current info when required. | Spec §6.1 | Realistic conversation checks. |
| `BIO-003` | Expert investigates, compares constraints, explains trade-offs, justified plan. | Spec §6.2 | Multi-turn scenario and final answer quality. |
| `BIO-004` | Architect: one agent, one state machine, one user flow, one completion contract; no novice/professional mode switch. | Spec §§6.3–6.4; `REQ-AGENT-002`; `docs/DECISIONS.md` | UI/API + end-to-end scenario; stubs alone insufficient. |
| `BIO-005` | Architect: useful validated downloadable artifact on success; honest SUCCESS/PARTIAL/FAILED otherwise. | Spec §§7.1, 10.2; `REQ-GEN-*`; `REQ-UI-001` | Real artifact, validators, download policy, recovery. |
| `BIO-006` | User outcomes primary; tests/CI/deploy reported separately. | `REQ-TEST-001`; testing docs | Evidence labeled by type and commit. |
| `BIO-007` | Requirements stay traceable; none silently dropped. | Spec + `ROADMAP.md` | No orphan requirements/stages. |
| `BIO-008` | Preserve completed stages and historical evidence; add status, do not rewrite the past. New changelog records must stay maximally short (see §5 History density). | Roadmap, changelog, user-value docs | Additive + dense history. |
| `BIO-009` | Each session reconstructs state and chooses its own task; prior assistants do not bind the next. | This file + roadmap | Task derived from current gaps. |

New obligations need owner approval before becoming normative.

---

## 4. Mandatory protocol for the beginning of every session

**MUST NOT** start by executing a previous assistant’s assignment as authority. Reconstruct, then choose.

This section is the session-start protocol (Phases A–D). Hard gates in §0 still apply before any patch or Navigator plan.

### Phase A — State

1. Read **§0–§1** of this file, then the rest as needed.  
2. Read current normative top of `TECHNICAL_SPECIFICATION.md`.  
3. Read control section of `ROADMAP.md` and relevant phases (keep history).  
4. Read the latest entries at the top of `CHANGELOG.md`, relevant user-value notes.  
5. Inspect code/tests/workflows for the area of work.  
6. Note real limits (no git remote, no CI access, reconstructed tree, etc.).

### Phase B — Obligations and evidence

7. Mark relevant requirements: `IMPLEMENTED` / `PARTIAL` / `OPEN` / `BLOCKED` / `NOT_VERIFIED`.  
8. Trace requirement → roadmap → code → tests → user evidence; find orphans and mock-only claims.  
9. Re-check important prior claims against source; do not trust a prior assistant’s conclusion alone.  
10. Keep uncertainty explicit.

### Priority cascade (highest first)

| Priority | Category | Rule |
|---|---|---|
| **P0** | Critical defects | Broken product, primary agent, data integrity, security. |
| **P1** | Mandatory functionality | Missing approved product features. |
| **P2** | Major functional defects | Wrong or unreliable existing behavior. |
| **P3** | Real user-value validation | Beyond mocks. |
| **P4** | Extra tests/reliability | Beyond checks required for the current change. |
| **P5** | Usability | UX clarity (not instead of P0–P2). |
| **P6** | Refinement | Docs/debt only when higher priorities are clear. |

**MUST NOT** choose P4–P6 polish while actionable P0–P2 remains unblocked.  
Mandatory tests and gates for **this** change always apply; P4 is extra standalone work.

### Phase C — Task

11. Choose work via the cascade and current gaps.  
12. Prefer closing a user-outcome gap.  
13. Before edits, state: problem + evidence, obligation IDs, user outcome, scope/non-goals, risks, acceptance, checks vs live evidence, what remains open.  
14. Owner approval required before changing product goals, security posture, or production state.

### Phase D — Implement and leave clean

15. Stay in scope; re-scope openly if evidence changes priorities.  
16. Run available checks; record commands/results; never invent PASS.  
17. Evaluate user-visible result; mark live `NOT_RUN` when unavailable.  
18. Additive updates to `ROADMAP.md` and the top of `CHANGELOG.md`.  
19. Change normative specs only when approved.  
20. **MUST NOT** prescribe the next session’s task. Leave factual status and gaps only.

---

## 5. Change control and history

- **MUST NOT** silently change the purpose of a canonical document.  
- **MUST NOT** create `NEXT_PATCH.md` or a binding next-session assignment.  
- Preserve completed roadmap stages and factual history; add status, do not erase the past.  
- Historical **records** stay; obsolete **test code/fixtures** may be retired under minimalism rules after reference/CI checks.  
- **Repository artifact language rule:** English is required in newly added or modified source code, scripts, tests, configuration, and maintained technical documentation outside the repository-level `data/` directory. This is a repository-maintenance convention, not a runtime language restriction. The patch preflight checks only changed repository artifact files; it must never inspect or reject runtime values, imported/exported payloads, database contents, external API responses, or user input.
- **Runtime data language rule:** runtime text may use any language, writing system, valid Unicode character, diacritic, apostrophe, hyphen, slash, or punctuation. This applies regardless of whether text arrives from a user, external API, database, uploaded file, CSV/JSON/XML, or other supported data source. Do not infer language or reject text based on its alphabet.
- **Unicode preservation:** use UTF-8; preserve original spelling and meaningful punctuation; do not transliterate to ASCII or strip diacritics from stored/display values. Normalize to NFC at explicit text-processing boundaries when canonical equivalence is required. Accent-insensitive search is an additional lookup key only and must never overwrite source values. Decode imported UTF-8 strictly where malformed-byte detection is required.
- **Data-directory rule:** files under the repository-level `data/` directory may contain any language or mixture of languages, including Russian, German, French, Italian, Romansh, Ukrainian, Arabic, Japanese, and others. This repository-path exception does not imply that runtime data must be stored in `data/`; runtime values from all supported sources remain multilingual.
- **Directory rule:** nested folders are permitted at any depth under every approved top-level project directory. Keep path traversal, absolute paths, backslashes, duplicate separators, and unapproved top-level directories prohibited.

### History density (binding — canonical changelog)

`CHANGELOG.md` is the only current project-history file. It contains both product/change records and technical implementation/verification evidence; use one patch heading with clearly labelled `Change record` and `Technical record` subsections where both kinds of information exist. Do not create, restore, or reference a separate `TECHNICAL_REPORT.md`.

**MUST NOT** rewrite or delete existing historical records during ordinary patch updates. The Owner may explicitly authorize a full-history consolidation or correction. New records are added at the top and remain concise, factual, and evidence-bounded. Record implementation scope, tests, observed outcomes, and `NOT_RUN` limits without inventing results.

| Record | Standard |
|---|---|
| Change record | **1–5 concise sentences** covering problem, user/product change, and patch scope. |
| Technical record | **1–5 concise sentences** covering implementation, affected components, verification, and known limits; prefer **OBSERVED** / **CHANGE** / **NOT_RUN** / **KNOWN** labels where useful. |

**MUST NOT** omit a required top entry for a delivered patch (empty history is a violation).  
**MUST NOT** “make up for” density by rewriting older entries — fix only the new entry you add.  
Bulk compression of past history requires **explicit Navigator approval** in that session; it is not a standing assistant task.

---


## 6. Repository minimalism and test lifecycle

- Maintained files must serve a current purpose.  
- Tests must protect current requirements, contracts, or material regression risk.  
- Classify stale artifacts: keep / update / merge / archive outside repo / delete — after reference and CI checks.  
- **MUST NOT** delete binding requirements or required audit evidence.  
- Prefer small current-contract tests over permanent historical suites.

### Test file layout (binding)

- **Source of truth for “where to put a check”:** `docs/TEST_MAP.md`.  
- **MUST** add or update assertions in an existing **category suite** listed in `docs/TEST_MAP.md`.  
- **MUST NOT** create a new `tests/` file named for a patch (`pNNN-…`, `…-pNNN…`, `cNNN-…`) or a new npm script `test:pNNN-*`.  
- **MUST** put the patch id in the `test('…')` title when useful (e.g. `P126.17 …`), not in the file name.  
- **MUST NOT** grow `test:core` with one-off per-patch invocations; category files already run inside `test:core`.  
- A new category suite file is allowed only when the Navigator explicitly approves a new row in `docs/TEST_MAP.md`.  
- `tests/governance-repo.test.mjs` enforces the no-per-patch-file rule in CI.

### Documentation layout (binding)

- **Canonical prose under docs/ (allowlist):** IMMOGR_MISSION_AND_METHOD.md, IMMOGR_PRODUCT_SPECIFICATION.md, IMMOGR_ARCHITECTURE.md, IMMOGR_SOURCE_REGISTRY.md, IMMOGR_DATA_MODEL.md, IMMOGR_QUALITY_STANDARD.md, IMMOGR_ACCEPTANCE_CRITERIA.md, IMMOGR_DECISIONS.md, IMMOGR_KNOWLEDGE_EXTRACTION.md, IMMOGR_ROADMAP.md, and the Owner-supplied `audit.md` input document, `ARCHITECTURE.md`, `API_CONTRACTS.md`, `TESTING_AND_ACCEPTANCE.md`, `USER_VALUE_EVALUATION.md`, `SECURITY_AND_PRIVACY.md`, `OPERATIONS_AND_RELEASES.md`, `DATA_AND_ARTIFACTS.md`, `DECISIONS.md`, `TEST_MAP.md`, `MODEL_REGISTRY.md`, `VIX-CONCEPT.md` (open VIX only on explicit Navigator request).  
- **Machine artifacts under `docs/`:** `generated-*.json`, `schema-*.json`, `architecture-*.json`, `verification-manifest.json`, `p120-acceptance-record.json` (and future generated inventories).  
- **MUST NOT** add new cycle/audit/report markdown (`C12x_*`, diagnostic/audit reports, one-off remediation analyses) under `docs/`; the Owner-supplied `docs/audit.md` and `docs/audit301126.md` are permitted input artifacts and is not a generated report. New facts go into the canonical files, `CHANGELOG.md` or `docs/DECISIONS.md`.  
- **MUST NOT** create nested folders under `docs/`.  
- `scripts/docs-integrity.mjs` enforces required markers and absence of retired competing documents.


### Scripts layout (binding)

- **Source of truth for maintained tools:** `scripts/scripts-integrity.mjs` allowlist and `npm run scripts:integrity`.
- **MUST NOT** add `scripts/pNNN-*.mjs`, `*-pNNN*`, or cycle-scoped one-off harnesses (`p108`, `p93-7`, live-retest by patch id).
- New maintained scripts require an allowlist entry in the same delivery and a clear `package.json` / workflow caller.
- Retired dual-compare, per-patch live smoke, and bounded-repair experiment tools are removed; do not restore them without Navigator approval.


---

## 7. Delivery checklist (every patch)

Complete before sending a ZIP (`FOR_ASSISTANT`):

1. [ ] `package.json` `version` / `patch` updated if this is a new patch; lock root metadata consistent.  
2. [ ] ZIP paths = session diff only (G1).  
3. [ ] `unzip -l` reviewed; zero helpers.  
4. [ ] Deletion paths listed in chat if any (not in ZIP).  
5. [ ] `FOR_NAVIGATOR` steps have no shell/npm (G2).  
6. [ ] UI/entry changes: G4 addressed in same delivery.  
7. [ ] Automable checks: tests and/or workflows updated (G3).  
8. [ ] Chat states what ran vs `NOT_RUN` (G5).  
9. [ ] One combined change/evidence record in `CHANGELOG.md` for this patch.

`FOR_NAVIGATOR` apply pattern (template): open GitHub → replace listed paths from ZIP → commit → open Actions → read result. No local install steps.

---

## 8. Security and evidence integrity

- **MUST NOT** commit secrets, tokens, private keys, or secret env values.  
- Keep auth enabled unless the owner explicitly authorizes otherwise.  
- Production deploy, repo policy changes, billing, destructive data ops, and running generated code need explicit owner authorization.  
- **MUST NOT** disable safety gates only to greenwash CI.  
- Mocks prove mocks; source inspection proves structure; CI proves only what ran; user outcome needs user-level evidence.

---

## 9. Decision authority

Cross-cutting decisions: `docs/DECISIONS.md` (including Navigator/ZIP rules under `D-2026-10-30-07` and successors).  
Product requirements: `TECHNICAL_SPECIFICATION.md`.  
Working rules and hard gates: **this file**.


## ImmoGR — current operating directive

For every ImmoGR task:
1. For property discovery, begin from the selected locality and research period, not a list of portals or pre-existing properties. For Owner-authorized contact enrichment, begin from the canonical property card and search only for public contacts linked to that existing unit.
2. Discover local historical source families and direct-owner sources independently.
3. Process every entry in each relevant historical brochure/catalogue/PDF; maintain page/entry coverage.
4. Resolve one record per independent residential unit; attach rental episodes separately.
5. Research owner/landlord roles and public direct contact routes, distinguishing intermediaries.
6. Retain historical-only candidates and unknown facts. Do not apply former monthly-rent, room-count, current-listing, or availability filters.
7. Report property cards first and separate property, offer, owner, contact, intermediary, exclusion, and pending-source metrics.
8. Use portals/aggregators only as supporting evidence; do not substitute agencies for owners.
9. Do not read archived property lists or benchmark manifests as property-discovery inputs. The canonical registry is an authorized target inventory for contact enrichment only.
10. Do not automate outreach or bypass lawful access boundaries.
11. Admit a URL to the queue only after a locality or property signal; never crawl external sites onward; keep sources, candidates and properties as separate queues; finish one property record at a time (mission section 13).
12. Never build locality-specific logic; Tschiertschen is the calibration locality only (mission section 12).
13. Report properties with owner and contact evidence as the result; never report URL, page or card counts as results.
14. Deliver the work before the session ends (section 0.1a).
15. The result of a run is a numbered list of property cards with the count first, in the layout of the Owner's sample; never an essay or overview report (mission section 8a).
16. Scope is every home that has ever been rented, short- or long-term, historical or existing; homes advertised today are included and flagged (mission section 16).

The detailed mandatory workflow, field schema, scoring, privacy rules, and acceptance conditions are in `docs/IMMOGR_MISSION_AND_METHOD.md`. If an implementation does not support a phase, state NOT_IMPLEMENTED or PARTIAL; do not quietly replace the method with the existing crawler.

The latest Owner task supersedes older conflicting ImmoGR instructions. Keep unrelated repository hard gates in force.


### ImmoGR compact HTML synchronization (mandatory)

After every manual or automated enrichment that changes `data/immogr/registry/properties.jsonl`, regenerate `data/immogr-properties-compact.html` from the complete canonical registry in the same delivery/commit sequence using `npm run immogr:export-cards`. Never hand-edit the compact HTML as an independent data source. Before finishing, verify that the export contains the same canonical card count and that the updated card IDs, primary fields, links, contacts and supplementary evidence match the registry. If the export command cannot be run, do not claim the compact view is synchronized; record the limitation and keep the registry as the sole source of truth.


## Absolute no-delete technical invariant — owner instruction (2026-12-05)

This is a hard runtime invariant, not a review guideline:

- No automated collector, parser, processor, canonicalizer, deduplicator, migration, export, scheduled workflow, or UI projection may delete, suppress, hide, omit, or merge away a saved card or plausible residential lead.
- The canonical registry is append-only with respect to card identity. Existing `propertyId` values must remain represented after every successful write. Distinct property IDs remain distinct cards even when address, URL, room count, area, title, or building appears similar. Only additive evidence/contact/field enrichment for the exact same `propertyId` is allowed; it must preserve every prior value, contact, role, rental episode, alias and evidence item.
- Admission filters such as `isValidCurrentTourismPropertyRecord`, `isResidentialUnit`, `isAggregateCatalogueRecord`, `isBuildingLevelCandidate`, source-quality checks and identity heuristics may add review flags or status only. They must never remove an existing card or a newly extracted plausible lead from the canonical registry or rendered inventory.
- Source-document cleanup may remove a source document from the processing queue only if that action cannot remove or mutate any property card or its provenance. A source-level exclusion is not authority to delete cards.
- Every registry write must compare the pre-write and post-write propertyId sets and fail closed if any pre-existing ID is absent. CI must test preservation for incomplete, ambiguous, aggregate-looking, building-level, non-residential-flagged and same-address/different-ID records.
- Every archive `properties.jsonl` write must union the worker proposal with the latest remote file snapshot before commit, even when Git reports no ref conflict. A stale worker must never overwrite a newer locality archive; retry/conflict handling alone is insufficient.
- `data/immogr/registry/excluded-properties.jsonl` is audit metadata only; presence there must never prevent the same card from appearing in `properties.jsonl` and the compact HTML.

