# ImmoGR scheduled archive processing

The local archive processor scans checked-in documents for Tschiertschen, Praden, Passugg and Chur. It creates candidate cards only from accommodation-catalogue records with numbered entries and explicit accommodation/rental context. Generated candidates are never promoted automatically to verified properties.

## Schedule

GitHub Actions runs the archive processor every 10 minutes (UTC), with a manual workflow-dispatch trigger. Archive acquisition remains independent and continues through the existing Render KeepAlive collector.

## Output

- Each locality properties.jsonl is updated idempotently.
- manifest.json records the last processing time and review count.
- Generated cards retain the source document, URL, catalogue entry and evidence quotation.
- Existing verified and cross-checked cards are preserved. Generated records use status needs_review.

## Scope and limitations

The processor does not infer an address from an owner's correspondence address, does not treat contextual historical documents as rental proof, and does not claim that a catalogue publication year is the exact rental period. Sources without concrete catalogue entries do not create property cards.
