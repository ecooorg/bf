# ImmoGR — Print-source intelligence

Status: four discovery/extraction tools implemented; PDF OCR is wired into scheduled archive capture; full OCR backfill and yield verification pending.

## Four tools
1. Historical Web Mining: discoverHistoricalSnapshots queries Wayback CDX and preserves original URL, timestamp and digest.
2. Common Crawl Mining: discoverCommonCrawlCaptures queries public Common Crawl indexes; results are metadata leads, not property cards.
3. Swiss Archive Intelligence: discoverSwissArchiveRecords uses only registered URL templates, including existing E-Periodica, SwissCollections, newspaper, Porta Cultura, Memobase, e-manuscripta and e-rara source families.
4. Local Web Graph Discovery: discoverLocalWebGraph admits links only when locality and accommodation/property signals both match. It does not recursively crawl arbitrary external links.

## Printed-source recognition
extractPrintedDocument uses unpdf for born-digital PDF text, then Poppler (pdftoppm) and Tesseract for scanned pages. Default OCR languages are German, French, Italian and English. Add Romansh only when trained data is installed. Every result includes checksum, page count, method and a review flag. Missing OCR binaries are a partial result, never proof of an empty document.

Current scope: text PDFs and scanned PDF pages. Universal handwriting, Fraktur, complex layouts and all world scripts are not yet verified.

## Six levels
1. Source Discovery.
2. Document Capture with URL, MIME, timestamp and checksum.
3. Document Intelligence: HTML/PDF parsing, OCR, page provenance and extraction gaps.
4. Property Extraction: one candidate per dwelling, never one per URL/page.
5. Evidence and Identity Review: locality, unit and rental evidence; preserve all propertyIds.
6. Archive Persistence and Feedback: provenance, structured evidence, parser/OCR diagnostics and source yield.

## Production integration gates
The six-stage runner is callback-driven. Integrate it only into the GitHub Actions collector under its existing writer lock, never Render KeepAlive or New Search. Install poppler-utils, tesseract-ocr and language packs in the runner; add scanned-PDF fixtures; route OCR text through existing archive schemas and property processing. Keep original binaries subject to existing rights and 500 MB budget gates.

The scheduled collector now invokes PDF OCR for newly captured PDF documents. A completed collector run confirmed that the OCR runtime installation step succeeded, but that run probed five localities and found zero new leads; it did not demonstrate OCR on a scanned PDF. Historical manual-review PDFs have not yet been backfilled. The Common Crawl and generic Swiss-catalogue adapters are available as reusable primitives but are not yet wired into the scheduled discovery fan-out. The six-stage runner is also not yet the collector's top-level orchestrator.
