# ImmoGR run diagnostics

Each successful source-first search writes the full snapshot and text log locally, then archives these paths in GitHub:
- `data/immogr/latest-run.json`
- `data/immogr/latest-run.log`
- `data/immogr/runs/<runId>.json`

The runtime requires `IMMOGR_GITHUB_TOKEN` with repository Contents: write. Optional `IMMOGR_GITHUB_REPOSITORY` defaults to `ecooorg/bf`; `IMMOGR_GITHUB_BRANCH` defaults to `main`. Missing credentials/API errors are included in the run response and Render logs; search remains available. A push to main may trigger Render Auto-Deploy.
