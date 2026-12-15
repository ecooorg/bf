# Mosaic categorized transfer bundle

1272 payload files (25719237 bytes), organized by category and locality. No single folder contains the entire payload.

- `archive-text/<locality>/`: extracted locality text.
- `archive-metadata/<locality>/`: locality manifests, source registries, document indexes.
- `archive-operations/`: archive queues and operational files.
- `official-enrichment/`: GWR snapshot and manifest.
- `central-registry/`: central registry metadata.
- `collector-state/`: global collector state.

To restore, use `FLAT_TRANSFER_MANIFEST.json` and copy each file to its exact `originalPath` under `Mosaic/data/immogr/`. Category paths are transfer-only.