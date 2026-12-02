# ImmoGR — Source-first archive workflow

**Authority:** `docs/IMMOGR_MISSION_AND_METHOD.md` and `AGENTS.md`. This file is an implementation summary, not a replacement for the mission.

## Product boundary

ImmoGR builds a locality-specific register of independent residential units with rental history, especially holiday and seasonal homes that may no longer be openly advertised. A property is the unit of work—not a URL, page, hotel room, agency or catalogue. The ImmoGR button searches only the selected locality archive in GitHub `main`; external search engines and provider fallback are disabled.

## Collection pipeline

1. **Locality profile.** Use the configured canonical name, aliases, postal codes, boundary and research period for all 45 targets in data/immogr/archive/locality-index.json; the four pilot localities remain calibration archives, not the target universe.
2. **Approved source families.** Prioritise historical accommodation catalogues, tourist-office/municipal archives, local public documents and direct owner sources. Portals and aggregators are supporting sources only.
3. **Admission before queue.** Reject junk titles, search-result/index pages, off-locality leads and sources outside the locality period. Require a whole-phrase locality signal in title, URL, period or parent source context. Re-check captured title/text before committing a document.
4. **Drain before expansion.** Do not expand a new child-link batch while any relevant source in the existing queue is still pending. The collector and property processor use separate in-process locks.
5. **Capture and preserve evidence.** Store source/document metadata, retrieval outcome, text/page references, checksum and family in the locality archive. Respect access controls and original-binary rights.
6. **Process catalogue entries.** Numbered and unnumbered entries in historical/current accommodation catalogues and owner-supplied PDFs can yield one `needs_review` candidate per supported residential unit. A regional guide entry must identify the selected locality or postcode.
7. **Separate candidate from verified property.** Candidate cards retain the exact document, entry and quotation. Hotel rooms, beds, hostels and group dormitories are excluded; a self-contained apartment is not excluded merely because a hotel/operator markets it.
8. **Report coverage.** Generate per-locality/per-family pending, captured, metadata-only and manual-review counts plus 2006–2026 year coverage. A zero in a year or family is a gap, not proof that no rental property existed.

## Implemented safeguards and limits

- The global source inventory, locality manifests, documents, property candidates and queue summary persist on GitHub `main` using non-force updates.
- Fast-forward conflicts are retried with bounded attempts; source failures do not abort the remainder of a batch.
- Search indexes and known junk titles are rejected before capture. Existing junk documents and source-registry rows are removed by the scheduled cleanup pass.
- Automated text extraction is capped at 100,000 characters per source. Owner-supplied PDFs use a separate 1,500,000-character text ceiling; the former 2,000-character ceiling is not used. Original binary retention is still rights-gated.
- PDF text layers are supported. OCR for image-only/scanned PDFs is not implemented; those require manual review or a text-layer copy.
- Manual uploads are parsed for rental entries, not merely indexed as supporting evidence. The five currently stored PDFs are historical/background material rather than 45-locality accommodation catalogues, so they do not by themselves populate the 41 newly initialized locality archives.
- `data/immogr/archive/manual-upload-sources.md` contains owner-facing download/request links and filename rules. For regional guides, only entries explicitly tied to the target locality/postcode may be assigned.

## Initial four-locality calibration snapshot (historical baseline)

Verified snapshot, 2026-12-02:

| Locality | Property records | Current result |
|---|---:|---|
| Tschiertschen | 32 | Existing historical accommodation brochure candidates, principally 2015/16 |
| Praden | 3 | Three locality-specific entries from the regional accommodation directory |
| Passugg | 0 | No independent residential rental catalogue or eligible unit-level evidence found |
| Chur | 5 | Five candidates from the 2023, 2023/24 and 2024 accommodation guides |

The eight Praden/Chur additions are `needs_review`, not verified homes. The source queue was drained at the end of the four-locality pilot snapshot. The 45-locality expansion has since registered new portal, newspaper and archival-index leads; a zero pending count is not proof of complete coverage.

The configured 2006–2026 period is not yet covered end-to-end:
- **Tschiertschen:** the 2015/16 brochure provides the principal historical catalogue evidence; the remaining years still need issues/directories.
- **Praden:** the current regional directory has three Praden-specific entries. The 2015/16 regional brochure inspected did not contain Praden entries. The local-history page says holiday apartments were historically offered in village houses, but it does not identify individual units.
- **Chur:** the 2023 Summer Guide, 2023/24 Winter Guide and 2024 guide yield five candidates. Earlier editions and historical accommodation directories remain missing. Dynamic directory pages may expose only navigation text rather than listing content.
- **Passugg:** the inspected archive material is mainly Fontana/SSTH institutional history and hotel-industry material. The 21 retained E-Periodica article texts were extracted to the 100,000-character ceiling; none contained residential rental terms. No public independent-residential catalogue was identified.

The local extraction ceiling is 100,000 characters (owner PDFs: 1,500,000). The former 2,000-character local cap is absent. Some E-Periodica pages return only a short navigation shell; those are not treated as full text. IIIF manifests expose scanned-page canvases, not OCR text. Full text for image-only sources still requires OCR or an owner-supplied text-layer PDF.

## 45-locality expansion status — 2026-12-02

The archive target universe now contains these 45 locality IDs:

tschiertschen, praden, passugg, chur, araschgen, bonaduz, churwalden, domat-ems, felsberg, haldenstein, igis, landquart, maladers, malix, reichenau, rhazuns, tamins, trimmis, trin, trin-digg, trin-mulin, untervaz, zizers, cazis, domleschg, flasch, flims, grusch, jenins, laax, lenzerheide, maienfeld, malans, mastrils, parpan, pratval, rodels, rothenbrunnen, says, scharans, sils-im-domleschg, st-peter, summaprada, thusis, valbella.

All 45 archive workspaces and manifests are initialized. The 41 new localities have exact-name Swiss newspaper archive query leads; 24 also have a direct official municipality portal, while 17 use a parent-municipality domain candidate whose archive URLs must contain the exact locality slug. The scheduled discovery worker probes three locality profiles per successful 3–4 minute collection cycle against Wayback CDX, E-Periodica, SwissCollections, Internet Archive and OpenAlex. Each fetched record must independently confirm the locality before it is admitted to the local archive.

The 41 new archives are intentionally empty at initialization. Their source discovery and historical collection are active, but the archives are not yet complete; zero records must not be interpreted as evidence that no rental units existed. The four-locality table above is only the original calibration snapshot, not coverage of the expanded target universe.

Owner/landlord resolution, direct-contact attribution, historical address reconciliation, complete rental-episode verification and OCR remain incomplete. Candidate counts must never be presented as verified homes or confirmed owners.

## Tests and deployment

The targeted regression workflow is `.github/workflows/immogr-archive.yml`. It runs the ImmoGR archive tests and production-server TypeScript build. Core CI remains authoritative for repository-wide checks. A green test run is not proof of complete source coverage or owner/contact resolution.
