# Mosaic flat transfer bundle

This folder contains a flat copy of the selected ImmoGR archive files for transfer into `ecooorg/Mosaic`.

- Payload files: 1272
- Payload size: 25719237 bytes
- Each filename is prefixed with its locality slug (for example `chur__manifest.json`). Files not belonging to one locality use the prefix `_global__`.
- `FLAT_TRANSFER_MANIFEST.json` maps every flat filename to its original path under `data/immogr/` and records the expected Git blob SHA.

## Restore instructions

Do **not** copy this flat folder directly into Mosaic's runtime data directory. Use the manifest mapping to restore each payload file to its original `data/immogr/...` path. The flat names are only to prevent collisions during manual download/transfer.

This bundle does not modify or replace any existing runtime files in this repository.
