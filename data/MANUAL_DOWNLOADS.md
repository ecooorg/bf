# Manual downloads for the ImmoGR archive

This file lists files that the archive collector could identify but cannot process automatically and that require a genuine manual download.

## To download

| Locality | Document | Source | Why manual | Archive status |
|---|---|---|---|---|
| Tschiertschen | Protokoll GV 2026 (PDF) | [Download original PDF](https://www.tschiertschen.ch/sites/tschiertschen/files/2026-05/Protokoll%20GV%202026%20unterschrieben.pdf) | PDF contains no selectable text; OCR/manual processing is required. | Not yet archived |

### What to do

1. Open the source link and save the original PDF.
2. Place the downloaded file in `data/immogr/archive/manual_uploads/`.
3. Keep the original filename where practical. If you rename it, retain the locality and document title in the filename.
4. Commit/push the file to the repository. The archive ingestion process can then pick it up.

## Important distinction

The automated queue also contains sources that returned HTTP 403 or an access challenge. Those are **not** listed here: a 403 does not prove that a downloadable file exists or that manually downloading it is possible. They remain access-check items, not confirmed manual-download tasks.

The generated technical queue is available in [manual-download-queue.json](immogr/archive/manual-download-queue.json). This document is the concise human action list.
