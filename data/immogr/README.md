# ImmoGR Research Data and Run Archives

This directory contains technical run artifacts from earlier source-first crawler experiments.

**These artifacts are not the product's target property register, not a complete historical inventory, and not evidence that owner/contact research has been completed.** Do not use property names, cards, benchmark labels, URLs, or lists in this directory as search seeds, hints, enrichment, or validation.

Current mission and method: `docs/IMMOGR_MISSION_AND_METHOD.md`. New research begins from the selected locality and independently discovered source families. Archived runs are historical diagnostics only unless separately rechecked in a new research run.

## Archive and storage policy (current, authoritative)

The executable limits live in `server/immogr/run-diagnostics.ts` as `IMMOGR_ARCHIVE_POLICY`. This section describes the current rules; historical audit documents below do not override them.

- Every search is independent. It starts from the registered source seeds and discovers listings again; the saved-card register is output-only and is never used as a seed, hint, enrichment source or skip list.
- A temporary in-memory worklist is used only inside one crawl to visit discovered property pages. It is capped at 300 URLs and is never serialized, checkpointed, or resumed by another run. The crawl is capped at 160 fetched pages.
- No cross-run visited-URL list, pending-URL queue, crawl checkpoint, or per-locality crawl state is stored. The separate saved-card register is the sole cross-run property-output store.
- The durable diagnostic output is one folder per search under `data/immogr/runs/<timestamp>_<runId>/`, containing `result.json` and `diagnostic.log`. The persistent saved-card register is stored separately as described below.
- Saved property cards live separately in `data/immogr/saved-cards.json`. They are merged by locality and stable card ID, survive beyond the 10-run diagnostic window, and are displayed on the search screen for the selected locality. A new independent search never clears this register. Existing cards keep their first-saved date; later sightings update last-seen metadata and merge source references.
- The saved-card register is bounded to 5,000 cards and 8 MiB. When the bound is reached, existing saved cards are preserved; new additions that exceed the bound are not silently allowed to grow storage. Only records with a title, locality and HTTP(S) source URL enter the register. These are extracted property candidates, not owner-verified leads; quality/ownership claims still require the evidence standard.
- **All ImmoGR persistence uses the repository's `main` branch only.** The writer reads the current `main` head, creates a child commit preserving the complete existing repository tree/history, and advances `main` with a non-force update. It never creates refs, never force-pushes, and fails closed if `main` moves concurrently. Legacy `IMMOGR_GITHUB_BRANCH` configuration is ignored; no alternate data branch is supported.
- Exactly the 10 newest run folders are retained. No `latest-run.json`, `latest-run.log`, or state aliases are written.
- A result JSON is capped at 2 MiB; a diagnostic log at 128 KiB. At most 160 cards and 160 observations are stored per run. Card excerpts are capped at 520 characters and source URL references at 20 per card.
- Full fetched page text, HTML, raw response bodies, and PDF bytes are never written to archives. Observations are persisted through a metadata allowlist; cards through an explicit field allowlist.
- GitHub `main` is the persistent store. Local files on Render are only a temporary convenience; no paid database, object store, or disk is required.

If GitHub persistence is unavailable (for example, the token is missing or the `main` branch cannot be updated), the run response reports that failure. It must not fall back to writing large page bodies or silently create another persistent store.
