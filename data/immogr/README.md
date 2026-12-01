# ImmoGR run diagnostics

Every successful source-first search atomically saves the complete report in `latest-run.json` and `latest-run.log`, and archives `runs/<runId>.json` (up to 30 retained). Full results include seeds, cards, observations, metadata and benchmark comparison. Owner-authenticated endpoint: `GET /api/immogr/source-first-diagnostics/latest`. Use `IMMOGR_DATA_DIR` to target persistent storage; ephemeral hosting loses local files when instances are replaced.
