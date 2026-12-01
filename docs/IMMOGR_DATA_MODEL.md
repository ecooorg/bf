> ImmoFinder was permanently retired on 2026-11-27. ImmoGR is the sole active property-search product. This document is part of the current ImmoGR authority set.

# ImmoGR — Data Model

## Principles
- PostgreSQL is the transactional source of truth when configured.
- Every property-search table is prefixed immogr_; no table or query may reference immofinder_*.
- Preserve source observations and evidence append-only where practical; update derived summaries without deleting provenance.
- Store only necessary public contact data, protect it with application authorization, and define retention before production collection.
- Never commit raw personal data, contact values, owner names, exact private addresses, or unredacted page text.

## Proposed tables
| Table | Purpose |
|---|---|
| immogr_communes | Historical administrative reference only; not the ImmoGR search geography. |
| immogr_localities | Exact owner-selected Graubünden localities keyed by stable locality ID and assigned to group 1 or 2. |
| immogr_sources | Source identity, canonical domain, category, technical health, source adapter version and measured yield. |
| immogr_source_pages | Fetched page observations: requested/final URL, HTTP status, content type, fetch time, content fingerprint, retrieval outcome, parser version. |
| immogr_listings | Search-result property record, exact locality ID, apartment/house type, monthly CHF rent, room count, qualification state, canonical detail URL, cross-source `dedup_key`, last successful check and observed availability state. Main-feed rows must satisfy the five-condition evidence gate. |
| immogr_owners | Optional research metadata: evidence-backed owner or advertiser identity and entity class; unknown remains valid and never blocks a Search Result. |
| immogr_contacts | Optional research metadata: contact route and entity attribution, source URL, verification status and retention metadata. Contact is never a Search Result admission gate. |
| immogr_evidence | Field-level quote/JSON-LD path, page block, method, timestamp, confidence, and conflict group. |
| immogr_runs | Search-run configuration snapshot, stages, budgets, counters, provider usage, errors, and completion state. |
| immogr_events | Append-only run/listing state transitions and operator actions. |
| immogr_reviews | Human review decisions, correction labels, reviewer notes, and timestamps. |

The sole Search Result gate requires an apartment or house explicitly offered for rent, one exact allowlisted locality, 3.5–5.5 rooms, CHF monthly rent <= 2,000 and a direct URL to that same fetched `listing_detail` page. Each fact has its own exact evidence record from the same retrieved source-page ID; the source-page final URL equals the canonical listing URL. Owner identity, contact route, seasonal classification and minimum lease term are optional metadata only. Discovery leads and manual research observations are separate entities and cannot appear in the Search Results feed.

The active search scope is exactly 45 owner-selected targets in `config/immogr/localities.csv`: 44 named localities (22 important in group 1 and 22 secondary in group 2) plus Chur as the 45th target. The single search selector includes all 45; the optional priority groups do not exclude Chur from the full scope. All unlisted localities are out of scope. Municipalities are not a proxy for localities: one municipality may contain several advertised localities. Listings therefore use `locality_id`; the historical `commune_id` field remains only for schema compatibility and must not broaden search scope.

## Keys and deduplication
Use the canonical detail URL first, then a conservative SHA-256 fingerprint built from evidenced title, locality, property type and at least one price/room/area anchor. Do not merge when identity anchors are incomplete. Every merged observation retains its own source page and evidence records. Never merge solely on a common owner name, postcode, or similar title.

## Migration policy
Migrations are new and additive. Do not migrate or read legacy ImmoFinder rows. Before production, specify deletion/retention, backup, access control, encryption, and contact-data minimization in the schema and operations docs.

## Manual research observations (Owner-approved 2026-11-27)

Add a dedicated `immogr_manual_reviews` table (additive migration) rather than treating user-entered observations as fetched source pages.

Suggested fields:
- `id`, `source_id`, `canonical_url`, optional `locality_id`;
- `capture_method` fixed to `manual_user_review`;
- `reviewer_id`, `reviewed_at`, `research_outcome`;
- structured observed fields for page type, property type, price amount/currency/period, rental mode, owner/advertiser class and signal, contact-route type, freshness and relevance;
- concise reviewer notes and links to `immogr_evidence` records;
- `created_at`, `updated_at`, and review-state history.

The Owner may retain local full-page or screenshot copies outside the server and process them manually or with local automation. The browser import reads user-selected files locally; only the Owner's explicitly submitted structured facts and notes are persisted. Never store passwords, session cookies or credentials. Keep source URL and provenance; preserve unknowns as unknown. A manual observation is a research artifact, not an automatically admitted listing and not a substitute for a fetched-page evidence record.


### Owner-approved local personal notebook clarification (2026-11-27)

The Owner may keep local page or screenshot copies and process them with local tools or automation. The ImmoGR browser import currently reads selected HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON files locally (maximum 5 MB), extracts text into an editable notes field, and does not upload the source file itself. Only the Owner-approved structured fields and edited notes are persisted. This is private notebook data, not a public listing feed. Remote retrieval is implemented as a separate technical pipeline.


### Freshness and availability state

Migration `040_immogr_listing_dedup_freshness.sql` adds `dedup_key`, `last_checked_at` and `availability_state` (`unknown`, `observed`, `unavailable`) and aligns database constraints with the current evidence/qualification vocabulary. Listings not successfully checked in the last seven days are stale and are queued for bounded rechecks on subsequent searches. Confirmed HTTP 404/410 marks a single-source listing unavailable; 403, 429, robots denial and transient errors do not.

## Source-first cumulative state (D-IMMOGR-048)
The source-first catalogue is locality-scoped and cumulative. Each immutable run retains its own fetched cards and observations; a separate state snapshot retains accumulated cards, canonical visited URLs, pending URL queue, last completed run and seed-refresh timestamp. Cards merge by canonical detail URL and preserve source URLs plus first/last-seen provenance. Pending URLs resume on the next user-initiated search; seed pages refresh after seven days. State and run archives live on the GitHub `immogr-data` branch, not Render's ephemeral filesystem or auto-deploying `main` branch.

## UI layout diagnostics
immogr_ui_snapshots stores one bounded JSON layout snapshot per search run (run_id is both primary key and foreign key to immogr_runs). The payload records browser viewport/device metrics, scroll and overflow, selected filters, expanded UI sections, and visible card geometry. It excludes raw HTML, page text and contact values. The row is deleted only with its parent run; snapshots are available through authenticated run-scoped API endpoints.


## Discovery and resumable crawl (2026-11-29)
- `immogr_discovery_sessions`: Owner-initiated selected locality/source scope, refreshed user-search deadline, continuation state and sanitized discovery diagnostics.
- `immogr_source_crawl_state`: per-session/source pending URL queue, visited URLs, page count and structured last outcome for resumable bounded crawling.
- `immogr_discovery_leads`: unverified URL/snippet records with source/locality/stage provenance. Snippet quotes are discovery evidence only; they do not become listing evidence without public-page retrieval and independent validation.

- `immogr_discovery_evidence`: explicit snippet/feed quotations tied to discovery leads and marked `unverified`; it is intentionally separate from `immogr_evidence`, which requires a fetched listing record.

- `immogr_scheduled_source_monitor_state`: round-robin cursor and latest operational status for the fixed Chur/Tschiertschen coverage sweep.
- `immogr_scheduled_source_monitor_runs`: per-source scheduled run history, continuation status and sanitized diagnostics, linked to the corresponding discovery session.


### Incremental discovery page journal (2026-11-30)
`immogr_discovery_page_progress` stores one bounded row per seeded or visited URL and source/session. The row is updated as a page moves from queued to retrieved/failed/timeout and records HTTP status, coarse page type, locality-matching candidate count, queue counters, and sanitized diagnostics. It stores no raw HTML or full page text. This makes source and seed-page progress visible even if the overall discovery request later times out.


## Run/session identity and queue budgets
`immogr_runs.id` is the foreground run ID; `immogr_discovery_sessions.id` is the durable crawl-session ID. Migration 058 adds `search_run_id` to bind them without conflating identities. Foreground searches are isolated; background continuation resumes only its originating session. A serialized runtime checkpoint limits the global pending queue to 20,000 URLs and each source to 5,000. Seven-day stale sessions are deactivated without deleting audit rows.
