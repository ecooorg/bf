# ImmoGR Archive Storage & Collection

## Approved architecture
The ImmoGR search button reads only committed locality archives on GitHub `main`. Source discovery and collection are separate from button search; no external provider fallback.

## Storage budget — target, not enforced
Project target ceiling: **2,000,000,000 bytes** across 45 locality archives and indexes. Proposed allocations: metadata 100 MB; cleaned text 600 MB; OCR text 400 MB; structured evidence 100 MB; selected originals 700 MB; reserve 100 MB. This is an internal budget, not a GitHub quota guarantee. Measurements are currently unavailable.

## Preferred content
1. Source metadata and coverage ledger.
2. Compact cleaned text, preferably split by issue/page/entry.
3. Structured records with evidence references.
4. OCR only when needed and permitted.
5. Original binaries only when valuable, lawful to retain, and within budget. Otherwise keep URL/archive URL and checksum only when actually computed.

Use JSON metadata, JSONL records, plain text and gzip shards; stable IDs; source URLs; retrieval/issue dates; page/entry references; extraction/access/rights notes. Deduplicate by SHA-256 only after calculating it from bytes. Do not store credentials or restricted content. Avoid rewriting large files in Git history.

## Planned collector requirements
Resumable, idempotent collection; checkpoint page/entry state; locality relevance filters; rate limits; response-size and file-size caps; SSRF protection; deduplication; explicit unavailable/manual-review outcomes; budget check before storing; archive size accounting for both working tree and Git objects/history.

## Current status — 2026-12-01
- Tschiertschen: 8 source and 8 document records; one historic 2015/16 directory transcription; 30 provisional candidate entries, not verified property/owner matches.
- 44 other locality archives not populated. Locality registry seed is only Tschiertschen; aliases and boundaries pending verification.
- No original binaries retained yet. Collector, PDF/OCR pipeline, checkpoints, storage measurement/enforcement and full 45-locality profiles are not implemented.
