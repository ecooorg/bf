> **Property-search status — owner decision 2026-11-27:** ImmoFinder is permanently retired and must not be run, developed, or used. Any ImmoFinder material below is historical archive only: it is not a current requirement, roadmap, technical instruction, or source of decisions. ImmoGR is the sole active property-search project; its current authority is the docs/IMMOGR_*.md document set.

# AGENTS.md — Hard Gates, Delivery Rules, and Session Protocol

This file is **binding** for every AI assistant and contributor. It is not advisory.  
If any other note, chat summary, or prior assistant message conflicts with this file, **this file wins**.

**Read §0 and the relevant product/security sections before editing. Do not perform repetitive session rituals or create delivery ZIPs when direct repository access is available.**

---

## 0.1 Owner decision — ImmoGR is the sole active property-search product

**Effective 2026-11-29.** The Owner has directed a clean ImmoGR-only working repository.

- ImmoGR is the only active property-search product. Current implementation, configuration, UI, tests, and runtime data belong to the ImmoGR namespaces and current ImmoGR documentation.
- The retired implementation has been removed from the working tree: no legacy routes, workers, schedulers, UI, scripts, tests, configuration, executable migrations, or restore fragments may remain.
- Historical material may remain only as read-only historical reports, logs, and archived diagnostic evidence. It is not executable, not a source of requirements, and must never be loaded by the application, migration runner, CI, or ImmoGR.
- Existing legacy database tables are left untouched. Do not query, mutate, migrate, restore, or drop them as part of ImmoGR work.
- ImmoGR must not import or depend on legacy property-search code, schemas, or archived data.
- The Owner explicitly authorizes one minimal, provider-secret-free Core CI workflow on every push to `main` (core tests + production build), plus manual dispatch. No other repository workflow, scheduled job, or background automation may consume provider credits or trigger paid work without separate explicit authorization. **Owner decisions 2026-11-29 and 2026-11-30:** ImmoGR may continue unfinished public crawl queues and run the scheduled Chur/Tschiertschen source-coverage sweep described in D-IMMOGR-032. The sweep polls one configured source per KeepAlive visit every 10–12 minutes, direct/public only, and never invokes Serper/Gemini. It does not authorize access-control bypass.
- The Owner authorizes reconfiguring the existing `biforge-control` integration for ImmoGR diagnostics only. Initial operation must be manual-triggered and provider-free, limited to health/build identity, source/config validation, parser/test outcomes, event counters, and sanitized error codes. It must never publish listing contents, personal/contact data, raw page text, secrets, provider queries/results, or encrypted listing snapshots. No schedule or paid Serper/Gemini calls without separate explicit authorization. Verify the GitHub App installation identity and least-privilege permissions before enabling writes.
- The former scheduled 40-source ImmoGR source sweep and legacy queue continuation are superseded for the foreground benchmark by the 2026-11-30 full search replacement directive above. Do not resume them.
- Render Auto-Deploy on `main` is Owner-authorized and must remain enabled during development. Do not disable it as a routine safeguard; enforce safety in code, tests, and bounded operations.
- **GitHub search-run archive (Owner directive 2026-12-01):** each completed source-first search commits latest aliases and an immutable timestamped run folder to GitHub. Runtime archives and resumable state live on the dedicated `immogr-data` branch (never `main`, because Render auto-deploys `main`); latest aliases are convenience copies. Keep 30 complete runs and one locality-scoped cumulative state file with cards, visited URLs and pending queue. Render requires `IMMOGR_GITHUB_TOKEN` with Contents write; failures must be reported. This is distinct from `biforge-control` diagnostics.
- Approved ImmoGR namespaces: src/immogr/, server/immogr/, config/immogr/, data/immogr/, and tests/immogr/. Keep docs/ flat.
- Locality scope is exactly 45 owner-supplied targets, including Chur as one target in the unified user-facing selector. Keep the canonical runtime, configuration and database seed data aligned; group metadata must not split Chur into a separate search mode.
- Preserve historical reports and logs, but do not retain executable source, configuration, test, script, migration, or restore artifacts from the retired system.

## FOREGROUND SEARCH REPLACEMENT — OWNER DECISION 2026-11-30 (latest)

The Owner has explicitly ordered full retirement of the previous foreground ImmoGR search engine for the Tschiertschen benchmark. This directive supersedes the earlier source-first add-on decision, D-IMMOGR-040, the previous 40-source foreground registry, monthly-rent result filters, provider discovery, and the legacy foreground/background queue continuation.

- The only user-facing foreground search is `POST /api/immogr/source-first-benchmark`. Its crawl input is the independent seed registry `config/immogr/tschiertschen-source-seeds.json` (OBSERVED in `server/immogr/index.ts`; the response reports `benchmarkTargetsUsedForSearch:false`). `config/immogr/tschiertschen-benchmark-targets.json` is read only after the crawl, for comparison (D-IMMOGR-044/047).
- The primary Search button must call this endpoint directly. It must never call `/api/immogr/discovery` or `/api/immogr/search`.
- The foreground page must never hydrate from legacy `/api/immogr/listings`, legacy source scorecards or old run tables. It may hydrate previously fetched source-first cards from the immutable GitHub run archive; label them as saved discoveries and preserve source/run provenance.
- All legacy `/api/immogr` source, locality, manual-review, run-history, saved-listing, scorecard, LLM-analysis, discovery, search, and pilot endpoints return HTTP 410 for authenticated callers. Only the source-first benchmark endpoint and its non-search status endpoint remain active. No background timer may resume old discovery sessions or invoke the old discovery handler.
- The new engine may use only the bounded public HTTP transport for DNS/SSRF checks, robots.txt, redirects, timeout and response-size limits. It must not import or invoke the old parser, deterministic extractor, page classifier, discovery-scope rules, source registry, Serper, Gemini, Jina, old database listing tables, or monthly-rent qualification.
- Every new card must be built from the actual title/text/URL of a page fetched during a real run. Previously fetched source-first cards may remain visible from the immutable archive with original fetch/run provenance. Benchmark labels are matching references only and must never become card titles or fabricated results.
- Show retrieved property-detail pages even when price, period, rooms, availability or rental term are unknown. These unknowns are data, not rejection conditions.
- The initial source set is the seed registry above (public catalogue/search pages, tourism and municipal pages, public owner sites, public search-result pages). Catalogue pages may expand to same-host detail pages and pagination. A seed that is a benchmark object's own page must be labelled `origin: benchmark_derived` and reported separately (D-IMMOGR-047; label OPEN, not yet in the seed file). Do not add unrelated sources without a new explicit Owner decision.
- Do not load or consult config/immogr/sources.json in the active foreground runtime. The former 40-source registry is retired for this search.
- Keep per-URL retrieval status visible. Do not call a blocked, failed, unsupported or non-property page a listing. Never bypass access controls.
- Existing historical discovery sessions and legacy tables remain untouched and must not be resumed or queried by the new search.

## SOURCE-FIRST SEARCH RESET — OWNER DECISION 2026-11-30

The Owner has superseded the former single-stage ImmoGR search contract for the Tschiertschen 28-object benchmark.

- The benchmark must use the independent source-first crawler seeded from `config/immogr/tschiertschen-source-seeds.json`; do not use the old broad discovery pipeline as its only retrieval path.
- `config/immogr/tschiertschen-benchmark-targets.json` holds reference labels and reference URLs for post-run comparison only. Every seed URL must be fetched live during the run. Never preload benchmark facts, fabricate result cards, or count manifest titles as discoveries.
- Discovery records public accommodation/rental source observations even when price period, room count, availability, or long-term suitability is unknown.
- The former monthly-rent / room-count / seven-evidence gate applies only to the separate long-term-rental qualification stage. It MUST NOT suppress source discovery or source-observation output.
- Source retrieval must remain public, bounded, owner-authenticated, robots-aware, same-host scoped, SSRF-safe, and must not bypass login, CAPTCHA, paywall, 401/403/429 or other access controls.
- PDF sources are text-extracted by a bounded extractor (page and size limits). Scanned or unreadable PDFs are reported explicitly as unsupported; never claim a target was retrieved unless text was actually extracted.
- Preserve per-URL retrieval outcomes and raw source-page evidence. Do not infer that a target was found merely because it appears in the manifest.

## PRODUCT PURPOSE AND RESULT SURFACES — OWNER DECISION 2026-11-30 (D-IMMOGR-047)

The 28 objects in `data/tschiertschen_rentals.md` are the Owner's original target list of valuable results. The Owner's goal is to persuade owners who rent accommodation short-term to offer it on long-term leases. Full text: `docs/IMMOGR_DECISIONS.md` (D-IMMOGR-047).

- **Two surfaces.** Surface A, Owner Prospects (primary; active for Tschiertschen): public accommodation detail pages fetched in the current run; nightly/weekly/seasonal pricing is expected, unknown price/rooms/term are shown as unknown and never suppress a card. Surface B, Long-term rentals: the five-fact contract of D-IMMOGR-036/038, unchanged and separate. Rules written for one surface must not be applied to the other.
- **Public data may be stored.** Information found on public pages (including owner names, phone numbers and e-mail addresses published there) may be stored in the database or in the repository, with source URL and fetch time. This does not waive robots/login/paywall/CAPTCHA/access-control boundaries, secret handling, or the ban on automated outreach or contact. The D-IMMOGR-020 limits for `biforge-control` diagnostics are unchanged.
- **Benchmark integrity.** The benchmark is evaluation material only. Reports must split recall into (a) objects reached from independent seeds, (b) objects reached only from benchmark-derived seeds, (c) not found, (d) historical-only references (#7, #10, #19), (e) commercial/hotel (#17). Only (a) supports a claim that ImmoGR independently rediscovers the objects. Live objects found outside the 28 go to a manual review list and are never counted as errors.
- **Corrected statements.** Earlier text that the foreground crawl uses "only the 28-object manifest" was inaccurate against the code; the seed registry is the crawl input (see the corrected foreground bullets above).
- **OPEN, NOT_RUN:** seed `origin` labels; per-identity report categories; owner/contact/owner-type fields on prospect cards; reference-data enrichment from fetched pages; second-locality generalization check; live run on the exact deployed commit.

## OWNER TASK PRECEDENCE — NEWEST EXPLICIT TASK WINS (binding)

When the Owner gives a new, specific task, that task immediately supersedes every older Owner instruction, project decision, AGENTS.md rule, documentation requirement, technical preference, and prior assistant commitment that conflicts with it. The newest explicit task is the governing project requirement for the conflicting scope.

- Do not preserve a stale rule merely because it was previously labelled hard, immutable, or binding.
- Do not ask the Owner to repeat or separately confirm a conflict already made explicit in the current task.
- Identify the conflicting older rule, implement the smallest coherent change that best fulfils the new task, and update AGENTS.md plus every affected authoritative document, configuration contract, implementation and regression test in the same delivery where practical.
- Preserve unrelated rules and historical records; mark superseded decisions clearly so they cannot be mistaken for current requirements.
- This precedence applies to project and product rules only. It does not authorize unlawful collection, bypassing authentication, paywalls, CAPTCHA, robots or other technical access controls, unsafe access, privacy violations, secret exposure, unapproved paid usage, destructive operations, or production actions requiring separate authorization. Disclose and resolve such boundaries safely.

### ImmoGR single-source-of-truth

| Area | Sole current authority |
|---|---|
| Product purpose and result categories | docs/IMMOGR_PRODUCT_SPECIFICATION.md |
| New engine and isolation | docs/IMMOGR_ARCHITECTURE.md |
| Source inventory and retrieval observations | docs/IMMOGR_SOURCE_REGISTRY.md |
| Persistence | docs/IMMOGR_DATA_MODEL.md |
| Quality and evidence | docs/IMMOGR_QUALITY_STANDARD.md |
| Acceptance | docs/IMMOGR_ACCEPTANCE_CRITERIA.md |
| Tschiertschen benchmark (evaluation only) | `data/tschiertschen_rentals.md`, `data/prompt_rentals.md`, `config/immogr/tschiertschen-benchmark-targets.json`; method and reporting in docs/IMMOGR_ACCEPTANCE_CRITERIA.md |
| Owner-approved decisions | docs/IMMOGR_DECISIONS.md |
| Historical lessons (not executable authority) | docs/IMMOGR_KNOWLEDGE_EXTRACTION.md |
| Continuous source monitoring and status decisions | docs/IMMOGR_SOURCE_REGISTRY.md and config/immogr/sources.json |
| Current programme stages | docs/IMMOGR_ROADMAP.md |
| Owner-defined ImmoGR locality scope | server/immogr/localities.ts, migrations/033_immogr_localities.sql, config/immogr/localities.csv |

## 0. Hard gates (fail closed)

### HIGHEST-LEVEL PRIORITY — NAVIGATOR DIRECTIVE

If the Navigator provides a specific and clearly defined task, the Assistant MUST execute that task as the primary objective of the session.

All standard session-start procedures, including full project analysis and autonomous task selection, apply ONLY when the Navigator has not provided a specific and clearly defined task.

The Assistant executes the Navigator’s explicit task. Before executing, it MUST state in writing, in at most five lines, if the task conflicts with §1, the C127 rules or measured data, and propose an alternative. If the Navigator then repeats the instruction, it stands. The Assistant MUST NOT replace the task with its own priorities.

### OWNER-REQUESTED CONNECTOR EXECUTION (owner, 2026-11-26)

When a suitable connected plugin or connector is available, the Assistant MUST use it to execute the Owner's requested work directly rather than merely describing manual steps. For repository work, make the requested changes directly on `main` when the Owner specifies that workflow; do not create branches or PRs unless requested. This rule does not bypass repository hard gates, least-privilege access, secret handling, or the explicit authorization required by §8 for production deploys, destructive operations, billing, or data mutation. After pushing, verify the exact commit's CI and deployment; a successful trigger is not a successful release.

### A gate is **failed** if any MUST/MUST NOT below is violated. 

**MUST NOT** deliver a patch ZIP, claim a task complete, or give Navigator procedures until failed gates are fixed.

### Audience labels (required on procedure blocks)

| Label | Who | Allowed actions |
|---|---|---|
| `FOR_NAVIGATOR` | Human on Android tablet via GitHub website / Actions / mobile browser | View/edit files on GitHub, commit, open Actions, read logs, optional UI smoke on a URL |
| `FOR_ASSISTANT` | AI/dev with terminal or sandbox | Local commands, tests, builds, ZIP packing |
| `FOR_CI` | GitHub Actions | Workflows and automated checks |

**MUST** mark multi-step procedures with exactly one label.  
**MUST NOT** put shell, Terminal, `npm`, `node`, or local IDE steps inside a `FOR_NAVIGATOR` block.

### G1 — Direct repository delivery

- When repository write access is available and the Owner requests implementation, edit the requested branch directly; do not create patch ZIPs, handoff bundles, apply guides, or ask the Owner to perform work the Assistant can perform.
- Group related code, tests, configuration, and documentation into a coherent commit. Prefer one atomic Git tree/commit for a delivery.
- Verify the resulting commit, CI run, and deployment. A push, green unit suite, or successful deploy trigger alone is not proof of a useful search result.
- Use a patch bundle only when the Owner explicitly requests one or direct repository access is unavailable.

### G2 — Navigator channel

**MUST** write every `FOR_NAVIGATOR` procedure assuming: Android tablet, GitHub web UI, Actions tab, workflow logs, optional mobile browser on a deployed/preview URL.

**MUST NOT** require a computer, local terminal, or local `npm`/`node` for the Navigator.

Pass/fail for Navigator **MUST** be stated in terms of what they can **see** (file text on GitHub, green/red Actions, log lines, on-screen UI).

### G3 — Automate when possible

**MUST** add or update `tests/` and/or `.github/workflows/` when a check can run in CI so the Navigator can rely on **Actions** instead of manual technical steps.

**MUST NOT** assign “run `test:core` locally” as a Navigator obligation.

### G4 — UI flow and browser tests (same delivery)

Before delivering a change that alters agent **entry**, **mounting**, **routing**, or **completion** UI (including Architect):

**MUST** list affected user-visible steps and `data-testid`s.  
**MUST** state whether existing browser e2e still reaches the completion surface after the change.  
**MUST** fix code or e2e in the **same** delivery if the completion surface would unmount or the test would time out.

**MUST NOT** ship “behavior fixed, e2e later” for that class of change.

> **SUPERSEDED 2026-11-30 by D-IMMOGR-046:** The foreground provider discovery policy below is historical and must not be used by the Tschiertschen benchmark search. The only foreground path is the standalone registered-source crawler.

### IMMOGR DISCOVERY POLICY — D-IMMOGR-040 (2026-11-30)

Foreground searches use all configured and approved discovery mechanisms rather than fallback exclusion: direct public source polling, Serper, Google Search grounding via Gemini, and other enabled search integrations. Run configured methods independently within the foreground deadline, merge and deduplicate candidate URLs while preserving source/method provenance, and never allow one method's results to suppress another. Paid provider calls are user-initiated and cost/quota-bounded; provider-free scheduled/background sweeps never invoke paid methods unless separately approved.

Direct crawl starts with verified locality-specific seeds, then reusable/regional search seeds, then homepage and sitemap fallback. Prioritize locality-bearing URLs (selected locality names/IDs/postcodes) above generic navigation and sitemap noise. A locality seed can receive a bounded 30-second attempt; cold sources retain the 15-second default. Scale source workers up to the selected source count, capped at 32. Overall deadlines, queue caps, fair scheduling, cancellation and partial outcomes remain mandatory.

Jina Reader is an optional fallback only for sparse client-rendered shells after a successful public target retrieval and robots check. It may not be used to bypass robots, login, paywall, CAPTCHA, 401/403/429, or other technical access restrictions. Record retrieval method and provenance. Never send credentials or private data to the reader.

This supersedes D-IMMOGR-035's locality-snippet admission gate: provider leads from selected source hosts do not need locality in the title/snippet/URL. Locality is checked on fetched page content; snippets/URL are discovery hints only. Search Results must still satisfy the five mandatory same-page evidence facts in D-IMMOGR-036/038. Public-access, SSRF, URL-safety, privacy, and no-auth/no-bypass boundaries remain unchanged.

### SUPERSEDED — broad discovery TESTING MODE (2026-11-30)

The former broad TESTING MODE is superseded by D-IMMOGR-038. User-facing discovery targets apartment/house rental; snippets and URL slugs are provenance only and never admission evidence. The five same-page facts are mandatory. The combined user-search category is removed. Preserve public-source and robots/access-control boundaries.

### IMMOGR SEARCH TIME BUDGET — UPDATED BY D-IMMOGR-040 (2026-11-30)

The 180-second first-stage and 120-second retry-stage figures are historical and no longer impose a low fixed worker count or block locality seeds. The 300-second foreground deadline remains a hard maximum. Every selected source must be attempted fairly; workers scale up to 32. Cold source attempts default to 15 seconds; configured locality seeds may receive up to 30 seconds, under the overall deadline. Stop/cancel work on deadline, checkpoint unfinished work for provider-free background continuation, and retain partial observations. Keep queue caps, explicit outcome ledgers and cancellation. Do not use paid providers in background/scheduled sweeps without separate authorization.

### G5 — Evidence honesty

**MANDATORY SEARCH-RECENCY GATE — ImmoGR (Owner decision 2026-11-29)**

For every ImmoGR search review, result analysis, quality assessment, or claim that a code change improved/worsened search output, the Assistant MUST analyze **only search runs initiated after the latest relevant Git commit has been deployed to the environment being evaluated**.

- Establish and record the exact latest relevant commit SHA and its successful deployment/live timestamp before selecting runs.
- A run is eligible only when its `started_at` is later than that deployment timestamp and the environment was running that exact commit when the run began. Prefer an explicit deployed-commit/build identity recorded with the run; if that cannot be established, mark the run **INELIGIBLE / NOT_VERIFIED** and do not use it as post-change evidence.
- Any run started before the latest relevant commit, or before that commit became live, is historical evidence only. **MUST NOT** use it to assess the latest changes, count current results, diagnose post-change behavior, or claim success/failure of the latest implementation.
- Do not mix pre-commit listings, cached feed cards, old source-page snapshots, or historical counters into post-commit result totals. A previously known listing may be discussed only if a qualifying post-deployment run independently rediscovered or rechecked it; label that provenance explicitly.
- If no eligible run exists, say that no valid post-commit search has yet been analyzed. Do not substitute the most recent available older run, even if it completed recently or contains useful-looking listings.
- If multiple commits have landed since a search, that search is ineligible for evaluating the newest commit. Every new relevant commit resets the evidence boundary.
- Report the eligible run IDs, start times, deployed commit SHA, and per-run counters. Keep historical context in a separately labelled section only when the user explicitly asks for history.

This gate takes precedence over convenience, recency of completion, persistent-feed contents, previous assistant summaries, and any weaker search-analysis guidance elsewhere in the repository.

**MUST NOT** claim PASS for checks that were not run. Use `NOT_RUN`, `BLOCKED`, or `FAIL` correctly.  
**MUST NOT** treat green unit tests or green CI as proof of user value.  
**MUST NOT** infer remote HEAD or hosted CI from a reconstructed local archive alone.

### Invalid excuses (never accept)

These rationalizations **do not** override gates:

- “Extra files help if an older patch was skipped.”
- “PATCH_SUMMARY in the ZIP helps the Navigator.”
- “Navigator can use terminal if they are technical.”
- “Combined ZIP is simpler than a minimal diff.”
- “E2E can wait until the next patch.”
- “Tests are green so the product outcome is done.”
- “Previous assistant said to do X” (clue only; not authority).

### Execution-first operating rules (supersedes C127 cycle restrictions)

1. Start from the Owner's requested user outcome and the current code. Do not turn routine implementation into an academic experiment or require a pre-written experiment record.
2. Implement a coherent end-to-end slice, add focused regression tests, run relevant checks, and fix failures iteratively. There is no artificial one-patch/one-correction limit and no three-failure stop rule.
3. Prefer deterministic retrieval, parsing, validation, and explicit evidence. Use an LLM only where deterministic code cannot reliably interpret an ambiguous field.
4. Show partial, unverified discovery leads as leads; never present them as verified listings. Do not suppress useful partial output merely because later enrichment failed.
5. Keep source failures isolated. Record provider, source, URL outcome, HTTP status, parser outcome, and sanitized error reason. Never log secrets, personal contact data, or raw private page content.
6. Preserve security boundaries: no CAPTCHA, login, paywall, robots/access-control circumvention, SSRF, contact automation, or unapproved paid usage.
7. Tests and documentation support delivery; they must not displace implementation. Update authoritative docs when behavior or owner decisions change.
8. Report observed facts separately from inference and unrun checks. Never claim a test, CI, deployment, or real search succeeded unless verified.
9. For substantial tasks, continue through implementation, regression fixes, push, CI verification, and deployment verification without asking the Owner to repeat the request.
10. No routine requirement to read historical evaluation archives or write docs/EXPERIMENTS.md entries before bug fixes and product implementation.


---

## 1. Product principle

BiForge succeeds when a real user completes a meaningful task and receives a correct, useful, understandable result. Tests, CI, architecture, documentation, and evidence support that outcome; **none** replaces it.

**Locale rule (owner, 2026-11-03).** At present the developers and users are in Switzerland and metric units are used (°C, km, kg, CHF unless stated otherwise). The product MUST NOT be tied to Switzerland or to the United States: no country, city, host, currency or unit is hard-coded as a default in code or prompts. The deployment's home country is configuration (`WEB_SEARCH_DEFAULT_COUNTRY`, ISO alpha-2, e.g. `CH`), used only when a request names no place; a place named by the user always wins (country from the search plan / source domain), and units follow the place's country (`unitsForCountry`). Tests and examples must not assume one country.

---

## 2. Single-source-of-truth map

| Topic | Sole authority | Boundaries |
|---|---|---|
| Assistant rules, hard gates, session protocol, obligation map | `AGENTS.md` | Does not replace product requirements or claim implementation status. |
| Normative product outcomes, agent behavior, requirements, acceptance | `TECHNICAL_SPECIFICATION.md` | Changes to mandatory user outcomes need explicit owner approval. |
| Ordered programme plan, phases | `ROADMAP.md` | Preserve history. Re-evaluate each session; do not blindly execute a stale next task. |
| Factual implementation state and evidence | `TECHNICAL_REPORT.md` | Report only what evidence supports; **append at the top**. **MUST NOT** rewrite prior sections. Each new section **MUST** be maximally concise (see §5 History density). |
| Patch history | `CHANGELOG.md` | **Append only** at the top. **MUST NOT** rewrite, compress, or delete prior entries. Each **new** entry **MUST** be maximally concise (see §5 History density). |
| Architecture | `docs/ARCHITECTURE.md` | Must agree with spec and source. |
| API behavior | `docs/API_CONTRACTS.md` | Verify against routes and tests. |
| Test strategy and acceptance | `docs/TESTING_AND_ACCEPTANCE.md` | Tests are evidence, not the product outcome. |
| User-value evidence | `docs/USER_VALUE_EVALUATION.md` | Label OBSERVED / INFERRED / NOT_RUN. |
| Security and privacy | `docs/SECURITY_AND_PRIVACY.md` | Binding. |
| Operations and releases | `docs/OPERATIONS_AND_RELEASES.md` | Live/destructive actions need authorization. |
| Data, schemas, artifacts | `docs/DATA_AND_ARTIFACTS.md` | Respect schemas and delivery contract. |
| Client workspace (local files) | `docs/ARCHITECTURE.md`, `docs/DATA_AND_ARTIFACTS.md`, `docs/DECISIONS.md` | **Keep.** Browser-side file workspace: ingest, IndexedDB, attachments to agents, ChangeSet apply/export. Not optional noise; do not propose removal. |
| Google Drive backup/save | `docs/ARCHITECTURE.md`, `docs/DATA_AND_ARTIFACTS.md`, `docs/DECISIONS.md` | **Keep.** User backup and cloud file persistence. Distinct from client workspace; do not propose removal. |
| Active decisions | `docs/DECISIONS.md` | Supersede explicitly; do not erase history. |
| Test category map | `docs/TEST_MAP.md` | Where to put a check; category suites only. |
| Model registry / allowlist summary | `docs/MODEL_REGISTRY.md` | Prose summary; code and `config/model-sources.json` are runtime authority. |
| Language policy | `TECHNICAL_SPECIFICATION.md`, `docs/DECISIONS.md` | English-only repo artifacts; user languages are a separate contract. |
| Long-horizon strategy | `docs/VIX-CONCEPT.md` | Context only; **open only on explicit Navigator request**. Not implementation authorization; not session-default reading. |
| Version and patch identity | `package.json` (`version`, `patch`) | No duplicate authority. |

If sources conflict, this table wins. Historical roadmap/report/changelog text is not a current instruction when superseded.

### Client file systems (binding)

- **`src/workspace/` + `WorkspacePanel` — keep.** Local browser workspace (folder/archive/files → IndexedDB → privacy-gated attachments for Simple/Expert/Project → agent ChangeSet parse/apply/export). Product surface, not disposable experiment.
- **Google Drive client (`src/drive*.ts`, `useDrive`) — keep.** Backup and cloud save of user files. Does **not** replace workspace; workspace does **not** replace Drive.
- **MUST NOT** recommend deleting, freezing, or “cleaning up” either subsystem without an explicit Navigator decision that supersedes `docs/DECISIONS.md` (D-2026-11-05-01).

`PATCH_EVIDENCE.md` / `BIForge-PATCH-EVIDENCE.md` are run-scoped CI diagnostics only. **MUST NOT** treat them as planning docs or next-session assignments. **MUST NOT** keep a root `NEXT_PATCH.md` or equivalent.

### Cycle, version, and patch identity

Cycle `C<major>` uses product `version` `<major>`. Patch identifiers are `P<major>.<n>` stored in `package.json` `"patch"`.

- **Product patches** (behaviour, measurement instrument that advances the plan, user-visible work): numeric only — `127.1`, `127.2`, … `127.99`. Never insert an extra `.0`.
- **Non-product patches** (CI green, allowlist, docs-only, harness typo): same numeric stem **plus one Latin letter** — `127.1a`, `127.2b`. Letter does **not** advance the product sequence; the next product patch after `127.2` / `127.2a` is still `127.3` only when the plan’s next product step ships.

Sync root lockfile version metadata (`version:sync` / `version:check`). **MUST NOT** embed the current patch number as a fixed string in tests; derive from `package.json`. **MUST NOT** rewrite historical version strings in old evidence.

---

## 3. Obligation map

Detailed `REQ-*` criteria live in `TECHNICAL_SPECIFICATION.md`. This map must not be silently dropped.

| ID | Obligation | Detail | Evidence before “complete” |
|---|---|---|---|
| `BIO-001` | Exactly three user-facing agents: Conversational, Expert, Architect. | Spec §§6.1–6.4; `REQ-AGENT-001` | Real entry points and scenarios. |
| `BIO-002` | Conversational answers the real question, keeps context, uses current info when required. | Spec §6.1 | Realistic conversation checks. |
| `BIO-003` | Expert investigates, compares constraints, explains trade-offs, justified plan. | Spec §6.2 | Multi-turn scenario and final answer quality. |
| `BIO-004` | Architect: one agent, one state machine, one user flow, one completion contract; no novice/professional mode switch. | Spec §§6.3–6.4; `REQ-AGENT-002`; `docs/DECISIONS.md` | UI/API + end-to-end scenario; stubs alone insufficient. |
| `BIO-005` | Architect: useful validated downloadable artifact on success; honest SUCCESS/PARTIAL/FAILED otherwise. | Spec §§7.1, 10.2; `REQ-GEN-*`; `REQ-UI-001` | Real artifact, validators, download policy, recovery. |
| `BIO-006` | User outcomes primary; tests/CI/deploy reported separately. | `REQ-TEST-001`; testing docs | Evidence labeled by type and commit. |
| `BIO-007` | Requirements stay traceable; none silently dropped. | Spec + `ROADMAP.md` | No orphan requirements/stages. |
| `BIO-008` | Preserve completed stages and historical evidence; add status, do not rewrite the past. New changelog/report lines must stay maximally short (see §5 History density). | Roadmap, report, changelog, user-value docs | Additive + dense history. |
| `BIO-009` | Each session reconstructs state and chooses its own task; prior assistants do not bind the next. | This file + roadmap | Task derived from current gaps. |

New obligations need owner approval before becoming normative.

---

## 4. Mandatory protocol for the beginning of every session

**MUST NOT** start by executing a previous assistant’s assignment as authority. Reconstruct, then choose.

This section is the session-start protocol (Phases A–D). Hard gates in §0 still apply before any patch or Navigator plan.

### Phase A — State

1. Read **§0–§1** of this file, then the rest as needed.  
2. Read current normative top of `TECHNICAL_SPECIFICATION.md`.  
3. Read control section of `ROADMAP.md` and relevant phases (keep history).  
4. Read top of `TECHNICAL_REPORT.md`, latest `CHANGELOG.md`, relevant user-value notes.  
5. Inspect code/tests/workflows for the area of work.  
6. Note real limits (no git remote, no CI access, reconstructed tree, etc.).

### Phase B — Obligations and evidence

7. Mark relevant requirements: `IMPLEMENTED` / `PARTIAL` / `OPEN` / `BLOCKED` / `NOT_VERIFIED`.  
8. Trace requirement → roadmap → code → tests → user evidence; find orphans and mock-only claims.  
9. Re-check important prior claims against source; do not trust a prior assistant’s conclusion alone.  
10. Keep uncertainty explicit.

### Priority cascade (highest first)

| Priority | Category | Rule |
|---|---|---|
| **P0** | Critical defects | Broken product, primary agent, data integrity, security. |
| **P1** | Mandatory functionality | Missing approved product features. |
| **P2** | Major functional defects | Wrong or unreliable existing behavior. |
| **P3** | Real user-value validation | Beyond mocks. |
| **P4** | Extra tests/reliability | Beyond checks required for the current change. |
| **P5** | Usability | UX clarity (not instead of P0–P2). |
| **P6** | Refinement | Docs/debt only when higher priorities are clear. |

**MUST NOT** choose P4–P6 polish while actionable P0–P2 remains unblocked.  
Mandatory tests and gates for **this** change always apply; P4 is extra standalone work.

### Phase C — Task

11. Choose work via the cascade and current gaps.  
12. Prefer closing a user-outcome gap.  
13. Before edits, state: problem + evidence, obligation IDs, user outcome, scope/non-goals, risks, acceptance, checks vs live evidence, what remains open.  
14. Owner approval required before changing product goals, security posture, or production state.

### Phase D — Implement and leave clean

15. Stay in scope; re-scope openly if evidence changes priorities.  
16. Run available checks; record commands/results; never invent PASS.  
17. Evaluate user-visible result; mark live `NOT_RUN` when unavailable.  
18. Additive updates to `ROADMAP.md`, top of `TECHNICAL_REPORT.md`, `CHANGELOG.md`.  
19. Change normative specs only when approved.  
20. **MUST NOT** prescribe the next session’s task. Leave factual status and gaps only.

---

## 5. Change control and history

- **MUST NOT** silently change the purpose of a canonical document.  
- **MUST NOT** create `NEXT_PATCH.md` or a binding next-session assignment.  
- Preserve completed roadmap stages and factual history; add status, do not erase the past.  
- Historical **records** stay; obsolete **test code/fixtures** may be retired under minimalism rules after reference/CI checks.  
- English-only maintained repo artifacts; do not narrow product language support without approval.
- **Language-policy exception — `data/`:** every file under the repository-level `data/` directory is exempt from the English-only repository-artifact rule. Data files may contain any language or a mixture of languages, including Russian, German, French, Italian, Romansh, Ukrainian, and others. This exception applies only to `data/`; code, tests, configuration, scripts, and maintained documentation remain subject to their existing language rules.

### History density (binding — changelog and technical report)

**MUST NOT** rewrite, edit, merge, or delete existing entries/sections in `CHANGELOG.md` or `TECHNICAL_REPORT.md`. History is append-only.

**MUST** keep every **new** entry maximally concise. Long narrative, log dumps, and repeated context are forbidden in these two files.

| File | Hard limit for each **new** entry |
|---|---|
| `CHANGELOG.md` | **1–5 sentences** (bullets), including the header as a separate line. Cover problem → change → scope/patch id. No log dumps, no multi-paragraph prose. Target roughly the same length for every patch. |
| `TECHNICAL_REPORT.md` | **1–5 sentences** total. Prefer **OBSERVED** / **CHANGE** / **NOT_RUN** / **KNOWN** one-liners (omit empty labels). No full log paste; cite commit/job id in a short phrase. Same density for every patch section. |

**MUST NOT** omit a required top entry for a delivered patch (empty history is a violation).  
**MUST NOT** “make up for” density by rewriting older entries — fix only the new entry you add.  
Bulk compression of past history requires **explicit Navigator approval** in that session; it is not a standing assistant task.

---


## 6. Repository minimalism and test lifecycle

- Maintained files must serve a current purpose.  
- Tests must protect current requirements, contracts, or material regression risk.  
- Classify stale artifacts: keep / update / merge / archive outside repo / delete — after reference and CI checks.  
- **MUST NOT** delete binding requirements or required audit evidence.  
- Prefer small current-contract tests over permanent historical suites.

### Test file layout (binding)

- **Source of truth for “where to put a check”:** `docs/TEST_MAP.md`.  
- **MUST** add or update assertions in an existing **category suite** listed in `docs/TEST_MAP.md`.  
- **MUST NOT** create a new `tests/` file named for a patch (`pNNN-…`, `…-pNNN…`, `cNNN-…`) or a new npm script `test:pNNN-*`.  
- **MUST** put the patch id in the `test('…')` title when useful (e.g. `P126.17 …`), not in the file name.  
- **MUST NOT** grow `test:core` with one-off per-patch invocations; category files already run inside `test:core`.  
- A new category suite file is allowed only when the Navigator explicitly approves a new row in `docs/TEST_MAP.md`.  
- `tests/governance-repo.test.mjs` enforces the no-per-patch-file rule in CI.

### Documentation layout (binding)

- **Canonical prose under docs/ (allowlist):** IMMOGR_PRODUCT_SPECIFICATION.md, IMMOGR_ARCHITECTURE.md, IMMOGR_SOURCE_REGISTRY.md, IMMOGR_DATA_MODEL.md, IMMOGR_QUALITY_STANDARD.md, IMMOGR_ACCEPTANCE_CRITERIA.md, IMMOGR_DECISIONS.md, IMMOGR_KNOWLEDGE_EXTRACTION.md, IMMOGR_ROADMAP.md, and the Owner-supplied `audit.md` input document, `ARCHITECTURE.md`, `API_CONTRACTS.md`, `TESTING_AND_ACCEPTANCE.md`, `USER_VALUE_EVALUATION.md`, `SECURITY_AND_PRIVACY.md`, `OPERATIONS_AND_RELEASES.md`, `DATA_AND_ARTIFACTS.md`, `DECISIONS.md`, `TEST_MAP.md`, `MODEL_REGISTRY.md`, `VIX-CONCEPT.md` (open VIX only on explicit Navigator request).  
- **Machine artifacts under `docs/`:** `generated-*.json`, `schema-*.json`, `architecture-*.json`, `verification-manifest.json`, `p120-acceptance-record.json` (and future generated inventories).  
- **MUST NOT** add new cycle/audit/report markdown (`C12x_*`, diagnostic/audit reports, one-off remediation analyses) under `docs/`; the Owner-supplied `docs/audit.md` and `docs/audit301126.md` are permitted input artifacts and is not a generated report. New facts go into the canonical files, `TECHNICAL_REPORT.md`, `CHANGELOG.md`, or `docs/DECISIONS.md`.  
- **MUST NOT** create nested folders under `docs/`.  
- `scripts/docs-integrity.mjs` enforces required markers and absence of retired competing documents.


### Scripts layout (binding)

- **Source of truth for maintained tools:** `scripts/scripts-integrity.mjs` allowlist and `npm run scripts:integrity`.
- **MUST NOT** add `scripts/pNNN-*.mjs`, `*-pNNN*`, or cycle-scoped one-off harnesses (`p108`, `p93-7`, live-retest by patch id).
- New maintained scripts require an allowlist entry in the same delivery and a clear `package.json` / workflow caller.
- Retired dual-compare, per-patch live smoke, and bounded-repair experiment tools are removed; do not restore them without Navigator approval.


---

## 7. Delivery checklist (every patch)

Complete before sending a ZIP (`FOR_ASSISTANT`):

1. [ ] `package.json` `version` / `patch` updated if this is a new patch; lock root metadata consistent.  
2. [ ] ZIP paths = session diff only (G1).  
3. [ ] `unzip -l` reviewed; zero helpers.  
4. [ ] Deletion paths listed in chat if any (not in ZIP).  
5. [ ] `FOR_NAVIGATOR` steps have no shell/npm (G2).  
6. [ ] UI/entry changes: G4 addressed in same delivery.  
7. [ ] Automable checks: tests and/or workflows updated (G3).  
8. [ ] Chat states what ran vs `NOT_RUN` (G5).  
9. [ ] `CHANGELOG.md` + top evidence note in `TECHNICAL_REPORT.md` for this patch.

`FOR_NAVIGATOR` apply pattern (template): open GitHub → replace listed paths from ZIP → commit → open Actions → read result. No local install steps.

---

## 8. Security and evidence integrity

- **MUST NOT** commit secrets, tokens, private keys, or secret env values.  
- Keep auth enabled unless the owner explicitly authorizes otherwise.  
- Production deploy, repo policy changes, billing, destructive data ops, and running generated code need explicit owner authorization.  
- **MUST NOT** disable safety gates only to greenwash CI.  
- Mocks prove mocks; source inspection proves structure; CI proves only what ran; user outcome needs user-level evidence.

---

## 9. Decision authority

Cross-cutting decisions: `docs/DECISIONS.md` (including Navigator/ZIP rules under `D-2026-10-30-07` and successors).  
Product requirements: `TECHNICAL_SPECIFICATION.md`.  
Working rules and hard gates: **this file**.


### Owner authorization — provider-free crawl continuation (2026-11-29)
The Owner explicitly authorizes background continuation of unfinished ImmoGR public crawl queues from a user-initiated search session. Continuations may only resume persisted URLs on Owner-selected source domains and selected localities. They must obey robots.txt, SSRF/public-DNS, redirect, size and timeout protections and must never invoke Serper/Gemini. Discovery snippets remain unverified leads. No new paid provider usage is authorized. This supersedes the previous blanket ban on background automation only for this narrow crawl-continuation scope.


## ImmoGR operational delivery note (2026-11-30)
For discovery changes, persist source/page diagnostics incrementally and apply selected-locality relevance to every provider result before it can be returned or stored. Keep changes in small, coherent commits; the owner-authorized Core CI must run core tests and a production build on each push. Never claim pre-push local verification when only hosted CI was run.

## Owner hard override — ImmoGR search results (2026-11-30)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this rule governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).

The temporary ImmoGR discovery test mode above is superseded **for user-facing result admission only** by D-IMMOGR-033. Discovery may still collect unverified URLs internally, but no such lead may be rendered as a result card. A result must simultaneously evidence an apartment or house rental, one of the exact 45 Graubünden localities, 3.5–5.5 rooms inclusive, CHF monthly rent <= 2,000, and a direct detail URL to that one property. Unknown/missing/ambiguous values fail closed. The five conditions are exhaustive: do not add private-owner or direct-contact gates. Update implementation, API, tests and canonical ImmoGR docs to preserve this rule. Historical rows may be retained but must not be exposed as matching results.


## Owner decision — strict ImmoGR Search Results contract (2026-11-30; D-IMMOGR-036)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this rule governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).

This is the current and exhaustive user-facing result contract and supersedes older category/admission wording above wherever it conflicts. Search Results admit only a fetched, classified `listing_detail` page that independently proves: (1) apartment or house explicitly offered for rent, (2) exactly one of the 45 canonical Graubünden localities, (3) 3.5–5.5 rooms inclusive, (4) CHF monthly rent <= CHF 2,000, and (5) the direct URL of that same specific property page. Each fact needs a separate exact evidence record from the same retrieved source-page ID; the source-page final URL must equal the listing canonical URL. Unknown, ambiguous, conflicting or unsupported facts fail closed.

Private-owner identity, advertiser class, direct contact route, seasonal/holiday category, availability date and minimum lease term are not admission conditions. Do not add them to the result gate. Discovery may collect locality-relevant unverified URLs/snippets internally, but no discovery lead may be rendered as a Search Result. The main card contains exactly locality, price, room count and direct listing link. Manual observations and seasonal research notes remain in the separate authenticated notebook. This does not alter approved provider order, source scope, budgets or public-access restrictions.


## Owner decision — asynchronous search execution (2026-11-30; D-IMMOGR-037)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this rule governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).

The five-minute D-IMMOGR-030 budget applies to one foreground HTTP request only. It does not cap durable provider-free background continuation. Foreground search returns bounded partial results and explicit diagnostics; the persisted per-source crawl queue continues in bounded, checkpointed ticks. Background continuation must never invoke Serper or Gemini, bypass access restrictions, or publish unverified discovery leads. The direct → Serper → Gemini order and all existing provider budget/authorization restrictions remain unchanged.

### CURRENT IMMOGR RUN ISOLATION AND QUEUE LIMITS (2026-11-30)
- Every foreground search gets a fresh run UUID and new durable session UUID; only background continuation resumes the originating session.
- Acquisition verifies the foreground run ID against its session.
- Pending queues are capped globally at 20,000 URLs and 5,000 per source; checkpoint writes serialize through a transaction advisory lock. Sessions stale for seven days are deactivated without deleting audit records.


### IMMOGR LOCALITY SEARCH SEED ORDER (Owner decision 2026-11-30)

When a source has configured public locality/search entry points, queue exact locality routes first, reusable source/regional search pages next, and the homepage plus sitemap indexes only as fallback seeds. Never make the homepage the first crawl target when a configured search page exists. Expand locality templates using the selected locality's canonical ID/name, enforce credential-free HTTPS and same-registered-host checks, and preserve robots/authentication/paywall/CAPTCHA/access-control gates. Do not invent site-specific query parameters or represent an unverified route as locality-filtered. See D-IMMOGR-039 and docs/IMMOGR_SOURCE_REGISTRY.md.


## Owner decision D-IMMOGR-040 — discovery methods and seed budgets (2026-11-30)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this rule governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).

For ImmoGR, D-IMMOGR-040 in `docs/IMMOGR_DECISIONS.md` supersedes older locality-seed ordering, timeout/concurrency implementation constraints, and provider exclusion/order rules only within the explicitly described discovery scope. Foreground user searches may use all configured/approved discovery methods; source seeds must be locality-first, JS-heavy public pages may use eligible Jina Reader fallback, and locality seeds may receive a bounded 30-second/two-attempt exception to the 15-second cold-source default. Scale workers to selected-source count (up to 32) with fair scheduling and cancellation. Paid calls remain cost/quota bounded; scheduled/background coverage remains provider-free unless separately authorized. Robots, authentication, paywalls, CAPTCHA, denials, SSRF/public-host validation, URL safety, privacy and the strict five-fact result gate are not waived. Implementations must add tests and must not be reported as shipped until verified.

## Owner decision D-IMMOGR-043 — production empty-result recovery (2026-11-30)

> **Scope note (D-IMMOGR-047, 2026-11-30):** this rule governs the long-term-rental surface (Surface B) and the retired legacy engine only. It does not govern the source-first Owner Prospect search (Surface A).
The production postmortem found 58 discovery URLs attempted, 24 public pages retrieved, 14 rejected non-listing page types, 10 RealAdvisor catalogs with no detail links, and 34 retrieval failures (robots/access restrictions and HTTP 403s); there were zero verified detail pages/qualified listings. Gemini search was quota-exhausted and Serper candidates included unrelated categories.
Current implementation filters long-term rental source categories and obvious non-rental provider candidates, adds explicit locality/postcode rental-intent queries, expands RealAdvisor catalog routes to individual detail pages, deduplicates direct leads, and recognizes Tschiertschen-Praden. Sparse target localities receive nearby owner-defined locality alternatives, clearly labelled in UI. Do not relax the same-page evidence or numeric criteria; alternative locality is not an automatic qualification. Build/test/live validation must be reported separately.

## ImmoGR latest-run diagnostics persistence (Owner request 2026-12-01)
Every successful source-first run atomically stores the complete report (metadata, exact seeds, summary, cards, URL observations and benchmark comparison) at `data/immogr/latest-run.json` and `latest-run.log`, plus `runs/<runId>.json` archives (retain 30). The authenticated latest-report endpoint is `/api/immogr/source-first-diagnostics/latest`. Do not forward full result data to external diagnostic sinks. Set `IMMOGR_DATA_DIR` to a persistent mount on ephemeral hosting.
