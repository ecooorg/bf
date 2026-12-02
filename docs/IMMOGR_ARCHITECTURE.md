# ImmoGR — Architecture and Implementation Boundary

**Product authority:** `docs/IMMOGR_MISSION_AND_METHOD.md`. This document separates the required target architecture from what is actually implemented.

## 1. Product workflow
`locality profile → independent source discovery → source inventory → historical catalogue extraction → property resolution → rental-episode extraction → owner/contact intelligence → deduplication → prospect prioritisation → evidence-backed register`.

This is historical-first and owner-centric. It is not a current-listing crawler with owner enrichment added at the end.

## 2. Target components
1. **Locality profile:** canonical locality, boundary, postal code, aliases, historical names, language variants, exclusions, address history, research period.
2. **Source discovery:** independently discover historical brochures, tourist-office archives, municipal documents, local newspapers/classifieds, owner sites, Wayback snapshots, direct sources, and supporting portals.
3. **Source inventory/coverage ledger:** publisher, source family, dates, issue/version, page count, pagination, attachments, locality coverage, retrieval outcome, extraction status.
4. **Catalogue/document extractor:** process every entry/page in historical brochures and directories; preserve page-level provenance; report OCR/unsupported gaps.
5. **Property resolver:** map each individual source record to an independent residential unit; verify locality and unit type; reconcile addresses.
6. **Rental-episode resolver:** attach every distinct dated offer to a property; preserve nightly, weekly, seasonal, monthly, and other formats.
7. **Owner/contact research:** resolve owner, landlord, host, manager, agency, platform; capture public contact with role and confidence.
8. **Deduplication:** separate property, offer, person, contact, and source-record identities.
9. **Prospect assessment:** bounded current marketing status, evidence strength, direct-contact availability, and outreach-priority hypothesis.
10. **Audit/report:** source/page coverage, extracted records, exclusions, conflicts, unresolved work, property/contact metrics.

## 3. Evidence boundaries
- Every fact has exact source URL/document ID, page/section, quote or structured-data path, publication date if known, retrieval date, and confidence.
- A source record is never a property count.
- A catalogue with multiple entries must produce multiple candidate properties.
- Search snippets are leads, not property or owner evidence.
- A host/contact is not automatically the legal owner.
- A property remains a candidate when owner/contact or current status is unknown.
- Separate units in one building remain separate absent evidence to merge.

## 4. Public retrieval and privacy
Use lawful public retrieval only. Respect robots.txt, authentication, paywalls, CAPTCHA, rate limits, SSRF protections, timeouts, and response-size limits. Never bypass technical restrictions. Do not collect sensitive personal information or use private databases without lawful authority. No automated messages, calls, booking requests, or outreach.

## 5. Current implementation status must be verified
Earlier source-first crawler experiments and their configuration were built around bounded current source/benchmark retrieval. That is **not equivalent** to the required historical direct-to-owner research workflow. Unless code inspection and live evidence prove otherwise, mark these capabilities **NOT_IMPLEMENTED / NOT_VERIFIED**:
- systematic independent discovery of historical source families;
- full enumeration of every brochure/catalogue issue and entry;
- property-vs-offer-vs-owner/contact entity model end-to-end;
- owner identity resolution and public direct-contact attribution;
- historical address reconciliation;
- direct-to-owner prospect prioritisation;
- completeness reporting for source/page coverage.

Do not claim that a crawler, benchmark endpoint, portal seed registry, saved-card archive, or CI test satisfies the mission merely because it exists. A documentation change does not implement missing code.

## 6. Retired product concepts
The former Surface A / Surface B split, five-fact monthly-rent gate, 3.5–5.5 room gate, agency/aggregator-first source registry, benchmark-driven retrieval, and old foreground discovery decisions are retired as product instructions. Historical records may remain for audit only; they are not current requirements or discovery inputs.


## 7. Owner-approved archive-first architecture

The ImmoGR button reads the repository archive at `data/immogr/archive/<locality-id>/` through `server/immogr/locality-archive.ts`. It must never invoke the shared BiForge search carousel or any external search engine. The local search returns only property records already present in `properties.jsonl`; source/document counts are coverage metrics, not property results.

Archive collection is a separate workflow. Durable locality files are `manifest.json`, `source-registry.json`, `documents.jsonl`, and `properties.jsonl`. Missing files represent an empty archive, not a negative research result. Coverage is complete only when every defined source family has a recorded, reviewed outcome. Large original documents are represented by source/archive URLs and SHA-256 checksums when committing binaries would be impractical or redistribution is not permitted.

Current implementation status: local read/search and coverage contract are implemented. Tschiertschen archive now has 18 sources/documents and 32 unit candidates from 31 historic listings; 12 are corroborated by current tourism listings and 20 remain historical-only. A 2 GB archive-byte/schema gate is implemented and included in Core CI; committed archive currently measures 109,395 bytes. Automated source collection, resumable worker, PDF/OCR extraction, and source-family coverage for the remaining 44 localities are NOT_IMPLEMENTED.


## 8. Owner-supplied manual PDF indexing

`data/immogr/archive/manual_uploads/` is a shared intake folder. At locality-archive read time, the server identifies PDFs by explicit locality filename aliases, extracts selectable text with `unpdf`, computes SHA-256, and exposes them as in-memory `ArchiveDocument` and source records. PDFs are not copied into extracted-text files or re-committed by the indexer. Unsupported, encrypted, corrupt, oversized and non-PDF files are skipped without breaking locality search. Manual documents appear in document search and are attached to property cards only when the property's published name, address or alias is explicitly found in the extracted text. This is supporting evidence, not automatic property admission; rights status remains unassessed until reviewed.
