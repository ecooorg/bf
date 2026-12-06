# ImmoGR — Deep Public Contact Discovery Runbook

**Status:** Owner-authorized manual research procedure for existing canonical cards. This does not change the archive-only application button or scheduled collector.

## 1. Objective and target definition

A **missing phone/email** card has neither a public phone number nor a public email address, even if it already has a listing URL or named advertiser.

Find the most useful publicly published route to a relevant party for each existing card lacking a public telephone number and email address. A route may lead to an owner/landlord, host, property manager, letting agency, named advertiser or listing platform. The objective is a defensible contact path, not an unsupported ownership claim.

- Inventory: `data/immogr/registry/properties.jsonl`.
- In scope when no non-empty contact has type `phone` or `email`. A website, portal URL, named person or other contact type does not satisfy this test.
- Recalculate the target set at each campaign start. Never reuse an old count as current truth.
- Campaign baseline on 2026-12-06: **188 of 563 cards** lacked phone/email. This is a dated baseline only.
- Preserve canonical order and every `propertyId`. Never merge, suppress or delete a card.

## 2. Authority and mode separation

Read `AGENTS.md`, `docs/AGENTS_IMMOGR.md`, `docs/IMMOGR_MISSION_AND_METHOD.md`, `docs/IMMOGR_SOURCE_REGISTRY.md` and `docs/IMMOGR_QUALITY_STANDARD.md`.

This is **manual public-web enrichment**, explicitly authorized by the Owner. It is separate from the local-archive-only application button, the registered-source scheduled collector and general property discovery. Do not change those modes.

Use public pages and public professional contact details only. Do not bypass authentication, paywalls, CAPTCHA, robots restrictions or technical controls. No calls, emails, messages, enquiry forms, booking/viewing requests or other outreach. Do not seek private/non-public contact data or infer sensitive facts.

## 3. Deep-search sequence

### A. Inspect existing evidence first
1. Read the full canonical record: contacts, roles, evidence, aliases, rental episodes, source URLs/IDs, building context and previous research.
2. Reopen exact listing URLs and IDs before broad searches. Search snippets are leads, not evidence.
3. Record existing advertiser names, agencies, managers, hosts and platform routes. A card remains in scope if it lacks phone/email.

### B. Recover exact and historical listings
Search combinations of exact street + number + postcode + locality; spelling/abbreviation and historic street variants; listing title; room count/area; distinctive description text; listing ID; named advertiser. Search German, French, Italian and Romansh variants where relevant. Inspect original pages and PDFs, not only aggregators. Search expired/archived listings and prior brochure versions. Keep publication and retrieval dates separate.

Portal families to check when relevant: Homegate, ImmoScout24, Newhome, Comparis, Flatfox, Lookmove, RealAdvisor and the portal referenced by the card. Prefer the original listing over an aggregator copy.

### C. Resolve named advertisers and organisations
For an exact listing's named person/company, search its exact name with the property/locality and terms such as `Immobilien`, `Vermietung`, `Verwaltung`, `Liegenschaftsverwaltung`, `Hausverwaltung`, `Bewirtschaftung`, `Kontakt`, `Impressum`. Inspect the organisation's official website, team page, contact page and legal notice.

Use an employee's published business contact only when the exact listing or corroborated management evidence links that employee to the property/organisation. Same-name matching alone is insufficient. If an organisation moved, changed management or became inactive, preserve the historical link and do not imply a current mandate. Generic switchboards/mailboxes are intermediary routes, not owner contacts.

### D. Swiss registers and directories — field-specific use
- **Zefix / cantonal commercial registers / SHAB:** legal entity name, UID, registered office, status, purpose and dated management changes. These do not prove a current property mandate and generally do not supply phone/email.
- **UID register:** identity/status cross-check for a known entity, not a contact directory.
- **local.ch / search.ch:** published business telephone, website and email searches by exact name/address. Check advertising-restriction markers and terms before retaining/using a number. Missing directory results do not prove no contact exists.
- **Official company websites and public professional directories:** preferred contact source. Save the page that publishes the value.
- **Public map/place data:** discovery lead only; independently confirm business identity and property relationship.

A registered office at a property address is not proof of management. A directory listing at the same address may describe a tenant, clinic, shop, office or another unit.

### E. Building and address cross-check
Exact street number + locality + matching listing characteristics can support a property link. Same building without apartment/unit match is only a building-level lead. Nearby address, similar name or same street is low confidence. A clinic, shop, parking-space listing or room in a shared flat is not the apartment contact unless the exact unit/role is independently linked. GWR/EGID/EGAID/EGRID identify buildings/entrances; they do not disclose owners or contacts and do not identify the apartment by themselves.

Never attach a phone/email because a person/business is merely located at the same address. Keep unresolved candidates in the research finding, not in the property's contact array.

### F. Historical and non-obvious sources
Check prior portal versions, agency PDFs, brochures, price lists, house rules, owner/host sites, municipal/tourism accommodation directories, local association publications, Wayback/public archives and public PDF metadata/contact blocks. OCR scanned material with page-level provenance. Historical contacts must be labelled historical and not represented as current without corroboration.

## 4. Attribution and confidence

| Category | Meaning |
|---|---|
| Direct owner/landlord | Exact property evidence explicitly states owner/private landlord and publishes the route |
| Direct host | Exact property page identifies host and publishes their own public contact |
| Property manager | Property/building-specific mandate or listing links manager to the property |
| Agency/broker | Exact listing names agency/agent; contact comes from official business page |
| Named advertiser | Exact listing names advertiser but no public phone/email is exposed |
| Platform route | Exact listing has a contact mechanism but no public phone/email |
| Address candidate | Directory entry at same address without a proven property role; review only |

Confidence applies to the particular claim, not the whole relationship:
- **HIGH:** exact listing + official source publishing the named advertiser/agency contact, or explicit property-specific owner/host page.
- **MEDIUM:** exact property/address plus corroborated organisation link, but mandate/unit-level link remains uncertain.
- **LOW:** same-address candidate, similar name, historic-only relationship or indirect clue.
- **UNASSESSED:** not yet sufficiently reviewed.

A high-confidence agency phone does not make the agency the owner. Do not guess email patterns, construct numbers, scrape hidden/private fields, infer family links or promote data-broker guesses. A form/platform URL is a route, not a phone/email.

## 5. Provenance per finding

Record propertyId and canonical position; research date/status (`COMPLETE`, `PARTIAL`, `BLOCKED`); exact source URL/title; exact published value/type; person/organisation; role/directness; supporting passage/property link; publication and retrieval dates; confidence/review status; direct/intermediary/platform/historical/address-candidate classification; bounded search scope and access limits.

Open the source page. A snippet alone is insufficient. If the page cannot be opened, retain it only as a lead and mark PARTIAL/NOT_VERIFIED.

## 6. Batch integration and accounting

1. Select exact target IDs from the current registry using §1 predicate. Record canonical positions and IDs.
2. Inspect Git history and existing progress. The legacy sequential property-review cursor (`nextPosition`) is not the contact-discovery cursor; contact batches may recheck previously reviewed cards.
3. Write a dated JSONL batch under `data/immogr/enrichment/manual-research/`. Each row requires `position`, `propertyId`, `researchStatus`, `finding`, `sourceUrl`, `sourceTitle`; optional `contactsAdded` and allowed `fieldUpdates`.
4. Update `progress.json` `lastRun`; append run metadata to `runHistory` and `contactResearchHistory`; set `canonicalRegistrySync: "PENDING"`; record starting/remaining missing-phone-email counts. Do not advance the old consecutive cursor on contact-only rechecks.
5. Commit batch + progress to `main`. The serialized `.github/workflows/immogr-compact-render.yml` integrates additively, regenerates compact HTML and verifies propertyId preservation.
6. Verify workflow commit and deployment evidence. Staging is not integration. If integration fails, leave pending and repair/re-run; never write the large registry through GitHub Contents API.

Current integration supports contact types `phone`, `email`, `website`; role/directness enums are enforced by `scripts/immogr-manual-research-fields.mjs`. Named people without phone/email belong in evidence/roles, not invented contacts.

A no-new-contact result is COMPLETE only when the bounded searches were actually performed and recorded. PARTIAL means a useful lead exists but a material check is unresolved/blocked; BLOCKED means identity/access prevents meaningful research. Report separately: cards researched; new phones/emails; direct owner/host; intermediary contacts; named advertisers without phone/email; platform routes; address candidates; no-public-contact outcomes. Recalculate the remaining set from canonical contacts after integration; never use `contacts.length`.

## 7. Initial campaign findings (2026-12-06)

The first bounded pass covered five cards in canonical order. It found two new professional contact fields for one exact listing: Auwiesen employee Nadja Schellenberg's published work telephone and email, corroborated by the exact Welschdörfli 9 listing. Four other reviewed cards did not yield a safely attributable public phone/email. Exact advertiser names and portal routes remain useful but are not phone/email discoveries.

The Versamerstrasse 8 search surfaced a public TCM practice at the same address; it was not attached because the business-to-apartment relationship was not established. The Nocasa parking-space listing at Bahnhofstrasse 14C was not treated as proof of an apartment management mandate.

## 8. Starting references

- Zefix — https://www.zefix.ch/
- UID register — https://www.uid.admin.ch/
- SHAB — https://www.shab.ch/
- local.ch / search.ch — https://www.local.ch/ ; https://www.search.ch/
- Official Auwiesen team page — https://auwiesen.ch/auwiesen/team/
- Exact Welschdörfli 9 listing — https://www.immoscout24.ch/louer/4003348600
- Swiss Competition Commission — https://www.weko.admin.ch/

These are starting points, not an exhaustive provider allowlist. Prefer the official source for each specific field.
