# ImmoGR run diagnostics

Each completed source-first search is archived as a unique run directory. A run never overwrites another run's archive.

Local and GitHub structure:
- `data/immogr/latest-run.json` and `latest-run.log`: convenience copies of the most recent run only.
- `data/immogr/runs/<completion-timestamp>_<runId>/result.json`: complete captured search snapshot (all result cards, observations, request/seed configuration, summary and benchmark comparison).
- `data/immogr/runs/<completion-timestamp>_<runId>/diagnostic.log`: detailed run log, including the full snapshot.

Retention: keep the 30 most recent run folders, ordered by completion timestamp. Pruning happens only after a new run's archive has been written successfully. Local staging-folder writes are renamed atomically; a failed write leaves previous archives intact. GitHub archives and latest aliases are committed together and old run folders are pruned from that commit.

The runtime requires `IMMOGR_GITHUB_TOKEN` with repository Contents: write. Optional `IMMOGR_GITHUB_REPOSITORY` defaults to `ecooorg/bf`; `IMMOGR_GITHUB_BRANCH` defaults to `main`. Missing credentials/API errors are included in the run response and Render logs; local archive writing still occurs. A push to main may trigger Render Auto-Deploy.
