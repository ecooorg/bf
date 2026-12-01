# ImmoGR Archive Storage & Collection

## Approved architecture
The ImmoGR search button reads only committed locality archives on GitHub `main`. Source discovery/collection is separate from button search; no external provider fallback.

## Storage budget — enforced in CI
Project ceiling: **2,000,000,000 bytes** across all 45 locality archives and indexes. Allocation target: metadata 100 MB; cleaned text 600 MB; OCR 400 MB; structured evidence 100 MB; selected originals 700 MB; reserve 100 MB. This is an internal project ceiling, not a GitHub quota guarantee.
- `scripts/immogr-archive-budget.mjs` measures checked-in archive files, validates the 45-locality index and locality manifests/JSONL consistency, and fails over the ceiling.
- It is included in Core CI and can be run manually via the ImmoGR archive audit workflow.
- It does not attribute archive files within Git history or measure the full Git object store.

## Preferred content
1. Source metadata/coverage ledger.
2. Compact clean text, split by issue/page/entry.
3. Structured records with evidence/provenance.
4. OCR only if needed and permitted.
5. Original binaries selectively; otherwise source/archive URL and checksum only when computed.

Use JSON/JSONL/text/gzip, stable IDs, exact source URL, issue/date, retrieval date, page/entry, extraction/access/rights notes. Deduplicate by computed SHA-256. No restricted content or access-control bypass. Avoid rewriting large committed files.

## Collector requirements still outstanding
Automated resumable/idempotent source fetcher; checkpoints; locality filters; rate limits; file/response caps; SSRF protection; dedup; budget check before writes; PDF/OCR pipeline; explicit unavailable/manual-review outcomes. Weekly research automation is scheduled, but is not a code-based collector.

## Current status — 2026-12-01
- **45 target localities indexed.** Only Tschiertschen populated; remaining 44 archives are empty/not researched.
- **Tschiertschen:** 18 source records, 18 document records, 31 historic directory listings and 32 independent-unit candidates. 12 units are cross-checked against current tourism listings (Sunnegga and Montalin each split into two); 20 remain historical-only.
- Directory text transcription includes historical public phone numbers, proprietor/contact postal addresses, map-grid references and partly legible room/area/capacity details. Contact addresses are not treated as property addresses; legal owner and current contact validity remain unverified.
- Committed archive size: **109,395 bytes** as measured from the GitHub committed tree. Git history/full object storage is not measured. No original PDFs have been retained.
- Original 2015/16 directory page images have not been visually checked. OCR bed columns are ambiguous; daily rates omitted. Coverage is incomplete; Wayback/Common Crawl and owner-site source families remain unresearched.
