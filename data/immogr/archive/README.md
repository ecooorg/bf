# ImmoGR locality archives

Archive contents are locality-scoped. The button searches only committed archive data; research/collection is separate. Prefer metadata, cleaned text and structured evidence; keep originals selectively and only where permitted. See `docs/IMMOGR_ARCHIVE_STORAGE.md`.


## Collection throughput
The Render collector now runs every 3–4 minutes and processes up to 20 pending sources per callback (4-minute work budget), round-robin across the four target localities. Search adapters continue through bounded catalogue pages; transient failures use 5/10/20-minute retry cooldowns. Text-only research extracts for sources without verified open reuse rights are capped at 2,000 characters. This is a throughput increase, not a guarantee that every repository or non-digitized archive has been exhausted.
