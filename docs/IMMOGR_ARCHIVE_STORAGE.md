# ImmoGR Archive Storage & Collection

## Approved architecture
The ImmoGR search button reads only committed locality archives on GitHub `main`. Source discovery/collection is separate from button search; no external provider fallback. Collection is invoked by the existing Render KeepAlive callback (12–14 minutes, jittered); no second scheduler is created.

## Four-locality collection worker
- `server/keepAlive.ts` performs its existing health visit and then calls the callback returned by `registerImmoGRRoutes`.
- That callback invokes `runArchiveCollectionCycle()` in `server/immogr/archive-collector.ts`.
- Each cycle handles at most one pending source lead and discovers a bounded number of same-site archival/document links from the captured page, preserving strict locality priority: Tschiertschen, Praden, Passugg, Chur.
- Source records, compact extracted text, manifests, status/checkpoint metadata and the measured storage budget are committed to GitHub `main` using a non-force ref update. Archive commits use `[skip render] [skip ci]` to avoid a deploy and full CI run for every tick.
- HTML and selectable-text PDFs are captured with strict response/page limits (15 MB response ceiling, 250 PDF pages, up to 100,000 extracted text characters per source). Public e-manuscripta item pages returning 403 may fall back to the corresponding public IIIF manifest; metadata and scan-page references are recorded without bypassing restrictions. Scanned PDFs without selectable text are marked OCR-required/manual-review; OCR is not claimed. Original PDFs and image files are retained only when explicit reuse rights allow it, with SHA-256 and byte length, and binary size is charged against the aggregate cap. IIIF same-host image links inherit the parent rights status. Permanent access failures are marked for review after one cycle rather than wasting repeated intervals. Property extraction is disabled.
- On a GitHub non-fast-forward 422, the collector refreshes the latest `main` tree, merges new inventory leads, document/source-registry records and manifest counts, then retries the non-force compare-and-swap once. It never force-pushes or discards latest-only records.
- Discovered HTML links are entity-decoded, fragments removed and deduplicated; child locality is inferred from the linked title/URL so a shared page cannot misclassify a Praden document as Tschiertschen.
- The aggregate four-locality archive cap is 500,000,000 bytes, checked against current committed archive paths before each write. Git history is not included in this working-tree cap.

## Storage budget
Project ceiling for the four current locality archives: **500,000,000 bytes**. The budget JSON allocates metadata 30 MB; cleaned text 150 MB; OCR 100 MB; structured indexes 20 MB; selected originals 180 MB; reserve 20 MB. Original PDFs and non-text binaries are now retained only when explicit reuse rights are recorded (Public Domain Mark, CC0, CC BY or CC BY-SA). NC/ND, internal, restricted and unknown-rights originals are not copied; their public source references, permitted text extracts and review status remain in the archive. Each retained original records its byte size and SHA-256.

## Safety and completeness
- Only public HTTPS sources are fetched; authentication, paywalls, CAPTCHAs and other access controls are not bypassed.
- One bounded source fetch per KeepAlive tick; request timeouts, 15 MB response ceiling, 250-page PDF cap, stable URL-derived source IDs and idempotent document upserts. HTML entity decoding preserves download links with query parameters.
- Source inventory statuses distinguish pending, captured, metadata-only and manual-review/error outcomes. A source lead is not proof that its institution/domain has been exhausted.
- This collector starts from 78 registered leads (Tschiertschen 49, Praden 9, Passugg 8, Chur 12) and can add validated same-site archival/document links as new leads. It does not prove source-universe exhaustion. Current Tschiertschen archive indexes 61 documents, 57 source records and 221 structured entries; the four-locality working tree currently measures 295,012 bytes. The Schmidli FN XXII catalogue subset covers all 131 signatures 001–131, and the N10 Hurler subset covers 52 Tschiertschen-related items. The N10 Hurler catalogue subset indexes 52 Tschiertschen-related items. Additional independent source-family discovery, linked-document enumeration, OCR and full completeness assessment remain outstanding.
- The archive search button remains read-only against committed files. Simple Direct, Expert and Project Mode are outside the collector path and unchanged.
