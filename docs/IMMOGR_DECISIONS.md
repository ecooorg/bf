# ImmoGR — Current Owner Decisions

**This is the current decision ledger, not a complete transcript of superseded history.** Conflicting legacy decision text has been removed from this file to prevent it from being mistaken for active requirements. Git history retains prior versions for audit only. The binding mission and method is `docs/IMMOGR_MISSION_AND_METHOD.md`.

## D-IMMOGR-001 — Clean replacement, not ImmoFinder repair (2026-11-27)
ImmoFinder is permanently stopped and archived. ImmoGR is a separate product with independent code, configuration, data, search processes, UI, API, and tests. Historical ImmoFinder work may be used only for abstract lessons; do not import or depend on its implementation.

## D-IMMOGR-003 — Preserve legacy archive; no cross-read (2026-11-27)
Historical reports and diagnostic evidence may remain read-only. ImmoGR must not load or depend on retired product code, schemas, runtime state, or archived property-search records as operational inputs.

## D-IMMOGR-020 — Provider-free operational diagnostics (2026-11-29)
Operational diagnostics must be provider-free by default and least-privilege. Do not send listing contents, owner/contact data, raw page text, secrets, credentials, provider queries/results, or encrypted listing snapshots to diagnostic sinks. This restriction does not define the property research method.

## D-IMMOGR-021 — Owner-defined locality scope (2026-11-29)
The canonical configured geography is the Owner-defined set of 45 Graubünden localities, including Chur as one selectable target. A research run uses the exact selected locality and its approved boundary. Do not silently expand to neighbouring villages, municipalities, or tourist regions. The current locality configuration remains the technical source of IDs/names; it does not define source priorities or property admission.

## D-IMMOGR-049 — Single direct-to-owner rental prospecting mission (2026-12-01)

**Owner directive. This is the sole current product-purpose and research-method decision. It supersedes all earlier conflicting product, result-surface, source-priority, qualification, benchmark, and search-method decisions.**

ImmoGR discovers independent self-contained residential properties that have been offered or used for rent in the selected locality during the research period, especially tourist, holiday, weekly, seasonal, and short-stay accommodation. It then identifies owner/landlord roles and publicly available direct contact routes so the user can personally propose long-term rental.

The deliverable is a deduplicated **Potential Landlord Register**: one record per independent residential unit, rental history/episodes, owner/landlord attribution and confidence, direct public contacts, intermediary contacts separately labelled, exact evidence, bounded current public marketing status, and an outreach-priority hypothesis.

### Binding source priority
1. Historic local accommodation brochures/directories and tourist-office archives, including every available issue/version.
2. Municipal/public PDFs, old local publications, local classified/newspaper archives, and Wayback snapshots.
3. Direct owner websites and property-specific public documents.
4. Municipal/address evidence and local organisations.
5. Current tourism/accommodation directories and booking catalogues.
6. Portals, aggregators, agencies, and management companies as supporting clues only.

Historical catalogues must be completely enumerated page-by-page and entry-by-entry. A 30-entry brochure is 30 property candidates, not one source result.

### Binding admission semantics
Current advertisement, availability, price, price period, monthly rent, room count, capacity, owner identity, direct contact, and live page status are not admission gates. Historical-only properties within the requested period remain valid prospects. Missing facts stay unknown.

Exclude hotel rooms, beds, hostels, and commercial accommodation inventory as a whole. Include independent self-contained apartments/houses even when a commercial operator markets them.

### Binding entity semantics
Property, RentalOffer, SourceRecord, Person/Organisation, PropertyRole, ContactPoint, Evidence, and ProspectAssessment are separate entities. Separate apartments in one building remain separate properties. Owner, landlord, host, manager, agency, platform, and tourism-office roles must never be conflated.

### Search independence
Do not use existing property lists, benchmark manifests, property names, URLs, addresses, or contact values in `data/` as seeds, hints, enrichment, validation, or discovery inputs. Start from locality and independently discovered source families. Post-hoc comparison requires explicit Owner authorization after the result set is frozen and must not alter discoveries.

### Prohibited drift
No portal-first/aggregator-first strategy; no agency inventory as a substitute for owner research; no current-listing-only contract; no former Surface A/Surface B split; no former five-fact CHF/month/3.5–5.5 room gate; no automatic exclusion for unknown owner/contact; no automated outreach.

### Research period
Default horizon is 20 years. For Tschiertschen use 2006–2026 unless changed by the Owner. Older evidence may support identity/address continuity but must be labelled pre-period.

### Safety
Use lawful public sources only. Respect robots, authentication, paywalls, CAPTCHA, technical access controls, privacy, and retention rules. Do not infer sensitive data. No automated contact.

This is a product/method decision, not proof of implementation. Existing crawler, endpoint, database, UI, and tests must be assessed independently against the mission. Report gaps as NOT_IMPLEMENTED or PARTIAL.
