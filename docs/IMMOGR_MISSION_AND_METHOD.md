# ImmoGR — Product Mission and Binding Research Method

**CURRENT OWNER-DIRECTED AUTHORITY.** This document governs every ImmoGR research task and supersedes older conflicting instructions.

## 1. Sole purpose

ImmoGR is a **direct-to-owner rental prospecting research system**. For a user-selected locality, it discovers independent residential properties that have been offered or used for rent during the research period, especially properties historically rented to tourists, holidaymakers, skiers, cyclists, and other short-stay visitors. It then identifies the owners/landlords and their publicly available direct contact routes so the user can personally propose long-term rental.

The deliverable is a **Potential Landlord Register**: properties + rental history + owner/role evidence + public direct contacts + source evidence + bounded current marketing status + outreach-priority hypothesis.

A property absent from current portals may be especially valuable. Current availability is not the target.

## 2. Non-negotiable rules

1. Historical rental evidence is sufficient; a current advertisement is not required.
2. Owners/landlords are the commercial target. Agencies, aggregators, booking platforms, tourism offices, and managers are sources or intermediaries, not the desired final contact.
3. Historical local accommodation brochures/directories, tourist-office archives, old PDFs, municipal publications, local classifieds, archived owner websites, and Wayback snapshots are **primary, high-priority sources**.
4. Current portals and aggregators are supporting clues only. They must not define the target universe, dominate research time, or become the final deliverable.
5. Never filter a property by price, monthly rent, price period, room count, capacity, current availability, minimum lease term, or whether a live page exists. Unknown values remain unknown.
6. Do not require a declared private-owner label. Unknown ownership or company ownership does not exclude a residential unit. Identify role and confidence accurately.
7. Include independent apartments, self-contained holiday apartments, houses, chalets, and separately rentable residential units. Exclude hotel rooms, beds, hostels, and commercial accommodation inventory as a whole. Include a self-contained apartment even if a commercial operator markets it.
8. One independent physical unit = one property record. Multiple rental offers attach to it. Separate apartments in one building remain separate unless evidence proves they are one unit.
9. “No current listing found” is only a bounded observation about sources actually searched; it is not proof that the property is unavailable or unadvertised everywhere.
10. Never substitute an agency directory for owner research. Agency/manager contacts must be typed as intermediaries.
11. No automated outreach, calls, messages, enquiry submissions, or booking actions.
12. Do not use existing property lists, benchmark manifests, or property names/URLs/addresses/contacts in `data/` as search seeds, hints, enrichment, validation, or discovery targets. Begin from the locality and independently discovered source families. Post-hoc comparison requires explicit Owner authorization after results are frozen.

## 3. Geography and period

- Search only the exact selected locality and approved boundary; do not silently include adjacent villages, municipalities, postal regions, or tourist regions.
- Reconcile historical/current addresses using lawful public municipal address registers, street lists, renumbering documents, official maps, and other reliable public evidence.
- Default horizon: most recent 20 years. For Tschiertschen use **2006–2026** unless the Owner changes it.
- Older sources may support property identity, ownership, or address continuity, but rental evidence outside the period must be labelled **PRE_PERIOD_HISTORICAL_LEAD**.
- Record rental year/date separately from document publication date.

## 4. Source priorities

### Tier 1 — historical local accommodation evidence (mandatory)
- Every available issue/version of local or regional tourist-office accommodation brochures and directories.
- Unterkunftsverzeichnisse, Unterkunftsbroschüren, Ferienwohnungsverzeichnisse, host directories, printed visitor guides, seasonal catalogues.
- Archived municipal and tourist-office accommodation pages.
- Public historical PDFs, local newsletters, municipal publications, association directories, local newspapers and classified archives.
- Wayback snapshots of former owner websites, tourism listings, and accommodation catalogues.

### Tier 2 — direct owner/property sources (mandatory)
- Individual property websites and personal/family landlord sites.
- Historical and current individual property pages.
- Public contact/imprint pages, price lists, booking terms, calendars, downloadable property documents.
- Lawfully accessible public business-register evidence where it helps identify the letting entity.

### Tier 3 — local institutional/address evidence
- Municipal/tourism-office records, official street/address registers, renumbering lists, public maps, local associations, ski/cycling/activity organisations that identify properties or hosts.

### Tier 4 — current tourism/accommodation catalogues
- Current tourist-office directories and booking catalogues. Enumerate every individual entry and follow evidence back to owners.

### Tier 5 — portals, aggregators, agencies (supporting only)
- Property portals, classifieds, booking aggregators, agency sites, and management-company inventories may reveal names, addresses, aliases, operators, or owner-site links.
- They are not primary targets and must not displace unfinished historical catalogue or direct-owner research.
- Do not count an agency or aggregator as an owner discovery.

Search engines and archives are discovery tools, not evidence by themselves. Search in relevant local languages and variants using locality, postal code, historic addresses, property types, accommodation terms, landlord/owner terms, and historic years.

## 5. Effective end-to-end method

### A. Locality profile
Confirm exact boundary, postal code, exclusions, languages, spelling variants, historical names, address renumbering, property types, and research period. Build a locality vocabulary before property discovery.

### B. Independent source discovery
Find local historical accommodation archives, brochures, municipal documents, tourist-office archives, local classified/newspaper archives, Wayback snapshots, individual owner sites, and direct property documents. Record publisher, source type, dates, locality coverage, issue/version, page count, pagination, attachments, archive status, and access constraints.

### C. Complete historical catalogue processing
1. Inventory every relevant issue/version in the period.
2. Enumerate every page, section, appendix, pagination route, and linked public document.
3. Extract **every individual accommodation entry**, including entries with no live page today.
4. Capture published name, property type, address/location, owner/host/landlord, public phone/email/site, features/capacity, price and price period if stated, publication year, exact page/entry, and source link.
5. A 30-entry brochure must yield 30 candidate property records, subject to unit-level deduplication—not one “brochure result”.
6. Track page-by-page extraction/OCR failures. Do not claim unreadable pages were processed.

### D. Property resolution
Verify each entry is a self-contained residential unit and physically in the selected locality. Resolve historic/current address changes with official evidence. Search the property's exact name, address, historic address, host/landlord name, and public contact identifiers across open sources and archives. Attach additional historical offers, price lists, calendars, and owner pages.

### E. Owner/contact intelligence
Record separately:
- legal owner, landlord, lessor;
- named host/person in historical accommodation material;
- current public contact person;
- property manager, tourism office, booking platform, agency.

Use role labels **OWNER_CONFIRMED**, **LANDLORD_CONFIRMED**, **HOST_ONLY**, **MANAGER**, **AGENCY**, **PLATFORM**, **OWNER_UNKNOWN**. A host or booking contact is not automatically the legal owner. Do not infer ownership from surname, address, or company name alone.

A contact is “direct” only when evidence supports that it reaches the owner/landlord or their own letting business. Otherwise label it intermediary-only. Preserve properties with no known owner/contact.

### F. Current marketing and prospect priority
Current marketing status:
- **CURRENT_PUBLIC_OFFER_FOUND**
- **HISTORICAL_ONLY_IN_SEARCHED_SOURCES**
- **CURRENT_STATUS_UNKNOWN**

Never say “not on the market” or “not advertised anywhere” based on a finite search. Name the sources and date checked.

Outreach priority is a hypothesis, not a fact:
- **HIGH** — independent residential unit; strong rental history; owner/landlord supported; direct public contact; no current offer found in the searched sources or a plausible long-term proposition.
- **MEDIUM** — strong property/rental evidence but ownership/contact incomplete or intermediary-only.
- **LOW_REVIEW** — property identity, locality, residential status, or rental history uncertain.
- **EXCLUDE_COMMERCIAL** — hotel room, bed, hostel, commercial inventory, or non-residential service.

Never claim the owner is willing to switch to long-term rent; only a lawful human conversation can establish that.

### G. Deduplication
Deduplicate physical properties separately from rental offers and source records. Multiple ads for one unit attach to one property. Separate apartments in one building remain separate. Preserve aliases, historic/current addresses, conflicting facts, and all evidence. If uncertain, keep separate provisional records and flag a possible duplicate.

### H. Completeness and quality control
Every extracted source entry must map to a property, duplicate, exclusion, or unresolved lead. A search is incomplete while high-priority historical catalogues have unprocessed pages/entries or material pending work. Report exact source/page coverage, blocked sources, unsupported PDFs, OCR gaps, unresolved identities, and address conflicts.

## 6. Entity model

Keep these distinct:
- **Source** — publisher, archive, catalogue, portal, owner site, authority, newspaper.
- **SourceRecord** — specific page, PDF issue/page, printed entry, archive snapshot.
- **Property** — one independent physical residential unit.
- **RentalOffer/Episode** — one dated historical/current offer for that property.
- **Person/Organisation** — owner, landlord, host, manager, agency, platform, or unknown actor.
- **PropertyRole** — evidence-backed relationship between property and person/organisation.
- **ContactPoint** — public phone, email, form, website, or business postal contact, attributed to a role.
- **Evidence** — exact URL, page/section, quote/field, publication date, retrieval date, confidence.
- **ProspectAssessment** — current marketing status, contact status, evidence strength, outreach-priority hypothesis.

One catalogue may contain many properties; one property may have many rental episodes, people, contacts, and sources. Never flatten these entities into a single “listing”.

## 7. Required property card

For every property, record where known:
1. Stable Property ID.
2. Name as published and aliases.
3. Unit type and self-contained status.
4. Exact locality, current address, historical address(es), postal code.
5. Characteristics: rooms, bedrooms, area, capacity, facilities (unknown is valid).
6. Rental history: year/date range, season, rental format, price and price unit/period if published.
7. Current public marketing status and exact source scope/date checked.
8. Owner/landlord/person/company name.
9. Role attribution and confidence.
10. Public direct contact(s), with attribution.
11. Intermediary contacts, separately labelled.
12. Exact source links and PDF page/section references.
13. Evidence class, conflicts, unresolved questions.
14. Duplicate/related-property links.
15. Outreach priority and evidence-based rationale, explicitly a hypothesis.

Missing phone, email, price, rooms, area, exact address, or current listing never suppresses an otherwise supported property candidate.

## 8. Required report metrics

Show property cards first, then source/method coverage. Count separately:
- unique independent residential properties;
- source records/catalogue entries processed;
- rental offers/episodes;
- owners/landlords attributed;
- direct public owner/landlord contacts;
- intermediary-only contacts;
- no-contact cases;
- historical-only-in-searched-sources prospects;
- current public offers found;
- unresolved candidate records;
- commercial/hotel records excluded;
- duplicate records merged;
- sources/pages not processed, blocked, unsupported, or pending.

Never use URL, page, agency, or catalogue counts as property counts. State numerator, denominator, dates, and limitations. Do not claim completeness from partial processing.

## 9. Prohibited drift

No portal-first or aggregator-first crawl; no agency inventory as substitute for owners; no current-listing-only rule; no former Surface A/Surface B split; no monthly CHF, room-count, price, capacity, or availability gate; no rejection because owner/contact is unknown; no treating historical brochures as secondary; no treating a host as legal owner; no benchmark or data-folder list as a discovery seed; no invented owner/contact/address/rental period; no automated outreach.

## 10. Lawful research and privacy

Use only lawful public sources for this defined purpose. Respect robots, authentication, paywalls, CAPTCHA, rate limits, SSRF protections, and technical restrictions. Collect only proportionate public contact data, retain source and retrieval date, restrict access, and apply retention/deletion controls consistent with Swiss data-protection and marketing rules. Do not infer or collect sensitive personal data. No automated contact is authorized.

## 11. Implementation honesty

This document defines the required outcome; it does not prove the current crawler, UI, database, or workflows implement it. Inspect actual code and report each phase as **IMPLEMENTED**, **PARTIAL**, or **NOT_IMPLEMENTED**. An old endpoint, benchmark workflow, saved-card archive, or portal-heavy source registry is not proof of compliance.

If any other ImmoGR document, old decision, archive, prompt, source list, benchmark, or assistant summary conflicts with this document, this document and the latest Owner instruction win.
