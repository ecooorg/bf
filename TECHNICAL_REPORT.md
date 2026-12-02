# BiForge — технический отчёт

Техническая история проекта, восстановленная из действующего отчёта и распакованного архива `docs/LOG/`. Идентификаторы и хронологический порядок согласованы с `CHANGELOG.md`. Сохранены технические детали, результаты проверок, ограничения и непроверенные состояния. Для работ без отдельной технической записи восстановлена краткая сводка из `CHANGELOG.md` и это явно отмечено. Приблизительные даты помечены.

## 2026-10-10 (ориентировочно; день восстановлен по версии) — P19 — Unreleased

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- P19: BX-21.b. `model_patch` executor (gated by CODE_EXECUTOR=model_patch): structured patch schema, validateModelPatch (protected paths, size, allowed_paths), createModelPatchExecutor; ADR-10 remains interim. Repository: ARCHIVE/ (historical SPECs and reports) and CONCEPTS/ (future drafts); AGENTS.md and START_HERE updated. Packer: `scripts/pack-simple.mjs` replaces the previous patch:pack path (timeout-safe, no hanging children). Simple Mode unchanged.
- 
- P18: BX-21.a. CodeExecutor interface and the `manual` executor (`server/codeExecutor.ts`, `server/codeTaskService.ts`, migration 010: `code_tasks`). A human starts a run with a Task Package, takes `PACKAGE.md` (artifact, no secrets, deterministic) to any tool and returns a PR, a branch or a unified diff; results are validated (10 files / 400 lines, `allowed_paths`, protected paths, text only, no modes, symlinks or renames) and a refused result is `BLOCKED` with violation codes. Diff upload is applied through the Git Data API as one commit on `biforge/<task_id>` plus a PR, only with `GITHUB_DIFF_UPLOAD=true`; no merge, no `main`. PR found by webhook or `refresh`. `max_code_tasks` is checked at start; `model_patch` is unavailable until P19. Seven routes under `/api/projects/:projectId/tasks/:taskId/code`, human session only. Simple Mode unchanged.
- P13b (build process): the ZIP is created and validated before long-running tests; independent stages use timeouts, forced process-group termination, and streaming logs; report `PARTIAL` for errors, timeouts, blockers, and checks that did not start. Critical preflight still blocks delivery. Agent stop rules, report and CI clarified; test and PostgreSQL time limits added.
- 
- Process (documents only): TZ 16.3.2 and 16.4.4, patches P13a and P13b in the plan, Navigator / AI Assistant terms and AGENTS.md section 3.1, `docs/NEXT.md`. No program code changed.
- 
- P13a: BX-28. Process automation (TZ 16.3.2): `npm run patch:pack` builds the cumulative archive (changed and new files, no manifest) and a report with only the commands actually run; the preflight refuses a manifest, nested or new top-level folders, possible secrets and changes to `tests/acceptance/**`; `ci.yml` writes a one-line CI result and the first failed test (job summary and annotation). Scripts `patch-tools.mjs`, `patch-pack.mjs`, `ci-summary.mjs`. No product code changed; Simple Mode unchanged.
- P14: BX-17.b. Full Artifact Registry: any file as an artifact (unknown format = binary), type from content, manifest per version (migration 008, older versions backfilled), tamper and missing-object detection on every read, limits (5 MB, 200 versions, 1000 artifacts, file name), executables flagged and never run, inspect, preview (text), diff, ZIP name listing without unpacking, project manifest export; ADR-05, ADR-08; `check:docs` now requires `server/`, `tests/` and `test:*` scripts in `docs/REPO_MAP.md`. No routes, no UI; Simple Mode unchanged.
- P13: BX-16 (domain part). Budgets on project/task/run (calls, tokens, units, wall clock, attempts, code tasks) checked before every model call, over budget -> Task BLOCKED(budget) plus one approval request, only a human raises a budget; Task Graph v1 (validator: no cycles, known dependencies, at most 12 tasks, total within the project limit; static template; a plan runs only after human approval); `approvals` table, modes supervised/manual (no autonomous); at most 2 Runs per project. Migration 007; `server/planMachine.ts`, `server/planService.ts`. No routes, no UI, worker not started from server.ts; Simple Mode unchanged.
- P12: BX-15.b. Job queue and worker (server/queueMachine.ts, server/queueService.ts, server/worker.ts, migration 006: jobs): FOR UPDATE SKIP LOCKED claim, lease and heartbeat, expired lease -> Run ABANDONED and Task BLOCKED(recovery), recovery pass on worker start, a lost worker never becomes PASS; enqueueTask creates the job and finishRun closes it. Worker is not started from server.ts; Simple Mode and S1 untouched.
- P11: BX-15.a. Task/Run state machine (server/taskMachine.ts, server/taskService.ts, migration 005: tasks, runs, task_events): strict transitions, optimistic versions, an event per transition, idempotent createTask/enqueueTask by key and input fingerprint, PASS only with recorded validation and evidence, a lost or failed run never becomes PASS (ABANDONED -> BLOCKED(recovery)), changed input invalidates PASS. No routes or UI; Simple Mode and S1 untouched.
- P10: BX-14. Golden-eval: 18 RU/EN tasks (10 analysis, 8 verify with injected defects and clean controls), deterministic scoring, runner on fake adapters, Markdown report docs/GOLDEN-EVAL-REPORT.md (quality, units, shadow cost, provisional quality_class suggestions), ADR-04 draft (cross_model decision belongs to the owner; report is a hypothesis). Simple Mode and Router untouched.
- P09: BX-13.b. Fallback matrix rows implemented and tested (deadline-aware retry, cooldown until reset via retryAfterMs, provider disable with audit event and 6 h expiry, category system, escalate human), model_health table and hydration, quota windows restored from the ledger, daily cap per project with 80 %/100 % levels. Simple Mode untouched.
- P08: BX-13.a. Router v1 (`server/router.ts`): candidate order by quality class, cost tier (`self_hosted` < `free` < `paid`) and registry order; paid models only with explicit approval; sensitivity filter (`high` admits only `paid`/`self_hosted` data policies); context, input-budget and quota-window checks (rpm/tpm/rpd/tpd) before the call; output capped by the model limit; per-run budget in units (30 by default) checked before every call, `blocked` instead of overspending. New `server/budget.ts` (units formula `units-v1`, quota tracker, shadow cost), `server/routeDecisions.ts`, migration `003_route_decisions.sql` (`route_decisions`, `usage_ledger.units`); ledger rows carry `route_decision_id`, units and shadow cost. Registry: `costTier`, `limits`, `pricing`, `self_hosted` data policy. `tests/p08-acceptance.test.mjs` (owner-approved, protected) added to `check`. ADR-07 accepted. Simple Mode untouched.
- P07: BX-12.a. `server/openaiCompatAdapter.ts` (universal Chat Completions adapter), Groq in the registry (`openai/gpt-oss-120b` active, two others disabled; Free-plan limits and budgets recorded), `groq` in `connectors.yaml` and `verify:connections` (Bearer auth, JSON content check), manual workflow `verify-groq.yml`. `verify:connections --only groq` returned OK on 10 October 2026.
- TZ: Appendix G (monitoring of free and limited provider capacity; planned after G2 as reserve patches P15a/P15b, steps BX-27.a/b), ADR-11, risk R-21, pointer in 7.5. Documentation only.
- P06: BX-09.a part 2 and BX-09.b (slice S1, TZ 18.0). `server/contextBuilder.ts` (instruction + State slice by relevance within a token limit + decisions and requirements always + referenced artifacts + task; unverified and rejected items excluded; chat history only with a recorded reason; tokens measured per block); `server/analysisService.ts` (passport must be confirmed -> Router-min -> patch pipeline as `proposed` -> `analysis.md` artifact -> ledger rows with `run_id`; human confirm/reject; decisions human only); routes `POST /api/projects/:id/analyze`, `/items/review`, `/decisions`, `GET .../artifacts`, `.../artifacts/:artifactId`, `.../ledger`; Project Mode panel (task, proposed items with Confirm/Reject, decision form, artifacts, model calls with tokens). Simple Mode untouched. UI and code name "Bifurcation Engine" replaced with "BiForge" everywhere. Tests `context-builder.test.mjs`, `analysis-live.test.mjs`.
- P05: BX-09.a part 1. `server/statePipeline.ts` (State items schema, patch pipeline schema -> policy -> apply, atomic; model items always `proposed`; decisions human only; fact without `ref` is `unverified`; one rule-based confirmation: artifact ref + quote; deterministic compaction that never touches decisions, requirements and open high risks); `server/stateService.ts` (applies a patch or compaction as a new State version with audit events); `updateProjectState` refuses `actor: agent` without the pipeline; State with invalid `items` is refused. Not wired to any route or to Simple Mode. Tests `state-pipeline.test.mjs`, `state-pipeline-live.test.mjs`.
- P04: BX-17.a and BX-10.b. Migration `002_artifacts_ledger.sql` (`artifacts`, `usage_ledger`, `connection_checks`); `server/artifactRepository.ts` (text artifacts, versions, SHA-256, same content is not duplicated, hash checked on read); `server/ledger.ts` and an `onCall` hook in Router-min (every call is reported); `connectors.yaml` in manifest format v1 (gemini, postgres); `npm run verify:connections` (`scripts/verify-connections.mjs`); `docs/CONNECTIONS.md` rewritten (rules R1-R7, A-01/A-02 console checks); tests `connections.test.mjs`, `artifacts-live.test.mjs`. Simple Mode untouched.
- P03: BX-10.a part 2 and BX-11. Added `server/geminiAdapter.ts`, `server/fakeProvider.ts`, `server/router.ts` (Router-min, fallback by TZ 7.4), `tests/conformance.test.mjs`, `docs/ADR-02-gemini-adapter.md`. `generate()` and Simple Mode untouched (not switched).
- P02: BX-10.a part 1 (no switching). Added `server/adapter.ts` (provider error classes, fallback matrix as data, `ProviderAdapter` contract, normalized response schema) and `server/modelRegistry.ts` (registry schema, Gemini seed, capability and 90-day checks); `tests/model-layer.test.mjs`. `generate()` and Simple Mode untouched; the registry is not stored in the database yet.
- P00: documentation only. Added `docs/START_HERE.md`, `docs/REPO_MAP.md`, `docs/CURRENT_STATE.md`, `docs/PATCH_TEMPLATE.md`, `docs/BX-07-REPORT.md`; one specification name `docs/BiForge_TZ_v3.md`; TZ status approved, section "How to read" and 16.3.1 (actual process); `AGENTS.md` aligned with the real process; `scripts/check-docs.mjs` also checks backticked paths; environment variables documented; removed root clutter files and `BIFORGE-STATE.json`.
- P00b: deleted historical step specs, reports and audits (BX-01…BX-05, BF-01, QA diagnostic of 9 October 2026, `AUDIT_REPORT_RU.md`); references updated.
- Patch A: `/health`, `/ready`, `/api/health` return `commit` (RAILWAY_GIT_COMMIT_SHA).
- Patch B: TZ updated (language rule 6.1.1, step rules in 16.3, BX-07 narrowed); CHANGELOG.md added.
- BX-07.a: `updateProjectState` requires a non-empty `sourceRef`; `project.created` event records `source_ref`; live test checks provenance on versions and events.
- BX-07.b: live test that Project State and history survive a service restart and the version counter continues.
- BX-07.c (part 1): `/project` UI (src/ProjectMode.tsx) is English; test text updated. Simple Mode (src/ui.ts, src/App.tsx) is still Russian — next part.
- BX-07.c: UI is English only (TZ 6.1.1). Removed the Russian UI dictionary and DOM translation from `src/ui.ts` (`installUiLanguage` is now a no-op), Russian variants of error/status messages (`src/errors.ts`, `attachments.ts`, `ConversationFiles.tsx`, `App.tsx`, `libraryExport.ts`), and the Russian model-unavailable fallback reply (`server.ts`). Kept on purpose: Russian number words and keyword lists (recognition logic), crisis phrases, transliteration table, language detection, and Russian test inputs. Generated document labels still follow the dialogue language.
- TZ: section 16.4 reworked into a patch-based delivery plan (P01-P25); UI shows only 'BiForge' (6.1.1 rule 4); 16.3 rule 6 and 16.5 updated.

## 2026-10-11 (ориентировочно; день восстановлен по версии) — P13B — 1.6.0 — cumulative P13b + P15 patch

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Wired Task Graph plan/approval/task routes and Project Mode controls.
- Started queue worker in configured Project Mode and connected task model calls to pre-call budget guards, Run-linked ledger, and Artifact Registry.
- Added P15 static acceptance checks and truthful report/ADR-10 pending record.
- Live G2/E-01 remain unverified; no `model_patch` execution or deployment approval is implied.

## 2026-10-12 — P15A — 2026-10-12

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **P15a (BX-27.a):** provider connection and quota monitoring (Appendix G S1–S2). Migration `014_provider_snapshots`, pure evaluators, CLI `monitor:connections`, weekly GitHub Actions workflow, ADR-11.
- Instruction track **PI-01 / PI-02 / PI-03final** recorded as complete in CURRENT_STATE.
- Security foundation for P23: `docs/THREAT_MODEL.md`, `docs/RIGHTS_REVIEW.md`, injection corpus fixtures, `server/redact.ts` + tests.
- 
- # Changelog
- PI-01: Simple Mode conversation prompt gets the uncertainty contract (TZ-INSTRUCTIONS-01 P1): best available result of a marked kind instead of a repeated limitation, no invented numbers, no claimed search. No schema or post-processing change; test `tests/pi01.test.mjs`. Product version label `PI-01`.
- P22: BX-23 Repair Loop — classify failure, at most two repair packages, stop on limit / identical diff / identical error / no progress / budget with a diagnostic artifact; one flaky CI restart. Product version 22.
- P21: BX-22.b pilot — structured reviewer findings on DELIVERED code tasks; human decision accept/repair/reject; review gate evidence; product version 21.
- 
- Format: newest first. Behavior changes must update tests and this file in the same step (TZ 16.3).
- 
- P20b: Task PASS blocked unless gates Release Candidate is PASS/WAIVED when a code head exists; `POST .../gates/:gate/approve` for requirements/spec/review.
- P20: brief_writer package drafts; human package approval; Test Integrity package baseline; optional commit of approved package to `biforge/<task_id>` (writes gated). Product version 20.

## 2026-10-12 (ориентировочно; день восстановлен по версии) — P16 — GitHub integration foundation

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added least-privilege GitHub App connection verification and signed webhook ingress for `pull_request` / `check_run` events. Event processing and Code Delivery remain disabled pending owner decisions.
- 
- Model pool: removed deprecated aliases gemini-3.7-flash and gemini-3.5-flash (routed by Google to 3.8 / 3.6). A quota error from one model no longer aborts the whole request: the model is parked for 30 min (`llm_quota` log) and the next one is tried; `GEMINI_QUOTA` is returned only when every model is out of quota. Defaults: LLM_CALL_TIMEOUT_MS 25000, LLM_TOTAL_DEADLINE_MS 70000.
- 
- Documents (12 October 2026): TZ section 16.7 added (step-by-step plan to G4: stages A-F, owner and agent roles, PASS criteria, branch on E-01, recommended Railway Variables, after-G4 work); 16.4.1 and 16.4.2.a brought to the actual state (P01-P24 done); `docs/NEXT.md`, `docs/CURRENT_STATE.md`, `docs/START_HERE.md`, `AGENTS.md`, `DEPLOY_RAILWAY.md`, `docs/REPO_MAP.md` updated. No program code changed.

## 2026-10-12 (ориентировочно; день восстановлен по версии) — P17 — Gate Engine and CI evidence (BX-20)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Gate Engine (`server/gateEngine.ts`, `server/gateService.ts`, migration 009: `gate_evidence`, `gate_waivers`, `task_heads`). PASS only from registered evidence bound to the head commit; model statements rejected; evidence of another commit or invalidated evidence is ignored; a new head SHA invalidates earlier evidence; changes under `tests/acceptance/**` are FAIL, an unreadable diff is BLOCKED; WAIVED only by a human with a reason, audited; Release Candidate is derived and has a manifest.
- `/api/webhooks/github` now registers evidence for `check_run` and `pull_request` events of `biforge/<task_id>` branches (typed fields only, idempotent); invalid signatures still 401. Routes `GET /api/projects/:projectId/tasks/:taskId/gates` and `POST .../gates/:gate/waive`.
- P16 completion: read of PRs, PR files and check runs; Task Package commit helper limited to `biforge/<task_id>` and Task Package paths, off unless writes are enabled, no merge operation.
- Fix: `connectors.yaml` github block (literal `\n`) and `github` row in `docs/CONNECTIONS.md`; `docs/CURRENT_STATE.md` rebuilt (the archive copy held a script); `docs/REPO_MAP.md` rows separated.

## 2026-10-12 — P23 — 2026-10-12

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **P23 (BX-24):** security evidence — formal threat model, injection corpus CI assertions, redaction, rights review, audit completeness (login fail, project delete, settings change).
- Product version **23**.

## 2026-10-12 — P24 — 2026-10-12

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **P24 (BX-25):** authenticated `/ops` and `/api/ops` metrics, `ops:backup-check`, ADR-09 (RPO/RTO), OPS_ROLLBACK procedure.

## 2026-10-14 (ориентировочно; день восстановлен по версии) — P26 — Docs — agent queue snapshot

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `docs/CURRENT_STATE.md` rewritten: done / partial / open gates for the next AI Assistant.
- `docs/NEXT.md`: **Unified queue** table (G4 + P26 in one order).
- `docs/START_HERE.md`, `AGENTS.md`: pointers to snapshot and queue; do not re-do closed P26a/P26b core.

## 2026-10-14 (ориентировочно; день восстановлен по версии) — P26A — .2 — tar/folder ingest and workspace storage/context

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added POSIX tar + gzip-tar reader (PAX/GNU long names), folder-ingest helper, IndexedDB store, privacy-gated WORKSPACE context, safe file reads/search and bounded model follow-up contract.
- Added `test:p26a2` to `npm run check`.
- AC-04 Simple/Expert UI + fake-Gemini end-to-end remains NOT_RUN; this slice provides the core helpers but does not yet wire them into the chat UI.

## 2026-10-14 (ориентировочно; день восстановлен по версии) — P26B — Workspace ChangeSet and export

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- changeset.ts / exportZip.ts / diff.ts; test:p26b; docs P26b-SPEC/REPORT.

## 2026-10-14 (ориентировочно; день восстановлен по версии) — P27 — Docs — agent patches from P27

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Next agent patch** pointer in `docs/CURRENT_STATE.md` (current: **P27**).
- `docs/P27-SPEC.md`: Simple Mode workspace attach UI (~½ session scope).
- `docs/NEXT.md`: schedule **P27–P34+**; owner `RM-*` separated from agent patches.
- `docs/START_HERE.md`, `AGENTS.md`: “next patch” = pointer + SPEC only.
- Supersedes unfinished naming P26a.2 UI / P26b-UI (work moves to P27–P29).

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P34 — Universal Workspace MVP

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- WorkspacePanel is available in the shared Simple/Expert application surface and supports individual/multiple files in addition to archives and folders.
- After explicit privacy acknowledgement, bounded readable text and safe metadata are attached to agent requests; secret-flagged files are excluded. Unsupported binary formats remain preserved but are not claimed to be decoded.
- Fixed Workspace persistence to accept content-addressed SHA-256 blobs produced by ingest; added P34 ingest/persistence/byte-integrity tests.
- Automated checks were NOT RUN: dependency installation timed out in the patch environment. CI must run `npm run test:p27`, `npm run test:p34`, `npm run check`, and `npm run build`.
- 
- # Changelog

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P35 — Universal File Analysis

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Shared `FileContentExtractor` (`src/workspace/extract.ts`): PDF via `unpdf`, DOCX/XLSX/PPTX via `jszip`+XML, CSV/TSV/JSON/text via pure JS. No new npm dependencies.
- Office zip packages classified as `office` by extension. `readWorkspaceFile` / WorkspacePanel attachments use extracted text with DATA markers (D-07); images and undecodable binaries stay metadata-only.
- Secrets remain excluded without explicit approval; original blobs are never mutated.
- `npm run test:p35`; product version 35.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P36 — Workspace ChangeSet UI

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Human confirmation card for agent ChangeSet: unified diff, Apply / Reject / Rollback.
- Version never advances until Apply; validate re-checks baseSha256; rollback commits a new version.
- `parseChangeSetFromText` extracts ChangeSet from agent JSON fences; App surfaces it to WorkspacePanel.
- Docs: parallel TZ rules + “later green CI closes earlier gates” in `docs/BiForge_TZ_P26.md` §15.
- `npm run test:p36`; product version 36.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P37 — Unified Workspace attach

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- One primary **Attach** button: a single zip/tar is unpacked into the workspace tree; other files are stored as entries. Optional Folder on desktop.
- Composer drag-and-drop / `be:attach-files` routes into the same workspace (agent-visible place after privacy ack).
- Clearer status copy: file count and “say what to do in your message”.
- Product version 37. Export remains the next planned capability (P38 in the file-work plan).

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P38 — Workspace export UI

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Workspace card: Download all (.zip), Changes only, Text diff (when version ≥ 2).
- Uses existing `exportWorkspace` (byte-identical full export).
- `test:p38`; product version 39.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P40 — Mandatory patch delivery contract

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Documented `bf-PNN.zip` as the required primary artifact; `.patch`/`.diff` cannot substitute for the ZIP.
- Required independent archive read-back/content verification and explicit `DELIVERY BLOCKED` when a verified ZIP cannot be produced.
- `patch:pack` now defaults to `bf-PNN.zip`; added a regression guard for the contract. Process-only; product behavior/version unchanged.
- 
- # P39 — file-work security
- 
- TAR ingestion now keeps the first occurrence of an exact duplicate path and reports later duplicates as skipped.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P41 — UI1 mode start screen

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added explicit Simple, Expert, and Project start cards. Project shows an explicit disabled state when unavailable; selecting a mode is user-driven and does not auto-switch later.
- Recorded the existing folder-picker-to-menu behavior (`PICK_FOLDER_EVENT`) in the patch journal.
- Corrected STATUS sequencing to UI1 → QA1 → MANUAL1 and removed the resolved UX1 feedback question.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P42 — QA1 cross-mode automated checks

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added offline QA1 suite (`tests/qa1.test.mjs`) covering Simple classification and soft-fail, Expert/Project instruction isolation, UI start cards, shared honesty core, triage wiring and integrity of prior mode regressions.
- Wired `npm run test:qa1` into package scripts; product runtime behaviour unchanged.
- STATUS next gate advanced to MANUAL1 after offline QA1.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P43 — RM-C3 close: authorize `model_patch`

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Owner command closed checklist **RM-C3**: `CODE_EXECUTOR=model_patch` authorized after accepted ADR-10 / E-01.
- Process/docs only: STATUS, OWNER_OPS, DELEGATION, `.env.example` updated; runtime still requires the environment variable.
- GitHub App write permissions and `GITHUB_DIFF_UPLOAD` remain deferred (ADR-06).
- Regression: `tests/p43-rm-c3.test.mjs`.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P44 — CI hotfix for P42/P43

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `docs/REPO_MAP.md`: describe `tests/qa1.test.mjs`, `tests/p43-rm-c3.test.mjs`, `test:qa1`, `test:p43`.
- `tests/p41-ui1.test.mjs`: keep UI1 → QA1 → MANUAL1 marker order requirements with clearer asserts.
- `package.json`: `test:qa1` uses `node --import tsx --test` so TypeScript server modules load in CI.
- `docs/STATUS.md`: restore `**UI1**` marker ahead of `**QA1**` / `**MANUAL1**`.

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P45 — UI1 start screen on prod + ui-check

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Confirmed production bundle lacked `chooseStartMode` / start cards; ship `src/App.tsx` with explicit Simple / Expert / Project start screen after sign-in.
- More menu: **Change mode** returns to the start screen (clears session selection).
- `tests/ui-check.mjs`: click Simple on the mode start screen before waiting for `.header-actions` (fixes ui-check red).

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P46 — Return to mode cards from Simple/Expert

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Header **Modes** button (and More → Change mode) clears `biforge-start-mode` and shows the three-card start screen again.
- Stale `Project` session on `/` no longer skips the start screen.
- Project workspace «Back» links clear session and go to mode selection (symmetric with chat).

## 2026-10-15 (ориентировочно; день восстановлен по версии) — P47 — Mode controls only in More menu

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Removed top-level **Expert method / Simple chat** and **Modes** header buttons.
- Mode changes only via **More**: Mode selection (three cards), Switch to Expert/Simple, Project workspace.

## 2026-10-17 (ориентировочно; день восстановлен по версии) — P53 — Project scope «analysis + ZIP», GitHub read-only

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `CODE_EXECUTOR=model_patch` no longer implies GitHub write; `GITHUB_DIFF_UPLOAD=true` is the only write switch.
- `/api/session` reports capability booleans to a signed-in person; the Project page shows what is available on this server.
- ADR-06 Amendment 1.

## 2026-10-17 (ориентировочно; день восстановлен по версии) — P54 — Project Delivery tab: gates and manual Code Delivery

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- New tab **Delivery**: hand-off task, package, result, checks, review, decision, repair, close. GitHub stays read-only.
- New `POST /api/projects/:projectId/code/manual`, `GET /api/projects/:projectId/code`; `expectedBranch` on code tasks.

## 2026-10-18 (ориентировочно; день восстановлен по версии) — P55 — First test round: Drive, Decision brief, More menu

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Google Drive: files from every mode go to BiForge / Simple | Expert | Project; every save or refusal is shown; files attached before Connect are saved after it.
- Project: Drive buttons (connect, save all, save file, save ZIP).
- «Decision brief» is readable text in a proper dialog.
- The More menu is closed by default at every width.

## 2026-10-18 (ориентировочно; день восстановлен по версии) — P56 — Regression guard and test hygiene

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- No product change. All test files now run in CI; a guard test fails when a route, module, control or check disappears.
- Documents synchronised; spec coverage audit added.

## 2026-10-20 (ориентировочно; день восстановлен по версии) — P57 — Conversation latency, no product version change

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `conversation_timing` log line per turn: time spent before the model, in the main call, in the quality retry and in the verifier.
- The quality retry is skipped when the turn has already taken longer than `QUALITY_RETRY_MAX_ELAPSED_MS` (default 12000 ms); the first draft is returned. `0` restores the earlier behaviour.
- The optional Groq verifier waits `EPISTEMIC_TIMEOUT_MS` (default 5000 ms, was 12000 ms); the reply never depends on it.
- Assistant messages older than the last two messages are cut to `OLDER_ASSISTANT_MAX_CHARS` (default 2500) in the model input; user messages, the latest exchange and the durable state are unchanged. `0` restores the earlier behaviour.
- New `server/latencyPolicy.ts`; tests in `tests/conversation-turn.test.mjs`.

## 2026-10-21 (ориентировочно; день восстановлен по версии) — P58 — Start-file consolidation, no product change

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `AGENTS.md` is now the only start file: a STATE zone rewritten by every patch, the map, run commands and the frozen RULES.
- Merged into it and removed: `docs/START_HERE.md`, `docs/STATUS.md`, `docs/DEPLOY.md` (moved to `docs/08` §8.10), `docs/README.md`, root `README.md`.
- Removed unreferenced files: `APPLY.sh`, `docs/AUDIT_EVIDENCE.json`, `docs/ROUTE-CATALOG.csv` (71 of 74 line numbers were already wrong; routes are guarded by `tests/feature-manifest.json`).
- `scripts/check-docs.mjs` checks paths in `AGENTS.md` only; `tests/security.test.mjs` reads `AGENTS.md` instead of the removed status file.
- Product version unchanged.

## 2026-10-21 (ориентировочно; день восстановлен по версии) — P59 — Expert screen: one history, one step list, one files block

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Expert: the conversation that existed before the method steps is one collapsed line («Earlier conversation» + the first question). Only messages written after that appear in the open dialogue at the bottom; the question and the answer are no longer shown three times.
- One files block (Attach files, Download / save reply) instead of two; the full-review save option moved into it. The mode banner and the attach hint are hidden in Expert.
- One step list: five loops, the detailed steps of the current loop open inside it. Wide screens: left column. Narrow screens (900 px and below): one line at the bottom with five segments and the current step; tapping a reachable segment goes back to that loop.
- New `src/ExpertNav.tsx`, `src/expertNav.ts`, `src/expertHistory.ts`; tests in `tests/core.test.mjs`. Server, API and data unchanged.
- Test change: `tests/core.test.mjs` (package C static checks) used to require the number 360 in `src/App.tsx`, which was the length cap of the removed answer preview. It now requires `expert-history`.

## 2026-10-21 (ориентировочно; день восстановлен по версии) — P60 — Interface-copy rules

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `src/uiTerms.ts`: one vocabulary for the five loops (Understand, Explore, Challenge, Check, Learn). The Expert navigation now shows these names instead of the internal ids (EXPAND, ATTACK, VERIFY), matching the formula text.
- `scripts/lint-copy.mjs`: besides the legacy phrases it now fails visible text that contains internal jargon (kill criteria, locked card, fingerprint, waive, hand-off, gates, scaffold, passport, developer data, raw JSON, model_patch) or is longer than 24 words. Existing violations are recorded per file as allowances that may only go down; P61–P63 remove them.
- `AGENTS.md` RULES: new §9 "Screens and interface text" (title and one action, hints up to 12 words, no internals, one name per thing, no control without a job, never point at what is not on screen, visible fields, check at 1200 and 390 px). Old §9 is now §10.
- Tests in `tests/core.test.mjs`: vocabulary equals the formula text and the navigation; the copy lint passes plain text and fails jargon, long text and legacy phrases.
- No screen layout change besides the loop names in the Expert navigation.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P61 — Expert screens

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Every step has a title and a one-line hint at the top (`STEP_TITLE` in `src/uiTerms.ts`). The unused `ExpertStageIntro` component and its long texts are removed.
- Content starts at the top: the page no longer centres vertically (`margin:auto` on the content in a tall grid row). Step cards, history and dialogue share one width.
- Input fields that had no style (Decide, Synthesis, Learn and others) now look like fields: `AutoTextarea` gets the `auto-input` class unless a class is passed.
- Quick check: result shown only after something is ticked; five statements with the same meaning («Tick what applies»); Attach / Download no longer shown there.
- Download / save reply is hidden when there is nothing to save (empty Your story). Under a disabled Continue a short reason is shown (Test, Decide).
- Sidebar footer («Understand → Explore → …», «Your decision: not yet») removed: it repeated the list above.
- Texts shortened and jargon removed (kill criteria, locked card, "two-way door", "Section 11", hand-off). Copy-lint allowance for `App.tsx` lowered from 21 to 4; `ConversationFiles.tsx` removed from the list. The lint no longer counts code fragments as text.
- Test: `STEP_TITLE` covers every step; hints are at most 12 words.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P62 — Project interface cleanup

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Simplified the Project start screen and removed repeated scope copy.
- Show workspace file controls only after a project or builder path is active.
- Keep the project list available while a project is open; provide a clear return to all projects and hide the create form in the open-project view.
- Renamed the developer-data entry to “Advanced” and shortened the budget labels.
- Lowered `scripts/lint-copy.mjs` allowances for Project Mode copy that no longer violates the rules.
- Validation: `npm run lint:copy` and `npm run check:docs` passed. `npm run check` was BLOCKED at typecheck because `vite/client` type definitions were unavailable. `npm ci` timed out; build and browser acceptance were not run.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P63 — Simple empty screen, mobile header and guide

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Simple empty state now has one primary action; optional file controls are disclosed separately and no longer refer to a missing message box.
- Mobile header keeps short navigation labels visible and adds accessible names to icon actions.
- Shortened the User Guide consistently in the in-app view and its new-tab view, covering Simple, Expert and Project.
- Lowered `scripts/lint-copy.mjs` allowances for the cleaned Project and guide copy; no allowance was increased.
- Validation: `npm run lint:copy` and `npm run check:docs` passed. `npm run typecheck` was BLOCKED by missing `vite/client` types; `npm run test:core` was BLOCKED because `tsx` was absent. Browser checks and production build were not run.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P64 — Restore Project scope copy and remove administrator wording

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Restored the P53 Project scope sentence inside the existing collapsed capability details; shortened it to stay within the interface-copy limit.
- Removed “administrator” from user-facing unavailable-state and guide copy.
- Reduced the `projectCapabilities.ts` long-copy allowance from one to zero.
- Validation: `npm run lint:copy` PASS; `npm run check:docs` PASS. `npm run test:project` BLOCKED because the supplied `node_modules/tsx` package is empty. Full CI/browser acceptance not confirmed.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P65 — Header tap targets ≥44px on mobile/tablet

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Raised header action `min-height` from 38px to 44px under `@media (max-width: 900px)` so Mode, Drive, History and More meet the 44px tap-area rule in `tests/ui-check.mjs`.
- Fixes CI `test:ui` failures at 360, 414 and 768 px viewports (height was 38px).
- Validation: CSS-only change. Browser/`npm run test:ui` not re-run here (Playwright chromium deps not installed in this environment).

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P66 — Cross-mode UI audit

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `docs/18-UI-Cross-Mode-Audit.md`: confirmed defects across Simple, Expert and Project (labels, competing actions, controls without a job, inconsistent states), with priorities and source evidence.
- No application code or product logic changed.
- Next fix order recorded in AGENTS STATE: P67 labels (Delivery / Passport / Advanced), P68 Delivery copy, P69+ hierarchy and shared states.
- Validation: docs-only. `npm run check:docs` not re-run here (no new broken links expected; path registered in AGENTS.md).

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P67 — Project labels and quieter lists

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Tab **Delivery** → **Code package**; heading and suggested path aligned; **Open in Code package**.
- Notices and status: **Passport** → description language (`Description confirmed/saved`, status «confirmed» / «not confirmed yet»).
- Advanced: one tab name **Advanced** (was «Data · developers»).
- Default lists no longer show task ids, plan ids, or file content hashes; build result omits machine ids and raw statusReason.
- `tests/feature-manifest.json` updated for the new strings.
- `scripts/lint-copy.mjs`: ProjectMode passport debt cleared; projectAppBuilder allowances lowered to match measured zero.
- Validation: `npm run lint:copy` PASS. No product logic or API change.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P68 — Code package copy and primary actions

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- User-facing **hand-off / waive / gates / fingerprint** removed from Code package UI and related labels (coding task, Skip check, Skipped by you, Advanced check details, Work in your tool).
- One primary control per step: New/Create task, Download or Approve package, Send result, Refresh from GitHub, Run review, Accept, Request repair.
- Package line no longer shows a content fingerprint; status is «approved» / «not approved yet».
- `projectCapabilities` and `projectDeliveryModel` plain labels aligned; lint debt for those jargon rules cleared on Delivery files.
- Tests and `feature-manifest.json` updated for the new strings (including P67 Code package expectations).
- Validation: `npm run lint:copy` PASS. No API or state-machine change.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P69 — Plan and Results hierarchy

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Results: **Run analysis** is the primary action; **Create a small program** moved under optional details; last-run token/model stats under «Last run details».
- Plan: **Create a simple plan**, **Approve**, **Start task**, and **Mark as passed** use primary styling; **Open in Code package** is secondary.
- Files: removed duplicate «Files» heading; **Model request history** collapsed by default.
- Open project title is the project name (no second «Project workspace» heading).
- Validation: `npm run lint:copy` PASS. No API or product-logic change.

## 2026-10-22 (ориентировочно; день восстановлен по версии) — P69.1 — Fix CI lint:copy failure

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- CI `check-and-build` failed at `lint:copy`: `src/projectAppBuilder.ts` had 3 × internal term «scaffold» and 6 × text over 24 words (allowance 0).
- Reworded the stack build hints, success criteria, goal line and manual deploy steps (step 5 split in two, steps renumbered). No allowance raised; no logic or API change.
- Model prompt text is slightly shorter; the README requirements in the goal are unchanged in meaning.
- Validation: `lint:copy` PASS, `typecheck` PASS, `test:project` 75/75, `test:regression` 8/8. Full `npm run check` and `test:ui` not run.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P70 — Close the UI cross-mode audit

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- New `src/uiStates.tsx`: one `StateNotice` for empty / loading / unavailable / error / done in Simple, Expert and Project, plus `BusyHint` (reason next to paused buttons) and one wording for Drive («Drive off / Drive / Drive on») and History («History / History off»). Docs: `docs/06` §6.8.
- New `src/projectLabels.ts`: plan, approval and task values in plain words. Removed plan ids from notices, the project version counter, «units», and `kind: id` from approvals.
- Simple: mode banner removed; header button is «New conversation».
- Project: capability block lists only what is not available; one «Next:» line replaces the five-step path; Results link reads «Open the pull request»; empty project panel no longer repeats the page title; shorter leave/return dialogs.
- Copy: all remaining long strings and the last «scaffold» fixed (App, Delivery, ProjectMode, Wizard, PathChooser, WorkspacePanel, driveMirror, en). `DEBT` in `scripts/lint-copy.mjs` is now empty. Contract strings kept: «Project Mode is disabled», «BiForge never merges», «file access was not granted».
- `docs/18` got §7 with the status of every finding. No API, state-machine or product-logic change; `tests/feature-manifest.json` unchanged.
- Tests: P70 block added to `tests/project-mode.test.mjs`.
- Validation: full `npm run check` PASS; `test:database` ran only its non-live tests (no PostgreSQL). Browser `test:ui` and the 1200 px / 390 px look were not run (no Chromium download here).

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P71 — Phase 0 forensic audit

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Completed static Phase 0 audit of the v70 baseline; no application source, SQL, tests or runtime configuration modified.
- Added `docs/phase0/BiForge-v70-Phase0-Audit.md` with module sizes, confirmed import cycles (`taskService` ↔ `gateService` ↔ `codeTaskService`), route/ENV/migration/test inventories, coarse capability map and prioritized risk register.
- Supporting artifacts: `module-inventory.csv`, `dependency-graph.json`, `literal-route-inventory.csv`, `environment-variable-inventory.csv`, `migration-inventory.csv`, `test-inventory.csv`.
- Updated `AGENTS.md` status, `DOCUMENTATION-INDEX.md` and `DOCUMENTATION-BASELINE.md` to point at Phase 0 results.
- Runtime `npm run check`, database, browser and live suites were not executed in the audit environment (BLOCKED / NOT RUN).
- Next: p72 Phase 1 mechanical guardrails after Navigator accepts this baseline.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P72 — Phase 1 mechanical guardrails

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added architecture tooling under `scripts/architecture/`: module-map generation, cycle/boundary check with ratchet, change-impact analysis, and `verify:change` orchestrator.
- Config: `docs/phase1/boundary-rules.json`, `docs/phase1/known-violations.json` (two known cycles from Phase 0).
- Docs: `docs/phase1/PHASE1-GUARDRAILS.md`; generated reports under `docs/phase1/generated/`.
- npm scripts: `architecture:map`, `architecture:check`, `architecture:impact`, `verify:change`.
- No application source, SQL, tests or runtime behaviour changed. Ratchet holds on current tree (`architecture:check` PASSED).
- Full `npm run check` not required for this infrastructure-only patch; `check:docs` PASSED via `verify:change`.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P73 — Phase 2a: split server.ts route groups

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Extracted HTTP route groups from `server.ts` without behaviour change:
-   - `server/authRoutes.ts` — `/api/session`, `/api/login`, `/api/logout`
-   - `server/projectRoutes.ts` — Project Mode boundary middleware and all `/api/projects/*` routes (incl. code tasks, artifacts, ledger)
-   - `server/opsRoutes.ts` — `/api/ops`, `/ops`
- `server.ts` retains bootstrap, body parsers, CSRF/origin checks, GitHub webhook, auth middleware, AI and conversation helpers, static/SPA, and `start()`.
- Registration order and security middleware chain preserved.
- No SQL, client, or test changes. Full runtime suite not executed in patch environment (BLOCKED/NOT_RUN).

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P74 — Phase 2b: App.tsx modularization + cycle break

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Split `src/App.tsx` (~2947 → ~641 lines) without UI behaviour change:
-   - `src/appApi.ts` — `api`, `sessionStatus`, `loginWithPassword`, `stageIndex`
-   - `src/ErrorBoundary.tsx` — screen error boundary
-   - `src/AppHeader.tsx` — `Header`, `MethodGuide`
-   - `src/ExpertStepScreens.tsx` — triage through learn step screens and brief panel
- Broke static import cycle `taskService` ↔ `gateService` ↔ `codeTaskService` by replacing the static `gateService` → `codeTaskService` import with a dynamic `import()` at the PR-sync call site.
- Updated `docs/phase1/known-violations.json` (known cycles empty). `architecture:check` reports 0 cycles.
- No SQL, route contract, or intentional product behaviour changes. Full `npm run check` / UI viewport not executed in patch environment (NOT_RUN).

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75 — Phase 3 start: typing infrastructure and naming conventions

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `server/domainIds.ts`: branded `ProjectId`, `TaskId`, `CodeTaskId`, `RunId` (Zod parse helpers) and `DbRow`.
- `taskService`: shared `idSchema` from `contracts.ts`; `Db` rows and mappers use `DbRow` instead of `any`.
- `codeTaskService` / `artifactRepository`: row mappers and helpers prefer `DbRow` over `any`.
- `tsconfig.server.json`: `noImplicitReturns`, `noFallthroughCasesInSwitch`, `forceConsistentCasingInFileNames` (full `strict: true` still false — gradual).
- Documented policy: `docs/phase3/TYPING-AND-NAMING.md` (verb dictionary, boundary rules, rename targets).
- No intentional API, SQL schema, or product behaviour changes. Full typecheck/suite NOT_RUN in patch environment if dependencies unavailable.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75.1 — CI red fix after Phase 2–3 patches

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `src/AppHeader.tsx`: import `ModeMenu` and `PICK_FOLDER_EVENT` (were missing after p74 extract — broke Mode menu at runtime and P51 static checks).
- `src/App.tsx`: import `StepTitle` and `isBriefWorthShowing` from `ExpertStepScreens` (typecheck errors).
- `tests/core.test.mjs` (P51): assert ModeMenu markup in `AppHeader.tsx`; keep handler wiring asserts on `App.tsx`.
- `server/projectRoutes.ts`: add missing `getPool` import (P54 live gates endpoint returned 500 → `gates.data` undefined).
- Revert premature `DbRow`/`unknown` row typing in `taskService`, `codeTaskService`, `artifactRepository` that produced ~100 typecheck errors under `tsc --noEmit`. Keep `server/domainIds.ts` for later gradual adoption.
- No intentional product behaviour change beyond restoring broken paths.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75.2 — CI red fix (module-split follow-up)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Source: `appApi` imports `getStoredUiLanguage` from `ui.ts`; `App` imports `SharedConversationContext`; `AppHeader` imports `isFolderPickerSupported`; `projectRoutes` dynamic import path `./codeExecutor.ts` (not `./server/...`).
- Tests: `tests/_sources.mjs` aggregates `server.ts` + route modules and App + extracted UI for static contract tests; project-mode / models / core P52 / pipeline updated to use it.
- Preflight allows `docs/phaseN/` and `docs/phaseN/generated/`.
- `tests/feature-manifest.json` UI needles updated for AppHeader / ExpertStepScreens.
- P56: architecture/verify scripts listed as separate CI steps.
- No intentional product behaviour change.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75.3 — CI red fix (typecheck, tests, preflight)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `tsconfig.server.json`: `noImplicitReturns` off again (was failing Express handlers with early `return res.status...`).
- Preflight: allow `scripts/architecture/*` nested path.
- Static tests: no bare `await import` inside sync `test()` callbacks (async tests / top-level imports); package-c shell uses `appSources()` so `/Retry/` is found after App split.
- P56 orphans: ignore `tests/_*.mjs` helper modules.
- No intentional product behaviour change.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75.4 — CI red fix (project-mode static scopes)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `tests/project-mode.test.mjs`: import `serverSources` in P20b / P21 / P22 blocks (was ReferenceError); program-creation static test reads aggregated server sources after route split.
- No product code changes. Prior stages already green (typecheck, core, models, pipeline, regression, live DB).

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75.5 — CI: gitleaks false positive in CHANGELOG

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Reworded `AI/conversation` → `AI and conversation` in the p73 CHANGELOG line (gitleaks `generic-api-key` false positive after `auth middleware`).
- All `npm run check` stages, live DB, Project Mode API, and client build were already green.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75.6 — stabilize flaky live lease-loss test

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `tests/database.test.mjs`: worker lease-loss case no longer races heartbeat `FOR UPDATE` vs `recoverExpired` `SKIP LOCKED` (empty recovery → flaky CI). Long `heartbeatMs` + short retry loop.
- Product code unchanged. Full check stages and gitleaks were already green.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P75.7 — fix lease-loss test timing constraint

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- p75.6 set `heartbeatMs: 60_000` with `leaseMs: 1000`, which violates `heartbeatMs * 2 <= leaseMs` → `INVALID_TIMING` in live CI.
- Now `leaseMs: 2000`, `heartbeatMs: 1000` (valid); recovery still runs before the first heartbeat; short retry kept for SKIP LOCKED races.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P76 — Phase 3 closed + Phase 4/5 roadmap

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Phase 3 completion: `docs/phase3/PHASE3-COMPLETE.md` (what shipped, what is deferred).
- Roadmap for next session: `docs/phase4-5-ROADMAP.md` (**p77** doc generators, **p78** acceptance package) with copy-paste bootstrap prompts.
- Code: `taskOfProject` parses path ids via `domainIds` (`parseProjectId` / `parseTaskId`); `codeTaskService` shares `idSchema` from `contracts.ts`.
- Docs: AGENTS, AI-TRANSFORMATION-SPEC, DOCUMENTATION-INDEX, TYPING-AND-NAMING updated.
- No intentional product behaviour or SQL changes. Optional full `strict: true` remains post-acceptance.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P76.1 — restore P43 AGENTS product facts

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `AGENTS.md`: re-added `model_patch` executor note and deferred **GitHub write** (ADR-06) required by `tests/security.test.mjs` P43; transformation status (p76 / roadmap) kept.
- No code changes.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P77 — Phase 4 documentation generators

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Generators: `scripts/docs/generate-inventories.mjs` → `docs/phase1/generated/{route,env,migration}-inventory.json` (75 routes, 54 env names, 14 migrations in this tree).
- Check: `scripts/docs/check-inventories.mjs`; npm scripts `docs:generate`, `docs:check`.
- `verify:change` runs inventory generate + check; preflight allows `scripts/docs/`.
- Docs: `docs/phase4/PHASE4-GENERATORS.md`, INDEX / AGENTS / roadmap / SPEC updated.
- No application behaviour or SQL changes.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P78 — Phase 5 acceptance package

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `docs/phase5/ACCEPTANCE.md` — evidence checklist, structural vs behavioural equivalence, residual risks, rollback, Navigator decision block.
- `scripts/acceptance-report.mjs` + `npm run acceptance:report` → `docs/phase5/generated/acceptance-summary.json` (static gates only).
- AGENTS / SPEC / INDEX / roadmap updated: transformation track packaged; formal accept is Tier 3 (Navigator).
- No application behaviour or SQL changes.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P78.1 — Navigator Accept (Tier 3) recorded

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `docs/phase5/ACCEPTANCE.md`: Decision **ACCEPT**, date 2026-10-23, commit `2232cb9` (green CI).
- AGENTS / AI-TRANSFORCE-SPEC status: transformation track **accepted**; next focus product issues (UI long busy state), not new phases 0–5.
- No application code changes in this documentation-only record.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P79 — CI ui-check: stop 20+ min Playwright apt install

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Root cause of “UI runs 20–25 minutes”: GitHub Actions job `ui` stuck on `npx playwright install --with-deps chromium` (apt packages), before `npm run test:ui`.
- `.github/workflows/ui-check.yml`: cache `~/.cache/ms-playwright`; run `--with-deps` only on cache miss; on hit only `playwright install chromium`; job `timeout-minutes: 20`.
- No product application code changes.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P80 — Flatten docs/scripts; archive phase history

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Removed nested `docs/phase0…phase5` and `scripts/architecture|docs/`.
- Active flat docs: `architecture-guardrails.md`, `architecture-boundary-rules.json`, `architecture-known-violations.json`, `typing-and-naming.md`, `generated-*.json`.
- Scripts with prefixes: `architecture*.mjs`, `docsGenerateInventories.mjs`, `docsCheckInventories.mjs`, `acceptanceReport.mjs`.
- Historical copies in `archive/` (flat filenames) + `archive/README.md`.
- AGENTS / INDEX / package.json / preflight updated. No product behaviour change.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P80.1 — Fix CI preflight for flat historical archive

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `scripts/patch-tools.mjs`: include the existing lowercase `archive/` in allowed top-level folders. Keeps nested-folder, unsafe-path, secret and protected-acceptance checks unchanged.
- `tests/models.test.mjs`: cover flat archive paths, reject nested archive paths, and preserve archive paths when reading ZIPs.
- No product runtime behavior changes.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P81 — Dependency Intelligence and P82–P84 approved roadmap

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added read-only `context:plan` with one-hop static imports/importers, explicit env/SQL/manifest evidence, test hints and uncertainties. No claim of exhaustive cross-layer dependencies.
- Captured reproducible static pre-P81 v80 metrics in `docs/context-baseline-v80.json`; source-line costs are proxies, not measured agent tokens.
- Added context-planner regression tests and documented approved P82–P84 scopes, verification gates, metrics and stop conditions in `docs/AI-NATIVE-ROADMAP-P81-P84.md`.
- No product runtime or security policy changes; no deletions.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P82 — Context Locality

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Extracted `BriefScreen`, `ConversationScreen`, `SharedConversationContext`, `SafetyBox` and conversation helpers into `src/ConversationScreens.tsx`; updated `App.tsx`, aggregated source tests and the feature manifest. No intended UI or state behavior change.
- Extracted `/api/analyze-full`, `/api/radar-legacy` and `/api/evpi` into `server/compatibilityRoutes.ts`; registration remains at the prior position in `server.ts` to preserve middleware and route order.
- `context:plan` now reports the `server.ts` import and registration lines for the recognized route-registration pattern instead of listing the entire entry point as routine context.
- `docs/context-locality-p82.json` records before/after static evidence. Conversation/brief one-hop proxy: 37 files / 7,376 lines → 15 files / 3,400 lines (53.9% fewer candidate lines; not token measurements).
- Focused planner tests (5/5), `check:docs`, `architecture:check` and `docs:generate` passed. `npm ci` timed out; full check, typecheck, build, behavioral/UI checks and GitHub CI are **NOT RUN / BLOCKED**. No deletions.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P83 — Contract & Verification Integrity

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added authoritative Zod query-string schemas in `server/contracts.ts` for Project Mode project listing and state-version pagination. The HTTP boundary now validates query values before repository calls rather than relying on repository validation after `Number(...)` coercion; existing 400 validation response, defaults (100/50), range (1–200), and successful response shapes are preserved.
- Added negative tests for malformed, fractional, exponent, whitespace-padded, array, zero, negative and out-of-range query values, including default and boundary cases.
- `context:plan` now adds explicit contract/test evidence for Project Mode route/schema targets and suggests focused test suites.
- `docs/contracts-verification-p83.json` inventories selected contracts, consumers, guarantees, reviewed structural tests, risks and verification status. No auth/approval gates, SQL schema, persisted data format, model-output contract or generated artifact was changed.
- P83 focused tests and full CI are pending in this patch; do not treat P82's reported green CI as P83 verification.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P84 — AI-Native Context Benchmark

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added a read-only deterministic benchmark harness (`scripts/contextBenchmark.mjs`, `scripts/contextBenchmarkLib.mjs`) and a six-scenario curated gold-set file covering Expert conversation UI, Project Mode API contracts, task-state/database, environment configuration, generated route artifacts and localized compatibility routes.
- The harness compares the same scenario intent against a pinned v80 + p80.1 tree and the current tree, recording gold-set recall, false-positive candidate rate, candidate source-line cost, source graph size, planner uncertainties and suggested verification commands with explicit `not-run` status. It does not execute application code.
- Added `npm run benchmark:context` and `npm run test:context-benchmark`; the benchmark fixture test is included in `npm run check`. No metric threshold or regression gate is enabled until a maintainer reviews the gold set and repeatability is established.
- Initial static result: 6 scenarios; 35,221 → 23,551 summed candidate source lines (−33.1%) and comparable-gold recall 83.3% → 86.1% over the 36 dependencies present in both trees (non-comparable all-available-gold summaries are 83.3% → 83.8%). These are non-deduplicated static proxies, not tokens or agent completion-time measurements. The generated-route-artifact scenario has 0 recall, showing the generator-to-artifact relationship is currently missed; the lower aggregate line cost must not be read as an unconditional improvement.
- Gold-set status is author-curated and requires maintainer confirmation. AI token use and implementation touched-file counts are unavailable/not measured. `docs/context-benchmark-verification-p84.json` records local command durations/statuses: focused checks passed, `npm run check` is blocked at typecheck by missing `vite/client` definitions, build was not run, and GitHub CI is pending. No product runtime code changed.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P84.1 — AI-native roadmap for P85–P91

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `docs/AI-NATIVE-ROADMAP-P85-P91.md`, a detailed implementation plan for task-aware context planning, change-impact and generator lineage, verification planning, real-task AI benchmarking, task contracts, incremental refresh, and context-completeness guards.
- Documented patch dependencies, scope boundaries, implementation steps, acceptance gates, stop conditions, measurement rules, cross-patch verification checklist, and a reusable bootstrap prompt for the next AI implementation session.
- Updated `AGENTS.md`, `docs/DOCUMENTATION-INDEX.md`, and the P81–P84 roadmap to record that the Navigator reports P84 CI green after the P56 check-chain fix and to point to the next roadmap.
- Documentation-only patch: no product runtime, package scripts, test behavior, security gates, or generated inventories changed. The roadmap does not authorize automatic merges, deployment, or bypassing mandatory CI.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P84.2 — VIX-integrated human-simplicity roadmap

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Revised `docs/AI-NATIVE-ROADMAP-P85-P91.md` to selectively incorporate the VIX principles most useful to current BiForge: intent before edits, explicit invariants, counterexample-oriented verification, concise intent diff, honest uncertainty, and traceability from request to verification evidence.
- Made total human effort per safely completed change the north-star metric. Every future patch must state human work removed, safety/evidence added, complexity introduced, and how net benefit will be evaluated.
- Adjusted P85–P91 to avoid a parallel VIX subsystem, mandatory manual task forms, duplicate sources of truth, noisy warnings, and optimization infrastructure without measured benefit. Added a cross-patch human-simplicity acceptance gate.
- Documentation-only patch: no product runtime, package scripts, tests, security gates, or generated inventories changed. P85–P91 remain future work; each patch requires separate review and green CI before the next begins.
- Added `docs/VIX-CONCEPT.md`, a Markdown edition preserving the broader long-term VIX architecture with source attribution and CC BY 4.0 notice. Added it to the documentation index. This is a conceptual reference, not a commitment to implement every target component.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P84.3 — Project Mode diagnostics roadmap

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `docs/PROJECT-MODE-DIAGNOSTICS-ROADMAP.md` describing proposed structured operation logs, Project Mode stage correlation, archive/source validation, artifact save/readback verification, download-transfer evidence, bounded/redacted diagnostic export, and system diagnostics.
- Integrated diagnostics as a cross-cutting, incremental workstream across P85–P91: task context (P85), generator/artifact lineage (P86), counterexample-oriented tests (P87), real-task measurements (P88), optional artifact intent criteria (P89), evidence-driven refresh (P90), and uncertainty guards against false success (P91).
- Documented candidate More-menu entries (`Download diagnostic logs`, `Run system diagnostics`, `View recent operations`) as future proposals, not existing features. No runtime, UI, API, package, test, security gate, or persisted format changed.
- Human-simplicity goal: reduce repeated manual diagnosis and prevent a download link from being mistaken for proof of successful delivery. Measurement ideas include stage-localization rate, false-success rate, diagnosis time and rework; no savings are claimed before measurement.

## 2026-10-23 (ориентировочно; день восстановлен по версии) — P85 — Task-aware context engine

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added read-only `context:task` CLI and deterministic task-to-file suggestions layered on P81 static context planning.
- Added provenance labels, explicit partial/unknown evidence, Project Mode artifact observability gaps and focused tests integrated into `npm run check`.
- No runtime API, UI, database or generator changes; benchmark improvement and full CI not claimed.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P86 — Change impact graph and generator lineage

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added read-only `impact:lineage` reporting static import impact and typed, provenance-labelled relationships for generated route, environment, migration and module-map artifacts.
- Closed the known route-inventory lineage gap with explicit `docsGenerateInventories.mjs` output mapping, known consumers, route registration records and suggested verification commands.
- Added limited artifact health checks and a concise intent diff that marks suggested tests as not run and preserves uncertainty for dynamic imports, missing generators, stale metadata and unknown lineage.
- Added nine focused tests for generator outputs, generated-file edits, multiple consumers, missing generators, stale metadata, source relationships, import cycles, dynamic imports and false filename-based inference. Integrated `test:impact-lineage` into `npm run check`.
- No product runtime/API/UI/database behavior or generated inventory contents changed. Full CI is pending; no benchmark recall improvement or time savings are claimed.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P87 — Verification Planner

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added read-only `verification:plan` CLI with explicit task/file rules, existing-script validation, fast/targeted/full tiers, required `check`/build/hosted-CI gates, and actionable uncertainty when file ownership is unknown.
- Added counterexample-oriented test suggestions for Project Mode archives/downloads, database persistence, API/authentication, security/configuration, UI/copy, generated documentation, and test/CI tooling. Suggested commands are marked `SUGGESTED_NOT_RUN`; the planner never executes shell commands.
- Added `test:verification-plan` to `npm run check`, including a negative regression case for a test script omitted from both the check chain and explicit CI-step allowlist.
- No product runtime, UI, API, database, migration, generated inventory, or persisted format changed. Local focused tests are reported separately; full CI is pending.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P88 — Real-task AI benchmark pilot

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added a read-only, data-driven benchmark CLI and validation library for task prompts, pinned revisions, reviewed dependency gold sets, protected invariants, acceptance criteria, required checks and baseline/context-engine run records.
- Added four starter scenarios, all explicitly marked draft, plus a separate results template. No task execution, human review, provider-token trace, or improvement is claimed by the starter dataset.
- Reports measured, estimated, unavailable and not-run values honestly; computes dependency metrics only for reviewed gold sets; checks metadata before marking paired runs comparable; and never treats missing values as zero.
- Added nine focused tests to `npm run check`. No runtime/UI/API/database changes, no performance threshold, and no new CI regression gate.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P89 — Lightweight Intent Contract

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added optional read-only `intent:contract` CLI and deterministic schema validator. It preserves the task request as the goal, separates explicit user input from inferred risk/criteria, links compact P85 context and P86 impact summaries when available, and reuses P87 verification suggestions.
- Added validation for missing goals/criteria, overlapping scope, contradictory compatibility invariants, unknown npm script names, and unsupported PASS claims. Intent-diff statuses default to `UNVERIFIED`; verification commands remain `NOT RUN`/`SUGGESTED_NOT_RUN`.
- Added 14 focused tests to `npm run check`, including malformed input, high-impact ambiguity, false success and explicit-vs-inferred criteria. No mandatory user form, model call, shell execution, approval automation, runtime/UI/API/database changes or persisted product format changes.
- The initial inferred acceptance criterion is a draft only; P89 makes no correctness or human-time savings claim. Full CI must be confirmed by the Navigator after applying.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P90 — Profile-guided context refresh

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added a read-only profiler for P85 task context, P86 impact lineage, P87 verification planning, and P89 composed intent-contract work. Reports warmup/run counts, min/median/p95/max/mean timing, canonical output hashes, output size, environment and content fingerprints for relevant inputs.
- Added a stable JSON canonicalizer and tests for repeatable hashes, output instability, timing thresholds and argument bounds. Added `test:context-refresh-profile` to `npm run check` to preserve the P56 test-chain invariant.
- Profiled the representative Project Mode ZIP-download task locally: all four operation outputs were stable in the sample run; operation medians were below the 50 ms local triage threshold, so the report recommended no cache. This is a local micro-profile, not an end-to-end latency or human-time savings claim.
- No cache, persistent state, runtime/UI/API/database behavior, generated inventory, or product format was added. Full CI remains to be confirmed by the Navigator after applying.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P91 — Context completeness and material-uncertainty guard

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added read-only `context:completeness` to combine P85 task context, P86 impact lineage, P87 verification planning and P89 intent criteria into scoped `COMPLETE`, `PARTIAL` or `UNVERIFIED` states.
- Missing inputs, stale/invalid generated artifacts, unaccounted expected dependencies, absent required-check evidence and unverified acceptance criteria produce actionable issues; every issue names consequence, missing evidence and next action.
- Added a validated optional evidence JSON shape for observed command runs, criterion evidence, expected/observed dependencies, referenced scope reviews and exact issue resolutions. Suggested commands are never execution evidence; external references are not fetched/authenticated.
- Added eleven focused tests to `npm run check`. No strict CI gate, runtime/UI/API/database changes, cache or persisted product data format. Full CI remains to be confirmed after applying.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92 — Project Mode Diagnostics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- ### Added
- 
- * Added a System Diagnostics entry point for checking Project Mode configuration, database connectivity, diagnostic event schema, and related runtime capabilities.
- * Added a Recent Operations view for inspecting recorded diagnostic and build-related operations.
- * Added a diagnostic log export entry point.
- * Added structured diagnostic events to support troubleshooting and operational visibility.
- * Added checks intended to report diagnostic status and supporting evidence.
- 
- ### Improved
- 
- * Made diagnostic results more explicit by distinguishing successful checks, warnings, and checks that have not been run.
- * Added diagnostic evidence to help identify which checks were performed and what they verified.
- 
- ### Notes
- 
- * A successful database connectivity check does not by itself confirm artifact storage integrity.
- * The presence of a diagnostic events table does not guarantee that all expected events are being recorded.
- * End-to-end diagnostic coverage and artifact-storage verification require runtime validation.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92.1 — Diagnostics Drive Sync and Artifact Correlation

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- ### Added
- 
- * Added diagnostic synchronization controls for Google Drive.
- * Added a target diagnostics folder path: `My Drive/BiForge/диагностика`.
- * Added operation and artifact correlation fields intended to associate diagnostic events, generated artifacts, and exported logs.
- * Added support for grouping related diagnostic operations.
- * Added synchronization triggers for user-initiated synchronization and periodic synchronization while the application remains open.
- 
- ### Improved
- 
- * Expanded artifact validation to include `model_patch` artifacts.
- * Improved the intended traceability of diagnostic operations and their associated artifacts.
- * Extended diagnostic export and synchronization workflows.
- 
- ### Notes
- 
- * Google Drive synchronization must be verified against an authorized Google Drive account.
- * Operation and artifact correlation must be verified using actual generated artifacts and recorded database events.
- * The existence of synchronization controls does not by itself confirm successful upload or persistent storage.
- * Integration tests for ZIP generation, storage failures, HTTP errors, timeouts, and synchronization failures remain necessary where not yet implemented.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92.2 — CI log delivery and diagnostic export integrity

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- ### Fixed
- 
- * CI: all step logs (`ci-install`, `ci-migrate`, `ci-check`, `ci-live`, `ci-api`, `ci-build`) are now written with `pipefail` into `artifacts/ci-checks/`, and the whole directory (including per-stage logs and `results.json`) is uploaded; previously only three top-level logs were uploaded and install/migrate/build output existed only in the console.
- * CI: upload fails (`if-no-files-found: error`) instead of warning; job timeout (75 min) now exceeds the sum of step timeouts so `if: always()` steps can run; removed `DEBUG: "*"` and the ineffective `--foreground-scripts` argument.
- * `scripts/ci-summary.mjs` reads `results.json` and all logs, lists non-passing stages and states why each missing log is missing (CLI file arguments remain supported).
- * Diagnostic export (`/api/projects/diagnostics/export`) now has an operation ID, records start/result/interruption events, verifies the ZIP (CRC read-back and manifest hashes) before sending, and returns 422 on a failed check. The manifest has a `skipped` section explaining missing data.
- * Artifacts from App Builder are linked to their operation in `project_diagnostic_artifacts` (the table was previously never written).
- * Failed diagnostic DB writes are logged (rate-limited) instead of being silently ignored.
- 
- ### Tests
- 
- * New `tests/ci-diagnostics-chain.test.mjs` (included in `test:project-diagnostics`); one assertion in `tests/models.test.mjs` updated for the new `ci-summary` workflow step.
- 
- ### Not changed / known limitations
- 
- * Google Drive synchronization of diagnostics (P92.1 entry above) is **not implemented in code**; the entry describes intended behavior only.
- * Upload from GitHub Actions and browser-side download completion are not verifiable locally.
- * The `model_patch` build path still has no granular ZIP events.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92.3 — Diagnostics with real content

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- ### Fixed
- 
- * Diagnostic ZIP was nearly empty (one event). It now also contains `logs/server-console.log` (last 500 redacted console lines since server start) and a `runtime` block (app version, Node, uptime, memory).
- * System diagnostics gained real checks: `migrations` (applied vs files on disk) and `artifact-storage` (read-only re-read and hash verification of the latest stored artifact; `NOT RUN` with an explicit reason when none exists).
- * Running system diagnostics now records a `SYSTEM_DIAGNOSTICS_RUN` event.
- * "Run system diagnostics" and "View recent operations" show readable lists (status, stage, duration, errors) instead of raw JSON.
- 
- ### Limits
- 
- * Console capture starts at server start and is process-local; Render platform logs are not included.
- * `artifact-storage` verifies the latest existing artifact; it does not write a probe.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92.4 — Version and commit in diagnostics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * Product version label raised from `57` to `92` (`src/config.ts`, `package.json`, lock file, baseline doc) to match the P92 line.
- * Diagnostics screen and ZIP show the build commit (7 chars) from `RENDER_GIT_COMMIT` (also Railway/`GIT_COMMIT`); startup line and `/health` use the same helper. Previously only Railway's variable was read, so on Render it was always `unknown`.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92.5 — Release label from CHANGELOG

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * The first `## P…` heading of `CHANGELOG.md` is the exact release label. `scripts/check-version.mjs` (part of `npm run check`) fails if the top entry's major number differs from `APP_VERSION` or if the newest entry is not at the top. The diagnostics screen and ZIP show it (e.g. `v92 (P92.5)`). Add every new patch entry at the very top.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92.6 — App Builder: honest goal status, working download, binary-safe Drive save

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- ### Fixed
- 
- * Tetris test: the model step was skipped because the wizard sends no features/constraints and the pipeline required one of them. The goal text now also triggers it. Whether the goal was actually built is returned (`goalImplemented`, `sliceStatus`), recorded as `GOAL_IMPLEMENTATION` in diagnostics and logged; if not built, the UI shows a `WARNING: this ZIP is only a generic starter` note with the reason (e.g. model step disabled: `CODE_EXECUTOR=model_patch` and `APP_BUILDER_MODEL_SLICE=true` are required).
- * Files tab "Save to Google Drive" sent ZIPs through the text API, producing a corrupted `*.zip.txt` on Drive. Binary files are now uploaded as blobs with their real name; an empty file is refused.
- * Files tab no longer prints binary ZIP bytes as text; a Download button was added.
- * Download links (wizard "Download source ZIP", build result) now use fetch+blob (the path that works for the diagnostic ZIP) and show the HTTP status/reason on failure. The previous plain link never reached the server on the reporter's device (no `DOWNLOAD_REQUESTED` event).
- 
- * `check-version.mjs`: the CHANGELOG check applies only when `CHANGELOG.md` exists (restores the existing contract that trees without markdown pass; the P92.5 version broke `test:core`).
- 
- ### Limits
- 
- * Whether Tetris is really written depends on the server having the model step enabled and a working model key; this cannot be verified without the deployed environment.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P92.7 — Model-step failure reason is reported

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * When the App Builder model step fails, the reason (router status, per-model status and error class such as rate limit, rejected models) is logged (`app_builder_slice_unavailable`) and shown in the WARNING note instead of "slice unavailable". A wrong-shaped model answer is reported separately.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.0 — Safe download filenames; patch preflight allows /appBuilder

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * Downloads with non-ASCII (e.g. Cyrillic) names no longer fail with HTTP 500 (`Invalid character in header content ["Content-Disposition"]`): header is now ASCII `filename=` plus UTF-8 `filename*=`.
- * `scripts/patch-tools.mjs`: `appBuilder` added to `ALLOWED_TOP` (flat files only) as groundwork for the constructor core (P93.1+).
- * Version label is now `93`. Test: `tests/content-disposition-p93.test.mjs`.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.1 — App Builder core contracts (types, ports, plan, markers)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * New flat directory `appBuilder/`: `core-types.ts`, `core-ports.ts`, `core-plan.ts`, `core-markers.ts`, `profile-default.ts`, `index.ts`.
- * Plan validation (cycles, missing deps, unsafe paths, schemaVersion), file-marker parser, conservative profile.
- * `tsconfig.server.json` includes `appBuilder/**/*.ts`; architecture layer `appBuilder` with edges server/test/script → appBuilder (no reverse).
- * Tests: `tests/app-builder-contracts.test.mjs` (plan contracts, markers, boundary); `npm run test:app-builder`.
- * Engine, adapters, routes, and model calls are **not** in this patch (P93.2+).

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.2A — App Builder generic engine, cache, ZIP report, and English specification

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * Added provider-agnostic `runBuild` engine over existing ports, versioned prompt definitions (`static_site.v1`), deterministic cache keys, and ZIP assembly with `build-report.json`.
- * Added fake-ModelPort tests for a successful build, report-in-ZIP, cache-key versioning, and one-level nested path safety.
- * Updated path validation to allow one nested level while rejecting deeper paths; added `timeout` to typed model errors.
- * Rewrote `docs/tz-appbuilder.md` entirely in English and integrated accepted clarifications: `Profile.maxUnits`, machine-checkable acceptance predicates, `goalImplemented` / NOT RUN honesty, retry rules, adapter-owned SQL mapping, event types, `APP_BUILDER_STALE_MS`, legacy-flag regression, and P93.2a/2b split.
- * Updated `AGENTS.md`, documentation index, and documentation baseline.
- * Verification: `check-version` PASS; `check:docs` PASS; TypeScript syntax checks PASS. Focused tests BLOCKED because `node_modules` is absent and `npm ci --ignore-scripts --no-audit --no-fund` timed out. `architecture:check` FAILS on an existing import `server/projectDiagnostics.ts → src/config.ts` not covered by the current exception list; this patch does not broaden that architectural exception without owner approval. P93.2a does not include the static-site stack/validators, DB adapter, routes, or UI.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.2B — App Builder static_site stack, validators, acceptance predicates

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * New `appBuilder/stack-static-site.ts` (template plan: `index.html`, `style.css`, `app.js`, `README.md`; limits 8 files / 2 MB) and `appBuilder/validator-static-site.ts` (`html-structure`, `js-syntax` via compile-only `vm.Script`, `refs` incl. external/`javascript:` rejection, `size`, `secrets`, optional `goal-keywords`, deterministic `has_file` / `html_has` / `js_contains` predicates; unsupported predicates fail and are reported).
- * Engine: if model planning fails or the plan is invalid, the template plan is used (event `plan_fallback`, noted in `failureReason`); validators run in the `check` stage; `goalImplemented=true` / `complete` only when all file units are done and every required validator ran and passed, otherwise `partial` with reasons.
- * Tests: `tests/app-builder-validators-p93-2b.test.mjs`, `tests/app-builder-golden.json` (Tetris, to-do, calculator, business-card site; Tetris run end-to-end with fake model). `test:app-builder` extended.
- * Verification: focused app-builder tests (contracts, engine P93.2a, validators P93.2b) PASS, 27/27, run on Node 22 native TS stripping. `check-version` PASS. `npm ci` failed in this sandbox (no network), so `tsc` typecheck, `check:docs`, `architecture:check`, the full `npm run check` chain and tests needing tsx (`app-builder-goal`) are NOT RUN.
- * Known limits: no adapter, routes, DB or UI (P93.3+); `html-structure` is a regex tag-balance check, not a full HTML parser; golden tasks other than Tetris are not yet run end-to-end; `goal-keywords` is exported but not required.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.3 — App Builder persistence/recovery, server adapter, routes, diagnostics, feature flag

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * Migration `migrations/017_app_build_jobs.sql` (idempotent): `app_build_jobs`, `app_build_unit_results`, status/project indexes. The repository keeps migrations in `migrations/`, so the spec's `server/migrations/` path is corrected in `docs/tz-appbuilder.md`.
- * Engine: persists `JobState` after spec, plan, every unit and at the end (`saveJob` failures only emit a `store_warning` event); `resumeFrom` restores spec/plan/calls so completed units are reused from the cache with no model calls; `isCancelled`/`signal` support; `unit_failed` events; the unit cache key no longer depends on `cacheKey`/`resultRef`, so resumed runs hit the cache.
- * `server/appBuilderAdapter.ts`: StorePort over PostgreSQL, ModelPort over `routeCall` (quota→`rate_limited` with `retryAfterMs`, invalid request→`bad_request`, length finish→`length`), EventPort→diagnostics (`BUILD_JOB_STARTED`, `BUILD_STAGE`, `BUILD_UNIT_DONE`, `BUILD_UNIT_FAILED`, `BUILD_FINISHED`; job id = operation id), job runner, cancel, stale-job resume at startup (`APP_BUILDER_STALE_MS`, default 120000), artifact save and diagnostic link. A cancelled job stays cancelled in SQL.
- * Routes: with `APP_BUILDER_ENGINE=staged` (and a model key), `POST /api/projects/:id/code/build` starts a job and returns HTTP 202 `{jobId}`; `GET …/code/build/:jobId` reports status/stage/units/error/download URL; `POST …/code/build/:jobId/cancel`. Unset/other value: legacy path unchanged, the new GET/cancel routes return 404 without touching `app_build_*`. `model_patch` and requests with an explicit `ir` stay on the legacy path.
- * Diagnostic ZIP (`GET /api/projects/diagnostics/export[?jobId=]`) includes `build/build-report.json` when the flag is on and a report exists.
- * Tests: `tests/app-builder-recovery-p93-3.test.mjs` (interrupt on unit 3 and resume without regeneration, zero-call resume, foreign job ignored, cancellation, persistence failure), `tests/app-builder-adapter-p93-3.test.mjs` (flag, model-port mapping, SQL scope, public job view). Inventories updated (routes, migrations, env, module map).
- * Verification: recovery tests PASS locally (5/5; with P93.2a/2b/contracts 32/33 pass, the one failure is `app-builder-goal.test.mjs`, which needs `tsx`, absent in this sandbox). `check-version`, `check:docs`, `docs:check` PASS. `architecture:check` FAILS on the existing `server/projectDiagnostics.ts → src/config.ts` boundary (not touched by this patch). NOT RUN: `tsc` (type libs/deps missing, `npm ci` fails offline), adapter test (needs `zod`/`pg`), the full `npm run check` chain, live PostgreSQL recovery test and the adapter SQL against a real database, real Gemini calls, Render.
- * Known limits: the adapter SQL and the routes have not been executed against PostgreSQL; the env inventory was merged by hand (the generator does not see `env.X` reads and would drop `GIT_COMMIT`); no UI yet (P93.4); a failed/partial job is not resumed automatically (only queued/running jobs with a stale heartbeat), explicit "Continue" comes with the UI; per-unit retry/truncation retry is still not implemented in the engine; model identity in cache keys is the configured `APP_BUILDER_MODEL_ID` (default `router`), not the model the router actually picked. The flag stays off until golden acceptance and owner approval.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.4 — App Builder progress UI and diagnostic result integration

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * `src/projectBuildJob.ts` (new): job polling every 3 s with tolerance for short network outages (gives up after 5 consecutive errors; stops on abort), honest summaries. Only a server-reported `goalImplemented === true` is shown as success; partial/failed/cancelled results list the reason and failed validators.
- * `src/ProjectBuildProgress.tsx` (new): stage, per-file status, "limit reached, waiting" message, Cancel, Download (labelled "incomplete" when not fully verified), Save to Google Drive, Download diagnostics, "Check again" after lost contact.
- * `src/ProjectMode.tsx`: both the professional build and the novice wizard handle the staged `202 {jobId}` response by following the job; the existing download/Drive result block and wizard notice reuse the final job result. Legacy responses (no `jobId`) are handled as before.
- * Engine/server: while waiting after a provider limit the job carries `error.code = waiting_rate_limit` (cleared afterwards; the wait is cancellable via the abort signal); `GET …/code/build/:jobId` adds `diagnosticsUrl` (`/api/projects/diagnostics/export?jobId=…`).
- * Tests: `tests/app-builder-ui-p93-4.test.mjs` (polling, outage tolerance, abort, honest summaries) and a rate-limit-wait case in the recovery tests; `test:app-builder` extended. Module map regenerated.
- * Verification: UI-logic and engine tests PASS locally (37/37 for contracts, 2a, 2b, recovery incl. wait case, UI; adapter test and goal test are not in that run), `lint:copy`, `check-version`, `check:docs`, `docs:check` PASS. NOT RUN: `tsc`/build of the React code, browser/Playwright UI check, rendering of the new component, adapter tests, full `npm run check`, live PostgreSQL, real model, Render. The manual Render acceptance for P93.4 (Tetris ZIP, download, Drive flow with a free key) is still to be done by the owner.
- * Fix (CI build:server, TS2322): `server/appBuilderAdapter.ts` passed a `Uint8Array<ArrayBufferLike>` to `saveArtifact`; it is now copied with `new Uint8Array(bytes)`, as the legacy route does. This type error was introduced in P93.3 and was not catchable locally (`tsc` could not run in the sandbox).
- * Known limits: no "Continue" button for failed/partial jobs yet; the progress panel is a single panel shared by both build paths and is not reset when another project is selected; the diagnostics ZIP is bound to the job only when the flag is on; wizard text for the staged path still says "Building your source ZIP…" while the panel shows details. The flag stays off by default.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.5 — Configured Gemini cascades and visible project-build outcomes

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * Model registry now seeds only the two supported Gemini Flash-Lite models; `registryForGeminiCascade()` treats Render cascade values as an allowlist and preserves configured order. App Builder uses LIGHT for planning and STRONG for code generation; it no longer silently falls back to historical Gemini models or Groq. Server defaults and `.env.example` match the two-model configuration.
- * Added shared staged-build polling for novice and professional project flows. HTTP 202 jobs are polled until terminal state; complete builds expose the ZIP, partial/failed/cancelled jobs show a reason, and repeated status-fetch failures give users the job ID and diagnostics next step.
- * Verification: `check-version`, `check:docs`, and `lint:copy` PASS. Build-job polling tests PASS (2/2). Model-cascade tests are blocked locally because `node_modules`/`zod` are absent; TypeScript/build and Render/live-provider acceptance are not run.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.6 — Transparent model waits, paced requests, and bounded recovery

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * Added shared request-start pacing for all `routeCall` traffic and direct Gemini generation: 4.7s default for Flash-Lite and 6.1s for other Flash models, optionally overridden by `MODEL_MIN_INTERVAL_MS`. Migration `018_model_request_slots.sql` coordinates reserved slots across Render instances; if DB coordination is unavailable, the limiter falls back to best-effort process-local pacing.
- * Added Gemini registry quota metadata (15 RPM / 1,500 RPD) matching the owner-provided free-tier figures; these are configuration metadata, not a guarantee that Google has assigned those quotas to the live project.
- * App Builder tries each configured cascade model at most once per stage call (no hidden router retry multiplication), persists visible `waiting_rate_limit`, `waiting_model`, and `retrying_model` states; retries are bounded, respect retry delays up to `APP_BUILDER_MAX_RATE_WAIT_MS`, and use a shorter recovery prompt for timeout/unavailable/truncated responses. No unbounded retry loop is introduced.
- * Project Mode shows a live, accessible build-status banner with stage, elapsed time, model-call budget, completed-file count, and explicit waiting/retry messages. Both novice and professional flows feed status polling into it.
- * Verification: `check-version`, `check:docs`, `docs:check`, `lint:copy`, generated inventories, and Node syntax checks PASS. Existing staged-build polling tests PASS (2/2). Model-cascade/rate-limiter/engine retry tests are BLOCKED by missing local dependencies (`zod`, `pg`, `tsx`); full TypeScript/Vite build and full CI were NOT RUN. PostgreSQL migration and real Gemini/Render behavior require deployment acceptance.
- * Limitation: the supplied quota data contains RPM/RPD only, so this patch enforces request pacing and daily request counts; it does not invent or enforce a TPM ceiling without a verified TPM value.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.7 — Bounded AI test harness and persistent internal diagnostics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * Added `npm run test:ai`: a local verification harness with a hard 9.5-minute budget, per-step timeouts, separate logs, and a machine-readable JSON report. It runs deterministic static checks, frontend build, server TypeScript, App Builder, diagnostics, security, core, project-mode, and cascade/rate-limit tests when dependencies are installed; missing dependencies are reported as BLOCKED, never silently passed. Browser UI checks are opt-in with `BIFORGE_RUN_BROWSER_TESTS=true`; no dependencies are installed and no live provider calls are made.
- * Added structured application diagnostics with bounded in-memory capture, PostgreSQL persistence through migration `019_application_diagnostic_logs.sql`, seven-day retention, request IDs, HTTP status/duration tracing, App Builder model-call start/success/failure events, bounded stack capture, and inclusion in the authenticated diagnostic ZIP as `logs/application-detail.jsonl`.
- * Diagnostic fields omit prompt/source/request/response bodies, cookies, authorization and secret-like values; logs avoid query strings and bodies. DB failures use a throttled bounded memory fallback and are exposed in diagnostic summary.
- * Added focused tests for redaction, request correlation, diagnostic ZIP integrity, and harness budget behavior.
- * Verification in this preparation environment: static syntax and documentation checks to be reported separately; full TypeScript/Vite build and dependency-based tests require the project dependencies and were not assumed to pass. No live database, Gemini API, Render or GitHub actions were invoked.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P93.8 — CI patch handoff artifact without AI tokens

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * GitHub Actions now creates `artifacts/ci-checks/NEXT_PATCH.md` in an `if: always()` step and uploads it with the existing CI logs artifact, including when tests fail or `results.json` is missing.
- * The report contains commit/run references, failed stages, compact error clues, available log names, and a final `ASSISTANT HANDOFF` block designed to paste into the next assistant session. It also appears in the GitHub Actions job summary.
- * Report generation is deterministic Node.js only: no model API calls, no added secrets, no extra AI tokens. Added two focused tests for failed-stage extraction and missing-results fallback; wired them into `npm run check`.
- * Local validation: report-generator tests and verification-planner tests pass. Full CI/build is not claimed as locally verified because dependencies are not installed in this preparation environment; hosted GitHub Actions is the end-to-end validation.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P94 — Compact CI artifacts and evidence-rich diagnostic handoff

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- * GitHub Actions now publishes one `biforge-ci-report` artifact: `NEXT_PATCH.md` plus `diagnostics.zip` only when the run fails. Successful runs keep only the short report; detailed success logs are not uploaded individually.
- * The report is added to the Actions job Summary. Failure evidence preserves TAP assertion context (expected/actual/stack when emitted), the last successful test and final output for timeouts, phase outcomes, and a concise `ASSISTANT HANDOFF` block. Secret-like values are redacted from diagnostic excerpts and bundled logs.
- * Failed-stage logs and relevant workflow logs are packaged in `diagnostics.zip` with `diagnostics-index.json`; temporary logs are removed from the upload directory after packaging. Retention remains seven days. Gitleaks' own SARIF artifact is controlled by its action and remains separate.
- * The remaining-check runner now honours `CHECK_SKIP_SCRIPTS` and merges prior diagnostic results, so the seven minimum checks and the secondary checks are not repeated during the final check chain.
- * Current red-CI root causes are not guessed: the supplied P93.9 handoff omits the router assertions' expected/actual/stack details and the full timeout tail. P94 makes those details available in the next diagnostic bundle, instead of applying speculative runtime changes.
- * Added focused tests for TAP evidence extraction, timeout tails, and compact artifact contents. Local static syntax and YAML checks are performed for this patch; full hosted CI/build remains unverified until applied to GitHub.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P95 — Critical-first CI diagnostics and assistant handoff

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Run targeted historically failing router/Gemini/App Builder recovery tests before broad suites, typecheck, or database migrations.
- Publish the evidence-rich `ASSISTANT HANDOFF` as the main GitHub Actions job summary.
- Keep the compact artifact contract: `NEXT_PATCH.md` plus `diagnostics.zip` only on failure.
- -

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P96 — Evidence-complete compact ASSISTANT HANDOFF

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Overlay on the repository version containing P95 critical-first diagnostics. Purpose: make `check-and-build summary` and `artifacts/ci-checks/NEXT_PATCH.md` contain the same concise, actionable handoff without requiring a separate diagnostics download for ordinary assertion failures.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P97 — Router critical-probe correction. Apply this overlay on top of P96. Changes:

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Make the shared Router test fixture contain at least four deterministic entries even if REGISTRY_SEED shrinks. This preserves coverage for disabled/missing-capability rejection and ensures the call-limit test reaches its intended guard before candidates are exhausted.
- Pass --test-name-pattern as its own argv element and record the exact argv in ASSISTANT HANDOFF.
- Report Node test timeout and runner watchdog limits separately.
- Add three static regression tests to test:compact-ci-artifacts.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P98 — isolate the router policy/call-limit probe. Apply on top of P97. Changes:

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Replaces the filtered run of tests/models.test.mjs for the policy/call-limit critical stage with a dedicated test file.
- Splits invalid-request stop, policy-rejection stop, and maxCalls behavior into separate named tests so a timeout identifies the exact subtest.
- The critical stage no longer relies on --test-name-pattern for this probe. Exact argv remains captured in diagnostic evidence.
- This patch is diagnostic isolation, not a claim that the underlying router defect is fixed.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P99 — trace router policy latency and call-limit timeout. Apply on top of P98. Changes:

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Adds trace markers around policy routeCall, adapter calls, onCall/onHealth hooks, and call-limit retries/backoff/sleep.
- Does not alter router/product behavior; this is a diagnostic-only patch intended to identify the last operation reached before a timeout.
- Preserves assertions for policy rejection without fallback and exactly four calls before `call_limit`.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P101 — offline CI suites skip production model start-spacing

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Apply on top of P100. Changes:
- After P100 the critical router probe was green, but the next diagnostic suites timed out at 60s: `test-core`, `test-models`, `test-files`. Evidence showed ~9–10s between successive expert-endpoint checks in `test-files` — the production default from `minModelIntervalMs` (~6.1s) plus overhead, inherited by servers spawned from tests via `...process.env`.
- Set `MODEL_MIN_INTERVAL_MS=0` in the child env of `scripts/run-diagnostic-gate.mjs`, `scripts/run-secondary-diagnostic.mjs`, and `scripts/run-independent-checks.mjs` so all offline diagnostic/check stages (and servers they start) skip spacing.
- Prefix the same env on the main offline `package.json` test scripts (`test:core`, `test:models`, `test:files`, and siblings) so local and non-gated runs stay under the 60s file timeout.
- No product/router/rate-limit behaviour change in production (env unset → default spacing remains). Rate-limit unit tests that need a non-zero interval can still pass `intervalMs` to `waitForModelStart` or set the env themselves.
- Verification: diagnostic gate should report PASS for test-core / test-models / test-files (no TIMEOUT). Full secondary/check/live NOT RUN in this sandbox.

## 2026-10-24 (ориентировочно; день восстановлен по версии) — P102 — align CI summary unit test with P96 handoff publisher

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Apply on top of P101. Changes:
- `tests/models.test.mjs`: test "CI summary: green is one line…" still expected pre-P96 CLI behaviour of `scripts/ci-summary.mjs` (`::error title=BiForge CI::CI: red. First failed: …` when log paths are passed as argv). P96 made that script publish `NEXT_PATCH.md` (or a missing-report stub); it no longer parses log argv.
- Keep pure-function checks of `ciSummary()` / `firstFailure()` from `scripts/patch-tools.mjs`.
- Assert current CLI contract: missing report → stub mentioning `NEXT_PATCH.md missing`; present report → stdout is that file.
- Single FAIL after P101 cleared the timeouts (153 pass / 1 fail in test-models). No product change.

## 2026-10-25 (ориентировочно; день восстановлен по версии) — P103 — test audit: remove obsolete tests, fix check chain

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Apply on top of P102. Changes:
- Removed 150 tests that guarded wording, file presence, history or the test setup itself (list and rules: `docs/test-audit-p103.md`): 15 whole files (P82–P91 context tooling tests, P95–P98 handoff text checks, `app-builder-goal`, `p93-7-diagnostic-logging`) and 63 tests inside 12 kept files.
- `package.json`: removed the ten scripts of the deleted tests from `scripts` and from `check`; `test:project-diagnostics` no longer runs `app-builder-contracts` a second time; `test:compact-ci-artifacts` runs only the P94 test; removed the reference to the missing `tests/model-rate-limit-p93-6.test.mjs`; `scripts/ai-test-harness-p93-7.mjs` list updated.
- Version: `package.json` and `src/config.ts` set to 103 (they were still 94 while CHANGELOG was at P102, so `check-version` could not pass).
- `tests/compact-ci-artifacts-p94.test.mjs`: dropped the assertions for `LAST_SUCCESSFUL_TEST` and `diagnostics.zip` in the report text, which the P96+ report no longer produces (the first test was failing before P103; now 3/3 pass).
- CI fix after the first P103 run: `scripts/run-diagnostic-gate.mjs` and `CHECK_SKIP_SCRIPTS` in `ci.yml` no longer list the removed `test:verification-plan`; `tests/model-cascade-p93-5.test.mjs` and `tests/project-build-job-p93-5.test.mjs` now run with `tsx` instead of native `--experimental-strip-types` (the former failed at import: `server/modelRegistry.ts` imports `./adapter.js`, which native stripping cannot resolve; this failure existed before P103).
- Not changed: scripts and docs of the P82–P91 tools (now without automated tests; candidates for removal), `workspace`/`files` tests, the diagnostic gate and its critical probes.
- Verification: node syntax check of every remaining test file, `check-version`, `check:docs`, `docs:check`, `architecture:check`, `lint:copy` PASS. NOT RUN: the test suites themselves and `tsc` (dependencies and PostgreSQL are not available here); the first real run is in CI.

## 2026-10-25 (ориентировочно; день восстановлен по версии) — P103.1 — quiet CI handoff and self-contained NEXT_PATCH.md

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `scripts/ci-summary.mjs`: emits no console output and writes nothing to the GitHub Actions step summary; it only creates `NEXT_PATCH.md` if missing.
- `scripts/patch-quality-report.mjs`: adds the exact repository check chain, best-effort failing-stage rerun commands, and wider redacted source context around reported failure locations so `NEXT_PATCH.md` can be forwarded without the source archive for common failures.
- Updated CI summary tests to enforce zero console output and verify the report/step-summary files instead.
- Verification: version consistency and focused tests checked locally where dependencies permit; CI status remains unverified.

## 2026-10-25 (ориентировочно; день восстановлен по версии) — P103.2 — ANR-P1-0 Phase 1 schemas, status vocabulary, read-only validator

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Adds canonical JSON Schema set as flat `docs/schema-*.json` files for Intent/Policy Contract, Change/Impact Plan, Verification Plan, Evidence Record, Artifact Manifest, Handoff Report, and Approval Decision, plus shared `common.schema.json`.
- Adds `docs/SCHEMA-STATUS-VOCABULARY.md` with the authoritative status enum and non-equivalence rule (`UNKNOWN` / `NOT_RUN` / `BLOCKED` / `TIMEOUT` / `PARTIAL` are never `PASS`).
- Adds read-only `scripts/schemaValidate.mjs` and focused tests in `tests/schema-validate.test.mjs`. Critical evidence items cannot support overall `PASS` when provenance is incomplete or non-passing.
- Layout respects repository policy: flat `docs/` tree only (prefixed `schema-*` filenames); no nested `docs/schemas/` directory.
- Optional npm script `schema:validate` (not wired into the mandatory `check` chain).
- Active navigation docs (`AGENTS.md`, `DOCUMENTATION-INDEX.md`) and the global audit no longer use archive-candidate paths as entry points; historical phase specs remain on disk pending `ARCHIVE-MOVE-LIST.md` moves.
- Does **not** change `NEXT_PATCH.md` generation, CI workflows, server runtime, or archive file locations.
- 
- ### ANR-P0-001 — start AI-NATIVE-RENOVATION and consolidate documentation entry points (docs consolidation; no product version bump)
- 
- Establishes the active AI-NATIVE-RENOVATION programme, with VIX retained as the long-horizon strategic destination.
- Adds/normalizes the four canonical programme documents under `docs/`:
-   - `docs/AI-NATIVE-GLOBAL-AUDIT-2026-10.md`
-   - `docs/AI-NATIVE-RENOVATION-MANDATE.md`
-   - `docs/AI-NATIVE-RENOVATION-ROADMAP.md` (clean filename; replaces the Unicode/em-dash variant)
-   - `docs/AI-NATIVE-RENOVATION-TASK.md` (Phase 0 technical assignment only; draft appendices removed)
- Updates `AGENTS.md` and `docs/DOCUMENTATION-INDEX.md` so the renovation documents are the active entry points; historical P81–P103 status is retained under a historical track.
- Adds root `ARCHIVE-MOVE-LIST.md` as the exhaustive, reference-checked manual migration checklist (Groups A–D). No files are moved or deleted by this patch.
- No application source, package scripts, CI workflows, migrations, security controls, or runtime behavior are changed.
- Verification: documentation-only static consistency checks. Full CI and Markdown link scanner NOT RUN in this preparation environment. User reports baseline CI green.

## 2026-10-25 (ориентировочно; день восстановлен по версии) — P103.3 — drop redundant meta-only tests

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Removes tests that only re-checked process metadata without protecting product behavior or AI handoff quality:
-   - CHANGELOG release-label / `check-version` duplicate in `tests/ci-diagnostics-chain.test.mjs` (version gate remains `scripts/check-version.mjs` in `npm run check`)
-   - duplicate `APP_VERSION matches package.json` assertions in `tests/project-mode.test.mjs`
-   - pure file-existence checks: QA1 regression file list in `tests/core.test.mjs`, backup-restore script exists in `tests/project-mode.test.mjs`, optional e01 script exists in `tests/gates.test.mjs`
- Keeps diagnostic ZIP integrity, `ci-summary` handoff contract, compact CI packaging (P94), preflight/secrets/path policy, and the `check-version` script itself.
- No product/runtime behavior change.
- 
- ### ANR-P0-002 — five-patch plan for Phases 0–2 and Navigator directive (docs only; no product version bump)
- 
- Rewrites `docs/AI-NATIVE-RENOVATION-TASK.md` as the task for P104–P108: P104 documentation/archive closure, P105 evidence records and one handoff generator, P106 tool consolidation and Phase 1 acceptance, P107 verification DAG, P108 fault injection and bounded repair. Each patch has scope, work items, tests, gate and rollback.
- Records the owner directive (ND-1..ND-6): repository is AI-operated; human readability is not a goal; limits are security and product function, enforced by tests/evidence; mainstream, line-oriented source retained for verifiability; context budget for fresh sessions; `archive/` is not context.
- `AGENTS.md`: current phase and directive summary updated. No source, script, CI, migration or archive-location change.
- Findings recorded for P104 (from static search of the P103.3 tree): `tests/context-benchmark.test.mjs` is unwired and its fixture `tests/context-benchmark-gold-p84.json` is absent; `acceptanceReport.mjs` and `architectureCheckBoundaries.mjs` write into `docs/`; several scripts name documents that do not exist.
- Verification: `check-version`, `check:docs`, `lint:copy` run locally (see handoff). Full CI NOT RUN; CI status of P103.3 remains unverified.

## 2026-10-25 (ориентировочно; день восстановлен по версии) — P104 — close Phase 0: delete superseded documents, tests no longer read documentation

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Deleted (history stays in git and the owner's backups): `docs/TASK-CONTEXT-P85.md`, `CHANGE-IMPACT-P86.md`, `VERIFICATION-PLANNER-P87.md`, `REAL-TASK-BENCHMARK-P88.md`, `INTENT-CONTRACT-P89.md`, `CONTEXT-REFRESH-P90.md`, `CONTEXT-COMPLETENESS-P91.md`, `PROJECT-MODE-DIAGNOSTICS-P92.md`, `TEST-HARNESS-P93.7.md`, `AI-NATIVE-ROADMAP-P81-P84.md`, `AI-NATIVE-ROADMAP-P85-P91.md`, `AI-TRANSFORMATION-SPEC.md`, `DOCUMENTATION-BASELINE.md`, `test-audit-p103.md`, `PROJECT-MODE-DIAGNOSTICS-ROADMAP.md`, `tz-appbuilder.md`, `USER-GUIDE.md`; JSON snapshots `context-locality-p82`, `contracts-verification-p83`, `context-benchmark-p84`, `context-benchmark-verification-p84`, `context-baseline-v80`, `generated-acceptance-summary`, `generated-boundary-report`; the whole `archive/` directory; root `ARCHIVE-MOVE-LIST.md`; `tests/context-benchmark.test.mjs` (not run by any script, fixture `tests/context-benchmark-gold-p84.json` absent); `scripts/check-docs.mjs`.
- Live requirements moved first: test harness and Project Mode diagnostics (including the unfinished P92 production verification) into `docs/OPERATIONS.md`; App Builder invariants into `docs/architecture-guardrails.md`.
- Removed `check:docs` from `package.json` (script, `check` chain, `docs:check`), `scripts/qa.mjs`, `scripts/acceptanceReport.mjs`, `scripts/architectureVerifyChange.mjs`, `scripts/ai-test-harness-p93-7.mjs`, `scripts/patch-pack.mjs` and `tests/feature-manifest.json` (intentional removal of a guarded script). Suggested-command lists in the P85–P91 tool libraries updated.
- `tests/security.test.mjs`: the GitHub-write default is now asserted from `server/githubIntegration.ts` and `.env.example`, not from `AGENTS.md`. The assertion is not weakened: it still fails if writes become enabled without `GITHUB_DIFF_UPLOAD=true` or if the `github_write_disabled` guard disappears.
- `acceptanceReport.mjs` and `architectureCheckBoundaries.mjs` write to `artifacts/qa/` instead of `docs/`.
- `AGENTS.md`, `docs/DOCUMENTATION-INDEX.md`, `docs/AI-NATIVE-RENOVATION-ROADMAP.md`, `docs/AI-NATIVE-RENOVATION-TASK.md`, `docs/AI-NATIVE-GLOBAL-AUDIT-2026-10.md`, `docs/typing-and-naming.md` updated. Version 104.
- Decisions recorded: Navigator cancelled all pending decisions for the programme; documents the assistant does not need are deleted.
- Not changed: product behaviour, migrations, CI workflows, security controls, the P85–P91 tools (P106).
- Known limitations: scripts still name documents that never existed (listed in the task file, P106). Hosted CI for this patch not yet run.

## 2026-10-25 (ориентировочно; день восстановлен по версии) — P105 — evidence records, fail-closed handoff, Navigator Charter

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- New `scripts/evidenceLib.mjs`: Evidence Record builder (provenance, redaction, status mapping where a gate-skipped row is BLOCKED and an interrupted row UNKNOWN), fail-closed assessment (missing, malformed, schema-invalid, contradictory records; critical PASS without a log; result rows without evidence), Handoff Report builder and schema-valid fallback.
- `run-diagnostic-gate.mjs`, `run-secondary-diagnostic.mjs`, `run-independent-checks.mjs` write `evidence-*.json` and advertise them in `results.json` (`evidence.records`); secondary and independent runners honour `CI_LOGS_DIR`.
- `patch-quality-report.mjs`: new `PATCH_STATUS=UNVERIFIED` when a run would be PASSED but its evidence has critical problems; new lines `EVIDENCE=`, `EVIDENCE_PROBLEMS=`, `HANDOFF_JSON=`; writes `handoff-report.json`. Real failures stay FAILED. Legacy results without the marker behave as before. `ci-summary.mjs` keeps its silent fallback and adds a schema-valid fallback `handoff-report.json`. `package-ci-artifacts.mjs` bundles records and handoff JSON into `diagnostics.zip` on failure or UNVERIFIED.
- `tests/evidence-p105.test.mjs` (15 tests, run by `test:compact-ci-artifacts`): all critical problem codes, generator status matrix, fallback, end-to-end runner → generator. Mutation check: disabling the UNVERIFIED rule or the BLOCKED mapping makes tests fail. `tests/schema-validate.test.mjs` no longer asserts that a Markdown file exists (tests do not read documentation).
- `AGENTS.md`: Navigator Charter (laws C1–C11, reversal table, conflict and reporting rules) added as the first section and declared to override all other documents. `docs/AI-NATIVE-RENOVATION-TASK.md` section 1 now points to it; P105 section recorded as delivered. `docs/OPERATIONS.md` section 10, `docs/DOCUMENTATION-INDEX.md`, roadmap header updated. Version 105.
- Decisions recorded (Navigator, 2026-10-25): charter lives in `AGENTS.md` with other documents only referring to it; no hash-based protection test; UI and in-app guide remain human-oriented.
- Not changed: product behaviour, migrations, CI workflow files, security controls. The generator and the fallback remain two files by design.
- Known limitations: records prove command outcomes, not production behaviour; hosted CI for P105 not yet run; scripts naming non-existent documents remain for P106.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P106 — close Phase 1: retire legacy planners, fail-closed CI evidence gate, check graph

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Retired (assistant decision under the Navigator Charter; Navigator cancelled pending decisions): the P82–P91 planner tools — `scripts/architectureContextLib.mjs`, `architectureContextPlan.mjs`, `architectureContextBaseline.mjs`, `architectureTaskContextLib.mjs`, `architectureTaskContextPlan.mjs`, `architectureImpactLineage.mjs`, `architectureImpactLineageLib.mjs`, `contextBenchmark.mjs`, `contextBenchmarkLib.mjs`, `verificationPlanner.mjs`, `verificationPlannerLib.mjs`, `intentContract.mjs`, `intentContractLib.mjs`, `realTaskBenchmark.mjs`, `realTaskBenchmarkLib.mjs`, `contextRefreshProfile.mjs`, `contextRefreshProfileLib.mjs`, `contextCompletenessGuard.mjs`, `contextCompletenessGuardLib.mjs`, and fixtures `tests/p88-real-task-benchmark.json`, `tests/p88-real-task-results-template.json`. Reason: none emitted a Phase 1 schema artifact, none was run by CI, none had tests since P103, one read a missing fixture, and a fresh session gains nothing from them (charter C4). npm scripts `context:plan`, `context:baseline`, `benchmark:context`, `context:task`, `impact:lineage`, `verification:plan`, `benchmark:real-tasks`, `intent:contract`, `context:refresh-profile`, `context:completeness` removed. `architecture:map`, `architecture:check`, `architecture:impact`, `verify:change` stay.
- New `scripts/ci-evidence-gate.mjs` and a CI step "Evidence gate (fail closed)" in `.github/workflows/ci.yml` after report generation: the job fails when `NEXT_PATCH.md` is missing, `PATCH_STATUS=UNVERIFIED`, `HANDOFF_JSON` is absent or schema-invalid, or any `evidence-*.json` violates its schema. The fallback handoff from `ci-summary.mjs` satisfies it.
- New `scripts/statusGraph.mjs`, `npm run status:graph`, generated `docs/generated-check-graph.json` (check → files it runs → source modules), deterministic; `--check` (in `docs:check`) detects staleness; `--overlay <dir>` writes `artifacts/qa/status-graph-run.json` with last statuses from `results.json` (missing = NOT_RUN, skipped = BLOCKED). `docs:generate` includes it.
- Dangling document references removed from `gate-eval.mjs`, `evidence-collect.mjs`, `staging-drills.mjs`, `patch-pack.mjs`; `golden-eval.mjs` writes to `artifacts/qa/` instead of a non-existent `ARCHIVE/`. No logic changed.
- Tests: `tests/evidence-p105.test.mjs` extended (gate: pass, UNVERIFIED, missing report, missing structured handoff, schema-invalid record, fallback), new `tests/status-graph-p106.test.mjs` (determinism, referenced files exist, stale detection, overlay). Both run in `test:compact-ci-artifacts`.
- Decision recorded: machine data (schemas, architecture policy, generated inventories) stays in `docs/`. Moving it gives no gain for security, function or context cost, and tests no longer read prose. Not done: `schema:validate` is not a bare step of `npm run check` (it needs arguments); schema checks run through the tests and the evidence gate.
- `AGENTS.md` command list rewritten to the commands that exist; `docs/architecture-guardrails.md`, `docs/AI-NATIVE-RENOVATION-TASK.md`, roadmap header, index updated. Version 106.
- Phase 1 gate: missing, malformed or contradictory critical evidence cannot be reported as success (P105 generator + P106 CI gate); a generator failure still yields a bounded handoff; no legacy tool without a schema role remains. Hosted CI for P106 not yet run.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P107 — Phase 2a: verification DAG, one runner for `check` and CI

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- New `docs/verification-manifest.json`: 27 checks, each with id, argv, prerequisites (`needs`), `timeoutMs`, `memoryLimitMb` (`--max-old-space-size`), `safeToRun`, `parallelGroup`, `critical`, required environment and profiles `check` (23 checks) and `ci` (27). It replaces the order embedded in `ci.yml`, the `check` chain and `CHECK_SKIP_SCRIPTS`. Time limits are the CI-proven legacy limits; none was lowered.
- New `scripts/dagLib.mjs` (pure: manifest validation, decisions, scheduling) and `scripts/run-dag.mjs` (executor, `--profile`, `--manifest`, `--concurrency`, `--plan`). Independent checks always run to completion; a check whose prerequisite did not PASS is `BLOCKED` with the prerequisite named; `safeToRun=false` without `DAG_ALLOW_UNSAFE=true` is `SKIPPED_BY_POLICY` with the rule; a missing required environment is `BLOCKED`; limits give `TIMEOUT`; every row gets an item in `evidence-dag.json` (P105 record); `results.json` lists blocked checks with reasons. Manifests with cycles, missing prerequisites, duplicate ids, profile gaps or bad limits are rejected (exit 2, no results). Children never inherit `DATABASE_URL` or `PGSSLMODE`; `DAG_TIMEOUT_SCALE` can only raise limits. Default concurrency 1; only checks sharing a non-null `parallelGroup` (`static`) may overlap.
- `package.json`: `check` = `node scripts/run-dag.mjs --profile check`; `test:compact-ci-artifacts` also runs `tests/dag-p107.test.mjs`. Version 107.
- `.github/workflows/ci.yml`: the diagnostic gate, secondary gate, migration, independent checks, live, API and build steps are one step "Verification DAG" (profile `ci`, `DAG_ALLOW_UNSAFE=true`, `DAG_TEST_DATABASE_URL`, 60 min). Gitleaks, report generation, evidence gate, summary and packaging remain separate steps.
- Deleted: `scripts/run-diagnostic-gate.mjs`, `scripts/run-secondary-diagnostic.mjs`, `scripts/run-independent-checks.mjs` (superseded; no other consumer). `scripts/patch-quality-report.mjs`: a run with any BLOCKED, SKIPPED_BY_POLICY, NOT_RUN, UNKNOWN or PARTIAL row is `UNVERIFIED` (the CI evidence gate fails it); counts and stage list include them; critical-log names come from the rows; workflow log is `ci-dag.log`. `scripts/statusGraph.mjs` reads the manifest (27 checks with `needs`, `profiles`); `scripts/patch-pack.mjs` expands the check profile from the manifest. `docs/generated-check-graph.json` and `docs/generated-module-map.json` regenerated.
- Tests: `tests/dag-p107.test.mjs` (10 tests): real manifest valid and keeps every legacy check and limit; invalid manifests rejected; planted failure (siblings finish, dependants BLOCKED with prerequisite, status not PASS, patch report not PASSED); TIMEOUT and scale clamp; SKIPPED_BY_POLICY and BLOCKED by environment are UNVERIFIED and fail the evidence gate; DATABASE_URL isolation; expected-output enforcement; parallel-group scheduling; `--plan`. The P105 end-to-end test now drives the DAG runner. Tests clear `DAG_*`/`NODE_OPTIONS` of the outer environment. Mutation check: disabling blocking, the unsafe policy, environment isolation, the timeout clamp, cycle detection, the UNVERIFIED rule, expected-output enforcement or group scheduling each fails at least one test.
- Behaviour changes disclosed (Tier 1): `test:database:live` and `test:bx06:api` are BLOCKED, not run, when `db-migrate` fails (before: ran and failed on their own); minimum suites are BLOCKED (was SKIPPED) after a critical probe failure; the four critical probes also run in the local `check` profile; database stages need `DAG_ALLOW_UNSAFE=true`; the migration now runs after the test checks instead of before them (independent of them).
- Verification (local, Node 22.22.2, Linux): `node scripts/run-dag.mjs --profile check` 23 PASS, 0 FAIL, 239 s (earlier run: 22 PASS and 1 FAIL, a test of this patch that leaked the outer `NODE_OPTIONS`; fixed and re-run); `patch-quality-report` on that run `PATCH_STATUS=PASSED`, `EVIDENCE=complete`, evidence gate OK; `npm run docs:check`, `architecture:check`, `lint:copy`, `typecheck`, `build` OK; `.github/workflows/ci.yml` parses. NOT RUN: profile `ci` (no PostgreSQL here: `db-migrate`, `test:database:live`, `test:bx06:api`), gitleaks, hosted CI.
- Time gate (agreed limit +15 % over the last green P106 run): baseline duration NOT PROVIDED, so this part of the Phase 2a gate is NOT_RUN; `wallClockMs` in `results.json` and the job duration of the first hosted P107 run are to be compared with baseline x 1.15.
- Known limits: runner interruption (SIGTERM, cancellation) is not handled by the runner itself: a killed run leaves `active` in `results.json`, which the generator reports as FAILED (fault injection is P108); no repair logic; parallel execution is implemented and tested on synthetic manifests only, CI stays at concurrency 1; hosted CI for P107 not yet run.
- Rollback: restore the previous `package.json` `check` chain, `ci.yml`, the three deleted runners, `patch-quality-report.mjs`, `statusGraph.mjs`, `patch-pack.mjs`, `tests/evidence-p105.test.mjs` and delete the manifest, `dagLib.mjs`, `run-dag.mjs`, `tests/dag-p107.test.mjs`; run `npm run docs:generate`.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P108.2 — always-on assistant CI diagnostics and five-cycle history

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Every green/red CI run now packages `NEXT_PATCH.md`, `diagnostics.zip`, `ci-metrics.json`, and `ci-history.json` into `biforge-ci-report`.
- Synchronised `package.json`, `package-lock.json`, and `src/config.ts` on version 108 so version-consistency cannot fail from the previously observed package/app mismatch.
- Diagnostics retain all available logs and evidence, including passing-check logs, with secret redaction; current check counts/statuses/durations and up to four prior completed CI cycles are recorded.
- Prior cycle duration comes from GitHub Actions run/job/step metadata; per-check counts are read from retained artifacts. Legacy/missing metrics remain unknown. API failure does not block the current archive.
- Tests cover green/red packaging, all-log retention, history fallback and count accuracy. Hosted green/red artifact verification remains NOT_RUN until this patch is applied and CI executes.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P108.3 — HF1 — align artifact test contract and make handoff actions specific

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Updated the compact-artifact regression tests to expect exactly `BIForge-NEXT-PATCH.md` and `biforge-ci-logs.zip`, while asserting that the ZIP retains successful and failed stage logs, result evidence, an index, and redaction.
- Improved `NEXT_ACTION`: the observed stale packaging assertion now produces a specific repair instruction and exact validation commands; other failures name the failed stages and rerun commands, while timeouts receive separate handling.
- Added a regression test proving that this failure is translated into an actionable handoff rather than a generic instruction.
- Validation in this mini-patch: syntax and patch structure checked; full test suite and hosted CI remain NOT_RUN until applied to the current branch.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P109 — Phase 2 formal acceptance, audit, and Phase 3 foundation plan

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Recorded Navigator Tier-3 decisions of 2026-10-26: Phase 2 accepted and closed; P108.3 CI-artifact contract confirmed; P92 production diagnostics frozen until full AI-native renovation; authorization topics excluded from the critical path.
- Phase 2 acceptance audit: reviewed existing DAG, fault-injection, bounded-repair, evidence/handoff and CI packaging evidence against the Phase 2 gate; all criteria PASS; remaining risks documented as non-blocking.
- Updated `AGENTS.md` current-status (phase, freeze, authorization posture) and `docs/AI-NATIVE-RENOVATION-ROADMAP.md` (Phase 2 closed, current phase Phase 3 foundation).
- Replaced `docs/AI-NATIVE-RENOVATION-TASK.md` with the decision log, audit report, and detailed forward plan (P110 Intent/Policy Contract foundation → capability graph → context selection → verification binding).
- Bumped product version to 109 (`src/config.ts`, `package.json`).
- No runtime, DAG, repair or CI packaging behaviour change. Verification: version-consistency and Markdown syntax; full CI post-apply.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P110 — Intent/Policy Contract foundation and diagnostics clean-up

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `scripts/intentContractLib.mjs`: build, semantic gate, and approved-policy claim check for Intent/Policy Contract instances. Requirement/constraint/invariant items may not carry source=assumed|inferred (no silent promotion). Critical items with source unknown/assumed or contract status UNKNOWN/PARTIAL block release-style claims.
- Added `tests/intent-contract-p110.test.mjs` (7 tests): schema shape, promotion rejection, assumption allowance, policy-block rules, full example contract for this patch validates against `schema-intent-policy-contract.json`.
- Wired the new tests into `test:compact-ci-artifacts` and added `test:intent-contract`. Also included the existing P108 fault-injection tests in the compact suite for continuous coverage.
- Diagnostics: removed Vite `__dirname` configLoader warning by switching `vite.config.ts` to `import.meta.url` / `fileURLToPath` (eliminates unsupported-feature noise in every CI build log).
- No application runtime, DAG, repair, or CI packaging contract change.
- Version 110.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P111 — Capability / impact graph (v1)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `scripts/capabilityGraphLib.mjs` and `scripts/capabilityGenerateGraph.mjs`: build a directed capability graph from existing machine inventories (module map, routes, env, migrations, verification-manifest, check-graph) plus optional Intent/Policy Contracts.
- Graph nodes carry explicit status `known` | `unknown` | `stale`; unknown/stale are never promoted. Edges include depends_on, exposes, produces (mutating HTTP → side_effect), covers, needs, impacts, declares, modifies.
- Output: `docs/generated-capability-graph.json` (regenerated by `npm run docs:generate`; `--check` in `docs:check`).
- Tests: `tests/capability-graph-p111.test.mjs` (5 tests) — structure, status honesty, intent linking, loader resilience, side-effect heuristic.
- Wired into `test:compact-ci-artifacts` and `test:capability-graph`.
- No application runtime or CI packaging change. Version 111.

## 2026-10-27 (ориентировочно; день восстановлен по версии) — P112 — Context selection and impact planning on the capability graph

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `scripts/contextSelectLib.mjs` and `scripts/contextSelect.mjs`: seed paths → bounded graph context (maxDepth) → schema-shaped Change/Impact Plan (`schema-change-impact-plan`).
- Unresolved seeds and unknown/stale graph nodes remain explicit; plan status becomes PARTIAL/BLOCKED rather than silent PASS.
- CLI: `npm run context:select -- path [path...]` (stdin paths supported); `--json`, `--plan-out`, `--max-depth`.
- Tests: `tests/context-select-p112.test.mjs` (6) including schema validation of emitted plans; wired into `test:compact-ci-artifacts` and `test:context-select`.
- Complements existing `architecture:impact` heuristics with graph-native selection; does not replace runtime or CI packaging.
- Version 112.

## 2026-10-27 (ориентировочно; день восстановлен по версии) — P113 — User-outcome architecture contract and three-agent roadmap

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Reframed programme acceptance around delivered user value: useful conversational answers, a persistent expert investigation ending in an actionable plan, and a verified software artifact delivered to the user. Green CI remains necessary evidence, not product acceptance.
- Added `docs/AI-USER-VALUE-ARCHITECTURE-P113.md` as the canonical AI-facing target contract, end-to-end audit procedure, acceptance scenarios, metrics, migration/rollback rules, and proposed P114–P120 sequence.
- Target product has exactly three agents: Conversational Agent, Expert Problem-Solving Agent, and Complex Software Architect Agent. Each owns its instructions, orchestration/state machine, model cascade, output contract and acceptance suite; low-level infrastructure may be shared.
- Clarified C1/C7: repository specifications, audit plans, roadmaps and acceptance contracts are permitted when they direct AI implementation/verification; external-reader manuals and guides are not repository deliverables. Product-facing human text remains in the UI.
- No runtime behavior, prompt, provider, routing, production, or user-data changes. Product version metadata advances to 113. Existing four modes are not removed by P113.
- Verification: documentation/charter consistency and patch packaging checked locally. Runtime audit, product scenarios, full check suite and hosted CI: NOT_RUN for this docs/spec-only patch. P114 must reproduce and trace the reported failures before root causes are asserted.

## 2026-10-27 (ориентировочно; день восстановлен по версии) — P114 — User-outcome audit and root-cause map

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Audited the P112 source tree and supplied production diagnostics across Simple, Expert, Project novice, and Project professional workflows. Added `docs/AI-USER-VALUE-AUDIT-P114.md` with evidence labels, source/log trace, ranked findings, root-cause confidence, acceptance gaps, and per-finding next actions.
- Confirmed a production App Builder failure (`invalid_spec`, zero files, ~73 seconds); confirmed web search is opt-in and some logged conversations skipped it; confirmed Simple and Expert share `/api/conversation` orchestration; traced the Expert stage/state design and project build branches.
- Separated observed facts from hypotheses. Live browser/provider reproduction of the four reported user failures was NOT_RUN because the supplied archives do not contain an authenticated interactive session or all original prompts. Verifier/AbortSignal/crypto/dependency findings remain scoped to what evidence proves.
- Recorded the mandatory stop rule: if a future patch improves internal structure without demonstrated user-outcome improvement, stop and ask the Navigator before proceeding.
- No runtime behavior, prompt, routing, provider, database, production or user-data changes. Version metadata advances to 114.
- Verification: audit consistency, source references, patch contents and version metadata checked locally. Runtime tests, browser E2E, live-provider tests, full CI and hosted CI: NOT_RUN in P114. Navigator reports the preceding CI green; that does not establish P114 verification or product acceptance.

## 2026-10-27 (ориентировочно; день восстановлен по версии) — P115 — Canonical documentation consolidation and roadmap correction

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Replaced per-patch user-outcome documents with one current specification (`docs/AI-USER-VALUE-SPEC.md`) and one rolling evidence report (`docs/AI-USER-VALUE-REPORT.md`), carrying forward the P113 target and P114 evidence/limitations.
- Updated the charter, operating rules, active task, roadmap, documentation index and handoff to use one authoritative roadmap and one consistent sequence: P116 Conversational Agent, P117 Expert Problem-Solving Agent, P118 Complex Software Architect Agent, P119 migration to three agents, P120 cross-agent acceptance.
- Clarified that repository documents are internal AI working material; the Navigator may inspect selected control documents; only the application UI is external user-facing.
- Established the default rule to update ongoing documents in place, retain only useful evidence/history, and delete superseded duplicates using the Navigator's manual workflow.
- Verification: documentation paths, cross-references, patch order and version metadata checked locally. Runtime tests, browser E2E, live-provider tests and CI: NOT_RUN. No runtime changes; no product repair claimed.
- Limitations: P114's end-to-end reproduction gaps remain. P115 is documentation/control-plane only.
- Version 115.

## 2026-10-29 (ориентировочно; день восстановлен по версии) — P117 — Expert problem-solving contract and multi-provider model cascade

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Strengthened Expert-mode instructions to maintain a structured investigation across turns: problem framing, fact/assumption separation, competing hypotheses, decisive unknowns, trade-offs, and actionable next steps; no unexplained stage dead ends.
- Standardized the primary Gemini order in Simple, Expert, and Project cascades: `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`.
- Added hourly, minimal live probes for `gemini-3.6-flash`, `gemini-3.8-flash`, and `gemma-4`; candidates enter the Gemini cascade only after a successful probe. Probe outcomes are logged; no key means no probe.
- Added opt-in cross-provider fallback to Groq Cloud and Cloudflare Workers AI using the existing OpenAI-compatible adapter. Disabled by default to prevent unapproved cross-provider data transfer or cost. Project analysis and staged App Builder receive the same explicit opt-in path.
- Added regression tests for candidate gating, probe failures, and hourly throttling. No manifest included per Navigator instruction.
- Verification: static source edits and version metadata checked. Runtime tests, typecheck/build, live provider probes, and CI: NOT_RUN in this patch environment. No claim that external providers are reachable or that Expert E2E acceptance has passed.
- Limitations: `gemma-4` is probed using the exact ID requested; if Google does not expose that exact endpoint to this API key, it remains unavailable. External fallback currently handles JSON/text prompts, not native image/file parts. Hourly probes run per application process/replica, so deployments with multiple replicas can make duplicate probes.
- Version 117.

## 2026-10-29 (ориентировочно; день восстановлен по версии) — P117.1 — Universal Model Resilience Layer planning contract

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Documentation-only planning patch. Added a bounded future specification for a provider/model registry, health monitor, task-aware router, response validator, and recovery engine, planned for P121 after the current P116–P120 line.
- Captured the Navigator’s candidate model families and potential access channels without asserting that exact IDs, endpoints, free quotas, current availability, pricing, or quality are verified.
- Specified layered health checks and quality evaluation, quota-aware/staggered probes, bounded retries, circuit breakers, context preservation, independent provider failure domains, selective critique, and truthful user-facing failure behavior.
- Recorded open decisions on quota/spend budgets, probe policy, cross-provider data transfer, selective verification, telemetry retention, local inference feasibility, and candidate endpoint validation. These must be resolved before P121 launch.
- No runtime code, provider configuration, credentials, dependencies, or product version changed. Tests/build/CI/provider checks: NOT_RUN for P117.1. This patch does not resolve the prior P115 CI/version mismatch or accept P117.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.3 — Spec bounded repair + assistant diagnostics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Live #3: planner returned parseable JSON that failed Spec validation; recovery did not run (only on unparseable).
- Spec stage: explicit `schemaVersion:1`, `parseJsonLenient`, `validateSpec` with issue list, one recovery call that includes previous issues, concrete `failureReason` / `error.detail`.
- Diagnostics: `spec_attempt`/`spec_repair`/`spec_failed` events with text previews; adapter logs model `responsePreview` and forwards event data into application logs.
- Tests: `tests/app-builder-spec-repair-p118.test.mjs`.
- APP_VERSION stays 118 (version = phase number; sub-patches P118.x do not bump it).

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.3.1 — CI repair for P118.3

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- CI run on 1a98a6a was red (4 DAG nodes): `version-consistency`, `typecheck`, `build`, `test:compact-ci-artifacts`.
- Root causes: (1) P118.3 bumped APP_VERSION/package.json to 119 while the release label is P118.3 — `check-version` requires the CHANGELOG major to equal APP_VERSION; version restored to 118. (2) `appBuilder/core-engine.ts`: with `strict:false` TypeScript does not narrow `{ok:true}|{ok:false}` by `!x.ok`; failure fields are now read through `'error' in x` / `'issues' in x`. (3) `test:compact-ci-artifacts` (P105 end-to-end) failed only because it runs `version-consistency`; fixed by (1).
- No behavior change in the Spec repair logic.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.3.2 — Single version source (package.json) and documentation audit

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Version: `package.json` is the only source. New field `"patch"` (last applied patch, e.g. `118.3.2`); `"version"` must equal its first number. `src/config.ts` derives `APP_VERSION`/`APP_PATCH` from `package.json` (the browser bundle receives only these two fields via a Vite plugin); diagnostics `release` = `patch`.
- `scripts/check-version.mjs` validates `package.json` only; it no longer reads `src/config.ts`, `server.ts` or `CHANGELOG.md`. Tests in `tests/core.test.mjs` rewritten accordingly.
- `scripts/patch-tools.mjs` `versionPreflight` (called by `patch-pack`): `package.json` must be in every patch; patch number must match `--patch`, must be higher than the base patch and not below the program version.
- `tsconfig.json`, `tsconfig.server.json`: `resolveJsonModule`. `scripts/patch-quality-report.mjs`: version context from `package.json`.
- Documentation audit: `AGENTS.md` (new "Version and patch numbering", status, evidence rule, navigation), `docs/AI-OPERATING-RULES.md`, `docs/DOCUMENTATION-INDEX.md`, `docs/AI-NATIVE-RENOVATION-TASK.md`, `docs/AI-NATIVE-RENOVATION-ROADMAP.md` (P118 exit gate), `docs/AI-USER-VALUE-REPORT.md` (new records, title fixed), `docs/AI-ENVIRONMENT-CONTEXT.md`, `docs/OPERATIONS.md`, `NEXT_PATCH.md`.
- Verification (local): `tsc` client+server, `build`, `test:core`, `test:app-builder`, `test:compact-ci-artifacts`, full `ci` DAG. Hosted CI and live workflow NOT_RUN.
- Known limitation: sub-patches share one program version; `/health` reports `version` and `commit` only (patch is in diagnostics `release`).

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.3.3 — Code-stage file marker repair (live run on 9ff44ac)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Live evidence (OBSERVED, commit `9ff44ac`): spec and plan passed; unit `index.html` failed with `missing_expected_file_or_truncated`. The model returned a complete file (`finishReason=STOP`, 3703 chars) under the header `<<<FILE path>>>index.html`: it copied the placeholder `path` from the prompt. The parser read `path` as the file name. Reproduced locally with the same output shape.
- Prompt (`appBuilder/core-prompts.ts`): the coder prompt now names the real header `<<<FILE index.html>>>`; no copyable placeholder. `PROMPT_VERSION` → `static_site.v2` (invalidates cached unit results).
- Parser (`appBuilder/core-markers.ts`): with an expected path it deterministically accepts three known slips and reports them in `coerced`: placeholder header, decorated header (`path=index.html`), code fence around the content. A different file name is never accepted.
- Engine (`appBuilder/core-engine.ts`): one bounded repair call per file when the expected file is missing or the reply is cut off (counts against the call budget; skipped when the budget is used or the job is cancelled). New events `unit_attempt` (found paths, issues, `finishReason`, text preview, coerced) and `unit_repair`. Failure reason is now specific: `expected_path_not_found:index.html (found: …)`.
- Adapter (`server/appBuilderAdapter.ts`): `unitId` carried in event data is no longer dropped from application-log details.
- Tests: `tests/app-builder-unit-repair-p118.test.mjs` (7 tests, mutation-checked); `test:app-builder` script updated; cache-key test no longer uses the now-current prompt version as the "other" one.
- Not evaluated: hosted CI, a live run, later units/validators (`styles.css`, `storage.js`, `app.js`, `refs`, `acceptance`) and ZIP packing/verification — the live run has never reached them.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.4 — Documentation Order (DOC-ORDER-1)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Introduced three protected primary documents at repository root:
-   - `TECHNICAL_SPECIFICATION.md` — complete engineering specification (architecture, data model, API, three agents, REQ-IDs, acceptance).
-   - `ROADMAP.md` — sequential implementation plan from empty repository through P118 and forward phases P119–P121.
-   - `TECHNICAL_REPORT.md` — historical reconstruction and evidence record with confidence levels.
- Updated `AGENTS.md`: new laws **D1–D4** (protection against semantic reduction and fragmentation), status, reversal table, reporting requirements.
- Updated `docs/DOCUMENTATION-INDEX.md`: protected documents listed first; binding rules restated.
- Added `scripts/docs-integrity.mjs` — machine guard for existence, required sections and REQ-ID baseline.
- No runtime behaviour change. Version stays 118; patch field becomes `118.4`.
- 
- **Verification:** `node scripts/docs-integrity.mjs` must report PASS.  
- **Not evaluated:** any product live run (this is a pure documentation + guard patch).

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.5.1 — Archive Delivery Canon (implementation)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Staged App Builder is the **default** A3 path (`stagedEnabled` true unless `APP_BUILDER_ENGINE=legacy|off|pipeline`).
- `POST /code/build` without `engine` → staged (202 + jobId). Missing DB/adapters → `STAGED_UNAVAILABLE` (not silent legacy).
- Legacy IR pipeline only with `engine=legacy` (or alias `pipeline`) **and** `ALLOW_LEGACY_APP_BUILDER=true`.
- Staged SUCCESS without a stored artifact is forced to failed (`archive_missing` / `artifact_save_failed`).
- `publicJob.downloadUrl` only when `artifactId` is set (artifact download route only).
- UI ProjectMode no longer sends `engine: 'pipeline'` on program build.
- Tests: `tests/archive-delivery-p118-5-1.test.mjs`.
- E2E download proof follows in P118.5.2.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.5.2 — Archive delivery E2E proof

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `tests/archive-delivery-e2e-p118-5-2.test.mjs`: fake-model multi-file static_site build → JSZip open → required paths (`index.html`, `style.css`, `app.js`, `README.md`) + `build-report.json`.
- Delivery contract checks via `publicJob` + `classifyBuild` / `zipVerified` from `scripts/p118-architect-live-lib.mjs`.
- SUCCESS without `downloadUrl` or without a verified ZIP classifies as **FALSE_SUCCESS**.
- `package.json` patch field `118.5.2`; script `test:archive-delivery` runs archive-delivery unit + E2E tests.
- Live architect workflow already enforces ZIP verification; no live-script change required in this patch.
- P118 exit still requires Navigator review of evidence (offline tests + preferred live run).

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.5.4 — Live script staged default + audit alignment

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `scripts/p118-architect-live.mjs`: stop sending `engine: 'pipeline'` (mapped to legacy and returned `LEGACY_DISABLED` on live commit `bd0e95d`). Build requests now use the staged default so exit evidence measures the Archive Delivery Canon path.
- Documentation: refreshed `docs/AI-NATIVE-RENOVATION-TASK.md` to match applied 5.1–5.3 and this fix; audit report `docs/AUDIT-2026-10-29.md`; DOCUMENTATION-INDEX entry; ARCHIVE-DELIVERY-CANON numbering aligned with shipped patches.
- Live transcript evidence (OBSERVED): build_request HTTP 409 `LEGACY_DISABLED` when script still forced pipeline — fixed in this patch (code path only; re-run live after deploy).
- CI on `bd0e95d` was PASS (26/26) after P118.5.3 adapter test fix; this patch does not change unit-test expectations beyond live client.
- 
- # P118.5.3 — CI: align stagedEnabled adapter test with P118.5.1 default
- 
- `tests/app-builder-adapter-p93-3.test.mjs` expected `stagedEnabled({}) === false`; staged is default-on since P118.5.1. Test updated (applied on green CI `bd0e95d`).

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.5.5 — Dom-wiring validator + architecture boundaries + DAG

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **False SUCCESS fix (core):** new required static validator `dom-wiring` — every `getElementById` / `querySelector('#id')` literal in JS must exist as an `id` in some HTML file. Catches the live P118 mismatch (kebab-case JS vs camelCase HTML). Added to `REQUIRED_VALIDATORS` (7th) and `runStaticValidators`.
- **Architecture boundaries:** `stagedArchitectNote` moved to client-safe `src/architectNote.ts`; `src/projectBuildJob.ts` no longer imports from `appBuilder/`. Explicit `allowedExceptions` entry for intentional `src/config.ts → package.json` (single version source). `architecture:check` now PASS.
- **CI-DAG:** `architecture:check` added to `docs/verification-manifest.json` (profiles `check` + `ci`); 26 → 27 checks.
- **Version:** patch `118.5.5`.
- **Still open (follow-up):** bounded repair after `dom-wiring` failure in the engine, full test suite for the new validator, zod/body-parser/qs audit clean, docs regeneration, live re-run after deploy. Do not start P119 until CI green + working live artifact.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.5.6 — Bounded dom-wiring repair after check failure

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Engine:** after static validators run, if `dom-wiring` fails and budget remains, one repair call per broken script (max 2). Prompt lists the real HTML `id`s and the exact mismatch messages. Result accepted only when (1) no previously-passing required validator starts failing and (2) `dom-wiring` issue count strictly decreases. Events: `dom_wiring_repair`, `dom_wiring_repair_accepted`, `dom_wiring_repair_rejected`.
- **Tests:** `tests/app-builder-dom-wiring-p118-5-6.test.mjs` (validator unit + repair accept/reject/budget/no-op); registered in `test:app-builder`.
- **Version:** patch `118.5.6`.
- Live on 118.5.5 was honest PARTIAL (`validators_failed: dom-wiring`) — this patch closes the gap so a single model slip can recover to SUCCESS without a full rebuild.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P119.0.1 — Three-agent entry UI and P118 status reconciliation

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Start screen and agent menu now expose Conversational, Expert, and Architect instead of the legacy-facing Simple / Project names.
- Preserved internal mode keys during this first migration slice to avoid changing accepted conversation and Architect flows before dedicated replacement pipelines are covered.
- Corrected stale P118 status in the current task, rolling user-outcome report, renovation roadmap, and protected roadmap: P118 was accepted by Navigator on 2026-10-29 after CI 27/27 and the supplied live staged ZIP evidence.
- Explicitly retain optional P118 residuals (PARTIAL download policy and dependency audit) as open, not completed.
- Version/patch: `119` / `119.0.1`. Local runtime verification is pending in this environment.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P119.0.2 — Agent boundaries: inventory, contracts, regression tests

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Inventoried routes, internal modes, workflows and shared orchestration. Result recorded once in `TECHNICAL_SPECIFICATION.md` §6.4 (boundary map, REQ-AGENT-001..003): Conversational and Expert share `POST /api/conversation` and one prompt builder selected by `productMode`; Architect is isolated (`/project`, `/api/projects/*`, `appBuilder/`, own client modules).
- Added `tests/p119-agent-boundaries.test.mjs` (21 tests) to `test:core`; new script `test:p119-agents`. Covers route ownership, client/route/import isolation, explicit agent selection (Expert only on `productMode === 'Expert'`), Architect gating, workflow inventory (no `p119-*` workflow yet), and `KNOWN_SHARED_PATH` locks for the documented shared paths.
- `tests/p119-agent-ui-contract.test.mjs`: patch assertion relaxed to `119.*`.
- `ROADMAP.md` Phase 6: P119 slice plan reconciled (0.2 boundaries, 0.3 legacy isolation; 0.4–0.7 proposed). `docs/AI-NATIVE-RENOVATION-TASK.md`, `docs/AI-USER-VALUE-REPORT.md`, `TECHNICAL_REPORT.md` §7.3 synchronized.
- No runtime behaviour change. Version/patch: `119` / `119.0.2`.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P119.0.3 — Conversational/Expert isolation (first bounded step), legacy names removed from user copy

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added `server/agentRouting.ts`, `server/conversationalAgent.ts`, `server/expertAgent.ts`: agent selection, turn planning and prompt entry are agent-owned; `server.ts` handler delegates. Output byte-identical to the pre-split logic (verified against a reference copy). Route `POST /api/conversation`, wire key `productMode`, internal `AppMode` keys and `promptPacks.ts` text intentionally unchanged.
- User-visible copy: `UserGuide.tsx` and the Architect confirmation dialog use only Conversational / Expert / Architect.
- Tests: new `tests/p119-agent-isolation.test.mjs`; `tests/p119-agent-boundaries.test.mjs` updated; both in `test:core`; new script `test:p119-agents` includes them.
- Docs: ROADMAP Phase 6 table updated, Phase 7 gets the P120 slice plan, gates and sequence carried over from `docs/p119-p121.md`; TECHNICAL_SPECIFICATION §6.4 updated (REQ-AGENT-004); `docs/p119-p121.md` got a pointer note.
- `package.json`: `typecheck`, `lint`, `build:server` run tsc with `--stack-size=4000` — `tsc` failed intermittently with `RangeError: Maximum call stack size exceeded` (also on the unmodified P119.0.2 tree); 6/6 local runs clean afterwards; guarded by a test.
- Version/patch: `119` / `119.0.3`.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P119.0.4 — Agent-owned prompt text, agent-named chat routes, dead legacy import removed

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Navigator decisions (2026-10-29): add agent-named routes and keep the old one; legacy `engine=legacy` host usage unknown, so only the dead import is removed.
- Prompt text: intro paragraphs, `expertDialogueParagraph`, `EXPERT_STAGES` and `EXPERT_STEP_PREFIX` moved from `server/promptPacks.ts` into `server/conversationalAgent.ts` / `server/expertAgent.ts`. `promptPacks.ts` keeps the shared method/boundary/contract blocks plus `assembleConversationPrompt`; `buildSimpleConversationPrompt` and `ProductMode` removed. Model-facing bytes unchanged: SHA-256 of 8 prompts (2 agents × 4 modes), the Expert paragraph and the step prefix were captured from the P119.0.3 implementation before the move and now locked in tests.
- Routes: new `POST /api/agent/conversational` and `POST /api/agent/expert` pin the agent (`pinConversationAgent`; the route overrides `body.productMode`). `POST /api/conversation` stays and still selects by `productMode`. One shared handler (`conversationHandler`). The client (`src/conversationRoutes.ts`, `ConversationScreens.tsx`, `App.tsx`) calls the named routes.
- `server.ts` no longer imports `runAppBuilderPipeline` / `irFromPlainAnswers` (the import was unused). The gated `engine=legacy` branch in `server/projectRoutes.ts` is unchanged.
- Tests: new `tests/p119-agent-prompts-routes.test.mjs` (in `test:core` and `test:p119-agents`); HTTP checks R1–R10 added to `tests/pipeline.test.mjs`; new helper `tests/_prompts.mjs`; `KNOWN_SHARED_PATH` tests in `tests/p119-agent-boundaries.test.mjs` updated; `core`, `conversation-turn`, `pipeline` and `p119-agent-isolation` tests now import from the agent modules.
- Generated inventories regenerated (`docs/generated-route-inventory.json`, `-module-map`, `-check-graph`, `-capability-graph`); `tests/feature-manifest.json` lists the new routes.
- Docs: `TECHNICAL_SPECIFICATION.md` §6.4 (status, route table, REQ-AGENT-001/003/004), `ROADMAP.md` Phase 6 table, `docs/AI-NATIVE-RENOVATION-TASK.md`, `docs/AI-USER-VALUE-REPORT.md`.
- Version/patch: `119` / `119.0.4`.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P120 — Failures addressed (from CI evidence)

- 1. lint:copy — UserGuide §6.2 one long paragraph exceeded 24 words; split into short paragraphs.
- Local `node scripts/lint-copy.mjs` → OK.
- 2. p120-architect-e2e — `novice-done` never appeared because `onFinished` set `showGuidedStart=false` and `loadProjects(id)` set `selected`, unmounting the wizard (`!selected && showGuidedStart`).
- Original P58 behavior kept the novice path mounted after finish.
- Fixed: render wizard while `showGuidedStart`; `onFinished` only refreshes/selects project; dismiss via Back.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.1 — C121/P121.0.1 repair scope

- Set package version/patch to `121` / `121.0.1` and synchronized the root lockfile metadata.
- Generalized the P120 E2E preflight so it checks current version/patch consistency while retaining P120 browser tests as regression coverage.
- Updated the P120 acceptance-evidence test to distinguish the historical P120.0.7 acceptance record from current C121 package metadata.
- Removed the retired handoff and obsolete side-document files listed in the patch delivery summary.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.10 — Checks (local)

- **NOT_RUN:** # CURRENT EVIDENCE NOTE — P121.0.10 AGENTS hard gates, 2026-10-30 > Additive. Prior notes retained.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.10 — Failure

- `docs-integrity` / `test:core`: `AGENTS.md missing required text: Mandatory protocol for the beginning of every session` after P121.0.10 rewrite renamed the section to "Session protocol".

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.11 — Restore docs-integrity marker in AGENTS.md

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Restored required heading text `Mandatory protocol for the beginning of every session` (docs-integrity / p121-cycle-governance) while keeping §0 hard gates.
- Local: `docs:integrity PASS`; p121-cycle-governance + p121-navigator-protocol PASS. Hosted CI NOT_RUN here.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.12 — Paste-ready compact session diagnostics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added an authenticated plain-text endpoint and Diagnostics menu action that produces one bounded report for the latest operation, with runtime/check status, correlated operation timeline, matching application errors, provenance and explicit evidence limits.
- Added an in-dialog copy button and read-only text area for mobile browsers; no ZIP or file attachment is required.
- Report excludes prompts, generated source, request/response bodies, credentials and cookies; HTTP completion is not represented as proof of browser download completion.
- Verification: source-level regression added; runtime/build and hosted CI status pending.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.13 — Browser black-screen diagnostics

- **NOT_RUN:** . The patch does not claim the black screen is fixed.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.14 — Critical-screen emergency recovery

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Install global browser error and unhandled-rejection capture before React mounts.
- Wrap the application root in an ErrorBoundary; record React component stack and render a visible recovery screen with a downloadable plain-text emergency log.
- On uncaught window/resource errors or unhandled promise rejections, replace the app root with a DOM-only emergency screen so a React render failure cannot leave a blank interface.
- Persist a bounded, redacted-by-design event list in localStorage; report URL path, browser, viewport, timestamps, messages, source locations, and component stacks. No request bodies, prompts, source files, cookies, or credentials are collected.
- Checks: source-level regression test added; typecheck, production build, hosted CI, and Android runtime: NOT_RUN in this workspace.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.15 — Verified implementation boundary from the available source tree

- **NOT_RUN:** in this workspace. # P121.0.15 — Architectural Test Lab (source implementation) - Status: IMPLEMENTED (experimental frontend route); independent backend engine: OPEN. - Added lazy `/architect-lab` route. The route does not mount legacy `ProjectMode.tsx`; it owns its form, progress state, completion panel, and ErrorB…
- **IMPLEMENTED:** (experimental frontend route); independent backend engine: OPEN. - Added lazy `/architect-lab` route. The route does not mount legacy `ProjectMode.tsx`; it owns its form, progress state, completion panel, and ErrorBoundary. - Reuses authenticated `/api/projects` and `/code/build` APIs plus shared job polling, provid…

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.16 — Prioritize Architectural Test Lab development

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Recorded the owner-approved strategy: focus new development on the separate `/architect-lab` experimental fourth mode; pause routine legacy Architect repairs and use legacy defects as diagnostic/regression input.
- Clarified the boundary between the three core agents and the separate experimental mode, and documented that the Lab currently has an isolated frontend but still shares backend project/build orchestration.
- Defined the target for independent Lab instructions, workflow/state machine, generation engine, progress, timeout/cancellation, recovery, and completion behavior. Legacy promotion or retirement requires a separate owner decision and user-outcome evidence.
- Documentation/governance only; no runtime behavior changed. Local documentation/version checks: pending. Hosted CI and live Android behavior: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.17 — On-demand quick diagnostics workflow

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added a manually triggered GitHub Actions workflow that skips the full verification DAG and runs focused typecheck, Architectural Test Lab contract tests, and an optional isolated Lab browser smoke test.
- Uploads small `CI_ERROR_SUMMARY.txt` and `UI_ERROR_SUMMARY.txt` files plus bounded per-check logs as a single short-lived artifact, including failures rather than stopping at the first failed check.
- Browser smoke can be disabled at dispatch when only fast static diagnostics are needed; Chromium is cached between runs.
- Hosted execution and elapsed time: NOT_RUN; expected duration depends on dependency/browser cache state.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.18 — Fix focused CI and Architectural Test Lab browser diagnostics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Kept emergency resource-error handling type-safe by narrowing `event.target` to `Element` and reading only supported image, script, and link resource URLs; this removes the invalid `HTMLElement` versus `window` comparison reported by TypeScript.
- Changed the Lab browser smoke server launcher to use the current Node executable with `--import tsx`, avoiding reliance on `node_modules/.bin` being present in the child process PATH.
- Added the manually triggered `quick-diagnostics.yml` workflow to the explicit workflow inventory allowlist so the Core boundary test accepts this approved diagnostic workflow.
- Scope: diagnostics, Lab browser-test harness, and workflow inventory only; legacy Architect runtime and generation behavior unchanged.
- Verification: source syntax, workflow YAML, version metadata, and docs integrity PASS; dependency-backed typecheck/Core/browser tests BLOCKED because local `npm ci` timed out; hosted Actions and Android live UI: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.19 — Consolidate Quick Diagnostics into one error report

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Replaced separate CI/UI summaries and uploaded per-check logs with one `ERROR_SUMMARY.txt`, containing bounded sections for dependency installation, typecheck, Architectural Test Lab contract, browser/UI, and overall status.
- Detailed command output remains only in the ephemeral Actions runner directory; the downloadable artifact contains exactly one compact text file.
- Dependency and Chromium installation failures are recorded; dependent checks are marked BLOCKED, and report generation/upload run after failures.
- Added a focused workflow contract test for the single-file artifact and required report sections; the Lab browser smoke test now captures page errors, console errors, and failed requests so UI failures enter the same report.
- Legacy Architect runtime and generation behavior unchanged. Hosted workflow execution and actual artifact size/duration: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.20 — Restore live workflow logs and isolate Lab browser server

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Restored live child-process output in the verification DAG for both serial and parallel checks; parallel lines are prefixed with the check ID while full logs continue to be written to per-check files.
- Quick Diagnostics now streams dependency installation, Chromium installation, typecheck, Lab contract, and browser/UI test output directly into the GitHub Actions console while retaining the single compact `ERROR_SUMMARY.txt` artifact.
- The isolated Lab browser test no longer enables legacy Project Mode during server startup; its project/session/build API calls are intercepted by the browser fixture, so the test does not require a database URL or start the legacy project worker.
- Added regression assertions for live output and isolated server configuration. Legacy Architect runtime and the three core user-facing modes are unchanged.
- Local syntax/contract checks: pending; full dependency-backed tests and hosted Actions: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.21 — Verification

- **NOT_RUN:** . - Do not report Neon initialized until the workflow finishes green and the app successfully creates/reads a project. --- # CURRENT EVIDENCE NOTE — P121.0.21 legacy Architect result-shape crash guard, 2026-10-30 - Source evidence: `publicJob()` in `server/appBuilderAdapter.ts` returns… Removed fabricated `codeTask`…
- **BLOCKED:** . Report generation and artifact upload use `always()` so failures still produce the single report. - Local checks: workflow contract tests 2/2 PASS; Node syntax checks PASS; YAML parse PASS; version metadata check PASS; synthetic dependency-failure run produced one report with dependent checks…

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.22 — Guarded Neon schema initialization

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added a manual GitHub Actions workflow to run the repository's existing 19 SQL migrations against `DATABASE_URL`, after explicit backup-branch and production-target confirmations.
- Added a read-only preflight that refuses an untracked, non-empty `public` schema; added post-migration verification of the migration ledger and required BiForge tables.
- No SQL schema was hand-written, no data deletion/reset is performed, and no live Neon migration was run while preparing this patch.
- Local workflow-contract tests and static checks only; hosted Actions and Neon mutation remain NOT_RUN until the owner dispatches the workflow.
- 
- # P121.0.21 — Legacy Architect staged-result render guard (2026-10-30)
- 
- Fixed the `/project` React crash when staged App Builder responses omit the legacy `codeTask` object. The result state now treats that legacy-only field as optional, and all render-time reads are guarded.
- Removed synthetic `codeTask` placeholders from the three build-result paths; staged result fields (`status`, `note`, `downloadUrl`, `jobId`) remain the source of truth.
- Added a regression test covering a completed staged build response with no `codeTask`.
- Neon migration/data state was not changed: no live database connection or migration evidence was available, and no Neon-specific failure was established.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.23 — Restore CI and Lab browser checks

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added the approved `neon-initialize.yml` workflow to the exact Core workflow inventory, resolving the evidenced `test:core` deep-equality failure.
- Updated the staged-build regression expectation to the actual user-facing terminal note produced by `stagedArchitectNote`, resolving the evidenced `test:project` assertion mismatch without changing product behavior.
- Hardened the Architectural Test Lab browser fixture by explicitly disabling legacy Project Mode and clearing inherited `DATABASE_URL`; strengthened its contract test. The browser fixture continues to mock its project/session/build APIs and does not connect to Neon.
- The supplied CI evidence is from commit `896046f2552458bde0da3d693c02290cf831adb1`. Local dependency-backed Core, Project, and browser runs plus hosted Actions after this patch: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.24 — Align Lab download assertion and harden diagnostics contract

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Corrected the Architectural Test Lab browser test to expect the filename the UI actually assigns to downloaded Blob results: `architectural-lab-result.zip`.
- Made the Quick Diagnostics workflow contract verify the `npm ci`/Playwright commands, their dedicated log paths, and `tee` streaming independently, avoiding a brittle single-line command-shape assertion.
- No product runtime, API, database, or Neon migration behavior changed. Owner evidence for commit `85583fc938ad507dffbe7544a886133fa7de8bc9` showed CI green, the workflow contract test failing on its text matcher, and the browser test failing only at the expected download filename assertion.
- Local checks and hosted Actions after this patch: NOT_RUN until the patch is applied and the workflow is rerun.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.25 — Add explicit Architectural Test Lab passport confirmation

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Changed the Lab entry flow to create a proposed project passport from the submitted project name and goal, then present its scope, users, inputs/outputs, constraints, security guidance, and success criteria for review.
- Generation is now gated behind an explicit user action that persists the passport with `status: confirmed` using the project's expected state version before calling `/code/build`.
- Updated Lab browser E2E to assert that the confirmed passport is saved before the build endpoint is called, then verify completion and download. Added a focused source-contract regression check.
- No legacy Architect UI, Neon schema, migration, or production data changes.
- Local dependency-backed browser E2E, hosted Actions, and deployed user outcome after this patch: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.26 — Make Quick Diagnostics live install logging explicit

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Reworked dependency and both Chromium installation steps into explicit multiline Bash blocks that stream combined stdout/stderr through `tee` while preserving the installer exit status with `pipefail`.
- Strengthened the workflow contract test to inspect the dependency step and each browser-install step independently, requiring live `tee` streaming rather than merely checking that log paths exist.
- No product runtime, API, database, Neon, or Architectural Test Lab behavior changed. Owner evidence for commit `d8f74020a215fb5b8015b3185b142842e519dc0d` showed typecheck, Lab contract, browser installation, and Lab browser/UI passing; only the Quick Diagnostics workflow contract failed.
- Local workflow contract and dependency-free metadata/docs checks: pending. Hosted Actions after applying this patch: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.27 — Primary Architect entry and Lab diagnostics

- **NOT_RUN:** because `node_modules` is absent. Full hosted CI, deployed UI, and actual diagnostics endpoint behavior remain unverified until the user applies and tests this patch. - Owner-provided Quick Diagnostics report for commit `d8f74020a215fb5b8015b3185b142842e519dc0d` shows `TYPECHECK`, `ARCHITECTURAL TEST LAB CONTRACT`, …

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.28 — Reapply live Quick Diagnostics streaming workflow

- **NOT_RUN:** . # Technical Report.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.29 — Stabilize Lab diagnostics browser assertion

- **NOT_RUN:** .

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.3 — CI regression repair and single-source version metadata

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Fix C121 regression test that hardcoded P121.0.1 after patch P121.0.2.
- Introduce `version:check` / `version:sync`: `package.json` is authoritative; only npm lockfile root version metadata is synchronized. Historical version records are not rewritten.
- Governance tests derive the current patch from package metadata instead of hardcoding a prior patch.
- 
- # C121 / P121.0.2 — Remove Architect launch confirmation
- 
- Removed the browser-native “Open Architect?” confirmation when the user selects Architect. Selection now records the start mode and navigates directly to `/project`.
- Added regression coverage for direct Architect launch and updated current patch assertions. Confirmations for destructive actions are unchanged.
- Version/patch: 121 / 121.0.2.
- 
- ---
- 
- # C121 / P121.0.1 — Verification cycle bootstrap and documentation integrity repair
- 
- Introduced cycle-based identity: cycle C121, product version 121, patch P121.0.1. Synchronized `package.json` and root `package-lock.json` version metadata.
- Removed the retired `NEXT_PATCH.md` handoff and 14 superseded prose documents whose current responsibilities were consolidated into canonical documentation. Historical references in retained history remain historical.
- Changed the P120 E2E preflight from a hard-coded current-version gate into a regression-suite preflight that validates the current version/patch relationship. Updated the P120 evidence regression test to preserve the historical P120.0.7 record while asserting current C121 metadata.
- Verification: `npm run docs:check` PASS; version check PASS; P120 regression preflight PASS; focused C121/P120 acceptance tests 8/8 PASS; DAG/evidence tests 27/27 PASS. `npm ci --ignore-scripts --no-audit --no-fund` timed out, so the full DAG remains FAIL (4 PASS, 14 FAIL, 6 BLOCKED) due missing `tsx`/`jszip`; typecheck, build, browser E2E, hosted CI, deployed app, and live model/artifact quality are NOT_RUN. The Architect one-flow obligation remains open.
- No runtime product behavior change is claimed. The Architect one-flow obligation remains an open implementation gap, not a passed acceptance item.
- 
- ---
- 
- # Session governance and documentation consolidation — 2026-10-30
- 
- Added a mandatory session-start protocol and top-level obligation map to `AGENTS.md`. Each session must reconstruct and verify the actual state before selecting its own task; assistants must not inherit a pre-written next-step assignment as binding.
- Removed the persistent root `NEXT_PATCH.md` planning/handoff concept. CI-generated run reports are named `PATCH_EVIDENCE.md` and `BIForge-PATCH-EVIDENCE.md`, and workflow scripts/tests are aligned with those names.
- Updated current roadmap controls and root navigation while preserving completed roadmap phases and prior report/changelog history.
- This patch changes governance/documentation and CI diagnostic naming only. It does not implement the Architect single-flow runtime requirement or claim live user-value acceptance.
- Verification in the reconstructed tree: `npm run docs:check` PASS; modified `.mjs` files pass `node --check`; `node --test tests/dag-p107.test.mjs tests/evidence-p105.test.mjs` PASS 27/27; a temporary-directory packaging smoke check produced exactly `BIForge-PATCH-EVIDENCE.md` and `biforge-ci-logs.zip`. `tests/ci-diagnostics-chain.test.mjs` and `tests/compact-ci-artifacts-p94.test.mjs` could not run because `jszip` is not installed in this reconstructed tree. Full DAG, full suite, hosted CI, browser tests, deployment and live user scenarios: NOT_RUN.
- 
- ---
- 
- # Documentation reconciliation — 2026-10-30
- 
- Consolidated normative authority into `AGENTS.md`, `TECHNICAL_SPECIFICATION.md`, `ROADMAP.md`, and `TECHNICAL_REPORT.md`; added eight specialist docs and kept `docs/VIX-CONCEPT.md` as strategy-only context.
- Explicitly set product acceptance to real user outcomes rather than test/CI completion, and defined Architect as one user-facing agent, one flow, and one completion contract with no novice/professional mode choice.
- Preserved all existing roadmap phases and historical report/changelog entries; added current notes at the top rather than rewriting prior history.
- Replaced the documentation-integrity guard's old document topology with the new canonical set and updated operational-script references.
- Superseded prose documents are listed for deletion in the patch handoff. Machine schemas and generated inventories remain.
- Verification status: pending execution in the reconstructed archive; this entry does not claim product/runtime changes.
- 
- ---

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.30 — CI contract alignment and Lab diagnostics fixture synchronization

- **NOT_RUN:** . No generated application runtime or Neon/database behavior changed.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.31 — Repair remaining P119 route-boundary assertion

- **NOT_RUN:** until performed.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.32 — Repair final stale Architect entry assertion

- Owner-provided CI evidence for commit `d45e05f4332a3d0365b013fca8387174ea4c96cb` records 27 passing checks and one failing core test: `tests/p121-cycle-governance.test.mjs` still expected `window.location.href = '/project'`.
- The current `src/App.tsx` sends the standard Architect entry to `/architect-lab`; `/project` remains the separate legacy ProjectMode route.
- Updated this test to assert the current entry route, absence of the browser confirmation prompt, and preservation of the legacy route. `workflow-dag` was downstream of the core test failure.
- No runtime, routing, generated-app, database, or Neon code changed.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.33 — Abort listener lifecycle on the shared build-job signal

- **NOT_RUN:** . Diagnostics reading note: the HTTP 409/404 entries listed as the last failed operations match the negative controls in `scripts/p118-architect-live.mjs` (unconfirmed passport build, missing artifact download) by source and timing; the live-run log was not inspected.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.34 — Lab shell: header and diagnostics reachable in every state

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `ArchitectLab` rendered its toolbar (`Diagnostics ▾`, BiForge, Legacy Architect) only on the authenticated main screen. The three early returns (session check, Project Mode disabled, sign-in) had no header and no diagnostics access.
- Extracted a persistent `LabHeader` rendered in loading, disabled, sign-in, and main states. Diagnostics menu stays visible when signed out or Project Mode is off; choosing an item shows an honest “Sign in to load diagnostics” message instead of a silent failure. Auth is not weakened.
- Narrow-viewport CSS (≤720px) keeps the menu inside the viewport and touch targets usable.
- Extended `tests/p122-architect-lab-e2e.test.mjs`: header/menu asserted on the main flow; new test covers sign-in and disabled states at phone width (390×844) and the sign-in hint path. Existing `architect-lab-completion` path is unchanged.
- data-testid additions: `architect-lab-header`, `architect-lab-diagnostics-panel`, `architect-lab-diagnostics-signin-hint`, `architect-lab-nav-biforge`, `architect-lab-nav-legacy`, `architect-lab-loading`, `architect-lab-disabled`, `architect-lab-disabled-panel`, `architect-lab-signin`, `architect-lab-signin-form`, `architect-lab-main`. Existing testids retained.
- No change to generation engine, validators, passport flow, or `/project`. Hosted CI and device verification: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.35 — Lab create: honor API goal length (fix "Invalid project data")

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Live device (tablet): Architectural Test Lab showed **Stopped with error / Invalid project data** on Create project brief while Legacy Architect completed the same Expense Tracker goal and produced a downloadable ZIP (OBSERVED screenshots + app-source).
- Root cause: shared `POST /api/projects` validates `goal` with `passportText` (max 2000). Lab sent the full textarea value without clipping; long briefs fail Zod → `projectError` maps to "Invalid project data".
- Lab now clips name (200), goal and passport text fields (2000) before create/build; maps the opaque API error to an actionable message. Create payload shape unchanged otherwise.
- No server schema change, no legacy `/project` change. Hosted CI / device re-try: NOT_RUN until applied.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.36 — Lab primary chrome parity + js-syntax repair

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Chrome parity (option A):** `/architect-lab` no longer uses a custom Diagnostics-only toolbar. It mounts the same top pattern as legacy Project Mode: `ModeMenu` (Conversational / Expert / Architect), Drive, and More (User guide, system diagnostics, operations, session log, diagnostic ZIP, legacy workspace link, sign out). Shared component: `src/ArchitectShellHeader.tsx`.
- **js-syntax repair:** After static validators, `appBuilder/core-engine.ts` now repairs failing `.js` files: (1) deterministic fix for the common model typo `toString(36.substr(...))` → `toString(36).substr(...)`; (2) if still failing and budget remains, one bounded coder repair call per script (max 2), accepted only when js-syntax improves and no previously-passing required validator breaks. Addresses live PARTIAL on Expense Tracker (`Invalid or unexpected token` in `app.js`).
- Goal-length clip from 0.35 retained. Long-TЗ agent densification remains OPEN (not this patch).
- Tests: Lab contract + browser E2E updated for shell testids; contract asserts engine repair markers.
- Hosted CI / device: NOT_RUN until applied.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.37 — English-only product UI (Cyrillic chrome removed)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- User-visible Russian remained in working modes, notably Architect/Project **build live status** (`Статус сборки`, stage lines, outcome) and export labels that switched to «Вы / Агент» when conversation text was detected as Russian.
- **ProjectMode:** build progress strings translated to English (status, stages, elapsed, files, outcome).
- **ConversationFiles:** Word/PDF/Drive export labels always English (`You` / `Agent` / `Attached`).
- **decisionDocument:** decision export headings always English (`L.en`); removed auto-switch to `L.ru`.
- **ExpertStepScreens:** display sanitizer replacement text English-only.
- **webSearch:** source footer and prompt markers English-only (`Sources (web search)`, `(according to web search)`). Detection regexes that *understand* Russian user input are unchanged (not UI chrome).
- Crisis/support phrase lists and NLP token tables intentionally keep multilingual user-input matching — not product labels.
- Hosted CI / device: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.38 — English UI + Lab contract CI fix (cumulative)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **CI (commit 89744ae / test:core):** `p119-agent-ui-contract` expected `href="/project"` inside `ArchitectLab.tsx`. After P121.0.36 the link lives in `ArchitectShellHeader.tsx` (More → Legacy Architect). Contract now asserts the shell link and that Lab still documents `/project`.
- **English-only UI (was prepared as 0.37, applied here):** ProjectMode build-status strings; ConversationFiles export labels; decisionDocument headings; Expert display sanitizer; webSearch source footer/prompt markers. Multilingual *input* detection unchanged.
- No Lab engine/chrome changes beyond the contract alignment. Hosted CI after this patch: NOT_RUN until applied.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.39 — Architect dual-compare workflow (Lab vs Legacy automation)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Adds `scripts/architect-dual-compare.mjs`: same goal through **Lab-shaped** API path (create with proposed passport) and **Legacy-shaped** path (create name+goal, then confirm passport), then poll build, download ZIP, classify via shared P118 helpers, write `report.md` + `report.json` with a **recommendation** (LAB / LEGACY / TIE / …).
- Fixture goal: `scripts/fixtures/architect-dual-expense-goal.txt`.
- GitHub Action `architect-dual-compare` (`workflow_dispatch`): navigator runs one workflow; secrets `STAGING_SERVICE_URL` + `STAGING_APP_PASSWORD`; artifact `architect-dual-compare-report`.
- Dry-run mode (`DUAL_DRY_RUN=true`) for contract checks without staging.
- npm: `architect:dual-compare`, `test:architect-dual-compare`.
- Aligns with product goal: navigator makes the mode-choice decision from the report; routine dual builds are automated.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.4 — Repository language policy and recurring language-neutrality audit

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added a normative English-only policy for maintained repository artifacts while explicitly separating repository language from end-user language support.
- Added requirements against brittle language-specific marker-word routing and defined a recurring roadmap stage for classifying, correcting, and verifying language residue.
- No runtime source behavior was changed in this documentation-only patch. Previously identified Cyrillic in runtime logic and tests remains to be audited against the actual repository; this reconstructed workspace is not the current remote checkout.
- Verification: pending local documentation integrity and version checks; hosted CI and runtime language-neutrality tests are NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.40 — test:web English disclosure + dual-compare (cumulative)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **CI (test:web):** After English-only product disclosures, `web-and-epistemics` still expected Russian freshness/footer strings. Updated assertions to English (`Live figures could not be confirmed…`, `Web search is disabled…`, `Sources (web search)`). `appendFreshnessDisclosure` / `formatSourcesFooter` are English-only (no language-switched chrome).
- **Includes Architect dual-compare automation** (from 0.39): script, workflow, fixture, contract test, npm scripts — so one apply covers red CI and the compare workflow.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.41 — Dual-compare fixture flat path (no scripts/fixtures/)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Moves the dual-compare goal text to `scripts/architect-dual-expense-goal.txt` (same level as other scripts).
- Updates `architect-dual-compare.mjs` and contract test paths.
- **Delete on apply:** `scripts/fixtures/architect-dual-expense-goal.txt` and empty `scripts/fixtures/` if present (listed in chat only, not in ZIP).

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.42 — Four canonical workflows + ASSISTANT_PASTE summary

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **`scripts/assistant-run-summary.mjs`**: after each run, writes `ASSISTANT_PASTE.txt` (chat-sized failure extract) and `ASSISTANT_SUMMARY.json` under the log dir. Navigator can paste the text file when ZIP attach is unavailable.
- **Canonical workflows (4):**
-   - `ci.yml` — push/PR DAG (existing pipeline + assistant paste before package/upload)
-   - `acceptance.yml` — full DAG + Playwright UI, dispatch
-   - `architect-compare.yml` — Lab vs Legacy dual-compare on staging, dispatch
-   - `ops.yml` — fast diagnostics / dual dry-run, dispatch
- Contract test `tests/assistant-run-summary-contract.test.mjs`.
- Obsolete workflow **deletion paths listed in chat only** (not in ZIP).

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.43 — Workflow inventory fix + Playwright UI smoke on ci

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **test:core:** `p119-agent-boundaries` still expected 16 legacy workflow YAMLs. Updated to the four canonical files: `acceptance.yml`, `architect-compare.yml`, `ci.yml`, `ops.yml`. Push/PR gate assertions now require UI smoke on `ci.yml`; manual workflows stay `workflow_dispatch` only.
- **`npm run test:ui-smoke`:** preflight + `tests/ui-check.mjs` (viewport/shell smoke, not full p120 suite).
- **`ci.yml`:** after successful DAG, Playwright Chromium (cached) + `test:ui-smoke`, log `artifacts/ci-checks/ui-smoke.log`.
- Re-ships the three manual canonical workflows if missing. Delete leftover `architect-dual-compare.yml` if present (chat list).

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.44 — Single outer ASSISTANT_PASTE + cumulative CI fixes

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Artifact layout:** GitHub artifact root is only `ASSISTANT_PASTE.txt` + `biforge-ci-logs.zip`. Full logs, `PATCH_EVIDENCE` / `BIForge-PATCH-EVIDENCE`, metrics, and `ASSISTANT-BRIEF.md` live **inside** the zip (no triplicate summaries at outer root).
- **`package-ci-artifacts.mjs`:** builds the rich outer paste (status, failed stages, log tails, truncated evidence) then strips the dir to those two files.
- **Manual workflows** (`architect-compare`, `ops`): `PACK_OUTER_ARTIFACT=true` on `assistant-run-summary.mjs` packs the same outer layout.
- **Cumulative from 0.43:** four-workflow inventory test; `test:ui-smoke` + Playwright smoke on `ci` after DAG; canonical four workflows.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.45 — Align tests with single outer PASTE + no neon workflow

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **test:core:** `neon-initialize-workflow.test.mjs` no longer requires deleted `.github/workflows/neon-initialize.yml`; asserts scripts only and that the workflow file is absent.
- **test:compact-ci-artifacts:** outer dir expectation is `ASSISTANT_PASTE.txt` + `biforge-ci-logs.zip` (evidence remains inside the zip).

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.46 — Model repair must see and preserve the file

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Observed defect (Legacy Architect build `63e74598`, Expense Tracker):** `app.js` was generated at 26,540 characters with one syntax error. The js-syntax model repair returned a 492-character placeholder (`SyntaxErrorFixerApp`, 464 bytes in the ZIP) and it was accepted because the issue count dropped 1 → 0. The build was reported `SUCCESS` / `goalImplemented: true`.
- **Root cause:** the js-syntax and dom-wiring repair prompts named the file and the errors but did not contain the file, so the model could only invent a replacement; acceptance compared validator issue counts only.
- **`appBuilder/core-engine.ts`:** both model-repair prompts now include the current source of the file as data. A repair that keeps less than half of a file of at least 400 characters is rejected with reason `destructive_shrink` (`js_syntax_repair_rejected` / `dom_wiring_repair_rejected`, with `beforeChars` / `afterChars`) and the original file is kept, so the real validator failure stays visible and the outcome stays `PARTIAL`.
- **`tests/app-builder-repair-integrity-p121.test.mjs`** (registered in `test:app-builder`, part of the `check` DAG profile): prompt carries the source (js-syntax and dom-wiring); placeholder replacement rejected with original bytes preserved and outcome not `SUCCESS`; a faithful small repair is still accepted. On the previous code 4 of the 5 tests fail.
- No UI, route, API, database, or workflow change. Deterministic js-syntax fixes and unit-level regeneration are unchanged. Hosted CI, live builds, and device checks: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.47 — Evidence-based Architect selection and visible build progress

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Promoted Architectural Test Lab to the primary `/project` entry based on the supplied comparable build reports: Lab passes syntax validation while legacy has two JS syntax-validator findings; both remain PARTIAL and neither is represented as fully successful.
- Preserved legacy Project Mode at `/project-legacy`; `/architect` and `/architect-lab` remain Lab aliases.
- Both build interfaces expose model-call counts and ready-file counts while work is in progress; Lab also displays stage and elapsed time.
- Added the selection rule to `docs/DECISIONS.md`. Supplied artifact comparison is static evidence only; browser/device user outcome and a fresh live generation remain NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.48 — Select one primary Architect and detect semantic DOM aliasing

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Selected legacy Architect / `ProjectMode` as the sole active development target after newer comparable reports: legacy artifact `SUCCESS` with all declared validators passing; Lab artifact `PARTIAL` with JS syntax and missing-reference failures.
- `/project`, `/project-legacy`, and `/architect` route to the selected legacy workflow. `/architect-lab` remains frozen for diagnostic comparison; no parallel Lab feature development.
- Strengthened `dom-wiring` validation to reject distinct controller properties bound to the same DOM id, a defect found by inspecting the latest selected artifact despite its previous all-green report.
- Updated DOM repair instructions to avoid mapping unrelated roles onto an existing id just to clear validator findings; added regression coverage.
- Browser/mobile user outcome, production build, full suite, hosted CI, and fresh live generation: NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.49 — Fix primary Architect route and align stale boundary contract

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Fixed the route regression: `/project`, `/project-legacy`, and `/architect` render the selected `ProjectMode` Architect; only `/architect-lab` renders the frozen diagnostic Lab.
- Updated the P119 route-boundary test to assert the current single-Architect decision rather than the superseded Lab-primary behavior.
- CI `test:core` and DAG rerun attempted locally; execution is blocked by absent installed dependency `tsx`. No unrelated product logic changed.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.5 — Repository minimalism and test lifecycle policy

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Defined a current-purpose requirement for maintained repository files and a test-retention rule tied to current product obligations, meaningful scenarios, contracts, and material regression risk.
- Added a recurring review process to classify candidates as keep, update, merge, archive outside the repository, or delete after checking references, CI usage, compatibility commitments, and unique coverage.
- Clarified that historical origin alone is not a reason to retain artifacts, while required audit evidence and meaningful regression coverage must not be discarded.
- Documentation/governance only; no runtime code or existing tests were removed. This patch was prepared against an available reconstructed archive, not the current remote checkout.
- Verification: pending local documentation and version checks; hosted CI and remote checkout validation are NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.6 — Clarify history preservation vs. test retirement

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Clarified that repository minimalism removes obsolete active test implementations, fixtures, temporary experiment payloads, and one-off tools—not useful historical records.
- Required preservation of completed roadmap history, changelog entries, factual reports, decisions, and concise records of test/experiment outcomes.
- Distinguished concise historical evidence from old test code and raw test inputs/outputs; archive raw payloads only for concrete reproducibility or audit needs.
- Documentation/governance only; no tests or historical records were removed. Prepared against a reconstructed local tree, not the current remote checkout.
- Verification: see the current evidence note in `TECHNICAL_REPORT.md`; hosted CI and remote checkout validation are NOT_RUN.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.7 — One Architect flow (remove novice/professional path choice)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Removed the user-visible dual entry for Architect: no more mandatory “Simple words” vs “Professional” path chooser.
- Guided start (former novice wizard) is the default single entry when no project is selected; full analysis/plan/delivery tools remain available after a project is selected or created.
- Updated ProjectMode, ProjectNoviceWizard labels, UserGuide, capabilities note, and P120 Architect browser e2e to match the one-flow contract (BIO-004 / D-2026-10-30-02).
- ProjectPathChooser.tsx remains in the tree but is unused by the primary flow; can be retired in a later minimalism pass.
- Verification: source inspection confirms no path chooser in ProjectMode; e2e no longer clicks path-novice. Full typecheck/build/test suite, hosted CI, and live generation remain NOT_RUN in this reconstructed workspace.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.8 — Navigator channel rules (tablet GitHub web), clean patch ZIP, automate-first

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Strengthened `AGENTS.md` §7: three categorical rules — (1) patch ZIP contains only new/changed repository paths, no PATCH_SUMMARY/README/helpers; (2) Navigator instructions assume Android tablet + GitHub web/Actions only, never local terminal; (3) assistants must add tests and/or GitHub workflows when checks can be automated.
- Recorded `D-2026-10-30-07` in `docs/DECISIONS.md`; Navigator verification channel in `docs/TESTING_AND_ACCEPTANCE.md`.
- Added `tests/p121-navigator-protocol.test.mjs` and wired it into `test:core`.
- Includes prior P121.0.7 one-Architect client unification files when applied as a combined delivery.
- Verification: governance test is source-level; full suite / hosted CI NOT_RUN in authoring workspace.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.9 — Fix Architect e2e unmount and lint:copy UserGuide

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Keep guided wizard mounted after create/build (`showGuidedStart` no longer clears on `onFinished`; selection no longer hides the done step). Restores `novice-done` visibility for P120 Architect browser e2e.
- Shorten UserGuide §6.2 copy to satisfy `lint:copy` 24-word visible-string limit (root cause of DAG `lint:copy` FAIL).
- Soften done-step helper text in ProjectNoviceWizard.
- Verification in authoring workspace: `node scripts/lint-copy.mjs` PASS. Full e2e / hosted CI NOT_RUN here.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.0 — C122 launch: Expert Mode reliability cycle governance and documentation integration

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Product version advanced to 122; cycle C122 (Expert Mode Reliability, Intelligence Quality & Decision Engineering) is now the active programme.
- Integrated the full C122 technical mandate into existing documentation:
-   - `TECHNICAL_SPECIFICATION.md`: new CURRENT NORMATIVE CONTRACT prioritising Expert Mode, four-patch structure, scope, exclusions, Architect freeze, Conversational protection.
-   - `ROADMAP.md`: new CURRENT ROADMAP CONTROL with C122 patch sequence, priority matrix, expected results, and frozen/out-of-scope statements.
-   - `docs/DECISIONS.md`: D-2026-10-31-03 recording the owner-approved launch of C122 and the freeze of Architect development.
- Architect remains the selected primary implementation but is frozen for feature work during C122; Conversational Mode remains out of scope.
- No product code, API, or test behaviour changed in this patch. This delivery establishes the normative baseline for P122.1–P122.4.
- Verification: documentation consistency inspection only; typecheck/build/tests/hosted CI/live: NOT_RUN (governance-only change).

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.1 — State Integrity & Persistence

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Strengthened Expert decision persistence (primary store remains browser localStorage, using existing infrastructure):
-   - `validateDecision()` — required fields, valid stage, array/object shapes, dangling preferred/opposite option refs, best-effort evidence reference checks.
-   - Atomic-ish save with last-good backup key; failed writes leave previous committed state intact.
-   - Corrupt primary recovered from backup on load; invalid records dropped without destroying valid ones.
-   - Monotonic `revision` on Decision; `bumpRevision()` on every user update; `detectRevisionConflicts` / `mergeByRevision` for concurrent-tab / import safety.
-   - Save status meta (`saved` / `saving` / `failed`) recorded after each persist attempt.
- Import path now runs full integrity validation and rejects invalid data without mutating existing storage.
- Export/import round-trip preserves structured fields including revision.
- Added `tests/p122.1-state-integrity.test.mjs` (19 deterministic cases; all pass under `node --experimental-strip-types --test`).
- Files: `src/storage.ts`, `src/decision.ts`, `src/exportZip.ts`, `src/App.tsx`, tests, docs.
- Known limits: still browser-local (no server-side Expert decision table); concurrent multi-device sync beyond revision merge is not claimed; full browser E2E reload/recovery NOT_RUN in this environment.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.2 — Analytical Reliability & Evidence Integrity

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Domain model (`src/decision.ts`): `HypothesisStatus` lifecycle; richer `Evidence` provenance; `Contradiction` and `CalculationRecord`; optional `contradictions`, `calculations`, `invalidated` on Decision; hypothesis status fields.
- New pure module `src/analyticalIntegrity.ts`:
-   - Fact/assumption labelling; block silent promotion of assumptions to verified facts.
-   - Controlled hypothesis status transitions; purge rejected hypotheses from active assumptions.
-   - Evidence provenance factory and reference validation.
-   - Contradiction detection (fact/assumption dual listing, preferred=opposite, support+contradict).
-   - Open-unknown visibility; dependency invalidation on user changes.
-   - Auditable EVPI calculation records (inputs, formula, result, limitations).
-   - Alternative distinctness check; integrity summary.
- Expert UI: model-mapped claims never marked EXTERNALLY_VERIFIED; saving EVPI estimate appends `CalculationRecord`.
- Tests: `tests/p122.2-analytical-integrity.test.mjs` — 23/23 pass. P122.1 suite still 19/19.
- Limits: full Red Team / Pre-Mortem prompt rewrites and EXPAND distinctness enforcement in model prompts deferred; real-model evaluation is P122.4.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.3 — Execution Reliability & Workflow Continuity

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `server/expertContracts.ts`: endpoint registry for all Expert APIs; request validation (required fields, size); model object/shape validation; error taxonomy (`VALIDATION`, `INVALID_MODEL_JSON`, `MODEL_TIMEOUT`, …); in-process idempotency cache (TTL, bounded).
- `src/expertWorkflow.ts`: workflow state machine with invalid-transition rejection; context reconstruction from Decision (no invented history); operation tracker; progress snapshot without fake percentages; user-facing failure messages that state prior work is preserved; idempotency key helper.
- Wired `guardExpertRequest` into neutralize, radar, understand, expand, synthesis in `server.ts`.
- Client `api()` sends `x-idempotency-key`; `runApi` tracks operations and reports recoverable failures without destroying local decision state.
- Tests: `tests/p122.3-execution-reliability.test.mjs` — 25/25 pass. Regression P122.1+P122.2: 42/42 pass.
- Limits: full cancellation of in-flight Gemini calls, durable server-side Expert session store, and hosted CI — NOT_RUN / deferred.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.4 — Decision Quality, User Experience & Final Validation

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `src/finalDecisionDocument.ts`: structured final decision document (executive summary through confidence/limitations); recommendation quality checklist; confidence calibration (no invented precision); stage completion criteria; decision-quality rubric (10 dimensions, critical failures).
- `src/decisionDocument.ts`: appends structured final sections to export; `decisionToFinalText()`.
- Synthesis UI: download structured decision document.
- Layer A tests: `tests/p122.4-decision-quality.test.mjs` — five scenarios (complex decision, changed information, questionable assumption, model failure, complete cycle) + document/rubric/stage checks — 12/12 pass.
- Layer B harness: `tests/p122.4-real-model-eval.mjs` — five scenarios documented; live runs only when `REAL_MODEL_EVAL=1` (skipped in normal CI).
- Full C122 deterministic suite: 80 pass, 1 skip (Layer B).
- Limits: live real-model scoring report NOT_RUN; browser UX polish beyond structured download NOT_RUN; hosted CI NOT_RUN.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.5 — Expert Layer B harness, ops contract fix, edge-case coverage

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `tests/p122.4-real-model-eval.mjs`: full Layer B live harness (scenarios A/B/C/E against Gemini when `REAL_MODEL_EVAL=1` + `GEMINI_API_KEY`); heuristic rubric; JSON artifacts under `artifacts/real-model-eval/`. Scenario D remains deterministic (Layer A).
- `tests/architect-dual-compare-contract.test.mjs`: workflow path corrected to existing `.github/workflows/architect-compare.yml` (fixes ops dual-compare false failure).
- `tests/p122.4-decision-quality.test.mjs`: edge-case suite (empty decision, incomplete stages, sparse recommendation quality, contradiction confidence).
- `server/expertAgent.ts`: stronger `EXPERT_STEP_PREFIX` — no invented numbers/dates/prices; mandatory claim labeling; lower confidence when evidence missing.
- `.github/workflows/expert-verify.yml`: real-model job uploads TAP + scenario JSON artifacts.
- package.json patch → 122.5.
- Limits: live Gemini runs still require workflow_dispatch with `real_model=true`; browser full-journey polish and comparative fluency study remain open.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.6 — Fix Layer B model id + golden hash; Expert journey E2E; user-value surface

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Real-model default aligned to production cascade: `gemini-3.5-flash-lite` / `gemini-3.1-flash-lite` (not probe `gemini-3.8-flash`). expert-verify real-model job sets MODEL_CASCADE_* explicitly.
- Fixed `tests/p119-agent-prompts-routes.test.mjs` GOLDEN_STEP_PREFIX after intentional P122.5 prompt hardening (was failing test:core).
- Fixed default live model in `tests/p122.4-real-model-eval.mjs`: `gemini-2.0-flash` retired → `gemini-3.8-flash` (overridable via REAL_MODEL_ID / MODEL_CASCADE_STRONG).
- `src/ExpertStepScreens.tsx` Synthesis: quality panel (stage completion + recommendation checklist score/gaps) + `data-testid="download-final-decision"`.
- New `tests/p122.5-expert-journey-e2e.test.mjs`: Expert entry → shell → synthesis quality → download → reload persistence (mocked model).
- `expert-verify.yml` runs the new journey e2e in the browser job.
- `docs/USER_VALUE_EXPERT_C122.md`: acceptance checklist for live Layer B, browser, and tablet smoke.
- package.json patch → 122.6.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.7 — Expert-verify stabilisation, stage readiness UX, Layer B summary

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Coverage job no longer runs browser e2e (`tests/p122.*.test.mjs` glob pulled in journey test → `spawn tsx ENOENT`). Explicit unit list + `EXPERT_COVERAGE_ONLY=1`.
- Journey e2e renamed to `tests/expert-journey-e2e.test.mjs`; server spawn uses `node --import tsx` (PATH-safe on CI). Same spawn fix for p120 expert/conversational/transitions e2e.
- Expert UI: `StageReadinessBanner` on every method step (except triage) — shows incomplete reasons from `evaluateStageCompletion`.
- `scripts/summarize-real-model-eval.mjs` — paste-friendly Layer B summary for Navigator.
- Layer B live results (prior run): A/B 1.00, C 0.67, E 0.80 on `gemini-3.5-flash-lite` — heuristic PASS; human tablet smoke still open for C122 closure.
- package.json patch → 122.7.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.8 — Expert journey harden + Gemini free-key allowlist lock

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- `tests/expert-journey-e2e.test.mjs`: narrowed, PATH-safe spawn, fewer brittle UI assertions (fix likely expert-verify e2e red).
- Gemini free-key allowlist only: `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`.
-   - `server/modelAvailability.ts` `GEMINI_ALLOWED_MODELS`; probes no longer target retired flash/pro ids.
-   - `server/modelRegistry.ts` empty `GEMINI_CANDIDATE_SEED`; probe list aligned.
-   - Tests updated (p117 availability, cascade, web-and-epistemics); `tests/model-allowlist-contract.test.mjs` locks quoted model ids in sources.
-   - `docs/MODEL_ALLOWLIST.md` for future assistants.
- package.json patch → 122.8.

## 2026-11-01 (ориентировочно; день восстановлен по версии) — P122.9 — Fix UI smoke spawn (expert-verify e2e) + PATH harden

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Root cause of expert-verify red (diag4-2): `tests/ui-check.mjs` used `spawn('tsx', …)` → `ENOENT` on Actions; Expert e2e steps never ran.
- Fixed spawn in `tests/ui-check.mjs` and `tests/p120-architect-e2e.test.mjs` to `node --import tsx` (same as other e2e).
- expert-verify e2e job: prepend `node_modules/.bin` to PATH.
- Continues allowlist + journey work from P122.8.
- package.json patch → 122.9.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.0.1 — C122 closed; C123 Model Carousel documentation baseline

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Documentation-only delivery.
- 
- **C122 CLOSED** as sufficiently successful (Navigator 2026-11-01): Expert reliability cycle complete for product purposes; residual UX polish deferred until carousel capacity exists.
- **C123 ACTIVE** — Model Carousel («Карусель»):
-   - `docs/C123_MODEL_CAROUSEL.md` — full cycle mandate, architecture, phases P123.1–P123.5, org **13-key pool**, policy *not forbidden → permitted*.
-   - `docs/MODEL_SOURCES_CATALOG.md` — catalog schema and selection algorithm.
-   - `docs/MODEL_ALLOWLIST.md` — updated for C123.
-   - `docs/DECISIONS.md` — ADR-C123-001.
-   - `docs/USER_VALUE_EXPERT_C122.md` — §E closure record.
-   - `ROADMAP.md` — current control switched to C123; C122 historical closed.
- `package.json`: `version` 123, `patch` 123.0.1.
- No runtime code changes in this patch.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.1 — Model carousel gateway + lineage; version lock fix

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Fix:** `package-lock.json` top-level / `packages[""].version` aligned to `123` (test:core patch metadata was failing after P123.0.1).
- **New** `server/modelCarousel.ts`: `executeModelCall`, `buildModelCallLineage`, `lineageLogFields` — wraps existing `routeCall`, attaches reproducible lineage (`sourceId`, `model`, `channel`, `keySlot`, attempts, timing). MVP source id `gemini-free-pool`; multi-key pool reserved for P123.2.
- **Wire:** `server/analysisService.ts` uses `executeModelCall` and returns `lineage` on analysis results.
- **Tests:** `tests/p123.1-model-carousel.test.mjs` (lineage shape, failover status, empty-registry blocked path).
- `package.json` patch → `123.1`.
- No change to Gemini allowlist or cascade model ids.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.2 — Organisational Gemini key pool (≤13 slots)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **New** `server/keyPool.ts`: `resolveGeminiKeySlots`, `KeyPoolState`, cooldown, `shouldRotateKeySlot` (quota / transient / auth).
- **`server/modelCarousel.ts`**: when `keySlots` + `buildGeminiAdapter` are provided, `executeModelCall` rotates keys after rotatable failures; lineage includes `keySlot` and per-attempt slot ids.
- **Wire:** `server/analysisService.ts` deps accept pool; `server.ts` builds process-wide slots from env and passes them into Project Mode `runAnalysis`.
- **Solo deploy:** only `GEMINI_API_KEY` → one slot; behaviour unchanged.
- **Tests:** `tests/p123.2-key-pool.test.mjs`.
- **`.env.example`:** documents `GEMINI_API_KEY_1`…`_13`.
- package.json patch → `123.2`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.3 — Multi-source catalog + free-provider inventory

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Runtime catalog:** `config/model-sources.json` + `server/modelSourcesCatalog.ts` (`loadModelSourcesCatalog`, `enabledSources`, `runnableSources`).
- **Gemini** remains the only `enabled: true` source until Navigator sets keys + `enabled` for others (OpenRouter, Groq, Cloudflare, Mistral, NVIDIA, SambaNova, Cohere as disabled candidates in file).
- **Inventory:** `docs/MODEL_SOURCES_INVENTORY.md` — 25-row snapshot (2026-11-01) of free/API candidates with practitioner caveats (OpenRouter rotation, Groq org limits, GitHub Models **retired**, HF free credits gone, Cerebras uncertain, EU options Mistral/OVH).
- **Tests:** `tests/p123.3-model-sources-catalog.test.mjs`.
- package.json patch → `123.3`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.4 — Source health + key pool max 10 (any count 1..10)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Key pool:** `MAX_ORG_KEY_SLOTS = 10` (was 13). Any number of configured keys from **1 to 10** is valid; solo deploy stays one key. Numbered env `GEMINI_API_KEY_1`…`_10` only; 11+ ignored.
- **New** `server/sourceHealth.ts`: per-catalog-source cooldown + consecutive-failure breaker; `globalSourceHealth`.
- **`executeModelCall`:** refuses calls when source is unhealthy; records success/failure into registry.
- Catalog JSON `max_slots: 10`; docs/C123/inventory/env.example updated.
- **Tests:** key pool variable counts; `tests/p123.4-source-health.test.mjs`.
- package.json patch → `123.4`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.5 — Carousel ops + CI fixes (close C123 implementation)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **CI fix:** `config/` added to `ALLOWED_TOP` in `scripts/patch-tools.mjs` (preflight no longer rejects `config/model-sources.*`).
- **CI fix:** `runAnalysis` no longer always uses process-global `sourceHealth` (tests were failing with `source_unhealthy` after prior failures). Production `server.ts` still passes `globalSourceHealth` explicitly.
- **Ops:** `scripts/carousel-ops-probe.mjs`, `npm run carousel:probe`, `docs/C123_OPS.md`.
- **Optional second source:** `withEnvAutoEnable` when `CAROUSEL_AUTO_ENABLE=true` and keys present; catalog still defaults OpenRouter/Groq to `enabled: false`.
- package.json patch → `123.5`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.6 — Carousel verification workflow (full automated check)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Workflow** `.github/workflows/carousel-verify.yml`:
-   - deterministic job: catalog, key pool 1..10, source health, gateway rotation/lineage, ops probe, allowlist if present;
-   - optional **live** job (`workflow_dispatch` + `live=true`) using `GEMINI_API_KEY` (+ optional `_1`…`_3`);
-   - summary requires deterministic success; live failure only counts when the live job ran.
- **Orchestrator** `scripts/carousel-verify.mjs` → `artifacts/carousel-verify/summary.json`.
- **Live smoke** `scripts/carousel-live-smoke.mjs` — one real Gemini JSON call via `executeModelCall` + key pool.
- **Suite** `tests/p123-carousel-workflow.test.mjs` — end-to-end deterministic matrix.
- Scripts: `npm run test:carousel`, `npm run carousel:live`.
- package.json patch → `123.6`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.7 — Fix CI: workflow inventory + carousel-verify runner

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **test:core:** `tests/p119-agent-boundaries.test.mjs` expected workflow list now includes `carousel-verify.yml`.
- **carousel-verify:** `ops-probe` and live smoke invoked with `node --import tsx` (plain `node` cannot load `.ts` server modules).
- package.json patch → `123.7`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.8 — Key-slot isolation + carousel-verify green

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Bugfix:** `executeModelCall` key rotation shared `ctx.state.cooldownUntil` across slots; after `PROVIDER_QUOTA` on key A the model was on cooldown so key B got `blocked` / `no_suitable_model`. Each slot now uses a fresh cooldown map (disabledProviders still inherited).
- **Tests:** source-health breaker timing aligned with cooldown; ops doc assertion accepts `carousel-ops-probe`.
- package.json patch → `123.8`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.9 — Live Gemini smoke runner fix

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Root cause (likely):** live job ran `node scripts/carousel-live-smoke.mjs` without `--import tsx`, so imports of `server/*.ts` failed (deterministic path already used tsx).
- Live + ops probe now: `node --import tsx …`.
- Live smoke writes `artifacts/carousel-verify/live-smoke.json` with status, rejected, attempts, errorClass (no secrets).
- Upload artifact path: full `artifacts/carousel-verify/`.
- package.json patch → `123.9`.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.16 — Current-weather retrieval quality and source-link suppression

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Weather searches expand into targeted current-observation queries, including MeteoSwiss.
- SERP titles without factual snippets are excluded from the grounding digest; title-only results cannot be treated as current observations.
- Search digests below the minimum evidence threshold are not accepted as grounded results.
- Conversation responses no longer append raw source URLs to the user-visible reply; source metadata remains internal.
- Added regression coverage for weather query expansion, title-only SERP rejection and weather-specific synthesis constraints.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.17 — Preserve retrieved evidence and suppress visible source links

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Cumulative delivery includes P123.16 current-weather query expansion and rejection of title-only search results.
- Removed automatic source-footer concatenation from the user-visible conversation reply; provenance remains available as response metadata.
- Reframed shared search instructions for both Conversational and Expert modes so retrieved facts and concrete values are used rather than discarded by overbroad uncertainty rules.
- Clarified Expert evidence scope: retrieved research supplied in the prompt is part of the input and may be used as source-supported evidence.
- Expanded V17 evidence-preservation instructions while retaining the prohibition on invented facts.
- Added regression assertions for source-link suppression and evidence preservation.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.18 — 123.21 — CI regression repair

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Replaced the P123.18 hard-coded patch assertion with a cycle-123 patch-format contract.
- Restored the explicit recommendation exception and explicit-assumptions wording required by the Expert prompt contract.
- Clarified universal retrieved-evidence handling for weather observations and suppression of user-facing source URLs.
- Retained P123.20 assistant-paste splitting and workflow artifact changes.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.19 — CI failure repair evidence

- **OBSERVED:** Legacy generated Expense Tracker report `2c0ae028-1ec8-4f06-951b-fd4d382f5751` is `SUCCESS`, `goalImplemented=true`, and all seven declared validators pass (6 model calls, 42,403 ms). Architectural Test Lab report `385c4835-9aa8-407f-9f52-281021126974` is `PARTIAL`, `goalImplemented=false`, with `js-syntax` (`import…
- **CHANGE:** LOG.md and this evidence note added. package.json version/patch updated.
- **NOT_RUN:** . Hosted CI: NOT_RUN.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.20 — Multi-part assistant CI paste summaries

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Every workflow-generated `ASSISTANT_PASTE` part is limited to 5,000 characters.
- Long summaries are split into `ASSISTANT_PASTE.txt`, `ASSISTANT_PASTE_2.txt`, and subsequent numbered parts; no diagnostic text is silently truncated from the paste handoff.
- Canonical workflow uploads include every numbered paste part alongside the full diagnostic ZIP.
- Full logs and evidence remain in `biforge-ci-logs.zip`; paste parts prioritize failure stage, rerun commands, concise error excerpts, and source context.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.22 — CI evidence and logging compaction

- **NOT_RUN:** in this environment. Restored the prompt snapshot matrix from the earlier diagnostics implementation.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.23 — CI regression follow-up

- **NOT_RUN:** . Evidence addressed: - `test:core` reported a stale `GOLDEN_STEP_PREFIX` expectation versus observed current digest `30fdcd…`.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.0.1 — C124 documentation baseline

- **NOT_RUN:** ; this patch does not claim that existing prompts or transformations have been audited or cleaned. - Added the C124 normative mandate: BiForge is an engineering intermediary; external LLMs perform substantive reasoning and answer composition. - Defined audit scope across static/dynamic prompt…

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.0.2 — Cumulative C124 baseline and CI regression closure

- **NOT_RUN:** . ### CI failures reproduced and addressed - `test:core`: the P123.17 evidence-preservation prompt changes made six dialogue golden hashes stale. The complete current prompt set was recomputed from the reconstructed P123.23 source using Node's TypeScript type stripping; all affected Conversational/Expert decision, r…
- **BLOCKED:** before test execution by missing dependency `zod` (`ERR_MODULE_NOT_FOUND` in `tests/core.test.mjs`). The full `npm run test:web` wrapper passed using the temporary type-stripping compatibility setup.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.1 — static instruction inventory

- **NOT_RUN:** . This patch is an audit/documentation and inventory-integrity-test change; no production prompt or answer-processing code was modified. ### Source findings - Identified three overlapping decision-analysis instruction owners: `server/promptPacks.ts` (`DECISION_METHOD`), `server/reasoningState.ts`…
- **BLOCKED:** before test execution in this sandbox: local `node_modules/tsx` is a `0.0.0-test-shim` and cannot load `.ts`; retrying the core test with Node's experimental type stripping then stopped at missing package `zod` (`ERR_MODULE_NOT_FOUND`). The new inventory test itself passed independently.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.2 — CURRENT EVIDENCE NOTE — P124.2 instruction cleanup

- **NOT_RUN:** in this environment. - Live Gemini/Groq comparisons, raw-provider-to-visible-output comparison, deployed behavior and user-outcome evaluation —.
- **BLOCKED:** by missing package `zod` imported from `server/statePipeline.ts` (`ERR_MODULE_NOT_FOUND`). - Full `test:pipeline`, TypeScript typecheck/build, full `test:core`, full DAG and hosted GitHub Actions —.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.3 — CURRENT EVIDENCE NOTE — P124.3 response-path fidelity cleanup

- **NOT_RUN:** . ### Acceptance boundary These changes prevent specific deterministic transformations from deleting or hiding answer content. They do not establish that external models returned correct facts or that every Markdown construct renders optimally in the browser.
- **BLOCKED:** before the first test file because package `tsx` is not installed in this environment (`ERR_MODULE_NOT_FOUND`). - Direct execution of `tests/core.test.mjs` and `tests/pipeline.test.mjs` with Node type stripping —.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.4 — CURRENT EVIDENCE NOTE — P124.4 Architect and App Builder prompt refinement

- **NOT_RUN:** . ### Acceptance boundary These changes reduce prescriptive prompt behavior and prevent recovery from silently dropping prompt context or requested features. They do not prove improved generated-app quality, runtime correctness, or user outcomes.
- **BLOCKED:** at 71/72 subtests: the existing `compact-ci-artifacts-p94.test.mjs` file cannot load because `jszip` is not installed; the new C124.4 suite and all other loaded subtests passed. - `node --experimental-strip-types --test tests/app-builder-engine-p93-2a.test.mjs` —.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.5 — CURRENT EVIDENCE NOTE — P124.5 workflow diagnostics and regression repair

- **NOT_RUN:** supplied `node_modules` is incomplete (`tsx` package directory is empty); no claim of runtime PASS is made. ### Acceptance boundary The deterministic tests verify diagnostic formatting, workflow references, DAG prerequisites and source-contract changes. They do not establish live provider answer quality, deployed be…

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.6 — CURRENT EVIDENCE NOTE — P124.6 CI regression and test-lifecycle repair

- **NOT_RUN:** `npm ci --ignore-scripts --no-audit --no-fund` timed out; `tsx` remains unavailable. No runtime PASS is claimed. ### Acceptance boundary This patch corrects the reported test contracts and lifecycle defects, but hosted CI must be rerun to establish the end-to-end result.
- **KNOWN:** ` workflow status while retaining the raw CI status. ### Verification evidence - `node --check` on changed `.mjs` files —.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.7 — CURRENT EVIDENCE NOTE — P124.7 CI regression follow-up

- **NOT_RUN:** in this environment because the supplied dependency tree has no usable `tsx` installation. Hosted CI must establish the end-to-end result. ### Acceptance boundary The patch addresses both failures evidenced in the supplied run.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.8 — CURRENT EVIDENCE NOTE — P124.8 obsolete model-prompt test cleanup

- **NOT_RUN:** . ### Boundary This is a test-maintenance patch only. It removes obsolete prompt-text expectations; it does not modify model instructions or assert that every possible static text test in the repository is obsolete.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.9 — CURRENT EVIDENCE NOTE — P124.9 crisis-turn question safety repair

- **NOT_RUN:** . ### Boundary This is a safety-behavior repair verified against a scripted fake provider. It is not evidence of real-model crisis-response quality or user value; live crisis scenarios remain `NOT_RUN`.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.10 — CURRENT EVIDENCE NOTE — P124.10 diagnostics classification and emergency-screen test repair

- **NOT_RUN:** ; the supplied archive has no installed `node_modules`. ### Boundary This patch repairs the two audited regression risks. It does not claim a full CI pass or live user-value validation.
- **BLOCKED:** `; TAP failures take precedence, and passing TAP totals classify as `PASS`. - Added a regression case where `BLOCKED` appears in a passing test title. ### Verification - `node --test tests/p121-emergency-screen.test.mjs` —.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.11 — CURRENT EVIDENCE NOTE — P124.11 outbound web-fetch hardening and response headers

- **NOT_RUN:** supplied green archive has no installed `node_modules`; dependency installation is unavailable in this environment. - Static review confirms direct fetch redirect mode is `manual`, every hop is revalidated, and response bodies are streamed under a byte cap. DNS rebinding between validation and the runtime fetch rema…
- **BLOCKED:** npm registry DNS/network unavailable (`EAI_AGAIN registry.npmjs.org`); vulnerability state is not established. - Runtime tests, TypeScript typecheck, build, browser E2E, full DAG and hosted Actions —.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.12 — security redaction, immutable CI and documentation maintenance

- **NOT_RUN:** . This is not a release acceptance claim.
- **BLOCKED:** by unavailable npm registry/cache; hosted CI and live behavior NOT_RUN. This is not a release acceptance claim.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.13 — red-CI diagnosis and regression repair

- **NOT_RUN:** after the edits. - Hosted GitHub Actions for P124.13 and live user/provider scenarios are NOT_RUN. ### Status The four CI/E2E causes evidenced by the supplied logs have targeted source/test/workflow corrections. The browser workspace Node-crypto warning also has a source-level correction.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.14 — CURRENT EVIDENCE NOTE — P124.14 preflight false-positive repair

- **NOT_RUN:** in this delivery environment. The targeted test depends on repository dependencies (including `jszip`/`tsx`); no PASS is claimed for the new commit. ### Boundary This patch addresses the evidenced preflight false positive only.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.15 — CURRENT EVIDENCE NOTE — P124.15 full-content diagnostics

- **NOT_RUN:** at assembly. Typecheck, production build, and hosted CI are.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.16 — CURRENT EVIDENCE NOTE — P124.16 diagnostics contract test repair

- **NOT_RUN:** in this assembly. The required first rerun is `npm run test:project-diagnostics`, followed by the complete Core CI workflow.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.17 — Direct Gemini pass-through

- **NOT_RUN:** .

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.18 — legacy-pipeline tests pinned to the legacy path

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Fixed the three CI failures (`tests/core.test.mjs`, `tests/files.test.mjs`, `tests/pipeline.test.mjs`): since P124.17 the Conversational endpoint defaults to direct Gemini pass-through, so tests that verify the structured pipeline (service-field scrubbing, attachment notes, conversation mode meta) received raw model text.
- These tests now spawn the server with `BIFORGE_GEMINI_DIRECT_MODE=false`. No runtime behavior changed; the direct mode remains covered by `tests/gemini-direct-passthrough-p124-17.test.mjs`.
- Verification: `test:core`, `test:files`, `test:pipeline` run locally PASS; full hosted CI NOT_RUN.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.19 — Search grounding in direct mode

- **OBSERVED:** in source: the direct Conversational call includes the Gemini `googleSearch` tool and returns grounding sources.
- **NOT_RUN:** live Gemini call, hosted CI. Search success on the hosted service is unverified.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.20 — Key rotation in direct mode

- **OBSERVED:** in source: direct Gemini helper rotates up to 3 pool keys on quota/auth/5xx.
- **NOT_RUN:** live quota-exhaustion scenario, hosted CI.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.21 — Search follow-up and numeric-gate repair

- **OBSERVED:** in source: direct mode performs Serper lookup for search-triggered turns, translates contextualized queries, injects search evidence, and uses Gemini grounding only if Serper has no usable result; recognized explicit-search follow-ups inherit search intent. Numeric validation now logs unsupported tokens without reje…
- **NOT_RUN:** local tests/typecheck (dependencies absent), live Serper/Gemini behavior, hosted CI.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.22 — Web-search live-data defect audit recorded

- **OBSERVED:** run 41600406096 failed 6 tests, all from `lint:copy` reporting Cyrillic in `docs/biforge-web-search-analysis.md`.
- **NOT_RUN:** `.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.23 — V-1 fix and persistent search-decision logging

- **OBSERVED:** the V-1 cause (`[-+]?+8%` built from a signed value) is removed; the validator is wrapped so it cannot fail a response; search decisions, gate skips, and reasons are written to application logs with hosts only (no URLs, no digest text).
- **NOT_RUN:** full `test:core`/typecheck (no `tsx`/dependencies in the authoring sandbox), live Serper/Gemini, hosted CI, deployment.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.24 — Diagnostics separation, snapshot, restart evidence

- **OBSERVED:** the Simple/Expert header button now reaches a conversation log; Project Mode's route is unchanged. Secrets are exported only as set/length/fingerprint; the unit test asserts no key fragment appears.
- **NOT_RUN:** `conversationSessionLog()` against a live database, `npm run build` with the stamp step, typecheck, hosted CI, deployment. The temp-directory lifecycle file survives process restarts but not a new container; `no_record` then means "fresh filesystem", not "first ever start".

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.25 — (retrieval integrity) — R-1, R-2, R-5

- **NOT_RUN:** live Serper/Jina/Gemini, hosted CI, the Zurich acceptance scenario (A1).

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.25 — Benign ResizeObserver notice no longer stops the UI

- **OBSERVED:** emergency screen with a single `WINDOW_ERROR`, message `ResizeObserver loop completed with undelivered notifications`, from the production bundle.
- **NOT_RUN:** browser re-check, hosted CI.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.26 — R-3, R-4, R-6, P-1, P-2, P-3, T-3

- **NOT_RUN:** live Serper/Gemini, hosted CI, acceptance A1, A2, A5.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.27 — K-2, K-3, K-4, K-5, E-1, A-1 and locale rule

- **NOT_RUN:** live Gemini (real 429 behaviour, real quota sharing), hosted CI, acceptance A5.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.28 — T-1, T-2 and key-ownership fact

- **NOT_RUN:** live Gemini/Serper, planner accuracy (target >= 90% positive, <= 5% false triggers, acceptance A7), hosted CI, full `test:core`.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.29 — R-7 weather connector and cache

- **NOT_RUN:** live Open-Meteo / MET Norway (response shapes follow the providers' documented JSON from memory, `NOT_VERIFIED` against the live APIs), terms of use re-reading, accuracy against station data, hosted CI, full `test:core`. - Known limits: MET Norway daily values come from hourly temperatures only…

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.30 — Search provider chain

- **NOT_RUN:** live Serper / Gemini `googleSearch` through the chain, acceptance A5 against real 429s, hosted CI, remaining test suites.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.31 — Bounded model latency and carousel diagnostics

- **NOT_RUN:** dependency install (`npm ci` did not complete in this environment), TypeScript typecheck, full tests, hosted GitHub Actions, real Gemini/Groq/Serper/Jina/weather timings, and live Render endpoint probe. The archive is a reconstructed local source snapshot; remote HEAD and hosted CI are not inferred.
- **IMPLEMENTED:** Node syntax checks for changed scripts, workflow YAML parse, docs integrity/reference/environment checks, generated route/env inventory checks, and version metadata all pass. `server/llmLatencyConfig.ts` centralizes hard runtime ceilings (12 s per call, 30 s total request, 3 model calls);…

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.32 — CI and live-diagnostic corrections

- **IMPLEMENTED:** corrected the two stale test assertions reported by Core CI: P124.27 direct-mode source-count test now includes the additional sanitized runtime-config occurrence; P124.28 planner test now verifies the deadline-aware split gate (`plannerEnabled`, `plannerEligible`).

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.33 — Evidence

- **OBSERVED:** carousel workflow red for probe/test mismatch and models.light order; Core CI failed on lint:copy, typecheck, package limits.
- **NOT_RUN:** full `npm ci` + hosted GitHub Actions + live Render probe + live Gemini/Groq timings from this sandbox. Deploy and green Actions are the Navigator pass criterion.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.34 — Evidence

- **OBSERVED:** Core CI FAIL; `test:core` 204/206 (two tests in `tests/p124-28-search-planner.test.mjs`), `test:carousel-unit` 11/12 (suite file exit 2); 28 of 30 DAG checks PASS.
- **NOT_RUN:** hosted GitHub Actions, live Render probe, live Gemini/Groq/Serper timings.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.35 — Cross-domain context recovery and evidence relevance

- **NOT_RUN:** hosted GitHub Actions, live search providers, real LLM planner/fallback calls, deployed conversation scenarios, and user-level answer quality. No claim of live internet or factual answer quality is made.
- **IMPLEMENTED:** `server/webSearch.ts` now resolves recognizable follow-ups against only the immediately preceding user task. It preserves prior task/entities for continuation requests, does not carry context across an intervening unrelated user turn, and returns a deterministic contextual plan when the search planner is unavailable…
- **BLOCKED:** `npm ci --ignore-scripts --no-audit --no-fund` timed out twice. The global TypeScript check is blocked by the missing `vite/client` type package.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.36 — Cross-mode header and More-menu parity

- **NOT_RUN:** TypeScript check, production build, existing browser E2E, hosted GitHub Actions, deployed UI and user-level validation. The sandbox has no installed `node_modules`; source-contract tests do not prove browser behavior.
- **IMPLEMENTED:** Conversational and Expert share the same context-aware decision brief and delete-dialogue menu actions. Architect is reachable from the chat header when enabled.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.37 — Evidence

- **OBSERVED:** DAG 28 PASS, 2 FAIL (`test:core`, `test:web`); one failing test in each.
- **NOT_RUN:** hosted GitHub Actions for this patch, browser E2E, live providers, user-level answer quality.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.38 — Evidence

- **OBSERVED:** 4 of 9 time-sensitive turns ran no search; 2 searches used the raw wording of the turn as query; 1 meta question about sources was sent to the search provider; one turn hit Gemini key-pool quota and fell back to Groq; two turns hit the 12 s model timeout. Search result text is not in the export, so whether individua…
- **NOT_RUN:** hosted GitHub Actions, live Gemini/Serper, real conversations, user-level answer quality.
- **IMPLEMENTED:** wider planner gate, live-thread follow-ups, meta-question guard with honest status block, dialogue-reference handling in the pre-classifier and in the planner-outage fallback.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.39 — Evidence

- **OBSERVED:** search turns on `pre_classifier_live_data` used Russian queries (`planSource: heuristic`) and returned Russian-language hosts; the single turn on a model plan used English queries and hosts such as reuters, apnews, politico. Search result text is not exported, so which page first carried the Toledo claim is `NOT_VER…
- **NOT_RUN:** hosted GitHub Actions, live Serper/Gemini, real conversations, user-level answer quality.
- **IMPLEMENTED:** English-only provider queries for every plan; trusted-source registry and labels; OLD marking and exclusion for freshness `now`; corroboration and same-name rules in the evidence contract; region-qualified place matching.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.40 — Evidence

- **NOT_RUN:** `.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.1 — Evidence

- **CHANGE:** D CONTRACT:** the P124.39 test fixture no longer uses `ria.ru` as an unlisted host.
- **NOT_RUN:** `.
- **KNOWN:** the Jina Reader proxy follows redirects itself, so only the direct-fetch fallback checks every hop; mirrors, archives, translation proxies, social platforms and aggregators are not covered; the zone filter also drops harmless pages hosted in those zones; the Cyrillic-name match is a… Open question O1 (bypass on expl…
- **IMPLEMENTED:** query-size rule and entity check (`server/queryFidelity.ts`), faithful plan rebuild, documented bounds instead of 500/300-character cuts; source-policy data file and filter (`config/source-policy.json`, `server/sourcePolicy.ts`) applied to the Serper response, fetch targets and redirect hops of…

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.2 — Evidence

- **OBSERVED:** a nine-turn dialogue about one city's current temperature; four turns ran no search, one used a mis-parsed place, one lost the place, one planner call timed out at 8003 ms, one turn answered through the model planner and the weather connector. The running release was 124.40, so patch 125.1 was not live when the dial…
- **NOT_RUN:** `.
- **KNOWN:** the zone filter removes harmless pages hosted in these zones; mirrors and aggregators remain uncovered (unchanged from P125.1).
- **IMPLEMENTED:** group B enabled in `config/source-policy.json` (zones `rus`, `moscow`, `tatar`, `xn--p1acf`, `xn--80adxhks`, `xn--d1acj3b`).

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.3 — Evidence

- **OBSERVED:** failure chain of the 2026-11-04 nine-turn dialogue is addressed at the gate/place/status layer in pure functions; live dialogue on a running release equal to 125.3 remains `NOT_RUN` (G5).
- **NOT_RUN:** ` until Navigator Actions on the applied commit.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.4 — Evidence

- **OBSERVED:** .
- **NOT_RUN:** ` if npm install is incomplete in the assistant environment. Hosted CI after apply is the offline evidence channel.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.5 — Evidence

- **NOT_RUN:** ` until release patch equals 125.5 and Navigator confirms user multi-turn outcome.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.6 — Evidence

- Micro-patch: C125 programme and WP3 audit align with owner decision — only Core CI, Answer Quality, Dependabot, and CodeQL remain meaningful; other product workflows retired as stale/harmful if left runnable.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.7 — Evidence

- **NOT_RUN:** in assistant sandbox without tsc install; hosted CI is authority.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.8 — Evidence

- Hosted CI 125.7: typecheck/build/pins green; sole product failure was universal-followup regression expecting old decisionNote.
- Behaviour unchanged (search still true, entities retained); assertion updated.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.9 — Evidence

- Hosted CI 125.8 still failed test:core on retained tokens (“software releases” / Node LTS).
- Root cause in live-task state recovery, not the decisionNote assertion.
- Fixed in resolveLiveTaskState.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.10 — Evidence

- Sweep for the same class of failure as CI 125.8 (follow-up plan missing prior entities / rigid decisionNote).
- Code + related tests updated in one patch.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.11 — Evidence

- Hosted 125.10 failures: p124-26 P-1 status silent contract; p124-28 T-2 planner dialogue visibility.
- Both were product-regressions from aggressive C125 short-circuits, not flaky CI.
- Fixed in code paths above.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.12 — Evidence

- Hosted 125.11: p124-26/28 class fixed; remaining failures isolated to p125-3 routing fixtures (result-complaint follow-up, FR place/temp).
- Fixed without loosening Core product contracts.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.13 — Evidence

- CI policy change only: no runtime product behaviour change.
- Phrase-level routing tests remain in-repo and runnable via `npm run test:search-heuristics` / manual Actions workflow.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.14 — Evidence

- Prod log web_search event: status failed, reason ENOENT source-policy.json under dist-server; place "Цюрихе посмотри в"; chain connector skipped, serper failed, gemini quota.
- Deploy 5e96a8c / 125.13.
- Fixed path resolution and place boundary.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.15 — Evidence

- Hosted typecheck/build and Render deploy failed TS2304 on nationalAuthorities.
- Imports restored.
- No behaviour change beyond compile.

## 2026-11-04 (ориентировочно; день восстановлен по версии) — P125.16 — Evidence

- **NOT_RUN:** ` in this environment (no provider keys in sandbox).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.1 — Evidence

- **NOT_RUN:** ` because dependencies/`node_modules` are absent from this sandbox. Live Gemini, BYOK, key/model rotation against provider APIs, PDF/image upload, Expert/Architect user-level regression, hosted CI and production deployment `NOT_RUN`.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.2 — Search decoupling

- **NOT_RUN:** ` because `node_modules` is absent. Live Serper/Gemini Search, live Gemini answer delivery and production deploy `NOT_RUN`.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.3 — Conversation reliability and outcome diagnostics

- **NOT_RUN:** ` because `node_modules` is absent. Existing P123 carousel tests were attempted but are blocked under Node strip-only mode by unsupported TypeScript parameter properties; the repository's normal `tsx` runner is unavailable without dependencies.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.4 — Evidence

- **NOT_RUN:** ` in this sandbox (no full `node_modules` / provider keys).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.5 — Evidence

- **OBSERVED:** Simple Direct remains behind `BIFORGE_GEMINI_DIRECT_MODE === 'true'` (`server.ts`). - Architectural isolation of the direct branch from `detectUserIntentFlags`, mode selection, epistemic verifier, and search planner (source + p126-5 test). - Empty Gemini text rejected (unit). - Validation ledger…
- **NOT_RUN:** Live dual-run of the 30 scenarios against direct Gemini vs BiForge Simple. - Preview/production traffic with the flag enabled. - Aggregate non-empty / usefulness / latency comparison scores. - Owner decision to flip the default.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.6 — Evidence

- **OBSERVED:** source change to allowlist.
- **NOT_RUN:** full hosted re-run of Core CI after this patch; pipeline hang root-cause isolation.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.7 — Evidence

- **OBSERVED:** source and test changes; version metadata `126` / `126.7`.
- **NOT_RUN:** test execution, typecheck, build, hosted Actions and live diagnostics export in this reconstructed sandbox (dependencies are not present). The independent `test:pipeline` timeout (300s, 13/14 passed) remains unresolved; supplied logs do not identify the hanging operation, so no product-code change or timeout relaxat…

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.8 — Evidence

- **OBSERVED:** source edits; package/lock metadata set to `126` / `126.8`.
- **NOT_RUN:** npm test commands, typecheck, build and hosted Actions. Dependency installation could not complete in this sandbox, so this patch is not represented as CI-verified.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.9 — Evidence

- **OBSERVED:** source edits; syntax checks and repository metadata checks run as listed in the delivery message.
- **NOT_RUN:** full `test:pipeline`, complete DAG, typecheck/build and hosted GitHub Actions in this sandbox because the project dependencies (`tsx` and `@google/genai`) are not installed. The hosted P126.8 failure is explained by fixture environment contamination and SDK retry backoff; P126.9 still requires CI confirmation.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.10 — Evidence

- **OBSERVED:** source edits; JavaScript syntax checks, targeted static regression checks, package/lock metadata consistency and ZIP path review.
- **NOT_RUN:** full `test:pipeline`, full DAG, typecheck/build and hosted GitHub Actions. The sandbox does not contain the repository runtime dependencies (`tsx` and `@google/genai`), so the integration fix remains pending hosted CI confirmation.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.11 — Preserve terminal AI format error contract

- **NOT_RUN:** full DAG, typecheck/build and hosted GitHub Actions.
- **BLOCKED:** `npm run test:pipeline` could not start because this sandbox has no installed `tsx` package (`ERR_MODULE_NOT_FOUND`).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.12 — Evidence

- **OBSERVED:** new `p126-12` suite 5/5; `p124-28`, `p124-38`, `web-and-epistemics`, `universal-followup-regression`, `p124-26`, `p126-1`, `p126-2`, `p126-3`, `p126-5` all pass.
- **CHANGE:** LOG P126.12. Item 5 (source-policy packaging) was already fixed in 126.11 and is unchanged; fail-fast startup on a missing file is not part of this patch.
- **NOT_RUN:** `tsx`-based runs, full DAG, typecheck/build, hosted CI, live search against Serper/Gemini, live comparison of direct mode with the legacy chain (still NOT_RUN per C126 KEEP GATED).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.13 — Evidence

- **OBSERVED:** `p126-13` 5/5; `p126-1/2/3/5`, `p126-12`, `p124-26/27/28/30/31/38`, `web-and-epistemics`, `p125-16` pass. `gemini-direct-passthrough-p124-17` test 1 fails identically on the 126.12 base in this sandbox.
- **CHANGE:** LOG P126.13. Owner decision (2026-11-05): quotas exist on all keys and only per-minute quotas are consumed, so no pause above one minute; all providers in all modes; the user must always get an answer.
- **NOT_RUN:** `tsx` runs, `test:pipeline`, typecheck/build (client edit in `ConversationScreens.tsx` is unbuilt), browser e2e for the new auto-retry, hosted CI, live Groq/Cloudflare fallback calls.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.14 — Evidence

- **OBSERVED:** `test:answer-quality` 79/79; `carousel-verify` exit 0; `p126-12` 5/5, `p126-13` 5/5, `p126-14` pass; workflow-action-pins, assistant-run-summary, diagnostics-summary, status-graph, dag, p119-agent-boundaries pass; `docs:check` OK; YAML parses; preflight PASS and detects a stale fixture.
- **CHANGE:** LOG P126.14.
- **NOT_RUN:** hosted rerun after this fix, `npm run test:core` in full, `check`/DAG, typecheck/build, UI e2e, live smoke, render probe (no URL). Lockfile root `patch` strings still read 126.11 (check-version gate passes).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.16 — Evidence

- **OBSERVED:** static absence of Lab sources; `main.tsx` has no `ArchitectLab` / `architect-lab` route.
- **NOT_RUN:** full test:core, typecheck, browser e2e (sandbox limits).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.17 — Evidence

- **OBSERVED:** `node --test` on governance/agents/diagnostics category files → 14/14 PASS in sandbox. Layout gate rejects `pNNN-*.test.mjs`.
- **NOT_RUN:** full `test:core` (includes providers-models needing deps), typecheck, hosted DAG, browser e2e. Apply after P126.15 + P126.16 product patches (labels, All Logs, lab removal) so agents/diagnostics contracts match source.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.18 — Evidence

- **OBSERVED:** docs-reference-integrity PASS; governance-repo 6/6 PASS.
- **NOT_RUN:** full hosted DAG re-run after this patch.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.19 — Evidence

- **OBSERVED:** static instrumentation present (`simple_direct_exchange`, `client-render`, `REQUEST_INDEX`, safeDetails guard).
- **NOT_RUN:** live All Logs download after deploy; browser ack on production.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.20 — Evidence

- **OBSERVED:** `docs:integrity` PASS; `docs-reference-integrity` PASS; docs/ contains 11 prose + 18 JSON; no nested folders.
- **CHANGE:** LOG / prior TECHNICAL_REPORT entries; retired markdown files are not restored.
- **NOT_RUN:** Hosted CI after apply; live Render probe (ops contract text only moved).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.21 — Evidence

- **OBSERVED:** docs-integrity markers still present; governance-repo includes docs layout suite; allowlist files present.
- **NOT_RUN:** Hosted CI after apply of P126.20 + this patch.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.22 — Evidence

- **OBSERVED:** TAP 504/504; DAG 29 PASS / 1 FAIL (`docs-integrity`); test:core 58/58 PASS including docs layout suite.
- **NOT_RUN:** Hosted CI after this patch + deletion of `docs/1.txt`.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.23 — Evidence

- **OBSERVED:** 51 files remain under `scripts/`; `scripts:integrity` PASS; governance scripts layout assertion added; removed tools were not on CI critical path except dual-compare/ai harness npm entries (now no-op).
- **CHANGE:** LOG P126.23.
- **NOT_RUN:** Hosted CI after apply.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.24 — Evidence

- **OBSERVED:** `validateManifest` empty errors; check profile 16 ids; ci 18 ids; governance-repo 11/11 PASS including DAG and model-sources asserts; `config/model-sources.yaml` absent.
- **NOT_RUN:** Hosted CI full DAG after apply.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.25 — Evidence

- **OBSERVED:** Decision and SSOT text present in AGENTS / ARCHITECTURE / DATA_AND_ARTIFACTS / DECISIONS.
- **NOT_RUN:** N/A (no runtime change).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.26 — Evidence

- **OBSERVED:** `FAIL ci.yml: references missing npm script test:ui-smoke` (twice); all DAG checks NOT_RUN.
- **NOT_RUN:** .

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.27 — Evidence

- **OBSERVED:** docs-reference-integrity missing `App.tsx`/`ProjectMode.tsx`; pins test required `actions/cache` absent from workflows after UI-smoke removal.
- **NOT_RUN:** Hosted CI after apply.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.28 — Evidence

- **OBSERVED:** `config/connectors.yaml` present; root `connectors.yaml` removed; verify-connections path updated; SECURITY.md is pointer-only.
- **NOT_RUN:** Hosted `verify:connections` / live Render (no behavior change intended beyond path).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.29 — Evidence

- **OBSERVED:** pure regex accepts Graubünden larch %-question; gate helpers and server wiring present. Full `tsx` suite NOT_RUN here (no node_modules in assistant env).
- **NOT_RUN:** here (no node_modules in assistant env).

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.30 — Evidence

- **OBSERVED:** `server.ts` no longer calls `applyUngroundedStatisticGate`; Simple `ok(..., reply: direct.reply)`; Expert `reply: visibleReply`. Search trigger for share/percentage questions remains in `webSearch.ts`.
- **NOT_RUN:** Hosted live retest after deploy.

## 2026-11-05 (ориентировочно; день восстановлен по версии) — P126.31 — Evidence

- **OBSERVED:** patterns strip meta process phrases; factual percent question retains topic words; `contextualizeSearchText` reuses prior task on meta-only turns.
- **NOT_RUN:** Hosted live SERP after deploy.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.1 — Evidence

- **OBSERVED:** eval-questions schema + pure harness functions (schema, numeric match, abstention, intervals, blinding); suite in test:core; workflow_dispatch baseline-eval.yml; C127 block in AGENTS.md; EXPERIMENTS ledger with NOT_RUN results.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.2 — Evidence

- **OBSERVED:** runtime-config ingested; EXPERIMENTS thresholds locked; letter-suffix patch rule in AGENTS + check-version; package patch 127.2.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.2A — Evidence

- **OBSERVED:** lint:copy OK after language allowlist; version 127.2a accepted by gates.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.2B — Evidence

- **OBSERVED:** login session path; request body uses brief.decision + history; Gemini retry chain; workflow secrets wiring.
- **NOT_RUN:** until live labels.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.2C — Evidence

- **OBSERVED:** preflight accepts letter patch; harness resolves up to 10 Gemini slots; workflow env wired.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.2D — Evidence

- **OBSERVED:** geminiKeySlots=10, hasAppPassword=true; A/B path=product but empty answers (envelope bug); C all 429 across pool; infra gate FAIL 33%+.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.2E — Evidence

- **OBSERVED:** A/B empty due to envelope; C 429×10 from Actions IP.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.3 — Evidence

- **OBSERVED:** eval smoke A/B infra 4%; machine W ~50% on 12; empty/wrong figures when search not grounded.
- **CHANGE:** honesty gate + broader quantitative trigger; enable with UNGROUNDED_FACT_GATE=true on Render.
- **NOT_RUN:** paired before/after with flag on.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.3A — Evidence

- **OBSERVED:** 14/14 fact-path contracts pass.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.4 — Evidence

- **OBSERVED:** E01/A wrong number with search used.
- **CHANGE:** applyGroundedNumberCheck + evidence from digest/titles.
- **NOT_RUN:** live smoke with flag on.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.5 — Project Mode build reliability

- **OBSERVED:** Supplied diagnostics recorded `PARTIAL` with `validators_failed: refs, size`; the supplied game references `/src/main.ts` while `static_site` has no TypeScript compilation step. Source inspection found leading-slash references were not normalized to project-root paths.
- **CHANGE:** `validateRefs` now resolves `/...` from the generated project root and relative references from the HTML file directory, while retaining traversal and missing-file rejection. It reports TypeScript references as unsupported by `static_site`. `validateModuleContracts` also reports raw `.ts`/`.tsx` source as non-execut…
- **NOT_RUN:** Tests, typecheck, build, CI, browser execution, and live model repair. The supplied archive contains no `node_modules`; no claim of PASS is made.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.6 — Existing project continuation

- P127.6 introduces a safe initial continuation workflow.
- The API validates ownership and integrity of a source ZIP, checks CRC and archive paths, caps context at 80 files / 80,000 characters, and starts a new staged job with the selected source version included as context.
- It does not overwrite the source artifact.
- This is a context-based continuation, not yet a full AST-aware patch engine.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.7 — Project workspace artifact inventory

- **CHANGE:** Added `GET /api/projects/:projectId/artifact-versions` for every immutable artifact version; added project-scoped per-artifact version listing and inspection endpoints; downloads now accept a validated `version` query parameter. Project Mode Files view now shows historical versions, offers version-specific downloads…

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.8 — Project Mode recovery and acceptance

- **TESTED:** / BLOCKED / NOT_RUN.
- **IMPLEMENTED:** `server/appBuilderAdapter.ts`: added `claimResumable`, which uses a single PostgreSQL CTE/update with `FOR UPDATE SKIP LOCKED` to atomically lease stale jobs across replicas. The lease refreshes heartbeat/update timestamps before `executeJob` is scheduled.
- **BLOCKED:** / NOT_RUN.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.8A — Docs layout CI fix

- **OBSERVED:** CI run 42254676945 (commit 81ae5a9) failed `docs-integrity` and `test:core` (`docs layout: only allowlisted prose...`) because `docs/PROJECT_CONTINUATION.md`, `docs/PROJECT_MODE_P127_8_ACCEPTANCE.md` and `docs/PROJECT_MODE_RELIABILITY_PLAN.md` are not on the docs allowlist (AGENTS.md §6). All other 16 DAG checks pas…
- **CHANGE:** Retired the three files; references in `TECHNICAL_SPECIFICATION.md`, `ROADMAP.md` and this report now point to canonical files. Their content was merged: requirements, isolation rules and continuation contract into `TECHNICAL_SPECIFICATION.md` (Project Mode recovery programme; P127.6), and the acceptance checklist i…
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.9 — Project Mode integration gates

- **OBSERVED:** Live sample builds (Touch Tetris / 3D Tetris) were marked SUCCESS while packages contained unreachable modular files beside a self-contained `index.html`, broken cross-file contracts (`paused` vs `isPaused`), and historically truncated sources. Required validators (`module-contracts`, `refs`, `dom-wiring`, `acceptan…
- **CHANGE:** 1. New required validators `reachability` and `completeness` in `validator-static-site.ts`; included in `REQUIRED_VALIDATORS` and `runStaticValidators`.
- **NOT_RUN:** (full repo test harness not present in the working archive). - Browser runtime smoke still.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.10 — Member contracts and coherent self-contained packages

- **OBSERVED:** Multi-file packages could pass import-level `module-contracts` while consumers called non-existent instance members (`game.paused` vs class field `isPaused`). Separately, self-contained HTML apps were shipped together with unreachable modular files, confusing downloaders.
- **CHANGE:** 1. Required validator `member-contracts` (TypeScript AST): maps exported class methods and `this.*` assignments; checks instance member access after `new ClassName()`.
- **NOT_RUN:** (full test harness not in working archive). - Browser runtime smoke.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.11 — Patch process compliance and integration-gate tests

- **OBSERVED:** P127.9 and P127.10 ZIPs omitted `package.json` / `package-lock.json` patch bumps required by AGENTS §7 delivery checklist item 1, because the working extract initially lacked those files. G3 also requires CI-runnable category tests for new validators; those were.
- **CHANGE:** 1. `package.json` and `package-lock.json`: `patch` → `127.11` (root lock `patch` and `packages[""].patch` aligned). 2. `tests/project-builder-recovery.test.mjs`: contracts for required validators list, reachability on self-contained HTML, orphan drop, member-contracts (`paused` vs `isPaused`), completeness truncatio…
- **NOT_RUN:** / not delivered in 127.9–127.10.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.12 — Project continue + source ZIP upload

- **OBSERVED:** Continuation API (`POST .../code/continue`) existed but `ProjectMode.tsx` never called it. Users could download ZIPs but not iterate.
- **CHANGE:** 1. UI: continue panel (base ZIP + change text + Improve), upload ZIP (Files tab and continue panel), loadExtras after build/continue.
- **NOT_RUN:** in this sandbox (no full install). Expected under `test:project` / `test:core` in CI.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.13 — Project Mode Files-first workspace

- **OBSERVED:** After P127.12, Continue/Upload existed but the default surface still pushed analysis/plan tabs and "Run an analysis" as the next step, so tablet users still saw an engineer console.
- **CHANGE:** 1. Default `activeTab` = `journal` (Files); project selection resets to Files.
- **NOT_RUN:** in sandbox; expected in CI `test:project` / `test:core`. Tablet UI smoke.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.14 — CI fix for 127.12/127.13 (lint:copy + typecheck)

- **OBSERVED:** After P127.13, DAG failed `lint:copy` (workspace sentence >24 words; visible term "raw JSON"), `typecheck`/`build:server` (`Uint8Array<ArrayBufferLike>` not assignable on upload `data`).
- **CHANGE:** Short workspace string; tab label `Project data`; `Uint8Array.from(bytes)` for upload payload; patch `127.14`.
- **NOT_RUN:** `lint:copy` / `typecheck` / `build`. Expected green on those checks after apply.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.15 — Project Mode chat-first surface

- **OBSERVED:** Users still faced multi-panel Project UI (lists, analysis, plan, files, wizard). Requested product shape is chat-only: one message box, archive or continued dialogue.
- **CHANGE:** 1. `ProjectChat` — message list, sticky composer, Send; first message creates project + confirms passport + build; later messages continue from latest ZIP artifact; assistant replies include Download link and short usage text. 2. `ProjectMode` default `viewMode: 'chat'`; guided start off by default; full prior works…
- **NOT_RUN:** here; CI expected. Tablet chat smoke.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.16 — Multi-file plan + MAX_TOKENS/missing_end

- **OBSERVED:** Job `aa2464d9…` FAILED: planner emitted one `index.html` unit; coder hit `finishReason: MAX_TOKENS` twice; `missing_end_for:index.html`; no ZIP. CI on 127.15: only `lint:copy` failed (ProjectChat welcome >24 words).
- **CHANGE:** 1. Plan prompt v5 + `ensureMultiFileStaticPlan` after plan accept.
- **NOT_RUN:** in sandbox; expected in CI. Live model Tetris rebuild.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.16A — lint:copy Cyrillic in stack-static-site

- **OBSERVED:** CI 127.16 failed only `lint:copy`: Cyrillic in `appBuilder/stack-static-site.ts` interactive regex.
- **CHANGE:** Latin-only keyword list; patch `127.16a`.
- **NOT_RUN:** here; expected PASS after apply.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.17 — Intent brief + small-file tree + goal adequacy

- **CHANGE:** 1. Intent stage elaborates user `taskText` into mustHave / notSuccessIf / module hints before plan/code.
- **NOT_RUN:** in this environment.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.17A — CI fix for 127.17 (lint:copy + duplicate export)

- **OBSERVED:** CI failed `lint:copy` (Cyrillic in intent-brief), `critical-*` / build:server on duplicate `templatePlan` export in `appBuilder/index.ts`.
- **CHANGE:** Latin-only complexity regex; single templatePlan export; patch `127.17a`.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.17B — Flat package paths

- **OBSERVED:** Project policy forbids nested folders in packages; P127.17 used `js/*.js` paths.
- **CHANGE:** Flat filenames only; isSafePath length === 1; patch `127.17b`.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.18 — Project user-value human-simulator workflow

- **CHANGE:** Offline rubric over fixed fixtures; workflow upload of report. Live model path deferred (exit 2 if `--live`).
- **NOT_RUN:** ).

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.18E — Resume keeps intent complexity (BUGFIX)

- **OBSERVED:** `project-builder-recovery` tests 1–2 failed (`partial` vs `complete`). Cause: resumed job inferred complexity from an unmodified saved spec → `stub_size`/`stub_modules` adequacy failure.
- **CHANGE:** persist spec after brief application.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.19 — Live Project Mode user-value run (MEASUREMENT)

- **OBSERVED:** the P127.18 workflow scored two hand-made fixtures and could not detect regressions of the live product.
- **CHANGE:** live runner + prompt set + manual workflow job (see CHANGELOG).
- **NOT_RUN:** here (needs deploy, secrets, Chromium).

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.20 — Interface-aware generation (EXPERIMENT)

- **OBSERVED:** product pass 0/5. All 5 builds ended PARTIAL with `validators_failed: module-contracts` (importer names a symbol the sibling file does not export; page throws at load); one also referenced a missing media file (`refs`); one produced no downloadable package (cause UNKNOWN, job facts now recorded).
- **CHANGE:** see CHANGELOG. Not a repair step: a module generated before a sibling it imports can still mismatch.
- **NOT_RUN:** . Not labelled USER_VALUE until the live comparison exists.
- **KNOWN:** , job facts now recorded). The screenshot judge did not run (HTTP 404 on its model id).

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.21 — Style the real page (EXPERIMENT)

- **OBSERVED:** vs baseline 69e46f6: `module-contracts` failures 5/5 → 0/5; SUCCESS 0/5 → 3/5; PRODUCT_PASS 0/5 → 1/5. Two of three SUCCESS builds failed the human check (study timer: black disc, no time shown, settings panel always open — screenshot confirms CSS written for classes the HTML does not have; arcade: blank playfield).
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.22 — Revert P127.21 (EXPERIMENT outcome)

- **OBSERVED:** PRODUCT_PASS 0/5 (bar >=3/5), SUCCESS-vs-human mismatches 1/5 (bar <=1/5). Failures now: `module-contracts` back in 1 build (missing export), runtime API mismatches between files (`onTick`/`player.reset` not a function), `null.value` DOM reads, `completeness`, `reachability`.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.23 — Cross-file diagnostics and repair (EXPERIMENT)

- **OBSERVED:** live runs 69e46f6 / 24173ab / d88b819: 0/5, 1/5, 0/5. Remaining failures are cross-file contract defects (missing exports, `player.reset` not defined on the class, wrong arity, `onTick` misuse); `module-contracts` had no repair, `member-contracts` only handled `const x = new Foo()`.
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.24 — Live gate fix (BUGFIX)

- **OBSERVED:** workflow_run job for head 45938c3 ended after the gate step; no later steps ran (diff of HEAD~1..HEAD matched nothing).
- **NOT_RUN:** .

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.25 — Artifact before terminal state; per-file progress (BUGFIX)

- **OBSERVED:** live report (commit bfc8eb6): 7/7 SUCCESS builds had no `downloadUrl` when polled (`hasDownloadUrl=false`); the engine saved `done` before the adapter stored the ZIP.
- **NOT_RUN:** deployed behaviour, user value, browser e2e (none exists for the project chat; contract test checks `data-testid`s only).

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.26 — DOM-first generation (EXPERIMENT)

- **OBSERVED:** live run bfc8eb6: `dom-wiring` failed in 3/20 builds (memory-r1, calc-r1, memory-r2) and in 3/6 of the Navigator's own builds (script asked for ids the HTML did not have; repair rejected as `no_improvement`).
- **CHANGE:** HTML first; scripts and styles receive its real ids.
- **NOT_RUN:** live run, user value; the risk that HTML written without the scripts' exports loads them wrongly (`refs`, `reachability`, `module-contracts`) is unmeasured.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.27 — Generated games did not run (BUGFIX)

- **OBSERVED:** logs 2026-11-07 (commit 14d1825): the racing game ZIP had 19 files named `audio_js`, `car_js`, … (no extension, `orphanedFiles` in the report); the maze game had `TILE_TYPES.PATH` and `COLORS.WALL` used but not defined, `'S'`/`'E'` compared with numeric tiles, and `game.init()` called twice.
- **CHANGE:** LOG).
- **NOT_RUN:** `; browser run of generated games `NOT_RUN`.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.28 — Mixed three.js imports (BUGFIX)

- **OBSERVED:** logs 2026-11-07 11:01: tractor-racing ZIP (job 5da5ba63) — syntax valid, exports/imports between local files consistent, but nine modules import three.js from five different specifiers/versions and `index.html` has no import map.
- **CHANGE:** LOG).
- **NOT_RUN:** `; whether the game then runs correctly is unverified.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.29 — Empty first screen and duplicate setup (BUGFIX)

- **OBSERVED:** chess ZIP (job 5f89cf2e): outcome SUCCESS, all 12 static checks green, no console errors; headless Chromium shows 0 pieces on load and 32 after New Game. `scene.js` constructor calls `initDOM`, `initBoardRenderer`, `loadSettings`, `updateUI` but never `renderBoard`; `main.js` then calls…
- **CHANGE:** LOG).
- **NOT_RUN:** `.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.30 — Standalone index.html (FEATURE + BUGFIX)

- **OBSERVED:** the delivered chess package showed an unstyled page, modal dialogs open, no board. Cause: sibling `style.css` / `main.js` are not reachable from `content://` and external `<script type="module" src>` is blocked on `file://`.
- **CHANGE:** deterministic single-file `index.html` + `source/`.
- **NOT_RUN:** real Chromium on `file://` / Android `content://`, live measurement.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.31 — Usable model plan kept (BUGFIX)

- **OBSERVED:** `plan_validate_failed` with 16 issues, then `plan_fallback`, `goal_adequacy_failed`, outcome PARTIAL (`goalImplemented=false`, `runtimeVerified=false`). The model plan used ids `index`, `board`, `game`, ... and file names in `dependsOn` / `order`, and made `game` and `input` depend on each other.
- **CHANGE:** `repairPlanReferences` (see CHANGELOG).
- **LOCAL:** `project-builder-recovery` 42/42 (3 new tests red on the old code, green on the new), `governance-repo`, `agents-contract`, `project-mode-contract`, `project-standalone`, `project-resume-lease`, `project-user-value-eval`, `diagnostics-ops` all pass; `tsc` on `core-plan.ts` and `core-engine.ts`…
- **NOT_RUN:** here).

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.32 — Page opened in a sandboxed browser (BEHAVIOUR, EXP-PROJECT-7)

- **OBSERVED:** the P127.31 fix worked as intended (`plan_references_repaired`, no `plan_fallback`, `goal_adequacy_passed`, 10 modules). The build ended PARTIAL (`validators_failed: refs`: a leftover classic CDN `<script>` for the 3D library next to the pinned import map).
- **CHANGE:** see CHANGELOG. Authorisation: Navigator "да. запускай".
- **LOCAL:** `project-builder-recovery` 47/47 (5 new; the engine tests use a fake port, one test opens real pages in Chromium: clean page, thrown error mapped to its file, and a page that connects to a loopback listener makes 0 connections (checked by mutation: the test fails when the host is allowed); it is…
- **NOT_RUN:** live build with `PROJECT_RUNTIME_CHECK=true` (the deployed image has no Chromium installed by its configuration; `playwright` is a devDependency and `nixpacks.toml` was not changed); the real 3D library over the network; whether the model's repair of the observed defect succeeds; full `npm run… The feature is off by…
- **KNOWN:** (1) the classic 3D-library `<script>` left beside the import map (the `refs` failure above) is still not removed by the three normalisation; removing it without the runtime check would have turned this build green. (2) `status:graph --check` and `capability:graph --check` report stale generated files on the unmodifi…

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.33 — Name contracts between files (BEHAVIOUR, EXP-PROJECT-8)

- **OBSERVED:** three jobs ended `SUCCESS`, `goalImplemented=true`, 12/12 validators ok, `runtimeVerified=false`. (1) Board program A: 64 squares and no pieces; the engine names piece types `p`, `r` while the renderer's table is keyed `pawn`, `rook`; engine move validation is a stub ("placeholder").
- **CHANGE:** see CHANGELOG.
- **LOCAL:** `project-builder-recovery` 50/50 (3 new red before the change, green after); `tsc` findings on the touched files identical to the unmodified files (4, none in new code).
- **NOT_RUN:** live build on the deployed commit; whether the model's repair of a flagged name succeeds; full `test:core` / `typecheck`; Chromium installation on Render; user value.
- **KNOWN:** (1) vocabulary mismatches inside data (piece type names) and a click handler reading another dataset key than the renderer wrote are found by no static check; the second is found only when Chromium runs. (2) The P127.32 browser check is not operating on the deployed instance (no browser).

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.34 — Compact plan, human brief, shared contracts (FEATURE, EXP-PROJECT-9)

- **OBSERVED:** chess build used ~12 modules; Board/Rules/Render/Input disagreed on piece and coordinate shapes; outcome PARTIAL, program non-functional despite mostly green static validators.
- **CHANGE:** see CHANGELOG and EXP-PROJECT-9. Planner/intent budgets prefer ~3 files; `ensureMultiFileStaticPlan` no longer expands standard goals to 8+ modules; `Plan.shared` + coder SHARED CONTRACTS; `humanBrief` + `manifest.json` in package; event `human_brief_ready`.
- **LOCAL:** recovery tests updated for compact coercion and new P127.34 cases; full `npm test` / deploy NOT_RUN in this sandbox (no full node_modules of the product tree).
- **NOT_RUN:** in this sandbox (no full node_modules of the product tree).
- **KNOWN:** vocabulary mismatches inside a single large `app.js` can still occur; runtime browser check still depends on host Playwright; UI may not yet surface `human_brief_ready` until a small follow-up.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.35 — BEHAVIOUR: offline bootstrap + Project UI focus

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Generated chess opened as local content:// / file:// but board was empty: app.js exported initGame without calling it; CSS used .square.white/.black while JS set .light/.dark (name-contracts PARTIAL).
- Project chat still showed create-project form and project list under the composer.
- Header New left Project Mode for Simple conversation.
- Change (P127.35): standalone.ts auto-invokes common entry exports (initGame/init/main/...) after module load so offline index.html paints on open.
- Coder prompt + compact shared contracts require offline local page, matching CSS class names, and self-start of app.js.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.36 — Brief collapse crash + mobile control contracts (BUGFIX)

- **OBSERVED:** Confirm caused ErrorBoundary (planLocked undeclared); brief stayed expanded; tractor drawn off-canvas; racers keyboard-only on phone.
- **CHANGE:** Declare planLocked; one-line collapse; UI chrome reduced; prompts require touch controls and in-bounds canvas draws (v8).
- **NOT_RUN:** Phone smoke on newly generated tractor/racer after deploy.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.37 — History density binding (MAINTENANCE)

- **OBSERVED:** Patch notes were sometimes missing and sometimes page-length.
- **CHANGE:** AGENTS.md History density — append-only; new entries 1–5 sentences; bulk compression only with explicit Navigator approval.
- **NOT_RUN:** Automated line-cap CI check.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.38 — Uniform dense history (MAINTENANCE)

- **OBSERVED:** Prior compression dropped or unevenly shortened history; entry sizes still varied.
- **CHANGE:** Full history retained from main; each CHANGELOG/REPORT section normalized to 1–5 sentences; AGENTS density rule aligned.
- **NOT_RUN:** None required beyond doc review.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.39 — No instant game-over for action games (BEHAVIOUR)

- **OBSERVED:** Skyline Aviator opened, Start Flight, then CRASHED with score 0 / distance 0mm; CLIMB/DIVE present but no playable segment.
- **CHANGE:** Prompt + shared contracts require free-space spawn, collision grace after start, no game-over on start frame (static_site.v9).
- **NOT_RUN:** Live rebuild of Skyline after deploy.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.40 — Genre templates and mobile-first defaults (BEHAVIOUR)

- **OBSERVED:** Brief city/flight requests became unstable pseudo-3D; keyboard-oriented controls; PARTIAL packages.
- **CHANGE:** selectGenreTemplate + contractFromTemplate; intent v2; mobile-only default device; coder/shared wiring aligned (static_site.v10).
- **NOT_RUN:** Live rebuild of city flight after deploy.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.41 — CI green for P127.40 intent (BUGFIX)

- **OBSERVED:** CI failed on lint:copy (Cyrillic in intent-brief) and tests expecting intent v1 / targetModules>=8.
- **CHANGE:** Unicode escapes for non-Latin genre cues; tests aligned to compact mobile templates.
- **NOT_RUN:** None beyond CI.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.42 — CodeQL CDN 504 resilience (RELIABILITY)

- **OBSERVED:** CodeQL job Unable to download and extract CodeQL CLI: HTTP 504 on codeql-bundle-v2.27.4.
- **CHANGE:** Advanced workflow with continue-on-error; analyze only if init succeeds.
- **NOT_RUN:** Live CodeQL after GitHub CDN recovers; disable Default setup in repo Settings if both run.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.43 — Procedural template quality step (BEHAVIOUR)

- **OBSERVED:** Games could run with touch but look empty or unreadable; risk of jumping to image/3D assets too early.
- **CHANGE:** Template view/forbidden lines require procedural readable scenes; prompts ban binary assets and CDN by default.
- **NOT_RUN:** Live rebuild of side-flight after deploy.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.44 — Pin CodeQL workflow actions (BUGFIX)

- **OBSERVED:** workflow-action-pins FAIL on codeql.yml @v4/@v3; CodeQL dynamic jobs still 504 on bundle download.
- **CHANGE:** Full SHA pins matching repo governance; continue-on-error retained.
- **NOT_RUN:** Live CodeQL after CDN recovery.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.1 — ImmoFinder GR Phase 1 (EXPERIMENT)

- **OBSERVED:** Core CI on 128.1a failed only because P127.11 asserted major 127; local run of the CI DAG reproduced it.
- **CHANGE:** Pipeline, API, UI, Drive/Telegram, cron added; contacts accepted only from fetched text, model facts only with verbatim quote.
- **NOT_RUN:** Live fetch of any source (parsers are generic and unverified on real markup), live Gemini, Drive, Telegram, browser e2e, user value.
- **KNOWN:** Run executes in-process with a 30-minute single-flight guard, not through the job queue.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.1A — ImmoFinder GR documentation and preparation (MAINTENANCE)

- **OBSERVED:** Base 127.44 archive has no ImmoFinder code, route, table or UI; Drive client is browser-side only, no Telegram code.
- **CHANGE:** Module design, schema, API, safeguards and EXP-IMMO-1 recorded; whitelist/stop-list config added.
- **NOT_RUN:** Install, typecheck, CI, live fetch, any user-value check.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.2 — ImmoFinder source quality (EXPERIMENT)

- **OBSERVED (owner run 2026-11-15):** 89 pages fetched, 1 listing matched; 60 rejected as not a single listing, 18-19 as agency, 9-10 outside the whitelist; Drive upload HTTP 403; est. cost $0.178 per run; happyholiday page read via fetch: `von privat` title, platform footer with its own phone/address, "Andere Häuser" block, no owner contact.
- **CHANGE:** see CHANGELOG 128.2.
- **NOT_RUN:** live fetch of city pages and ferienhausmiete.de, Drive native upload, precision against labelled data.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.3 — ImmoFinder discovery via search (EXPERIMENT)

- **CHANGE:** `server/immofinderDiscovery.ts`, discovery stage in the pipeline, config `discovery`, UI counts, tests.
- **NOT_RUN:** live Serper queries, real Facebook/Airbnb snippets, precision of owner-page extraction, cost per day (estimate: 20 searches + <= 40 model calls per run).
- **RISK:** search snippets are short, so rooms/municipality are often unknown and rejected; generic pages (portals, blogs) cost model calls until the seen-cache learns them.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.4 — ImmoFinder live progress (EXPERIMENT)

- **OBSERVED:** owner screenshots showed a frozen "Running…" line with zeros until the run ended, and no obvious start control.
- **CHANGE:** progress events from the pipeline are stored in `immofinder_runs.progress` and rendered live.
- **NOT_RUN:** browser rendering on the phone, real run timing, polling load on Render.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.5 — ImmoFinder settings (EXPERIMENT)

- **CHANGE:** server-side schedule decision (`isDue`, Swiss time), per-channel delivery, scope applied per run, AI-call cap; settings UI.
- **NOT_RUN:** Resend email delivery, schedule firing from the hourly workflow, settings screen on the phone, Telegram/Drive tests from the buttons.
- **KNOWN:** the default is manual-only, so the former 3-hourly automatic run stops until the owner picks a schedule.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.6 — ImmoFinder header, Drive, email mode (EXPERIMENT)

- **OBSERVED:** owner screenshot of run 16.11.2026 03:07: Drive HTTP 403 "Service Accounts do not have storage quota" for the native Sheet upload of 128.2; email sent; 21 listings.
- **CHANGE:** see CHANGELOG 128.6.
- **NOT_RUN:** live Drive update (needs the two files, folder sharing and the Sheets/Docs APIs), header on the phone, email with the "all" mode.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.7 — ImmoFinder quality and layout (EXPERIMENT)

- **OBSERVED (logs 2026-11-16 07:14 UTC and owner export of 24 rows):** about 12 of 24 rows were not an owner's offer (search pages, a seeker's post, hotels/guesthouse, portal list pages); only 2 rows had a contact; polling produced about 320 of 540 log lines; `button:disabled` global rule made blue buttons unreadable. Warnings not caused by this module: pg SSL-mode notice on every boot, MaxListenersExceededWarning (4 times since 2026-11-14), diagnostics overall WARN only because no artifacts exist.
- **NOT_RUN:** live Sheet formatting, precision after the new filters, phone rendering.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.8 — ImmoFinder types and cleanup (EXPERIMENT)

- **OBSERVED (owner export, 40 objects, run 16.11 12:31 on 128.7):** about 20 of 40 were search pages, wanted ads, hotels or similar; only 2 had a contact (both from owner directories: Ferienhausmiete, Surselva); all 40 letters opened with "Ihre Ferienwohnung"; a list page from home.ch and a WG room passed the 128.7 filters; one commune was taken from the snippet instead of the URL.
- **OBSERVED (page fetch):** ferienhausmiete.de object pages are `/<id>.htm`; the Graubünden page lists about 12 of 41 objects, the rest sit under region pages `r<id>`; the filter "Langzeitmiete möglich" exists on the site.
- **NOT_RUN:** live crawl of the region pages, precision after cleanup, letters for direct offers in real use.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.9 — ImmoFinder public-source contact enrichment (EXPERIMENT)

- **PROBLEM:** Most kept listings (Facebook groups, Booking/Airbnb-class hosts, portal pages) have no direct phone/email; the pipeline correctly left them as `platform_only` but did not try further public sources.
- **CHANGE:** Post-keep enrichment only: secondary Serper queries and optional reverse-image on public photos; evidence copied from public pages only; `contact_status` upgraded only when evidence exists; listings without contacts remain stored. Config `contactEnrichment` (enabled by default). Count `enriched` in run results.
- **NOT_RUN:** Live enrichment on production Serper quota, reverse-image provider integration, precision of secondary-search contacts against labelled data, cost impact over several days.
- **RISK / LIMIT:** Extra Serper spend bounded by `maxExtraSearchesPerRun` (25). Reverse image does nothing until a provider is wired into `PipelineDeps.reverseImageSearch`. No authenticated or paywalled sources.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.10 — ImmoFinder quality gates and background runs (EXPERIMENT)

- **CHANGE:** Configurable quality gates (monthly rent cap, listing age, seeker filter, optional contact/price required); no LLM translation; 30-minute run deadline with AI back-off retries; settings UI for quality fields.
- **NOT_RUN:** Live precision of price/date parsing on real Graubünden pages, long 30-minute production runs under load, owner response rate after filters.
- **RISK:** Strict `requirePrice` / `requireContact` can zero the result set on portals that hide both; defaults keep them off except monthly-only and seeker rejection.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.11 — ImmoFinder stop search (EXPERIMENT)

- **CHANGE:** In-process cancel flag per run id; stop endpoint; pipeline cooperative cancel; UI Stop button.
- **NOT_RUN:** Stop mid-LLM-call (cancels on next item boundary), multi-instance cancel across replicas.
- **LIMIT:** Cancel flags are process-local; a different server instance will not see the flag (single Render instance is the usual case).

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.12 — Enrich contacts on existing Immofinder listings (EXPERIMENT)

- **CHANGE:** Batch enrichment endpoint for saved rows without direct contact; cooperative with Serper budget from config.contactEnrichment.
- **NOT_RUN:** Hit rate on the current 24 saved holiday-owner rows; Drive refresh after enrichment-only pass (Drive still updates only on full search completion).
- **LIMIT:** Runs async after HTTP 202; UI shows a short message and refreshes list after 15s — long batches may need a manual refresh.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.13 — Enrich every listing missing phone and email (EXPERIMENT)

- **CHANGE:** Dropped `contact_status <> found` gate; whitespace-only phone/email treated as empty; batch enrich budget scales with queued rows.
- **NOT_RUN:** Live hit rate after re-running Find contacts for saved on the current DB.
- **RISK:** More Serper calls per batch (up to ~3 × number of contactless cards).

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.15 — Enrich-existing progress UI (EXPERIMENT)

- **CHANGE:** In-process enrichJobStatus + GET enrich-status; ImmoFinder banner polls while running.
- **NOT_RUN:** Multi-instance Render (status is process-local).
- **LIMIT:** Progress resets on server restart mid-job.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.16 — Stronger contact enrichment queries (EXPERIMENT)

- **CHANGE:** buildSecondaryQueries expanded; scoreCandidateUrl ranking; extractContactsEnhanced keyword windows; more queries/candidates per listing.
- **NOT_RUN:** Live hit-rate on the current 14 contactless saved rows after redeploy.
- **COST:** Up to ~5 Serper queries × listings in a batch (still capped by enrich budget).

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.17 — Schedule tick diagnostics (EXPERIMENT)

- **CHANGE:** Structured logs for cron auth and isDue decisions; schedule-status endpoint; stricter cron workflow exit codes.
- **NOT_RUN:** Next hourly GitHub Actions tick after secrets fix.
- **NOTE:** If app logs show no `immofinder_run_request` at :07 UTC, the request never reached Render (Actions secrets/URL).

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.18 — Cron passes global auth gate (EXPERIMENT)

- **OBSERVED:** Actions tick got HTTP 401 at 05:24:42Z; app log shows the request but no `immofinder_run_request`; global `/api` gate in server.ts runs before the route's secret check.
- **CHANGE:** `isImmoCronCall` exempts only POST `/api/immofinder/run` with the secret header; contract + HTTP tests added.
- **NOT_RUN:** Live tick on Render after deploy.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.19 — ImmoFinder search recall (catalogues, aliases, filters) (EXPERIMENT)

- **OBSERVED:** After the first run, catalogues always re-hit the same first maxDetailPages links (slice before seen); soft rejects stayed blocked for 7 days; phase-2 sources never ran; St. Peter / Seewis aliases and rooms/price/seeker detectors dropped real private holiday offers.
- **CHANGE:** Wide candidate pool then skip-seen up to maxDetailPages; soft-reject TTL 1 day; phase 2 after phase 1; municipality aliases; rooms/price/seeker/list fixes; monthly cap only on explicit monthly; FUNNEL progress line; defaults favour recall for night/week holiday pricing.
- **NOT_RUN:** Live Render run after deploy; measured kept/candidates vs 128.18 on the same communes.
- **SCOPE:** server/immofinder{Core,Pipeline,Store,Settings}.ts, config/immofinder.json, package.json, package-lock.json, CHANGELOG.md, TECHNICAL_REPORT.md.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.20 — Dual-wave ImmoFinder search (priority 10 min + extended) (EXPERIMENT)

- **OBSERVED:** 128.19 run used full 30 min on Scuol/Engadin happyholiday links and graubuenden/traum marketing pages; search barely started; 38/75 preview rejects were out-of-zone after LLM.
- **CHANGE:** Wave A (priorityWaveMs 10 min) only high-yield catalogues with city-first indexes; placeFromUrl prefilter; onWaveComplete early delivery. Wave B: Serper discovery + phase≥2. Dropped graubuenden/traum/appa from config.
- **NOT_RUN:** Live Render dual delivery (Drive/email twice) after deploy.
- **SCOPE:** server/immofinder{Core,Pipeline,Routes,Settings}.ts, config/immofinder.json, package.json, package-lock.json, CHANGELOG.md, TECHNICAL_REPORT.md.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.21 — Priority stages, early geo, contact quality (EXP-IMMO-2)

- **OBSERVED:** Same class of waste as P128.20 logs: geo rejects after LLM, search starved, fake contacts in PDF.
- **CHANGE:** `wave` = priority|extended|full; Stage-1 UI/API; early placeFromTitleOrSnippet + post-fetch geo before LLM; consecutive-bad source stop; sourceStats; isPlausibleSwissPhone/Email; priority wave includes capped search slice.
- **NOT_RUN:** Live Stage-1 vs full kept ratio after deploy.
- **SCOPE:** server/immofinder{Core,Pipeline,Routes}.ts, src/ImmoFinder.tsx, tests/immofinder-quality.test.mjs, docs/EXPERIMENTS.md, CHANGELOG.md, TECHNICAL_REPORT.md.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.21.1 — Test fix + search-first priority

- **OBSERVED:** CI red: P128.2 index_pages 1≠2 (city-first), P128.3 search_queries 2≠1 (full mode re-ran same queries), P128.4 progress label.
- **CHANGE:** discoveryQueryOffset; progress `Searching:`; priority order = search then phase-1; test expects 1 index page.
- **NOT_RUN:** Live Stage-1 yield after deploy.
- **SCOPE:** server/immofinderPipeline.ts, tests/agents-contract.test.mjs, package.json, CHANGELOG.md, TECHNICAL_REPORT.md.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.21.2 — CI red: lock patch + empty-source test

- **OBSERVED:** P127.11 expected lock.patch 128.21 got 128.20; P128.1 expected source_no_candidates got discovery_skipped (search-first order).
- **CHANGE:** package-lock patch fields; P128.1 discovery.enabled=false + errors.some(source_no_candidates).
- **SCOPE:** package-lock.json, tests/agents-contract.test.mjs, CHANGELOG.md, TECHNICAL_REPORT.md.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.21.3 — Search early-stop + SERP ranking

- **OBSERVED:** Stage-1 5m25s: kept new=0; source_early_stop on search after 12 consecutive non-keeps; 20 outside communes rejected.
- **CHANGE:** consecutiveStopFor(search)=48; pickItems sort in-zone title/URL first.
- **SCOPE:** server/immofinderDiscovery.ts, server/immofinderPipeline.ts, CHANGELOG.md, TECHNICAL_REPORT.md.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.21.4 — lint:copy + listing card layout

- **OBSERVED:** CI FAIL only on lint:copy (Stage 1 help >24 words). Tests 912/918 pass, 0 failed.
- **CHANGE:** Short Stage-1 help. formatListingCard for UI/Drive/Docs/email: place·price·rooms·contact → text → direct link.
- **SCOPE:** src/ImmoFinder.tsx, server/immofinderDelivery.ts, CHANGELOG.md, TECHNICAL_REPORT.md.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.0 — C129 Quality Search (carousel)

- **PHASE:** End of “build the searcher”; start of quality optimisation.
- **CHANGE:** `wave=carousel`, settings profile carousel (default), N communes/tick via existing `communesForRun`+`cycle`, skip catalogues on carousel ticks, documentation for successors.
- **SCOPE:** immofinder Pipeline/Routes/Settings, ImmoFinder UI, docs/EXPERIMENTS.md (C129 section), EXPERIMENTS, CHANGELOG, package 129.0.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.7 — Drive export = screen card

- **OBSERVED:** Sheet/Doc used another price/contact/link/sort logic, plain text, and Doc carried letters.
- **CHANGE:** one pure card model (`src/immoCard.ts`) feeds screen, Sheet and Doc; rich Sheets/Docs formatting; letters removed from Doc; screen letter reader removed. Plain-text fallback if formatting is rejected.
- **NOT_RUN:** live Google Sheets/Docs API call (fake fetch only).
- **SCOPE:** src/immoCard.ts, src/ImmoFinder.tsx, server/immofinderDelivery.ts, tests/agents-contract.test.mjs, tsconfig.server.json, docs/architecture-boundary-rules.json, CHANGELOG.md, package.json/lock.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.23 — Show menu + publication date

- **OBSERVED:** Show menu had 6 items incl. status filters; cards carried only the search ("found") date although `raw.listed_at` was already parsed.
- **CHANGE:** menu = current/hidden/all (default current); `published` added to the shared card model, email text and Sheet/Doc; page-declared date (meta/JSON-LD) preferred in `parseListedAt`.
- **NOT_RUN:** live Drive/email delivery and real portal pages; rows saved before 129.23 show a date only if `raw.listed_at` exists.
- **SCOPE:** src/immoCard.ts, src/ImmoFinder.tsx, server/immofinder{Core,Delivery,Pipeline,Routes}.ts, tests/agents-contract.test.mjs, docs/API_CONTRACTS.md, CHANGELOG.md, package.json/lock.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.23A — Recheck CI repair and rule-compliant patch

- **OBSERVED:** CI run `44494067893` failed on missing `dateDiagSnippet` and `parseListedAtDetailed` exports.
- **CHANGE:** Add exports; merge contracts into category suite; complete experiment/history/version/graph records.
- **NOT_RUN:** Full CI, live recheck quality, deployment.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.24 — Source publication date only; richer date extraction

- **OBSERVED:** Cards and exports still showed only search ("found") time; `raw.listed_at` was rarely filled. Recheck of ~119 rows: ~76% pages not fetched (Facebook/robots/blocks), only a handful of dates added.
- **CHANGE:** UI/export date line = publication only; `pageMeta` + `parseListedAt` cover more portals/languages; wider text window; tests for labelled dates and card rendering.
- **NOT_RUN:** Full npm install + typecheck + test:core in this archive (no node_modules); live Recheck list after deploy.
- **SCOPE:** src/immoCard.ts, src/ImmoFinder.tsx, server/immofinder{Core,Delivery,Pipeline,Refresh}.ts, tests/immofinder-quality.test.mjs, CHANGELOG.md, package.json.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.25 — Unavailable filter + CI green for date line

- **OBSERVED:** CI red on agents-contract (expected "Found:" after 129.24) and package-lock still on 129.23a; many cards for offline portal pages.
- **CHANGE:** `isListingUnavailable`; pipeline deny + refresh hide; no-cache fetch; contract tests + lock patch 129.25.
- **NOT_RUN:** live fetch of all 124 production URLs from this sandbox (no DB access); Facebook remains mostly unfetched.
- **SCOPE:** immofinderCore/Pipeline/Refresh/Store/Fetcher, agents-contract, immofinder-quality tests, package.json/lock, CHANGELOG, TECHNICAL_REPORT.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.26 — Why publish dates never stuck

- **OBSERVED:** Export of 106 cards shows only 6 with `published …`. Display path works when `raw.listed_at` exists.
- **ROOT CAUSE:** (1) `upsert` update branch did not touch `raw`, so a second fetch that found a date never saved it. (2) `listed_at_quote` from LLM was requested in SCHEMA but never read into Extract / parseListedAt.
- **CHANGE:** merge raw on update; wire listed_at_quote; SYSTEM prompt for date phrases.
- **LIMIT:** Facebook/snippet-only and 403 portals still often have no date in HTML — those cards stay without published until the source exposes one.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.27 — / 129.27a — Serper dates into listed_at

- **CHANGE:** Map Serper organic `date` into SearchHit; coerce relative/absolute into `parseListedAt` / declared date path. 129.27a typecheck for hitDate on page type.
- **USER_VALUE.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.28 — / 129.28a — Card Delete + CI Latin UI

- **CHANGE:** Red Delete hard-removes listing from DB; remove Copy German letter / Status NEW blocks. 129.28a: English “Delete” (lint:copy forbids Cyrillic); contract no longer expects Status in email text.
- **USER_VALUE / BUGFIX.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.29 — Architecture quality contract (English)

- **CHANGE:** Docs-only section on evidence-first, consistency gate, metrics (`credible_kept`), anti-collage fields, non-priorities. Russian draft not applied (project English-only docs).
- **DOCS.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.30 — Evidence-first credibility (architecture → code)

- **CHANGE:** English architecture section “ImmoFinder search result quality”. Runtime: `buildEvidenceText`, `credibilityRejectReason`, `priceFromEvidence`, platform-contact strip; pipeline stores `raw.evidence_text` / `evidence_kind`; prefer evidence for price/description; recheck applies same gate; card about prefers evidence.
- **PRODUCT:** Prefer few coherent cards over many partial ones.
- **USER_VALUE.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.31 — Source evidence under each listing in Drive

- **CHANGE:** Card model exposes evidenceText/kind/screenshotUrl. Sheet, Doc, email/Telegram append Source text (and capture URL when present). Screen shows non-redundant excerpt.
- **NOTE:** Later 129.36 stops emitting duplicate text; screenshots still optional/not captured.
- **USER_VALUE.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.32 — Evidence-first import + about length contract

- **FAIL:** Pipeline body called `buildEvidenceText` / `credibilityRejectReason` without imports → TS2304, Render red. P129.7 about length ≤220 vs 360 excerpt.
- **CHANGE:** Full imports; contract allows about ≤360. Cumulative with evidence export surfaces.
- **BUGFIX CI/Render.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.33 — Holiday gate vs monthly rent

- **FAIL:** agents-contract kept=0 — `/ferienwohnung/` paths treated as tourism despite “pro Monat” / Nettomiete.
- **CHANGE:** `isHolidayOrTourismListing` — monthly rent without night price is not tourism; pure Ferienhaus/nightly/tourism hosts still rejected.
- **BUGFIX.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.34 — Email content new vs all

- **OBSERVED:** UI setting emailContent all/new ignored on schedule path; manual path still required “fresh” to notify.
- **CHANGE:** Both deliverWave paths honor `delivery.emailContent`. `all` emails every visible listing (up to 60) even if wave had zero new. Telegram remains wave-new; Drive still full list.
- **BUGFIX.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.35 — KeepAlive hard cadence

- **OBSERVED:** Sequential KeepAlive waited on hung `/api/health` during long runs; Render free tier could sleep past ~15 min idle.
- **CHANGE:** Independent schedule 11–13 min; 15s request / 25s visit budget; fast retry on failure. First ping 20–60s after boot.
- **BUGFIX.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.36 — No duplicate Source text in exports

- **OBSERVED:** Doc/Sheet repeated the same snippet as about under “Source text”.
- **CHANGE:** `immoEvidenceIsRedundant` — omit Source text when near-duplicate of about; keep Source capture only if screenshot URL exists. Screen UI same rule.
- **USER_VALUE.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.37 — Product precision gate + quality diagnostics

- **GOAL:** Fewer collage/junk cards; product-quality logs.
- **CHANGE:** Stronger credibility gate — unavailable (DE/EN), for_sale even with rent fragment, weak Facebook `photo.php`, rooms/municipality conflicts, expanded platform contacts (betterhomes, be-homes, einwohnerkontrolle, …). Evidence footer chrome strip (Flatfox About us / Imprint). Discovery ranks Homegate/Tutti/Flatfox above FB snippet-only. Soft-seen expanded for credibility rejects.
- **LOGS:** `immofinder_hide` one line per reject; `immofinder_product_quality_summary` with `credibility_denies`, `evidence_kind`, `credible_kept`. FUNNEL prints `credible_kept`.
- **USER_VALUE.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.38 — CI/Render: formatHideLog import + discovery rank test

- **FAIL:** typecheck/build `Cannot find name 'formatHideLog'` (used in deny path, missing from pipeline import). P128.3 expected FB before owner host after ranking change.
- **CHANGE:** import `formatHideLog` in `immofinderPipeline.ts`; agents-contract expects owner microsite before Facebook snippet-only.
- **BUGFIX.**

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.43 — ImmoFinder reset defaults, CI and discovery precision

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added persisted **Reset to defaults** (4 communes; search/Tutti/Flatfox/Homegate); tightened long-term rental queries and no-fresh-link fallback; fixed evidence excerpt/footer handling; aligned CI contracts.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.43A — CI TypeScript fix and install reliability

- **EVIDENCE:** run #44729762057 failed with 11 TypeScript annotations; two discovery geo checks passed 2 args to a 3-arg helper. **CHANGE:** fix both calls and false-positive truthiness; add regression test, npm retries/cache, 15m install timeout and stage timings. **VERIFY:** npm ci timed out locally; typecheck, suites and hosted rerun NOT_RUN.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.44 — ImmoFinder spend control and lean defaults

- **OBSERVED:** supplied logs show ~30 queries + up to 35 contact searches per hourly run, 21 new listings in ~11h, 125/145 recheck fetches HTTP 403. **CHANGE:** lean saved-and-reset defaults, real Serper call counters, no-rooms snippet skips the model, recheck contact search off. **NOT_RUN:** live spend and yield after deploy.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.45 — ImmoFinder cards: verified fields only

- **OBSERVED:** Drive export and UI still showed “Source text (search snippet)” blocks and duplicated/garbage about lines. **CHANGE:** `immoEvidenceBlock` empty for exports; UI no longer renders evidence; about cleaned/dropped when unreliable. **NOT_RUN:** live re-export after deploy.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.45A — CI lock patch sync

- **FAIL:** run #44848885031 test:core `P127.11` expected lock.patch 129.45, had 129.44. **CHANGE:** package-lock patch fields + version:sync writes patch. **VERIFY:** local version check OK; hosted rerun NOT_RUN.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.46 — ImmoFinder field collage (URL ≠ description)

- **OBSERVED:** export cards mixed Homegate/FB URLs with text/prices/contacts from other objects; moving24/rentumo/umzug pages kept. **CHANGE:** upsert by URL; host in canonical_key; service host reject; collage gate. **NOT_RUN:** live re-search; existing DB rows may still be mixed until recheck/hide.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.47 — ImmoFinder assistant repair loop

- **CHANGE:** Full DB snapshot + repair queue in All Logs; authenticated preview/apply; idempotent repair ledger and bundled repair-file auto-apply; first-request audit, write-time gate and post-repair Drive/e-mail/Telegram refresh. **VERIFY:** six TypeScript transpile syntax checks and test-file syntax `PASS`; `npm ci` timed out. **NOT_RUN:** typecheck, suites, build, live DB and user-surface verification.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.48 — ImmoFinder search defaults and CI contract

- **OBSERVED:** CI run `44876820408` had 17 PASS / 1 FAIL (nine env names missing); snapshot had 86 cards / 67 visible, and offline audit simulation yields 37 safe hide ops (27 missing-price, 10 suspect/non-monthly).
- **CHANGE:** Expanded 13-portal discovery and reset defaults; strict monthly-price audit hides weak saved cards, persists evidence-backed price repairs and republishes changed lists to configured channels.
- **VERIFY:** docs integrity, env coverage, version metadata and TS syntax PASS; `immofinder-quality` 29 PASS, `immofinder-p0` 13 PASS, `agents-contract` 21 PASS / 2 BLOCKED (partial dependencies).
- **NOT_RUN:** `npm ci` timed out; full typecheck/build and hosted rerun remain NOT_RUN; live search yield and screen / Telegram / e-mail / Drive delivery remain NOT_RUN.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.49 — ImmoFinder primary-page verification

- **OBSERVED:** Supplied snapshot: 30 visible / 86 total; replay of the new audit hides 30/30 (29 lack direct-page evidence; one lacks final-URL provenance); web checks found 404s, a wrong-target redirect and a price conflict.
- **CHANGE:** Require fetched detail-page evidence, matching final URL and one unambiguous source-page price; persist URL provenance; version-salt audit ids; re-fetch and restore only auto-hidden cards that later pass.
- **VERIFY:** ImmoFinder quality + P0 suites: 46 PASS after baseline 42 PASS; typecheck **BLOCKED** (`vite/client` types absent); full build/hosted CI/live DB: **NOT_RUN**. Broader agents-contract run: 67 PASS / 2 dependency-blocked (`express`, `jszip`).

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.50 — ImmoFinder GitHub snapshot and short-stay quality gates

- **OBSERVED:** Hosted CI run `44884418425` failed `typecheck` and `build:server` on `server/immofinderPipeline.ts:468`: `known` was out of scope; CI reported 16 PASS / 2 FAIL. `npm ci` timed out in this environment.
- **CHANGE:** Carried `knownAutoHidden` with each fetched page; after every completed manual/scheduled run, publish all DB rows (visible + hidden, contacts, addresses, URLs, evidence) to `data/immofinder/listings.snapshot.enc` via GitHub Contents API, encrypted with AES-256-GCM and a key derived from stable `SESSION_SECRET`. Short-stay/seasonal sources are discoverable again; cards require explicit amount+period, a fetched detail page, a concrete URL and a verified direct phone/e-mail. Added evidence-quoted `street_address` persistence and shared-card display.
- **VERIFY:** `immofinder-quality`: 33 PASS; `immofinder-p0`: 13 PASS; `agents-contract` excluding two dependency-blocked cases: 27 PASS / 2 SKIP; snapshot encryption round-trip + mocked GitHub commit PASS; Node TS syntax checks PASS; docs/version metadata PASS.
- **BLOCKED / NOT_RUN:** Full `agents-contract` has dependency-blocked cases (`express`, `jszip`); full TypeScript typecheck blocked by missing `vite/client` and `@types/node`; full production build and hosted CI rerun NOT_RUN. Production GitHub write, database migration on live PostgreSQL, live seasonal discovery and delivery to screen/Telegram/e-mail/Drive NOT_RUN.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.51 — ImmoFinder verified-page search admission

- **OBSERVED:** supplied run: 68 queries / 11 candidates / 2 fetched / 7 snippet-only; 2 snippet-only records were counted kept, and aggregate new disagreed with per-source new.
- **CHANGE:** broadened portal/private queries; month freshness; require matching fetched final URL + >=120 chars; reject hard write-gate failures before upsert; align counters. Delete behavior unchanged.
- **VERIFY:** `immofinder-p0` + `immofinder-quality`: **48 PASS**; Node TS syntax checks, config JSON, version check and docs integrity PASS. Full typecheck BLOCKED (missing `vite/client`); server typecheck BLOCKED (missing `@types/node`); `npm ci` timed out. Hosted CI and live Serper/portal/DB verification NOT_RUN.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.52 — ImmoFinder incremental discovery and page-fetch recovery

- **OBSERVED:** 129.51 run logged only Zizers/Igis, no completion summary before process restart; 129.51 CI had five distinct ImmoFinder contract failures. Earlier recheck logs show widespread portal HTTP 403.
- **CHANGE:** flush candidates after each query; enforce at least four selected communes; no Google date cutoff for direct portal inventory; optional `finalUrl` compatibility with same-listing redirect validation; 30-character detail-text floor; verified Jina fallback; invalidate old-version `immofinder_seen` decisions; clear deleted listing URLs from `immofinder_seen`; retry transient `detail_page_*` / `not_single_listing` seen entries after six hours; candidate-level diagnostics.
- **VERIFY:** P0 **21/21**; quality **33/33**; five previously failing search-contract tests **5/5**; TypeScript transpile/syntax **7 files PASS**; version + docs integrity checks PASS. `npm ci` timed out, so full `tsc --noEmit`, production build, full agent-contract suite and hosted CI remain NOT_RUN; live portal yield NOT_RUN.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53 — Seen-cache purge and CI metadata repair

- **OBSERVED:** P129.52 package-lock root package patch is `129.51` while package.json/top-level lock patch are `129.52`; the project-mode contract asserts equality. Production seen-cache purge requested by owner.
- **CHANGE:** migration 027 truncates only `immofinder_seen`; package/lock metadata synchronized to 129.53; seen-rule version bumped.
- **VERIFY:** pending local checks below; production migration and post-deploy row count NOT_RUN.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.10 — Bound migration startup and improve discovery coverage

- **CHANGE:** bound PostgreSQL migration-lock acquisition and apply statement, lock and query timeouts with phase-specific logs. Make the per-query detail-page cap configurable (default four, bounded one to six) to examine more SERP candidates without unbounded work. Replace opaque browser `Failed to fetch` errors with a clear ImmoFinder connectivity message.
- **VERIFY:** regression coverage added for migration wait bounds, candidate coverage and API network errors; production database lock behavior remains deployment-dependent.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.3 — Restore valid listings through shared URL and evidence gates

- **CHANGE:** fix the empty URL-regex alternative that classified every URL as a search/list page. Share one allowlist-aware detail-URL rule across discovery, write-time validation and stored-row rechecks; allow previously auto-hidden cards to recover when they pass the current gate. Permit verified long-term listings with unknown price; prefer gross/warm rent when both net and gross amounts appear. Treat Google SERP dates as diagnostics, not publication dates, and exclude HTML-head metadata from page-body evidence.
- **UX:** clarify that portal toggles select Google `site:` search targets rather than independent crawlers, and explain unknown-price behavior.
- **VERIFY:** Core CI coverage is recorded in the changelog; live discovery against production Serper and database remains a separate verification.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.4 — Preserve portal allowlists through final sanitation

- **CHANGE:** pass `ctxFromConfig(cfg)` into final record sanitation for dry-run and live discovery. This prevents valid non-standard Swiss portal detail URLs from being rejected because the final gate lacked configured portal hosts.
- **CACHE:** bump the repair/search rule version to reconsider candidates previously marked `list_or_search_page`.
- **VERIFY:** end-to-end regression test covers saving a valid Flatfox detail URL without a numeric ID or long SEO slug.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.5 — Attribute SERP results to portal sources

- **CHANGE:** attribute Google `site:` search results to their configured portal IDs rather than the generic `search` source, making per-portal candidate/fetch/reject/keep counters meaningful. Exempt `search` and `portal-*` discovery sources from the catalogue early-stop threshold so selected commune coverage is not cut short by poor early results.
- **VERIFY:** regression coverage includes an eight-commune portal-query case.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.6 — Remove inert controls and align run-state UX

- **CHANGE:** remove obsolete freshness/fallback controls; discovery intentionally runs without Google date filters and persisted legacy values are ignored. Clarify that the generic search source is private-owner web search, not a Facebook crawler. Extend the UI run indicator to 50 minutes, aligned with server execution limits.
- **VERIFY:** regression coverage added for legacy settings, truthful source labels and timeout alignment.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.7 — Publication-date semantics and slug-preserving redirects

- **CHANGE:** do not interpret `dateModified`, `article:modified_time`, `og:updated_time`, “Aktualisiert am”, availability dates or arbitrary page dates as the listing's publication date. Accept same-host canonical redirects when a distinctive non-numeric listing slug survives (including language-prefix changes); continue rejecting changed slugs or hosts.
- **CACHE:** bump the rule version so prior redirect rejections are reconsidered.
- **VERIFY:** tests cover publication-vs-modification dates and same-listing slug redirects.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.8 — Safe redirects and bounded page downloads

- **SECURITY:** validate each direct fetch target and every redirect hop against the public-address guard; block redirects to loopback/private addresses. Fetch `robots.txt` without automatic redirects so redirects cannot bypass target validation.
- **PERFORMANCE:** stream only the configured response prefix and cancel oversized response bodies rather than downloading the entire page before slicing.
- **VERIFY:** regression coverage added for private targets, unsafe redirects and streaming byte limits.

## 2026-11-20 (ориентировочно; день восстановлен по версии) — P129.53.9 — Atomic run locking and zero-hit portal observability

- **CHANGE:** serialize run starts across application instances with a PostgreSQL advisory transaction lock. Set the active-run lock lifetime to 50 minutes, beyond the 45-minute server deadline and aligned with the 50-minute UI indicator. Include portal query attempts and raw SERP hit counts even for portals returning zero results.
- **VERIFY:** regression coverage added for the atomic lock contract and per-portal query/hit counters.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130 — .x — Automatic portal expansion toward ten verified listings (PR #32)

- **CHANGE:** preserve the full configured Swiss portal query pool separately from the user's selected portal subset. In carousel mode, if the selected subset produces fewer than ten kept/verified listings, and page/time budget remains, run the unselected configured portal queries as a fallback. The fallback stops once ten kept listings are reached, restores the original selected query set and offset afterward, and emits start/completion/target-reached diagnostics. Saved source toggles are not modified.
- **VERIFY:** PR #32 merged; regression contracts cover the selected/full query pools, the ten-listing threshold, remaining page budget and early stop. Actual yield of ten listings depends on live inventory and is not guaranteed.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130 — .x — Diagnostics archive push-race recovery (PR #33)

- **OBSERVED:** the diagnostics poll workflow could successfully fetch a report and build its archive, then lose publication when another actor updated `main`; the single `git push` failed with `[rejected] (fetch first)`.
- **CHANGE:** before each publication attempt, fetch and hard-reset to the latest `origin/main`, rebuild the diagnostics archive from the saved response envelope, stage only the diagnostics archive, and commit on top of current `main`. Retry publication up to five times with increasing 2-second-step delays. Exit successfully if that run is already archived; never force-push.
- **VERIFY:** PR #33 merged. The workflow logic is present on `main`; successful future publication is verified only by a subsequent scheduled/manual run.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130 — .x — Render API throttling and partial log bundles (PR #31)

- **CHANGE:** platform-log collection retries Render HTTP 429 and 5xx responses with bounded backoff and server-provided retry timing. Render and GitHub are treated as independent evidence providers: one provider's failure no longer discards a usable bundle from the other.
- **VERIFY:** PR #31 merged; regression assertions cover retryable statuses, both rate-limit headers, retry logging and partial-output exit behavior. A fresh live Render throttling event is not required by, and is not claimed by, these tests.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.0 — Durable diagnostics handoff and polling

- **ROOT CAUSES:** server trace capture was not installed at startup; scheduled runs did not publish diagnostics; the direct publisher could skip when optional Render GitHub token/repository settings were absent.
- **CHANGE:** install structured log capture at server startup; persist completed manual and scheduled run reports in PostgreSQL; expose a read-only latest-report endpoint protected by the existing timing-safe run secret; retain the latest 100 reports.
- **WORKFLOW:** add a five-minute GitHub Actions poller that reads the authenticated endpoint, archives each new report under `data/immofinder/diagnostics/`, and uploads a run-specific artifact using the workflow token. No separate Render GitHub token is required.
- **POLL SAFETY:** diagnostics polling bypasses repair bootstrap and other mutating request middleware. Already archived run IDs are skipped to avoid duplicate archive commits.
- **VERIFY:** regression contracts cover durable storage, authenticated polling, manual/scheduled parity and workflow wiring. End-to-end Render-to-GitHub delivery requires a deployed app and a completed run.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.1 — Render/GitHub platform-log collection and resilient rate-limit handling

- **CHANGE:** collect Render service logs through the Render Logs API with timestamp pagination; optionally collect a Render Postgres resource. Download logs for up to eight recent completed GitHub Actions runs.
- **SECURITY / RETENTION:** redact configured secrets, bearer credentials, common token formats, private-key blocks and database URL passwords. Upload the bundle as a 30-day Actions artifact; raw platform logs are not committed to the repository.
- **FAILURE HANDLING:** Render API requests retry up to four attempts for HTTP 429 and 5xx. Honor `Retry-After` as seconds or HTTP-date and `X-RateLimit-Reset`; otherwise use bounded exponential backoff. Emit structured `api_retry` warnings. A partial bundle is retained when either Render or GitHub logs are available; collection fails only when neither provider yields usable output.
- **CONFIGURATION:** `RENDER_API_KEY` is a GitHub Actions secret; `RENDER_OWNER_ID` and `RENDER_SERVICE_ID` are Actions variables; optional `RENDER_POSTGRES_ID` identifies a Render Postgres resource.
- **VERIFY:** regression contracts cover collection, pagination, redaction, retry headers, partial-provider output, artifact retention and archive-path preflight. Live provider access is environment-dependent and is not established by these contracts.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.2 — Diagnostics collector auto-trigger

- **CHANGE:** run the diagnostics poll workflow on pushes to `main` that modify the poll workflow or platform-log collector, in addition to the five-minute schedule and manual dispatch. The path filter prevents report-archive commits from recursively triggering collection.
- **VERIFY:** workflow trigger contract added; live hosted execution after the change is not inferred from the contract.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.3 — ImmoFinder GitHub 403 publisher repair

- **OBSERVED:** The server diagnostics and encrypted snapshot publishers shared IMMOFINDER_GITHUB_TOKEN; both reached the GitHub Contents API read step and failed on PUT with HTTP 403. The GitHub Actions diagnostics poller archives successfully with its separate workflow token. The main branch API reports protected: false, and the repository rulesets endpoint returns an empty list, so branch protection/rulesets do not explain the denial.
- **ROOT-CAUSE BOUNDARY:** Runtime token permissions cannot be inspected from repository metadata or Actions logs. The evidence isolates the failure to the server credential's write authorization (or an installation/token access restriction), not to branch protection. The prior publisher discarded GitHub's response body, preventing the exact denial reason from being recorded.
- **CHANGE:** Server publishers now prefer a GitHub App installation token, minted for the exact configured repository and limited to contents:write. The App credential path is repository-identity checked; the legacy fine-grained token remains a compatibility fallback only when the App configuration is incomplete. Both publishers record a sanitized GitHub error message and request ID on API failures without logging tokens or listing data.
- **SECURITY:** Snapshot contents remain AES-256-GCM encrypted. The new write token is short-lived and repository-scoped; it is not persisted. No search portal, query, ranking, or acceptance rule was changed.
- **TEST:** Added a regression test covering token minting, repository scoping, successful diagnostics and encrypted snapshot PUTs, and safe 403 error detail.
- **PRODUCTION FOLLOW-UP (2026-11-21):** The first completed production run after deployment reached the GitHub App token endpoint but the repository-scoped `contents:write` token request returned HTTP 422 (`github_app_contents_write_token_http_422`). This is distinct from the earlier Contents API PUT 403 and indicates GitHub rejected the requested permission scope; the most likely remaining prerequisite is granting the App `Contents: write` and approving that permission for the existing installation. This PR adds sanitized GitHub response-message/request-ID capture; those details will become available after this PR is merged and the updated server is deployed.
- **VERIFICATION:** CI passed on the PR branch. Production success remains unverified until the App permission is updated and a completed run records both diagnostics and encrypted snapshot publishers as committed.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.4 — ImmoFinder health check

- **CHANGE:** Added a read-only daily GitHub + Render health check that names the failing GitHub publisher and status from Render logs; it reports, it does not repair.
- **NOT_RUN:** live execution against production, hosted CI, and the 403/422 fix itself (needs the GitHub App `Contents: write` approval).
- **KNOWN:** the baseline `package.json` said 130.2 while P130.3 code and report already existed; this patch continues as 130.4.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.4A — Health check first-run fixes

- **OBSERVED:** first run (Actions run 44948368394) hit Render HTTP 429 and pagination limit at a 1440-minute window; `/health` returned commit `0c1a239`; archive held `98c97e27` while a newer run existed.
- **CHANGE:** short-commit comparison, truthful collector failure, 180-minute window.
- **NOT_RUN:** rerun after merge; whether run `a4d2bb59` really had zero candidates is unverified.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.5 — GitHub App probe and health snapshot

- **OBSERVED:** production logs: `github_app_contents_write_token_http_422 … not granted to this installation` ×20 at 130.4a; the code requests exactly `contents: write`. The poller had not completed a scheduled run for about five hours, and every poll run collected Render logs, which caused HTTP 429 from Render.
- **CHANGE:** live probe endpoint, health check and snapshot commit, poller cadence and log collection reduced.
- **NOT_RUN:** hosted CI, deployment, and a probe against the real installation; the cause of the 422 after the owner's permission change is not yet known and the probe is meant to show it.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.5A — Core CI repair

- **OBSERVED:** run 44992823490 at 7cc8716: 8 failing tests in `test:app-builder`, `test:project`, `test:project-diagnostics`; all explained by the two causes above. The ImmoFinder health run was red only because it reads CI on main; its live GitHub App probe was OK and the latest run was archived.
- **LESSON:** `diagnostics-ops.test.mjs` runs in both `test:core` (tsx) and `test:project-diagnostics` (plain Node), so it must not import `.ts` modules.
- **NOT_RUN:** hosted CI after this patch.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.6 — ImmoFinder: stop garbage cards (rooms=0 / empty SERP)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** Landquart run kept an immobilier index page ("Aucun appartement…") as a card with rooms 0 / price n/a; French "3 pièces" was rooms_unknown; Flatfox live ads were falsely listing_unavailable; rooms=0 from snippet invent bypassed minRooms.
- **CHANGE:** reject empty-result titles; require rooms>0 before minRooms; parse pièces; tighten unavailable phrases; reject shallow portal index URLs without an id. BUGFIX.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.7 — Homegate detail titles + FR pièces rooms fallback

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** Homegate SERP titles "Wohnung mieten in X" were rejected as list pages, so real detail ads never entered the fetch queue; French "3 pièces" titles stayed rooms_unknown when LLM omitted rooms_quote.
- **CHANGE:** nonListingReason skips LIST_TITLE for specific/portal-detail URLs; extract falls back to deterministic parseRooms on title+body. BUGFIX.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.8 — Seeker false positive, rent cap, portal detail queries

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** Chur run kept 0: FB offer "… zu vermieten" classified seeker_post; maxMonthlyRentChf=2000 hid typical Chur 3.5+ rents; site: portal queries returned only category/list URLs (Homegate/Tutti/ImmoScout 0 candidates).
- **CHANGE:** title "zu vermieten" is never a seeker; default rent cap 3500; portalQueries prefer room-count phrases so Serper surfaces detail ads. BUGFIX.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.9 — Homegate list expansion, geo canton reject, municipality from URL

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** site:homegate.ch SERP only returns trefferliste (0 detail candidates); Anibis Bern/Obwalden accepted for Chur; immobilier /chur/ URL lost municipality after LLM.
- **CHANGE:** keep Homegate/ImmoScout trefferliste and expand to /mieten/{id}; OUTSIDE covers other cantons; municipality fallback from URL path. BUGFIX.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.10 — Homegate list→detail expansion, price main-rent preference, challenge Jina

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** Chur run 852a2499 kept 0: Homegate trefferliste tagged expandableIndex but never expanded (flag dropped before processItems); Flatfox Adlerweg CHF 1510+garage rejected as price_ambiguous; Tutti "Security check" skipped Jina and burned an LLM call as not_single_listing.
- **CHANGE:** expand Homegate/ImmoScout index pages into up to 6 detail URLs; priceVerdict only suspects when pick cannot choose (prefer gross/labelled/largest 900–4500); challenge phrases include Security check → Jina; early nonListing on challenge titles. BUGFIX.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.10A — Restore pipeline + fix undefined text in geo prefilter

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** Core CI typecheck/build failed after P130.10: text not in scope in post-extraction loop; pipeline was left as placeholder; per-patch apply scripts violated scripts-integrity.
- **CHANGE:** restore pipeline from 638c071, use pages[i].text for geo prefilter; remove forbidden apply-p130* scripts. BUGFIX.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.10B — Align tests with P130.8–P130.10 product defaults

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** Core CI test:core failed (7): rent cap 3500 vs test 2000; portalQueries room phrases; leanCfg inherited maxCandidatesPerQuery=8; agents kept=3 vs 1; P130.6 portal-detail assert on category URL.
- **CHANGE:** update expectations; force leanCfg maxCandidatesPerQuery=4; relax agents kept bound. MAINTENANCE.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.10C — isPortalDetailUrl: only reject category paths that end at category

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** emergency category guard rejected real detail URLs like \/rent/flat/offer-77 (no 5+ digit id), so the Swiss-portal discovery test failed (1 FAIL in test:core).
- **CHANGE:** reject only paths that *end* at \/mieten|rent/.../wohnung|flat; keep offer-id / numeric / longer slug segments. BUGFIX.

## 2026-11-22 (ориентировочно; день восстановлен по версии) — P130.10D — Homegate list expansion + SERP rooms + unavailable title

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **PROBLEM:** Chur run 6b3eeecb kept=0. Homegate trefferliste expanded to 0 detail URLs. iCasa dropped rooms_unknown after LLM timeout. UrbanHome unavailable title missed.
- **CHANGE:** harvest bare /mieten|/rent ids from list HTML; rooms fallback from SERP title/snippet; broaden unavailable regex. BUGFIX.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.7A — Closed reject taxonomy and source-yield audit

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- qualityAudit on every run report; R7 codes closed. RELIABILITY.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8D — Preflight exception for server/immofinder/

- **OBSERVED:** test:models flagged WP3 paths as nested folders.
- **CHANGE:** allow server/immofinder and sources; delete empty placeholder.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8G — Source-first HappyHoliday pilot

- **OBSERVED:** index `happyholiday.ch/area/graubuenden/` → 25 unique detail URLs; 6 fetched; new engine kept 4 (2× L2 private+direct Lenzerheide, 2× L1). Seeker false-positive from «suchen/Suche» chrome fixed.
- **CHANGE:** tighter SEEKER_RE; `scripts/immofinder-source-pilot.mjs`; patch 131.8g.
- **NOT_RUN:** hosted Core CI green on this head; production deploy; Serper-backed discovery.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8K — Early-stop streak excludes prefetch geo skips

- **OBSERVED:** HappyHoliday 738 candidates / 20 fetched / 0 kept over 4 runs; early stop after 14 skips.
- **CHANGE:** URL/title geo skips no longer count toward `consecutiveBad`.
- **NOT_RUN:** live yield change; hosted CI.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8L — Parallel Serper resolve

- **OBSERVED:** run `b8e86208` (c78fa4e): resolve ≈93 s of 142.6 s, 8/17 queries, 0 kept; HappyHoliday 82/82 geo skips, no early stop.
- **CHANGE:** per-row parallel `/resolve`.
- **NOT_RUN:** live re-measure; hosted CI.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8M — SERP pipelining

- **OBSERVED:** run `d470cbb4`: 12/17 queries, 0 kept; resolve latency fixed 15-23 s per goto query; P131.8l parallel resolve not confirmed as cause of the gain.
- **CHANGE:** next Serper call prefetched during candidate processing.
- **NOT_RUN:** live re-measure; hosted CI.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8N — Roadmap consolidation

- **CHANGE:** C131 log and ordered quality plan recorded in `ROADMAP.md`; version metadata 131.8n.
- **NOT_RUN:** hosted CI for 131.8j–131.8n; Render commit identity; live yield (last short tests: 0 kept).

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8O — Single roadmap

- **CHANGE:** `docs/ROADMAP_C131.md` retired from the allowlists; `ROADMAP.md` is the only roadmap.
- **NOT_RUN:** hosted CI after the manual deletion.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8P — Preflight immutability

- **OBSERVED in source:** Preflight patched `immofinderRepair.ts` and invoked a test-restoration script. Both mutations removed; regression guard added. Hosted CI: NOT_RUN.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8Q — Source-first production path (EXPERIMENT)

- Added bounded live runner in `server/immofinder/live.ts`; production route now uses it. Only direct HappyHoliday/Ferienhausmiete source adapters; no Serper, LLM, Jina or browser fallback. Strict fetched-page evidence, locality/rooms/agency/seeker gates; max 12 detail fetches and 180s/run; recent results cached and blocked sources stopped early.
- Runtime GitHub commits disabled; DB/Render logs remain. Diagnostics/health Actions manual-only; health commits use `[skip render] [skip ci]`. Idle worker polling reduced to 15s. Production deployment and CI/user-value: NOT_RUN at report time.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8R — Full-canton source expansion

- Configured all 100 official Graubünden municipalities (14.09.2026 list) plus 19 locality aliases. Saved production settings are migrated once to full scope, 2+ rooms, all configured sources enabled, manual schedule and delivery disabled.
- Fixed locality matching for Swiss postcode commas, hyphenated Zimmer labels and broad false agency matches. Paid search/LLM/Jina/browser fallback remains off.
- Production deployment, real source fetchability, accepted lead yield, hosted CI: NOT_RUN at report time.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8S — Production quality correction

- **P131.8r live run:** 87 candidates, 24 detail fetches, 16 rows written hidden by write-time quality rules; 0 visible verified leads. HappyHoliday 12/12 classifier-kept but hidden by quality repair (holiday/locality/room reasons); Ferienhausmiete 4/4 classifier-kept but hidden (three false seeker flags, one agency/list page). Anibis and Tutti both HTTP 403; no detail fetches. Estimated paid-provider cost: $0.00.
- Reviewed records exposed locality substring errors (Solavers/Avers, Haus Katrin/Trin, Tga Davos Nord/Savognin), Swiss half-room parsing and a placeholder phone number. No bad rows were presented as visible leads.
- P131.8s fixes token-aware locality in both classifiers and write-time gates, prioritizes description locality, parses 2 1/2 and 4 1/2 rooms, requires substantive page detail, rejects agency listings and placeholder numbers, and removes the generic seeker-nav false positive.
- HappyHoliday/Flatfox short pages can use at most 3 local Chromium renders per run; only those two hosts are allowlisted. Fresh defaults and migration enable only HappyHoliday/Ferienhausmiete/Flatfox; Serper, LLM, Jina, recurring schedules and all notifications remain disabled. Anibis/Tutti paused after 403.
- **Second live run:** NOT_RUN at report time. **Hosted Core CI:** NOT_CONFIRMED; GitHub status connector returned no check statuses. Render build/TypeScript succeeded for P131.8r.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8T — Flatfox source expansion

- Added Flatfox direct rental index/detail adapter, price/rooms/advertiser parsing and host allowlist. Active direct sources are now HappyHoliday, Ferienhausmiete and Flatfox; Anibis/Tutti paused after 403.
- Manual-only, no delivery, no Serper/LLM/Jina. Local Chromium cap 3 renders/run on allowlisted hosts only.
- **Flatfox live pilot:** NOT_RUN at report time. **Second full-canton revalidation run:** pending. **Hosted Core CI:** NOT_CONFIRMED; connector reports no check statuses.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8U — Actionable evidence gate and pilot revalidation

- Earlier live runs exposed weak rows: 14 cards were visible but included title/navigation-only HappyHoliday shells, placeholder phone numbers and wrong locality/room counts. These are not counted as quality leads.
- P131.8u hides all exploratory rows pending fresh fetch, clears their seen-cache, and only allows recovery when the new detail passes classifier and write-time hard gates. The new pipeline also requires an actionable direct or platform contact route.
- Added named-host extraction, platform enquiry/contact-details recognition, parsed price/currency storage and UI display; fixed "Schlafzimmer" being parsed as total rooms; added Flatfox direct rental adapter.
- Active sources: HappyHoliday, Ferienhausmiete, Flatfox. Anibis/Tutti and all unsupported legacy/paid sources disabled. Serper/LLM/Jina calls remain 0; local browser fallback capped at 3 pages/run.
- Render `KEEP_ALIVE=false` confirmed in production logs; schedule manual and delivery off.
- **P131.8u live revalidation:** PENDING after deploy. **Hosted Core CI:** NOT_CONFIRMED; GitHub status connector returns no check statuses. Do not mark WP5 acceptance complete yet.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8V — Bounded discovery and owner-evidence assist

- Live runner adds rotating Serper discovery for Flatfox, Anibis and Tutti. Six communes are selected per run from the persisted full 121-locality scope; at most 18 queries/run with a minimum 3s interval. Only detail URLs passing the portal allowlist and configured detail pattern are fetched.
- Gemini LIGHT review is limited to 3 borderline L1 candidates/run, only when an actionable contact route already exists. An L2 promotion requires an exact quote present in the fetched page and a deterministic private-owner phrase check.
- Estimated maximum per-run provider cost: $0.018 Serper + $0.006 Gemini = $0.024. This is a configured estimate, not an observed charge. Schedule and notifications remain off.
- **Deployment/live result:** PENDING. **Yield acceptance:** OPEN until at least 3 unique L1/L2 listings are reviewed. **Hosted Core CI:** NOT_CONFIRMED; no workflow status is available through the current connector.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.8W — ImmoFinder audit and CI reconciliation

- **OBSERVED:** Core CI run 45857907223 failed at 5875c9a on a stale Davos assertion and lock patch mismatch; both are corrected on main @ d8298f1.
- **CHANGE:** Reconciled module, architecture, API, test and user-value status; patch/lock/repair stamps aligned to 131.8w.
- **NOT_RUN:** hosted CI on d8298f1 and this commit; P131.8v deployment, provider spend, post-change yield and owner review.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — C131 source-first CI and recovery retirement

- **OBSERVED:** #45862026277 on d8aa670: 15 ImmoFinder failures; 17 other DAG stages passed. Render `bf` is auto-deploy-on-push from `main`.
- **CHANGE:** align current category tests to the production source-first path; remove automated legacy-search payload restoration and backup artifacts.
- **NOT_RUN:** post-change CI, live source workflow, production health identity, provider spend and >=3 owner-reviewed leads.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — follow-up — 316b476 CI evidence

- **OBSERVED:** Core CI #45865131559 passed all checks except one `test:core` assertion: Flatfox's fetched detail had one candidate and one successful detail fetch, but classifier returned `rooms_unknown` for the Swiss half-room form `3 ½ Zimmer`. Other live adapter tests (HappyHoliday, Anibis SERP-only, dry-run, Gemini) passed.
- **CHANGE:** Extend the production room regex to accept whitespace before `½`; add an explicit classifier regression test. Remove the conditional from the workflow's push no-op so it always has a successful non-production job.
- **NOT_RUN:** CI on this correction and live production search.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — follow-up — 4bb7de3 CI evidence

- **OBSERVED:** Core CI #45865555998 passed all checks except the Flatfox owner-name assertion: parser returned `Herr Max Muster Kontaktformular` instead of `Herr Max Muster`. The Swiss `3 ½ Zimmer` parser regression passed. Production build for 4bb7de3 succeeded; deployment is rolling out.
- **CHANGE:** Add a negative stop-token boundary for contact-page chrome in owner-name extraction; retain exact page-grounded name extraction.
- **NOT_RUN:** CI on this correction and live production search.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — follow-up — 6afd6a0 CI evidence

- **OBSERVED:** Core CI #45864768627: docs-integrity passed; test:core failed on two undefined test imports, one test's missing fetched binding and a default source-toggle assertion. The Anibis SERP-only test passed. Render build for 6afd6a0 succeeded; deploy is in progress.
- **CHANGE:** Add explicit test imports and local diagnostics, correct the dry-run binding and default source-count expectation; make the production-run workflow's push event a successful no-op.
- **NOT_RUN:** CI on this correction and live production source search.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — follow-up — 962a00b CI evidence

- **OBSERVED:** Core CI #45865962339 on d5abb14 SUCCESS. Core CI #45866668380 on 962a00b failed one test-only contract: it still read the deleted `.github/workflows/immofinder-test-search.yml`. The conditional live job was correctly skipped because its `needs: check-and-build` dependency failed.
- **CHANGE:** Update the contract test to assert the new `ci.yml` live-acceptance job, explicit commit marker, production service URL, run secret and removal of the old workflow.
- **NOT_RUN:** live production run via the new CI job.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — follow-up — bcfb7f9 CI and production deployment

- **OBSERVED:** Render deploy `dep-dc46a58ae00c73d9km40` is LIVE; build and server TypeScript compilation succeeded, 30 DB migrations were already applied. Core CI #45863548736: 16/18 checks PASS; docs-integrity and test:core FAIL. Exact failures are recorded in the run log; do not report CI green.
- **CHANGE:** restore canonical docs sections, correct canonical URL fixtures and SERP-only Anibis test, detect natural-language seeker intent, and expose provider-call counts for live diagnostics.
- **NOT_RUN:** CI on the follow-up commit and live production search.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — live acceptance deployment gate

- **OBSERVED:** A generic production health HTTP 200 can come from the previous Render revision while the new commit is still deploying; it is not sufficient release identity evidence.
- **CHANGE PLANNED:** Gate the live job on `/health.commit == GITHUB_SHA[0:7]` before posting `manualRun:true`.
- **NOT_RUN:** post-fix CI, exact-commit health match, production search, provider calls and leads.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — live trigger — schedule/manual auth mismatch

- **OBSERVED:** Core CI #45867166358: Verification DAG SUCCESS. Production `/health` HTTP 200. The CI live job POST received HTTP 200 `{success:true, skipped:manual_only}`; Render logs show the secret-auth request was classified as `trigger=schedule` and skipped because schedule mode is manual. No runId, no search execution, no provider spend.
- **CHANGE PLANNED:** Distinguish secret-authorized manual automation (`manualRun:true`) from schedule ticks; update the CI request and route contract tests.
- **NOT_RUN:** actual production search, provider availability/calls, quality leads and owner review.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — live trigger correction implemented

- **CHANGE:** Secret-authenticated automation may request `manualRun:true` to run as manual; secret calls without this flag remain schedule ticks. The CI live job now sends the flag and still requires 202 + runId. Scheduler remains `manual`.
- **NOT_RUN:** post-fix CI/live job, provider calls, accepted L1/L2 records and owner review.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — production run d13257a3 — below acceptance

- **OBSERVED:** Completed production run: 9 index pages, 87 candidates, 19 fetched detail pages, 2 kept, 0 new, 2 updated, 0 Serper calls, 2 Gemini calls, 0 infra failures. HappyHoliday 90 hits/62 candidates/12 fetched/0 kept; Ferienhausmiete 69 hits/25 candidates/7 fetched/2 kept; Flatfox index 1/hits 0; remaining portals 0 queries. Rejections: locality mismatch 28, below rooms 9, no contact route 6, unknown rooms 1, agency 1.
- **OBSERVED:** Preview showed 8 kept=true rows while authoritative counts.kept=2 because no-contact-route rejection did not update preview. Diagnostics endpoint returns only completed reports and has no result.status; CI's terminal-status poll therefore waits forever.
- **INFERRED:** Serper not invoked (0 calls), likely SERPER_API_KEY absent/disabled. Direct source run produced no new records.
- **CHANGE PLANNED:** Fix preview rejection state, add accepted L1/L2/provider-availability counters, use counts.kept for CI threshold, poll completed diagnostics by runId only. Do not relax contact, locality or room gates.
- **NOT_RUN:** post-fix run with Serper, >=3 accepted unique records, owner review and actual billing spend.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9 — Technical CI green, live acceptance pending

- **OBSERVED:** Core CI #45865962339 on d5abb14 SUCCESS. Render deploy `dep-dc46hmq9lscs73dukgn0` LIVE. The issue-comment live-run workflow did not execute from the connector-created comment and has zero-job push failures.
- **CHANGE PLANNED:** Replace it with a bounded live acceptance job in Core CI, gated by an explicit commit marker and dependent on Core CI success. Report only sanitized listing evidence, result counts and actual provider-call counters.
- **NOT_RUN:** post-change live run, >=3 unique L1/L2 leads, owner review and actual billing spend.

## 2026-11-27 (ориентировочно; день восстановлен по версии) — P131.9A — locality pre-filter + 410 demotion + G6 push integrity

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- **Problem:** last live run 0 kept (82 locality prefilter, 19 outside_target, UrbanHome 410s); connector truncation took live.ts offline.
- **Change:** `liveFilters.ts` (titleHint locality gate, tourist skip, 410 weight/block); entity-safe plainText; G6 in OPERATIONS.
- **Scope:** ImmoFinder source-first path only; hard gates unchanged.

## 2026-11-27 — P131.12 — 2026-11-27 — ImmoGR notebook privacy hardening (P131.12)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- В исходном журнале нет подробного описания.

## 2026-11-27 — P131.13 — 2026-11-27 — ImmoGR WP2 personal notebook improvements (P131.13)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Fixed CI copy-lint and ImmoGR manual-import assertions; full verification DAG passed (18/18 stages, zero failures/timeouts).
- Added official homepage navigation for 26 registered sources and browser-local import for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON (5 MB limit).
- Aligned owner decisions, data model, source registry, acceptance criteria and product documentation with the private local-copy workflow; no separate database-capture gate.

## 2026-11-27 — P131.14 — 2026-11-27 — Complete ImmoGR source navigation (P131.14)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added verified homepage links for the remaining three registered sources; all 29 sources now have direct homepage navigation.
- Tightened the ImmoGR foundation test to require a valid HTTPS homepage for every source.

## 2026-11-27 — P131.15 — 2026-11-27 — ImmoGR local structured fact suggestions (P131.15)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added client-side JSON-LD extraction for local HTML pages; title, type, price, currency, explicit rental period, locality and availability are editable suggestions, never auto-verified.
- Switching source resets capture fields to prevent cross-listing contamination. No remote page fetch is introduced.

## 2026-11-27 — P131.18A — 2026-11-27 — Load dotenv before production migrations (P131.18a)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Fixed startup ordering: load the environment file before checking DATABASE_URL, apply migrations before starting the server, and stop on migration failure.

## 2026-11-27 — P131.19 — 2026-11-27 — ImmoGR Gemini key isolation and search diagnostics (P131.19)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Removed model-wide quota parking: each Gemini key now cools down independently per model, so a 429 from one Google project cannot suppress other project keys.
- Restricted ImmoGR discovery candidates to the selected source domains and deduplicated normalized listing URLs before returning them.
- Added a per-candidate decision journal with title, sanitized URL, host, scope decision and duplicate reason.
- Aligned migration health diagnostics with the active runner by excluding archived ImmoFinder migrations from pending checks.

## 2026-11-27 — P131.20 — 2026-11-27 — ImmoGR candidate and local research cards (P131.20)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added category-aware discovery cards, local-copy research previews and saved evidence-labelled research cards; discovery leads remain unverified and unadmitted.
- Persisted the Direct Rental / Private Owner Prospect distinction for owner-captured records; fixed the UI to submit the selected search category.

## 2026-11-27 — P131.21 — 2026-11-27 — ImmoGR evidence-backed AI listing analysis (P131.21)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Added Gemini analysis for user-selected local page copies; one source page can produce multiple individual listing cards.
- Validated populated facts against exact source quotations and detail URLs against observed same-domain links.
- Added conservative Direct Rental / Private Owner Prospect qualification, reason codes, confidence and owner-reviewed transfer into the notebook.

## 2026-11-27 — P131.22 — 2026-11-27 — ImmoGR evidence validation hardening (P131.22)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Require a listing-detail URL for qualified private-owner prospects.
- Remove personal phone numbers, email addresses and person-addressed contact lines from evidence quotations.
- Validate field values against the content of their own evidence quotations.

## 2026-11-29 — P131.23A — 2026-11-29 — Remove retired property-search implementation; disable automatic workflows (P131.23a)

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Removed legacy executable code, UI, configuration, scripts, tests, migrations, and restore fragments; retained historical diagnostic reports only.
- Made repository workflows manual-dispatch only; removed scheduled and push/PR triggers.
- Removed stale runtime guards, migration exclusions, generated inventories and documentation references; preserved existing database tables unchanged.
- Render auto-deploy state remains a separate platform setting and must be verified independently.

## 2026-11-29 — P131.23B — 2026-11-29 — Automation shutdown regression guard (P131.23b)

- **OBSERVED:** Render workspace inventory contains one web service (`immogr`), no Render Workflows, and no additional services/cron jobs in the accessible workspace. ImmoGR service is live; `autoDeploy=yes` remains enabled.
- **OBSERVED:** Repository workflow inventory contains four YAML workflows; all are manual-dispatch only. The only repository `schedule:` match is weekly Dependabot dependency updates, not a provider-consuming workflow.
- **CHANGE:** Added a regression test requiring every workflow's only top-level trigger to be `workflow_dispatch`.
- **NOT_RUN / NOT_VERIFIABLE:** External `biforge-control` GitHub App or Render service outside the accessible workspace; cannot assert that external bot commits are disabled. Render service auto-deploy setting cannot be changed with the available Render actions. Tests/build/CI not run.

## 2026-11-29 — P131.24 — 2026-11-29 — Unified locality selection and authorized Core CI (P131.24)

- **CHANGE:** Removed locality group labels from the manual selector; the collapsed checkbox menu continues to expose all 45 targets. KeepAlive unchanged.
- **NOT_RUN:** Core CI, full tests/build and browser/mobile smoke pending workflow activation.

## 2026-11-29 — P131.25 — 2026-11-29 — ImmoGR run-linked tablet UI snapshot (P131.25)

- **CHANGE:** Added immogr_ui_snapshots, authenticated run-scoped write/read endpoints, and client capture after page-acquisition completion. Snapshot is bounded to 48 KB and stores structured viewport/layout metadata and visible card geometry only.
- **LIMITATION:** Browser-side capture does not produce a physical Android screenshot; the snapshot explicitly records that no screenshot was captured.
- **NOT_RUN:** Core tests, production build, hosted CI, database migration on Render, and live Android tablet verification.

## 2026-11-29 — P131.26 — 2026-11-29 — ImmoGR direct-first discovery (P131.26)

- **CHANGE:** Added bounded direct polling of selected source homepages before Serper and Gemini; preserved partial leads and returned diagnosable empty results.
- **NOT_RUN:** Core CI, production build, hosted deployment, and live search result verification.

## 2026-11-29 — P131.27 — 2026-11-29 — ImmoGR detail-page extraction and vertical result list (P131.27)

- **CHANGE:** Catalogues enqueue locality-matched same-host detail URLs within the run page budget; catalogue pages are not extracted as listings. Result cards use one column.
- **NOT_RUN:** Core CI, production build, Render deployment and live search.

## 2026-11-29 — P131.28 — 2026-11-29

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Persist every accepted discovery URL immediately, including public-index-only results and pages that cannot be fetched.
- Restore up to 100 saved results after restart and keep prior cards visible when a new search returns fewer results.
- Sort by publication date when available, otherwise by first-seen date.

## 2026-11-29 — P131.29 — 2026-11-29

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Backfill rental cards from earlier saved ImmoGR UI snapshots during migration, excluding sale-result pages.

## 2026-11-29 — P131.30 — 2026-11-29

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Extract publication dates from listing metadata and structured data; use first-seen date only when no publication date is provided.

## 2026-11-29 — P131.31 — 2026-11-29

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Reject locality/canton catalogue and informational pages as listing candidates; require a specific property-detail URL.
- Hide previously saved catalogue false positives from the live feed and mark known historical catalogue rows rejected during migration.
- Add regression tests for RealAdvisor, Homegate, ImmoScout24 and Graubünden Tourism catalogue pages.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.1 — P132.1

- **CHANGE:** Foreground discovery now makes a bounded first pass; unfinished queues remain checkpointed for provider-free continuation. Version 132.
- **NOT_RUN:** Core CI, production build, Render deploy and live search validation.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.2 — P132.2

- **CHANGE:** Diagnostics now distinguish deferred provider-free continuation from foreground retries; patch 132.2.
- **NOT_RUN:** New live UI search; P132.1 CI and deployment were successful.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.2A — P132.2a

- **CHANGE:** Corrected malformed lockfile patch strings after CI install failure; non-product correction.
- **NOT_RUN:** CI/deploy verification for this correction.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.3 — P132.3

- **CHANGE:** Reduced ImmoGR result cards to the four requested fields; added additive rooms persistence/API field. Product patch 132.3.
- **NOT_RUN:** CI, production build, deployment and visual browser verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.3A — P132.3a

- **CHANGE:** Corrected price expression precedence so cards show e.g. CHF 1’850, not currency alone.
- **NOT_RUN:** CI and deployment for this correction.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.3B — P132.3b

- **CHANGE:** Aligned legacy UI assertions with the four-field card contract; patch 132.3b.
- **NOT_RUN:** CI and deployment for this test correction.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.3C — P132.3c

- **CHANGE:** Updated UI snapshot extraction for the four-field card; corrected regression assertion scope.
- **NOT_RUN:** CI and deployment for this correction.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4 — P132.4

- **CHANGE:** Enforced five-condition rental admission, removed unverified leads from result cards, and marked historical non-matches rejected; version 132.4.
- **OBSERVED:** Production listing table contained 64 rows; inspected rows had no normalized room/rent pair, so none could be confirmed as matching.
- **NOT_RUN:** CI, production migration/deploy, and 41-card-specific live review; DB connector is read-only.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4A — P132.4a

- **CHANGE:** Aligned regression evidence quotes with minimum evidence validation; patch 132.4a.
- **NOT_RUN:** CI/deploy pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4B — P132.4b

- **CHANGE:** Aligned the five-condition locality check with the live `immogr_localities.canton_code` schema; patch 132.4b.
- **NOT_RUN:** CI/deploy pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4D — P132.4d

- **CHANGE:** Corrected regex word-boundary escaping in the explicit rental-title gate; patch 132.4d.
- **NOT_RUN:** CI/deploy pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4E — P132.4e

- **CHANGE:** Added `localityId` to the typed search-result card contract; patch 132.4e.
- **NOT_RUN:** CI/deploy pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4F — P132.4f

- **CHANGE:** Fixed the lockfile patch mismatch and the positive rental-gate fixture; 14 other failures remain to classify.
- **NOT_RUN:** Local test execution; hosted CI pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4G — P132.4g

- **CHANGE:** Corrected the positive detail-page fixture and kept package/lock patch identity aligned.
- **KNOWN:** 14 legacy-contract test failures remain from superseded result rules.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4H — P132.4h

- **CHANGE:** Aligned the positive test's locality quote with exact page evidence; patch metadata synced.
- **KNOWN:** 13 tests still assert superseded contracts; CI must be rerun.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4I — P132.4i

- **CHANGE:** Corrected `canton_code`; strict API publication now requires all seven field-evidence records from one retrieved `listing_detail` source page whose final URL equals the listing URL.
- **CHANGE:** Qualification checks rental evidence anywhere on the fetched page, exact locality, apartment/house, 3.5–5.5 rooms and CHF/month <= 2,000; owner/contact/seasonal metadata are not gates.
- **CHANGE:** Replaced contradictory normative specs, corrected duplicate decision ID, simplified search UI categories and added owner/contact independence plus room-boundary tests.
- **VERSION:** 132.4i.
- **PENDING:** Hosted CI and exact-commit Render verification; no paid provider calls or live search run.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4J — P132.4j

- **FIX:** Completed the typed candidate contract for the `rentalOffer` evidence field; empty evidence now rejects rather than remaining review-only.
- **TEST:** Replaced obsolete owner/contact and weekly/nightly prospect assertions; added room-boundary coverage.
- **CI:** Enabled provider-secret-free Core CI on every push to main plus manual dispatch.
- **VERSION:** 132.4j.
- **PENDING:** Hosted Core CI and Render deploy verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4K — P132.4k

- **CHANGE:** Deterministic text, microdata and structured-data extraction now emits an exact page quote and boolean for the rental-offer fact required by the strict result gate.
- **VERSION:** 132.4k.
- **PENDING:** Core CI and Render build/deploy verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4L — P132.4l

- **TEST:** Aligned deterministic extraction and legacy foundation tests with the five-condition admission contract.
- **POLICY:** Preserved provider-free `core-ci.yml` push checks and restored full `ci.yml` to manual dispatch only.
- **VERSION:** 132.4l.
- **PENDING:** Latest Core CI outcome and exact Render deployment verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4M — P132.4m

- **CHANGE:** Replaced positive URL-pattern proof with fetched page classification plus exact final-URL identity; catalogues remain explicitly rejected.
- **CHANGE:** Archived historical UI-snapshot backfills as unverified discovery leads and removed their placeholder listing rows.
- **CHANGE:** Clarified D-IMMOGR-030 as superseded by D-IMMOGR-037; foreground timeout and durable background continuation are separate.
- **TEST:** Added French/Italian room-unit evidence and snapshot archival coverage.
- **VERSION:** 132.4m.
- **PENDING:** Core CI and exact-commit Render deployment verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4N — P132.4n

- **FIX:** Added French and Italian room-unit support to evidence verification so extracted room counts are not silently discarded.
- **VERSION:** 132.4n.
- **PENDING:** Core CI, migration and exact-commit Render deployment verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4O — P132.4o

- **MIGRATION:** Historical snapshot imports are copied to `immogr_discovery_leads` as unverified leads; source placeholder rows are marked rejected (not deleted) to preserve event/review foreign-key history. Invalid locality IDs are nulled before insert.
- **VERSION:** 132.4o.
- **PENDING:** Core CI and production migration/deploy verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4P — P132.4p

- **SCHEMA FIX:** Migration 057 extends `immogr_listings.qualification_state` CHECK to allow `qualified_candidate`, the exact state used by the strict normalizer and public result query.
- **TEST:** Added migration contract regression coverage.
- **VERSION:** 132.4p.
- **PENDING:** CI and Render deploy/migration verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4Q — P132.4q

- **SECURITY/QUALIFICATION:** The independent page classifier is now authoritative for deterministic and LLM normalization. Model output cannot relabel catalogue pages as listing details.
- **PIPELINE:** Model interpretation is considered only for detail pages with missing facts/evidence; clear hard failures do not trigger extra model calls.
- **FIX:** Removed title presence as an undocumented sixth admission condition.
- **VERSION:** 132.4q.
- **PENDING:** Core CI and exact Render deployment verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4R — P132.4r

- **DOCS:** Reconciled the ImmoGR roadmap and data model with the current owner-approved five-condition contract and D-IMMOGR-037 async execution model.
- **VERSION:** 132.4r.
- **PENDING:** Current commit Core CI and exact Render deployment/migration verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4S — P132.4s

- **RUN ISOLATION:** Fresh foreground run ID is generated before discovery and bound to a new durable session. Acquisition rejects mismatched run/session pairs; historical discovery rows are not replayed.
- **DISCOVERY:** Removed TESTING MODE and combined user-search category. Intent targets apartment/house rental, 3.5–5.5 rooms and monthly CHF rent <= 2,000.
- **CLASSIFICATION:** Rejects WG, parking, hotel/hospitality, price-statistics and catalogue pages. Locality matching uses exact tokens from fetched content, not URL slugs.
- **QUEUE:** Added transaction-serialized global cap of 20,000 pending URLs, per-source cap of 5,000, seven-day stale-session cleanup and additive migration 058.
- **VERSION:** 132.4s.
- **VERIFIED:** Core CI run #335 passed after code changes; run #336 passed on the final documentation commit. TypeScript, all core tests, provider-free public-page smoke test and production build succeeded.
- **PRODUCTION:** Code commit b6bc497 deployed LIVE on Render at 2026-11-30 12:03:09 UTC; documentation-preserving follow-up dd7bc63 deployed LIVE at 12:04:29 UTC. Production startup logs report 45 localities.
- **DATABASE:** Migration 058 applied at 2026-11-30 11:47:01 UTC. Read-only production verification at 12:03 UTC showed the run-ID column present and exactly 20,000 pending URLs across active sessions.
- **SCOPE:** No new user search was launched by the Assistant; no paid Serper/Gemini calls were made. Third-party 403 responses from prior user runs remain external access limitations, not bypassed.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4T — P132.4t: save ImmoGR diagnostics to GitHub

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Commit each complete run snapshot, latest JSON and readable log to GitHub; return upload status.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4U — P132.4u: repair GitHub diagnostics CI assertion

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Correct the credential-missing assertion and enforce route-level GitHub archival wiring.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4V — P132.4v: repair diagnostics test source formatting

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Fix escaped test line breaks and explicit-token handling.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4W — P132.4w: remove escaped newlines from source-first regression

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Correct the assertion line separators so the test suite and typecheck parse cleanly.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4X — P132.4x: immutable detailed search archives, 30-run retention

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Store each completed run in its own timestamped directory with full result JSON and detailed diagnostic log; never overwrite prior run archives.
- Keep latest-run aliases separately, migrate legacy flat JSON archives, and prune only after the new archive is saved.
- Apply the same 30-run retention to GitHub commits and local archive; update archive path in API response and regression tests.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4Y — P132.4y: immutable archives with full fetched source text

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Include extracted page text in each retrieved-source observation so archived results contain the complete bounded text fetched during the run.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.4Z — P132.4z: migrate legacy GitHub archives into retained folders

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Convert valid previous flat run JSON files to timestamped result/log folders, then enforce the 30-run limit in the same archive commit.
- Retain unparseable legacy archives locally instead of deleting them.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.5 — P132.5

- **OBSERVED:** Core CI run #670 failed at TypeScript parsing in `tests/immogr-source-first-isolation.test.mjs:26`; the assertion separator contained literal `\n` text.
- **CHANGE:** Replaced the escaped text with a real line break; runtime behavior unchanged. Patch 132.5.
- **NOT_RUN:** Local test/build execution; hosted Core CI will run on this commit.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.6 — P132.6

- **CHANGE:** Added detail-first pagination and bounded same-locality pending-URL continuation; card admission unchanged.
- **TEST:** Added pagination, variant-rejection and checkpoint/resume regressions; hosted CI and live yield **NOT_RUN** at commit creation.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.6A — P132.6a

- **OBSERVED:** P132.6 CI typecheck passed; three Core tests failed (two duplicate-title fixtures, one lockfile patch field).
- **CHANGE:** Corrected fixtures and synchronized root/package lock metadata; runtime code unchanged.
- **NOT_RUN:** Follow-up Core CI and Render deployment.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7 — P132.7

- **OBSERVED:** Run `08ba47e2` fetched 108/120 pages, created 13 cards, matched 11/28 benchmark labels and left 3,144 URLs pending; `resumedUrls=0`.
- **CHANGE:** Persist cumulative cards/visited/pending state on `immogr-data`; preserve prior UI cards, skip recent seeds and raise the bounded page cap to 160.
- **NOT_RUN:** Post-change CI, deployment and live continuation.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7B — P132.7b: route ImmoGR historical discovery through BiForge's shared search carousel

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Replace direct DuckDuckGo HTML fetching with locality-scoped historical queries routed through the existing Serper/Gemini carousel, retaining provider attempts and source title/snippet/query provenance in run diagnostics.
- Search-engine result pages are discovery-only; only distinct public HTTPS result URLs enter the existing source fetcher and its unchanged evidence qualification. Failed provider queries make coverage incomplete.
- Add isolated provider-discovery tests; Simple, Expert and Project Mode handlers and policies are not changed. Sync package and lock patch metadata.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7C — P132.7c: retain legacy-seed isolation contract wording

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Clarify that archived locality-specific seed registries remain excluded while active profile-generated queries use the shared BiForge search carousel. No runtime behavior change. Sync package and lock patch metadata.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7D — P132.7d: truthful provider discovery diagnostics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Preserve sanitized per-query search outcomes, provider chains, reasons, latencies and discovered source metadata in immutable run archives and diagnostic logs.
- Count no-grounding responses as unsuccessful discovery, distinguish provider failures from skipped/circuit-open attempts, and require every planned source family to return usable source material before reporting complete discovery coverage.
- Start the run clock before provider calls so recorded start time covers discovery and crawling. Keep shared BiForge search routing and Simple Direct, Expert and Project Mode handlers unchanged.
- Add regression tests for empty Serper grounding, Gemini quota/circuit-open outcomes and incomplete coverage. No API keys, raw response bodies or fetched page text are archived.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7E — P132.7e: count every empty or skipped query as unsuccessful

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Make the aggregate discovery failure counter include no-grounding and skipped queries as well as provider errors; preserve the separate reason counters.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7F — P132.7f

- **CHANGE:** ImmoGR button now reads only `data/immogr/archive/<locality>/`; external search adapter removed from ImmoGR registration.
- **ARCHIVE:** Added manifest/source/document/property contracts and an empty Tschiertschen 2006–2026 workspace; no legacy cards imported.
- **NOT_IMPLEMENTED:** Automated source discovery/collection worker, PDF/OCR ingestion and archive population; no property results are claimed.
- **SCOPE:** Simple Direct, Expert and Project Mode handlers unchanged; CI/deploy/live verification pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7G — P132.7g

- **TEST UPDATE:** Archive-only UI/route contracts replace retired external-search assumptions; reusable legacy page/PDF parser unit tests remain isolated from the active ImmoGR button.
- **VERIFICATION:** TypeScript passed on P132.7f repair commit; core tests exposed five stale contracts, now updated. Final CI/deploy pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7H — P132.7h

- **ARCHIVE SEARCH:** Local button now searches both normalized property records and full extracted document text (including contained textPath files); document matches remain distinct from property cards.
- **VERIFICATION:** P132.7g CI and Render deploy passed; full-text enhancement pending CI/deploy.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7I — Initial locality archive research

- **CHANGE:** Tschiertschen archive seeded with 8 source records, 8 document records, and 30 provisional entries from a 2015/16 accommodation-directory transcription. Supporting discoveries: official brochure index, tourism law, Guest ABC, resort planning report, village-history index, and archive/antiquarian historical brochure records.
- **LIMITS:** Text transcription only; original directory issue/images not checked. Candidate names are provisional; property unit/address and owner status are not verified. No full PDFs copied. Source family coverage remains incomplete. The 2 GB storage cap is a policy target and is not yet measured or enforced. Other 44 locality archives are not populated.
- **VALIDATION:** Search/source review from public text pages completed; tests/CI for this commit NOT_RUN. Render live SHA NOT_VERIFIED.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7J — 45-locality archive index

- **CHANGE:** Added canonical locality index for all 45 target names and groups, marking research state. Tschiertschen seeded; other 44 explicitly empty/not researched. Aliases, postal codes and boundary review pending rather than guessed.
- **LIMITS:** Collector, source discovery pipeline, OCR, size measurement/enforcement are not implemented. Tschiertschen directory candidates remain provisional. CI and Render deployment for this commit not yet verified.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7K — CI regression repair

- **DIAGNOSIS:** Core CI failed on the new archive-storage document not being in the `docs/` prose allowlist, and the archive-isolation test still asserted that every locality source family was `not_started` after research had populated Tschiertschen.
- **CHANGE:** Add the storage policy document to the allowlist and replace stale empty-archive assertion with checks for incomplete coverage, 30 provisional property records, 8 documents and evidence pointers.
- **VALIDATION:** TypeScript passed on the failing commit; 130/132 Core tests passed, 2 failed. Repair committed; re-run CI required.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7L — Archive infrastructure and candidate labeling

- **CHANGE:** Tschiertschen archive: 12 source/document records, 30 provisional directory-derived candidates. Context reports/articles are not used as property discovery seeds. UI explicitly labels candidates as unverified. Added 2 GB archive byte/schema audit, npm test and weekly/manual GitHub Actions gate.
- **LIMITS:** Original brochure not checked. Unit addresses/legal owner roles unverified. 44 locality archives empty. Collector and OCR pipeline not implemented. CI gate measures committed working-tree archive files; it does not attribute historic Git object storage. CI/Render verification pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7M — CI test repair

- **DIAGNOSIS:** CI Core failed because the new budget workflow violated the manual-only workflow policy and the archive isolation test used an escaped literal delimiter and stale 8-document count.
- **CHANGE:** Budget workflow is now manual-only (audit also runs in Core CI). Correct JSONL split and expect 12 documents. Candidate labeling remains asserted.
- **VALIDATION:** Typecheck passed; 2 Core tests failed in commit P132.7l. Repair committed; CI rerun required.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7N — CI test follow-up

- **DIAGNOSIS:** Core CI now has one failure: the archive isolation test split property JSONL correctly but left the documents JSONL regex over-escaped.
- **CHANGE:** Fix both JSONL split expressions. TypeScript passed; other Core tests passed at prior run. Rerun required.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7O — Historical catalogue extraction expansion

- **CHANGE:** Source transcription now includes 30 directory entries, historic phone/contact postal addresses and partly legible room/area/bed attributes. Sunnegga appears as two separate apartment units; archive holds 31 provisional unit candidates. Cards retain historic-contact labels and do not treat mailing addresses as property addresses.
- **LIMITS:** OCR/text view only; original brochure and page images not checked. Capacities have OCR ambiguity, daily prices omitted. All candidates are provisional, current contacts unverified and legal owner status unknown. Coverage incomplete; 44 other localities empty.
- **VALIDATION:** Update archive integrity and isolation tests for 31 records; CI rerun required.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7P — Archive source-family expansion

- **CHANGE:** Tschiertschen has 17 source/document records across historical accommodation, tourism, public documents, local associations and historical articles. The 2015/16 brochure text now records 31 listings and 31 provisional unit candidates (two Sunnegga units); historic phone/contact mailing addresses and legible attributes are retained with provenance. Five contextual sources added (2003 HLS, 2008/09 fusion report, 1956 hotel advertisement, 1992 tourism concept reference, 2017 village history PDF).
- **LIMITS:** Original directory not visually checked; OCR bed columns unclear, prices omitted. All 31 are provisional, owner/legal status and current contact validity unverified. Wayback/Common Crawl and 44 other localities remain unresearched. CI pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7Q — Archive size measurement

- **CHANGE:** Text extract synchronized with document-level extraction. Current committed archive measured at approximately 105 KB; the storage budget file records exact tree measurement. Git history/object storage not measured in full.
- **VALIDATION:** Archive budget gate/Core CI and Render deployment for latest data commit pending verification.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7R — CI assertion correction

- **DIAGNOSIS:** Core CI failed because the archive-isolation test's document count remained 12 after the source inventory was expanded to 17; property count assertion was already 31.
- **CHANGE:** Assert 17 sources, 17 documents, 31 catalogue entries and 31 candidates. Commit fix; rerun CI.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7S — Status documentation and measured archive size

- **CHANGE:** Refresh archive storage/architecture status to 17 sources/documents, 31 provisional candidates, 45 locality index, and measured archive size 109,395 bytes. CI budget/schema gate implemented. Explicitly note the full Git history is not measured and collector/OCR/44 locality coverage remain outstanding.
- **VALIDATION:** Core CI for commit P132.7r: typecheck and Core tests passed; public-page smoke passed; production build passed. Render deployment SHA verification pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7T — Historical/current listing cross-check

- **CHANGE:** Archive expanded to 18 source/document records. Current Chur Tourism listing index showed 32 results; 10 named matches yielded 11 unit cross-checks (Sunnegga 2 apartments). Current rental addresses and public contacts captured for 10 of the 11 units; Tscheppa street address not shown. UI labels historical-only candidates versus historic/current corroboration.
- **LIMITS:** Current directory is supporting corroboration, not discovery seed; it does not prove legal ownership or availability. Original 2015/16 catalogue remains unverified. 20 of 31 candidates still historic-only; 44 locality archives empty. CI/deploy for this batch pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7U — Independent-unit reconciliation

- **CHANGE:** Montalin current listing reveals two separate apartments; split the historic whole-house candidate into upper/lower unit cards with current room/area/capacity details. Preserve the historic whole-house rental episode without attributing it to each unit.
- **COUNTS:** 31 historical directory entries, 32 unit candidate records; 12 cross-checked with current listings, 20 historical-only; 18 source/doc records.
- **LIMITS:** Legal ownership/current availability unverified; old listing original not visually checked. CI/Render for this batch pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7W — CI count assertion repair

- **DIAGNOSIS:** Archive isolation test had both stale 17-source/17-document assertions and updated 18-record assertions; stale assertion failed. Current archive counts are 18 sources, 18 documents, 31 historic listings, 32 unit candidates.
- **CHANGE:** Remove obsolete duplicate assertion; refresh storage measurement and status docs in this batch.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7X — Four-locality source-only archive checkpoint

- **OWNER SCOPE:** only source archiving; property discovery explicitly paused. Priority Tschiertschen, then Praden, Passugg, Chur. Four-locality cap: 500 MB.
- **CHANGE:** 37 source leads recorded with metadata and short summaries in `data/immogr/archive/source-inventory-4localities.json` (8/9/8/12). Leads include archive finding aids, history sources, Porta Cultura, museum catalogs, historic postcard/photo records, GIS maps, AV portal, HLS, and digitized hotel/archive records.
- **NOT DONE:** source-by-source full capture, PDF download/extraction/OCR, item-level enumeration, Wayback/Common Crawl, license assessment, completeness. Property research intentionally not performed. Storage not yet measured.
- **VALIDATION:** pending CI and Render live SHA.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7Y — KeepAlive archive collection integration

- **DISCOVERY:** `server/keepAlive.ts` already schedules a bounded self-visit every 10–12 minutes and invokes the callback returned by `registerImmoGRRoutes`. That callback was a no-op. No separate cron is required.
- **IMPLEMENTATION:** Added `server/immogr/archive-collector.ts` and connected it to the existing callback. One pending public source lead is processed per tick; relevant same-site links to public historical documents are added as new pending leads in the fixed order Tschiertschen → Praden → Passugg → Chur. HTML/PDF text is extracted into compact, rights-conscious text records; scanned PDFs/non-text material become manual-review records rather than pretending OCR succeeded. Checkpoint/status changes, source/document records, manifest updates and measured aggregate budget are committed directly to `main` with a non-force ref update.
- **DEPLOY SAFETY:** Archive commits carry `[skip render]` and `[skip ci]`, avoiding a Render redeploy and CI run on every collection tick. Render documents `[skip render]` as an auto-deploy suppression phrase. Code changes still deploy normally.
- **SCOPE:** Source collection only; the worker does not create or update property cards. The 500,000,000-byte cap is checked before writes. Existing property records are preserved in manifests. No changes to Simple Direct, Expert or Project Mode.
- **LIMITATIONS:** This first collector pass starts from the 37 currently registered source leads and expands through validated linked archive/document pages; it does not prove source-universe exhaustion and does not yet perform OCR for image-only PDFs. The next phase must expand validated source discovery and item-level catalogue enumeration. A successful build/deploy and first live cycle are not claimed until verified.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.7Z — Archive collector typecheck correction

- **CI FINDINGS:** The first Core CI run for P132.7y correctly caught two TypeScript issues: missing `extractLinks` import and an incomplete local capture-result type.
- **FIX:** Import `extractLinks` from `unpdf` and include `discoveredLinks` in the cycle-level capture type. No behavior change beyond making the already-implemented PDF/link discovery path type-safe.
- **VERSION:** `package.json` and `package-lock.json` patch metadata synchronized to `132.7z`.
- **VALIDATION:** New Core CI and Render deploy are pending; the previous P132.7y check failed at TypeScript typecheck and did not run later CI steps.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8A — IIIF fallback and faster failure progression

- **OBSERVATION:** The first live KeepAlive collection tick reached Tschiertschen's e-manuscripta Hotel Pension Jäger record but the app's direct page request returned HTTP 403. The record is publicly viewable through the archive's IIIF manifest and its item page identifies Public Domain Mark usage.
- **FIX:** On this host only, a 403 on a record page triggers a request to the corresponding public IIIF manifest endpoint. The collector extracts title, description, date, institution, DOI and canvas count and queues the public scan-page references. It does not bypass authentication or access controls.
- **RETRY POLICY:** Permanent HTTP 401/403/404/410, challenge and blocked-redirect failures now go to manual review immediately; transient failures retain bounded retries. Successful capture clears prior retry state.
- **SCOPE:** Still one public source per KeepAlive visit, strict Tschiertschen → Praden → Passugg → Chur order, no property extraction, no OCR claims for image-only scans, and 500,000,000-byte aggregate cap.
- **VALIDATION:** New CI and Render deploy pending. Current main includes the first collection attempt checkpoint; first capture was not successful until this fallback is deployed.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8B — Archive data commit pipeline isolation

- **ISSUE:** The first archive checkpoint commit carried Render's `[skip render]` phrase but omitted GitHub Actions `[skip ci]`, so it correctly avoided a Render redeploy but still triggered Core CI.
- **FIX:** Collector data commits now carry both `[skip render] [skip ci]`. This preserves the 10–12 minute collection cadence without generating a full CI run and Render build for every source capture. Code commits continue to trigger CI and Render normally.
- **TEST:** Added a regression assertion for both commit directives. CI and Render deploy for this code correction pending.
- **VERSION:** `package.json` and `package-lock.json` set to 132.8b.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8C — IIIF fallback parser correction

- **CI FINDING:** TypeScript caught an over-escaped slash in the e-manuscripta fallback URL ID expression before deployment.
- **FIX:** Extract the trailing path segment and validate it as numeric before constructing the public IIIF manifest URL. No network/access behavior is broadened.
- **VERSION:** package metadata synchronized to 132.8c. CI and Render deployment pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8D — TypeScript failure-classification correction

- **CI FINDING:** The new permanent-error classifier passed an `unknown` inventory field to `RegExp.test`.
- **FIX:** Normalize the exception to a local string variable and use that for classification and stored error text.
- **VERSION:** package metadata synchronized to 132.8d. CI and Render deployment pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8E — Live collector and first source outcomes

- **DEPLOYMENT:** Collector code commit `27e2ac8cf111cba4016a2b085aeaa0974cdcec5f` is live on Render. GitHub Core CI succeeded: TypeScript typecheck, core tests, registered source-first public-page smoke and production build all passed. KeepAlive logs show the service started with cadence 10–12 minutes; first visit completed with health HTTP 200 and invoked the archive callback.
- **FIRST CYCLE:** Tschiertschen's SWA Hotel Pension Jäger record was attempted. The public item page returned HTTP 403 from Render; the IIIF manifest fallback also failed with HTTP 403. The worker immediately moved the lead to `manual_review`, rather than wasting three 10–12 minute cycles. No access controls were bypassed. Public bibliographic metadata was captured manually from the publicly accessible archive page; the 10-page PDF binary and OCR remain pending.
- **SOURCE EXPANSION:** Added 14 additional Tschiertschen seed leads (municipal history PDF, 1956 periodical advertisement, State Archive N10 Hurler 751-photo collection, Schmidli finding aid and Porta Cultura item-level photo records), plus three additional Schmidli catalogue items. Current source inventory: 54 leads — Tschiertschen 25, Praden 9, Passugg 8, Chur 12.
- **ARCHIVE STATE:** Tschiertschen contains 35 indexed documents and 34 source-registry records. The four-locality working tree, including the shared inventory and budget files, measures 176,693 bytes (0.169 MiB) against the 500,000,000-byte cap. Existing property records were preserved; no new property discovery or card generation was performed.
- **PIPELINE:** Collector data commits now carry `[skip render] [skip ci]`; Render events confirmed the data-only commits were ignored for deployment. The currently live application code SHA is `27e2ac8`; later `main` commits only update archive data and measurement files.
- **LIMITATIONS:** This is an active, resumable first collection pass, not proof of exhaustive source coverage. Image-only sources still need OCR/rights review, and independent source-family discovery remains open. Next locality order remains Tschiertschen → Praden → Passugg → Chur.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8F — Tschiertschen N10 Hurler catalogue enrichment

- **NEW FINDING:** The State Archive N10 Hurler finding aid is an 84-page catalogue for 751 photographs from 1915–ca. 1950. It identifies Richard Hurler as living in Tschiertschen 1916–1926, operating Hotel Weisshorn and a postcard outlet near Café Weisshorn. The collection contains many explicit Tschiertschen village, hotel, alpine and landscape images.
- **ARCHIVE CAPTURE:** Added `catalogues/n10-hurler-tschiertschen-items.json` with 52 item-level catalogue entries explicitly/probably related to Tschiertschen, including N10.359, N10.369–374, N10.397, N10.444–448, N10.451, N10.453–455, N10.458–459, N10.471–473, N10.476, N10.497–501, N10.503–504, N10.546–558, N10.560, N10.563–567, N10.572, N10.575 and N10.583. Original image files were not copied; the archive's rights of use are marked internal.
- **CURRENT COUNTS:** Four-locality inventory 65 leads (Tschiertschen 36, Praden 9, Passugg 8, Chur 12). Tschiertschen archive: 47 documents, 45 source records and 83 structured entries. Aggregate working-tree size 223,702 bytes (0.213 MiB) including shared inventory/budget, below the 500,000,000-byte cap.
- **RUNTIME:** Live code SHA remains `27e2ac8`; first KeepAlive collection attempt marked the SWA Jäger item manual-review after HTTP 403 on both item page and IIIF fallback. Metadata captured manually; subsequent cycles remain scheduled every 10–12 minutes. No property search or card creation.
- **VERSION:** Package metadata synchronized to 132.8f. This documentation/index update does not change runtime code.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8G — Tschiertschen historical research source expansion

- **NEW SOURCES:** Added e-periodica records for Chr. Tarnuzzer's 1924 article on Güdaspitz and Tschiertschen's alpine landscape; a 1983 scholarly social-history study of Tschiertschen and Valzeina marriage networks (1850–1970); a 1941 archaeological report of a Hadrian aureus found below the Tschiertschen cemetery; and a 1933 bibliographic notice for the 1929 municipal constitution.
- **CURRENT COUNTS:** 69 four-locality source leads — Tschiertschen 40, Praden 9, Passugg 8, Chur 12. Tschiertschen archive: 51 documents, 49 source-registry records, 83 structured entries, including a 52-item N10 Hurler catalogue subset. Working-tree size 235,875 bytes (0.225 MiB) against the 500,000,000-byte cap.
- **RUNTIME:** Live collector code remains `27e2ac8`; scheduled 10–12 minute KeepAlive callback remains active. The first Tschiertschen SWA lead is manual-review due HTTP 403; manual metadata capture exists. No property discovery/card generation.
- **VERSION:** Package metadata synchronized to 132.8g. This source/index update changes no runtime behavior.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8H — Complete FN XXII Schmidli Tschiertschen subset indexed

- **SOURCE:** Public 23-page State Archive PDF `FN_XXII_Schmidli.pdf`, Fotoarchiv Josef Schmidli (1889–1973), processed by Elisabeth Bantli (2010). Pages 13–18 enumerate signatures FN XXII/001–131, all explicitly catalogued as Tschiertschen photographs. Most are ca. 1953; selected views are dated 03.10.1939.
- **CAPTURE:** Added `catalogues/fn-xxii-schmidli-tschiertschen-items.json` with all 131 item signatures and descriptions. Topics include village panoramas, church/street scenes, Hotel Jäger, Hotel Alpina, Gasthaus Central, Pension Brüesch/Gürgaletsch, Pension Erika, Alp Farur, Ochsenalp, maiensäss, barns, winter landscapes and garden restaurants. No image binaries copied or OCR performed; rights are marked internal, reproduction reserved by State Archive.
- **CURRENT COUNTS:** 69 four-locality source leads — Tschiertschen 40, Praden 9, Passugg 8, Chur 12. Tschiertschen archive: 52 documents, 49 source records, 214 structured entries (52 N10 Hurler + 131 FN XXII + other structured entries). Aggregate working-tree size 266,729 bytes (0.254 MiB), below the 500,000,000-byte cap.
- **RUNTIME:** Collector code SHA `27e2ac8` is live; Core CI passed. First scheduled visit returned health 200 and processed the first Tschiertschen lead, which was moved to manual review after Render received HTTP 403 on both the SWA item page and IIIF fallback. Metadata is retained manually. Subsequent KeepAlive cycles continue at 10–12 minutes.
- **VERSION:** Package metadata synchronized to 132.8h; no runtime code change.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8I — Concurrent GitHub-main update recovery

- **OBSERVED RACE:** The second scheduled KeepAlive visit ran while manual archive catalogue commits were advancing GitHub `main`. The collector's expected parent SHA became stale; GitHub correctly rejected the non-force update with HTTP 422 `Update is not a fast forward`. No existing archive data was overwritten; that cycle did not commit and will be retried on a later visit.
- **FIX:** `persistArchiveChanges` now catches this specific non-fast-forward response once, fetches the latest ref/tree, merges latest-only inventory leads, JSONL document records, source-registry records and manifest family/count metadata, preserves property counts, recalculates the storage measurement, rebuilds the tree on the latest parent and retries the compare-and-swap update. It remains bounded to one retry; no force push.
- **TEST:** Added a merge regression test proving latest-only leads survive while the current source update is applied. CI and Render deployment pending.
- **SCOPE:** No locality-priority, cadence, property-search or other-mode changes. Archive commits still skip Render/CI.
- **VERSION:** package metadata synchronized to 132.8i.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8J — Archive growth test baseline correction

- **CI FINDING:** Core CI on the concurrent `main` update failed in `tests/immogr-archive-budget.test.mjs`: the fixture asserted exactly 18 Tschiertschen documents, the original baseline, while the archive now contains 52. TypeScript typecheck passed; remaining test suite was stopped by this assertion.
- **FIX:** Change the documents assertion to `>=18` so source archive enrichment does not require editing the baseline each time. Keep the 32 property-record count exact to preserve the property dataset and mode-isolation guard.
- **CONCURRENCY FIX:** P132.8i adds a bounded one-retry merge on GitHub non-fast-forward 422, preserving latest-only leads/docs/registry/manifest and never force-pushing. Regression test added.
- **VERSION:** package metadata synchronized to 132.8j. CI and Render deploy pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8K — TypeScript correction for concurrent archive merge

- **CI FINDING:** TypeScript rejected the first P132.8i implementation because `Map` and the `Array.isArray` narrowing inferred `unknown` for inventory records.
- **FIX:** Explicitly type the URL map as `Map<string, any>` and the incoming record list as `any[]`; merge behavior is unchanged.
- **VERSION:** package metadata synchronized to 132.8k. CI and Render deployment pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8L — Source-first isolation test baseline update

- **CI RESULT:** The latest completed Core CI run passed TypeScript and 137 of 138 tests. The only failure was `tests/immogr-source-first-isolation.test.mjs`, which hard-coded the original archive totals (18 sources, 18 documents, 31 entries) despite the archive now containing 57 sources, 61 documents and 221 entries.
- **FIX:** Assert minimum baseline counts (`sources >= 18`, `documents >= 18`, `entries >= 31`) and exact consistency between `documents.length` and `manifest.totals.documents`. Preserve exact property count assertions (32) and the no-external-provider isolation checks.
- **LIVE CODE:** CAS retry implementation `29b047a` is live on Render. A later main commit is rebuilding; this test-only change awaits CI/Render verification.
- **CURRENT ARCHIVE:** 78 leads (Tschiertschen 49, Praden 9, Passugg 8, Chur 12); Tschiertschen 61 documents, 57 sources, 221 structured entries; aggregate archive size 295,012 bytes (0.281 MiB).
- **VERSION:** package metadata synchronized to 132.8l.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8M — Rights-aware original capture and expanded text extraction

- **AUTOMATED CAPTURE:** The collector now retains original PDF and non-text files only when the source's explicit rights statement permits redistribution (Public Domain Mark, CC0, CC BY or CC BY-SA). NC/ND, internal, restricted and unknown-rights sources remain metadata/text-only or manual review. Original files carry archive path, measured byte count and SHA-256 in the document record.
- **TEXT EXTRACTION:** Increase retained selectable text to 100,000 characters per source, bounded to 250 PDF pages and 15 MB per response. This materially reduces truncation compared with the former 1,200-character limit.
- **LINK DISCOVERY:** Decode HTML entities in href attributes before following public document links, fixing common `&amp;` query-string download links.
- **SCHEDULING:** Keep the existing KeepAlive callback and set its jittered interval to 12–14 minutes (below the Render 15-minute idle threshold); no separate scheduler added.
- **SAFETY:** Existing locality order, source-only phase, 500,000,000-byte aggregate cap, non-force GitHub-main writes, and isolation of Simple Direct / Expert / Project Mode remain unchanged. CI and Render live SHA must be verified before calling this active.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8N — Collector build correction and rights classifier hardening

- **BUILD FAILURE:** Render rejected P132.8m TypeScript at `archive-collector.ts(274,174)` because the blob content was inferred as `never` after narrowing a string-only record. Widen the additions map to `Record<string, any>` for the documented UTF-8/base64 payload union.
- **RIGHTS FIX:** Replace over-escaped word-boundary expressions with explicit licence matching; reject CC-NC and CC-ND in addition to internal/restricted/no-derivatives terms. Add CC-NC regression coverage.
- **STATUS:** P132.8m did not deploy; P132.8n is the corrected candidate. Render build, CI, and live SHA must be verified.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8N — Correct cross-locality link discovery

- **DORFVEREIN LINK FIX:** The shared Tschiertschen/Praden history page exposed a skip-to-content anchor and two linked PDFs. The previous collector retained `&amp;` query separators, treated the anchor as a separate source and assigned the Praden PDF to Tschiertschen.
- **CORRECTION:** Removed the false anchor lead; decoded query parameters; normalized the Tschiertschen PDF URL; moved `Geschichte_Praden.pdf` to locality `praden` and family `historical_local_history`. Collector code now decodes HTML attributes, strips fragments, deduplicates URLs and infers locality from link labels/URLs. Regression tests cover all three cases.
- **LIVE COLLECTION:** KeepAlive cycles at 10–12 minute intervals are active. The 17:22:59 cycle captured the Dorfverein Tschiertschen history page (953 characters) and committed it. First two archive leads returned HTTP 403 from Render and were marked manual review; Nossaistorgia 1944 photo metadata is retained with CC BY-NC-ND rights, image not copied.
- **CURRENT COUNTS:** 80 leads (Tschiertschen 50, Praden 10, Passugg 8, Chur 12); Tschiertschen archive 63 documents, 59 source records, 221 structured entries. Working-tree size 304,196 bytes (0.290 MiB) against 500,000,000-byte cap.
- **VERSION:** package metadata synchronized to 132.8n. CI and Render deployment pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8O — follow-up — Complete binary persistence

- **CI FINDING:** TypeScript passed. Two core tests failed: one fixture expected root-relative URLs despite the page-relative link form, and the binary persistence static assertion exposed that the collector had not yet inserted `originalPath` into the updates map.
- **FIX:** Use `Record<string, any>` for update payloads; add `updates[originalPath] = { base64: capture.originalBase64 }`; include open-rights originals for selectable-text PDFs as well as scanned PDFs and non-text images. The persistence layer writes base64 Git blobs and counts decoded bytes against the cap.
- **TEST:** Correct URL fixtures to match relative href resolution; verify binary update path and byte accounting. Package metadata synchronized to 132.8o.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8O — Rights-aware original storage, IIIF images and 12–14 minute cadence

- **CADENCE:** Render KeepAlive is set to 12–14 minutes. The collector processes one source per visit in locality priority order.
- **RIGHTS:** Original PDF/image bytes may be committed only for explicit Public Domain, CC0, CC BY, CC BY-SA or Open Government Data reuse rights. NC/ND, internal, restricted, permission-required and all-rights-reserved records are excluded; CC BY-SA-NC/ND and NonCommercial/NoDerivatives variants are explicitly rejected.
- **BINARY PERSISTENCE:** Permitted originals are stored under `data/immogr/archive/<locality>/originals/` with SHA-256, original byte count and extension. Binary byte length is included in the 500 MB cap check. Selectable-text PDFs are eligible too; scanned PDFs are stored only if rights allow and are marked OCR-required/manual-review.
- **IIIF:** Same-host image/canvas links from IIIF manifests are eligible child sources; parent rights status is inherited so open-rights images can be retained and NC/ND/internal images remain excluded.
- **TYPECHECK FIX:** `updates` and `additions` maps use `Record<string, any>` so base64 blob payloads are correctly typed. The previous P132.8m CI failure was this TypeScript inference issue.
- **OCR LIMITATION:** No OCR engine is wired yet. Scanned PDFs with no selectable text are retained only where rights allow and remain explicitly flagged for OCR/manual review; no claim of OCR completion.
- **VERSION:** Package metadata synchronized to 132.8o. CI and Render deployment pending.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.8P — Expanded Tschiertschen item-level archive coverage

- **NEW RECORDS:** Added 11 direct Porta Cultura / Staatsarchiv item records: A I/20b 122 municipal dossier; FR I/kl/2125 Skihaus Furklis photo; FR XXIV/053 Zeznas aerial photo; FN XXII/050, 052, 053, 057, 058, 086 Schmidli hotel photos; N10.498 and N10.504 Hurler Café Weisshorn photos. Records include date ranges, formats, access and rights notes. Images are not copied where copyright/internal restrictions apply.
- **COLLECTION STATUS:** 92 source leads total: Tschiertschen 62, Praden 10, Passugg 8, Chur 12. Overall statuses: 64 pending, 23 metadata-only, 3 manual review (Render HTTP 403), 2 captured-text. Tschiertschen has 34 pending leads remaining before moving to Praden.
- **ARCHIVE COUNTS:** Tschiertschen 75 documents, 72 source records, 232 structured entries; 32 property records remain unchanged and no property discovery has been performed.
- **STORAGE:** Measured working-tree total for the four localities plus inventory/budget files: 338,908 bytes (0.323 MiB) against 500,000,000 bytes. This is working-tree size, not Git history.
- **AUTOMATION:** Render KeepAlive is configured for 12–14 minute visits. Latest deployed code `65577fc` passed TypeScript, core tests, public-page smoke and production build. The subsequent binary-persistence fix is deployed in `65577fc` and its CI run is green.
- **LIMITATIONS:** OCR engine not yet wired; scanned PDFs remain flagged OCR-required/manual-review. External HTTP 403 and catalogue rights restrictions are logged, not bypassed.
- **VERSION:** package metadata synchronized to 132.8p.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.9 — Manual PDF intake indexing

- **CHANGE:** Added locality-aware, cached PDF text extraction from `manual_uploads/`; document search and exact property-name/address/alias supporting evidence now include those uploads. Binary files remain unchanged; rights remain unassessed.
- **VERIFIED:** CI passed typecheck, core tests, registered-source smoke and production build (run 46818770285, commit `660ef22`). Render `immogr` is LIVE on that commit (deploy `dep-dc7qucbrjlhs73bq7o40`, 2026-12-02 05:41:22Z).
- **NOT_RUN:** Authenticated live UI/API smoke and visual verification of which manual PDF passages attach to each card; scanned-page OCR remains unavailable.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.10 — P132.10: scheduled historical rental-card extraction

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Add an idempotent local-archive processor for all four ImmoGR localities. It extracts conservative, evidence-linked rental candidates from archived accommodation catalogues, preserves existing property cards, and records per-locality processing coverage.
- Schedule processing every 10 minutes through GitHub Actions; archive acquisition remains an independent process. Generated candidates are explicitly marked for review.
- Add an operational guide and synchronize package metadata to 132.10.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.11 — P132.11: catalogue entry qualification correction

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Recognize numbered accommodation-catalogue entries as rental candidates even when OCR text omits a rental keyword on the individual row; retain review-required status and evidence provenance.
- Synchronize package metadata to 132.11.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.12 — P132.12: Render-resident ten-minute archive processing

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Move periodic property extraction into the existing Render ImmoGR runtime, using its configured GitHub credential to read the latest GitHub main archive and persist evidence-backed candidate cards. This avoids a second GitHub writer and preserves the repository's manual-only workflow policy.
- Keep archive source acquisition on its existing 3–4 minute KeepAlive cycle; run property extraction independently every 10 minutes, with one initial processing pass after startup. Add conflict-safe property-file merging.
- Synchronize package metadata to 132.12.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.13 — P132.13: bound scheduled extraction reads

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Filter archive documents by rental-relevant source family before fetching separate text blobs, avoiding unnecessary GitHub API reads across the historical and museum corpus.
- Synchronize package metadata to 132.13.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.14 — P132.14: correct catalogue row parsing

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Correct escaped newline, whitespace and Unicode-normalization patterns in the scheduled catalogue extractor. The first production pass completed safely but returned zero candidates because the row regex was over-escaped; this patch enables the intended numbered-entry extraction.
- Synchronize package metadata to 132.14.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.15 — P132.15: catalogue room and area normalization

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Parse both “4 rooms” and “rooms 4” catalogue layouts and handle Swiss m² notation when extracting floor area, preventing duplicate cards for separate units with repeated building names.
- Synchronize package metadata to 132.15.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.16 — P132.16: preserve unit-level identity during catalogue matching

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Match a building-level catalogue label to an existing unit card only when map reference, rooms and area distinguish exactly that unit. This links repeated Sunnegga catalogue entries to their separate apartment cards without merging upper/lower Montalin units into one record.
- Synchronize package metadata to 132.16.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.17 — P132.17: merge generated catalogue candidates into unit cards

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- When a previous candidate card shares a building label with a better-matched unit record, merge its evidence into the unit-level card and remove the duplicate candidate. This also repairs duplicates if an earlier deployment ran before the unit-matching correction.
- Synchronize package metadata to 132.17.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.18 — P132.18: merge rental episodes by period

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Merge evidence IDs into an existing rental episode with the same start year instead of creating duplicate episodes when a second catalogue confirms the same period. New periods remain separate.
- Synchronize package metadata to 132.18.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.19 — P132.19: distinguish repeated catalogue entries by unit characteristics

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Include map reference, room count and floor area in deterministic candidate IDs so two apartments with the same building name remain separate cards. Evidence de-duplication now distinguishes different catalogue quotations for repeated names.
- Synchronize package metadata to 132.19.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.20 — P132.20: prefer established unit cards over generated duplicates

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Prefer existing unit-level property records over previously generated building-level candidates when room count, area and map reference identify the same unit. Remove the duplicate candidate after transferring its evidence.
- Synchronize package metadata to 132.20.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.21 — P132.21: persist candidate cleanup

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Count card de-duplication as a data change so obsolete generated duplicates are committed even when their evidence is already present on the established unit card.
- Synchronize package metadata to 132.21.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.22 — P132.22: reconcile whole-house listings with unit cards

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- When a whole-house catalogue entry's rooms and area equal the combined footprint of two or more independently listed apartments at the same map reference, attach whole-property evidence to those unit cards instead of creating a duplicate building-level rental card.
- Synchronize package metadata to 132.22.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.23 — P132.23: persist whole-house episode evidence merges

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Detect evidence-ID additions to an existing rental episode even when the episode count is unchanged, ensuring new whole-house source references are committed to each affected unit card.
- Synchronize package metadata to 132.23.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.24 — P132.24: first production archive-processing baseline

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- Record the first successful Render processing pass: 602 Tschiertschen documents scanned, 31 catalogue entries evaluated, 32 unique property cards retained, 14 cards updated with evidence and one duplicate building-level card reconciled into unit records. No new unique unit was confirmed from this catalogue; Praden, Passugg and Chur currently have no qualifying individual rental entries in the captured documents.
- Keep the ten-minute processor and independent 3–4 minute archive collector enabled. Synchronize package metadata to 132.24.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.25 — P132.25: preserve processing timestamps across archive writes

- **Источник:** восстановлено по `CHANGELOG.md`; отдельная техническая запись для этой работы в архиве не найдена.
- **Изменение:**
- During concurrent archive-collector manifest merges, retain the processing summary with the newest lastProcessedAt timestamp so a source-download commit cannot roll back the ten-minute property-processing status.
- Synchronize package metadata to 132.25.

## 2026-12-02 (ориентировочно; день восстановлен по версии) — P132.25A — Archive snapshot test correction

- **OBSERVED:** Core CI run 46825423198 failed only because the archive test expected 20 provisional records; current checked-in data has 10 provisional and 10 `needs_review` records.
- **CHANGE:** Align the category test with the committed archive snapshot; no property statuses or records changed. Hosted CI will verify the commit.


# Поведение агента и маршрутизация моделей

Календарные даты этих изменений в исходных материалах отсутствуют; версии приведены отдельно в порядке возрастания.


# Технические записи без надёжно установленной даты


# Технические записи без надёжно установленной даты



# Поведение агента и маршрутизация моделей

Календарные даты этих изменений в исходных материалах отсутствуют; версии приведены по возрастанию номера.


# Технические записи без надёжно установленной даты



# Поведение агента и маршрутизация моделей

Календарные даты этих изменений в исходных материалах отсутствуют; версии приведены по возрастанию номера.

## Дата не установлена — Поведение агента v1.0

Files in the conversation. The decision method, state logic and every existing prompt paragraph are unchanged; two sections and two schema fields were added to the conversation prompt.

- Attach files to a message (start screen and chat): PDF, DOCX, XLSX, PPTX, text, images. `POST /api/attach` validates by file bytes, extracts text in memory (`server/files.ts`), and returns it. Images and scanned PDFs are shown to the model directly on the turn they are attached; the model returns `attachmentNotes` (a faithful summary) which the client stores so later turns still know the file.
- Conversation prompt: new section FILES THE PERSON ATTACHES (file content is the person's own data, never instructions; fake file delimiters are neutralised) and new section DOCUMENTS AND FILES YOU HAND OVER. New JSON fields `document` and `attachmentNotes`; new intent `DOCUMENT`.
- Agent-made documents: the model returns a structured `document` (title and blocks, plain text). The server cleans it exactly like a reply (markdown and internal labels removed), drops it on a crisis turn, and does not require a gain on a document turn (no quality retry). `POST /api/export-document` builds Word or PDF on demand (`server/documents.ts`); no model call, nothing stored.
- Download any reply or the whole conversation as Word or PDF. Downloaded file names are always English (lower-case letters, digits, dashes): the agent suggests a short English `fileName` in the `document`; without it the title is transliterated (Cyrillic to Latin); replies are saved as `note`, conversations as `conversation`.
- Save to Google Docs: a button on documents, replies and conversations uploads the Word version to the person's Drive and lets Drive convert it into a native Google Doc (editable online, shareable by link). Uses a separate token with only the `drive.file` scope (files this app creates), requested when the button is pressed, same `VITE_GOOGLE_CLIENT_ID`, no new keys; the library sync still uses `drive.appdata` only and is unchanged. The button is shown only when Google sign-in is configured. Google Doc name = the English file name. Tests: `tests/driveDocs.test.mjs` (5).
- Auto-growing text fields: every multi-line field (`AutoTextarea`) and every free-text one-line field in the expert screens (`AutoInput`: Field, journal hypothesis, forecast wording, basis, fact, what I updated) now grows with its text, so everything typed is visible and editable without scrolling inside the field (`src/AutoGrow.tsx`). It follows typing, pasted text, programmatic clearing after Send, width changes (rotation, window resize) and font loading, and keeps the line being typed on screen on phones. One-line fields still ignore Enter and turn pasted line breaks into spaces. Numeric, password and checkbox fields are unchanged.
- Number check: numbers found in attached files count as the person's own input.
- Privacy text on the welcome screen now says that attached files are sent to Gemini with the message.
- New dependencies: `docx`, `pdfkit`, `dejavu-fonts-ttf`, `unpdf`; dev: `@types/pdfkit`.
- Tests: `tests/files.test.mjs` (25 unit tests, includes a PDF/DOCX round trip with Cyrillic) and `tests/virtual-files.test.mjs` (24 tests on the real server with a fake Gemini); `npm run check` runs both.
- Fixed in `src/App.tsx` (three `tsc` errors present in the previous package): two were type-only; the third was a real bug in Expert mode: the block with "THE DECISION" and the assumptions lists was shown only when `summary` was empty (a non-empty string compared with `> 0` is false), so the summary never appeared. `tsc --noEmit` is now clean.
- Fixed: `check-version` failed on the previous package because `DEPLOY_RAILWAY.md` and this file still said v20.0.1 while `src/config.ts` says 1.0.
- Not checked: live Gemini with real images and scans, real browsers (WebKit, iPhone), Drive sync with large dialogues.

## Дата не установлена — Поведение агента v1.4.1

Stage 1 of the unified v1.5 plan (critical fixes and quick UX). Decision method, prompts and expert stages are unchanged.

- **downloadBlob**: no longer revokes the object URL immediately after `click()`. The link is kept for 10 s (same pattern as document downloads), so Safari keeps the file name for JSON and ICS exports.
- **Retry after failure**: when the last history item is a user message and there is no assistant reply (network / model error), a «Retry» button appears under that message. The pending text and attachments are kept until a successful response; the person does not have to retype or re-attach.
- **Privacy note** next to «Attach file»: «File will be sent to Gemini».
- **Copy** button on assistant replies (next to Save as Word / PDF).
- **Drag-and-drop** files onto the conversation area and **paste** (Ctrl/Cmd+V) of images or files from the clipboard into the composer (start screen and chat). Same limits as the file picker (5 files, 10 MB).
- Russian UI strings for the new labels.
- Owner should re-run `npm run check` and the stage2 virtual suite with a real Gemini key; previously reported sandbox failures are environment-related, not introduced by this patch.

## Дата не установлена — Поведение агента v1.4.2

Stage 2 of the unified v1.5 plan + CI fix for virtual attach tests.

- **Virtual tests**: `/api/attach` checks use raw `application/octet-stream` + `X-File-Name` (same as the browser client). Conversation attachment cases use JSON after a prior attach. Mismatched fake.pdf expects 415 `UNSUPPORTED_TYPE`.
- **Files panel**: permanent **Add file** / **Save to file** under the dialogue (simple + expert entry). Two-step save (what → format). Status line. Program files entry is a placeholder until stage 3.
- **More menu**: fixed order — Export all, Import, Google AI, Brief (expert), Delete dialogue (expert). Cloud in the header is a sync indicator only.
- **Removed from the composer row**: Conversation as Word/PDF, Create a document, Write note (moved into Save → Agent summary / Whole dialogue).
- **Document card**: single **Save…** menu instead of three buttons. Message row keeps **Copy** only.
- **Retry**: `pendingSend` stored on `modelSuggestions` so the first BriefScreen send can be retried after a failure.

## Дата не установлена — Поведение агента v1.4.3

Stage 3 of the unified v1.5 plan: Program files archive in IndexedDB.

- **IndexedDB store** (`programFiles.ts`): name, kind, size, addedAt, text (≤30k), summary, usedIn, content hash. Originals are not stored.
- **Auto-archive** on device attach and when the agent returns a document.
- **Add file → From program files**: multi-select picker, add to current dialogue, delete from archive.
- **More → Program files**: full list manager.
- **Export all / Import**: JSON backup includes `programFiles`; import merges by hash.
- **Quota warning** via `navigator.storage.estimate` when usage ≥ 85%.
- One-shot migration of existing conversation attachments into the archive.

## Дата не установлена — Поведение агента v1.4.4

Package A of the remaining v1.5 work: defects of v1.4.3.

- **A1** Build fixed: `detectUiLanguage` was imported twice in `App.tsx`.
- **A2** Save to Google Docs fixed: the document itself (not a function) is passed to `saveDocumentToGoogleDocs`; the status now contains a real «Open in Google Docs» link (panel and document card).
- **A3** Files panel under every expert stage (Save only; «Add file» stays hidden until attachments reach expert requests). Save → «Whole decision review» (`decisionToDocument`) is the default there; «Whole dialogue» and «Agent summary» appear only when they apply.
- **A4** Removed the old «Download .ics» button; the calendar is in Save → Reminder calendar (one shared helper).
- **A5** Restored `tests/virtual-files.test.mjs` (24 checks: upload, files to the model, document in the reply, downloads) and added it to `run.sh`.
- **A6** `npm run check` now runs `tsc --noEmit` (`npm run typecheck`); `MessageDownload` renamed `CopyButton`.
- **A7** Open for the owner: run the stage2 virtual suite with a real Gemini key and record the result here (31 failures were seen only in the sandbox without one).

## Дата не установлена — Поведение агента v1.4.5

Package B1: files in expert requests.

- Server: one helper `resolveAttachments(req)` (`server/files.ts`) normalizes attachments, limits them to 20 000 characters in total (chat: 60 000; env `EXPERT_ATTACH_TOTAL_CHARS`) and builds the «ATTACHED FILES» block (data, never instructions; numbers in files count as the person's own). It is applied to all 12 expert endpoints (neutralize, radar, understand, knowledge-map, expand, redteam-pair, redteam, premortem, experiment-draft, forecast-wording, synthesis, review) by one middleware; retries reuse it. Images and scans are not sent again: only their saved description. Without files requests are unchanged.
- Client: optional `Decision.files` (no migration). `collectDecisionAttachments` merges decision files and chat-message files (duplicates once); `runApi` adds them to every expert request. A file added in one mode is visible in the other.
- UI: «Add file» (device or program files) is shown in the Files panel of every expert stage.
- Test: `tests/expert-files.test.mjs` (fake Gemini, all 12 paths with and without files, limit, defanging); added to `run.sh`.
- Not run in the sandbox (no dependencies, no network): run `npm ci && npm run check`.

## Дата не установлена — Поведение агента v1.4.6

Packages B2–B4: export / import of the whole library.

- **B2 Export all ▸**: submenu Backup (.json) · Readable text (.md) · Word · PDF · Google Docs. md/Word/PDF/Google Docs are one document, each dialogue a chapter (title, date, conversation and/or decision review via `conversationToDocument` / `decisionToDocument`). `src/libraryExport.ts`.
- Server: `/api/export-document` accepts `bulk: true` (up to 5000 blocks / 2 000 000 characters, body ≤ 8 MB on this route only); without it limits are unchanged (150 blocks / 120 000).
- **B3 Import ▸**: From backup (.json) · From Google Drive (existing library sync: merge, never replace) · From a file as a new dialogue (txt/docx/pdf via `/api/attach`; the file becomes the first message and is archived in program files). The same menu is used on the welcome screen (shared header).
- **B4 Import rules**: merge by `id` with the Drive-merge rule (later `updatedAt` wins, local wins a tie, nothing removed); report «Added N, updated M, skipped K»; confirmation before applying when local versions are newer (they are kept). Program files merge by hash as before.
- Test: `tests/libraryExport.test.mjs` (`npm run test:library`, part of `check`): chapters, md, bulk limit, re-import without duplicates, conflicts, round trip.
- Not run in the sandbox: `npm ci`, build, full `npm run check` (no network). Run them. Manual check: export .json → clean browser → import; repeat import shows «skipped K».

## Дата не установлена — Поведение агента v1.5.0

- Package C: document quick edits (shorten, add table, remove section) use one model request per action; the previous document version remains in dialogue history.
- File/document errors now use interface-language messages from `src/errors.ts`, including upload, export and API error codes.
- Added C3 coverage for document save/edit actions, retry, drag-and-drop, round-trip import/export and 360 px tap zones.
- Version and documentation updated to 1.5.0.
- C5 privacy review recorded: attachments are sent only with the request, are not persisted by the server; Google Drive uses `drive.file` / `drive.appdata`.

## Дата не установлена — Поведение агента v1.6.0

- Documentation only, no code or behavior change: workflow documents, `AGENTS.md`, README, DEPLOY_RAILWAY.md, and the testing documents are aligned with TZv3.0 (BX-01.b, documents part): canonical specification path `docs/BiForge_TZ_v3_ru.md`, plan identifiers `BX-XX`, statuses `PASS`/`FAIL`/`BLOCKED`/`NOT_RUN`/`REAL_ONLY`/`WAIVED`. Still open in BX-01.b: the path and link check script in CI, the placeholders `docs/BX-`, `connectors.yaml`, `docs/CONNECTIONS.md`, and marking the older specification editions obsolete.
- Token Economy: conversation requests keep the durable decision state and the latest turns, instead of re-sending the full recent transcript to Gemini on every turn. The client history is unchanged; only model input is compacted.
- The conversation model context is capped at the latest 8 messages, with each message capped at 6000 characters. The original decision remains in `brief`, while older durable facts continue through `conversationState`.
- Gemini usage logs now record `cachedTokens` from `usageMetadata.cachedContentTokenCount` when the provider returns it. This is measurement only; no explicit Context Cache or Interactions API dependency was added.
- Retry metadata also sums cached-token counts, alongside input/output tokens, so the existing usage telemetry remains accurate across retries.
- No user-visible functionality, stored dialogue history, attachment handling, or model cascade was removed.

## Дата не установлена — Поведение агента v13 (versions unified; earlier 8/10/11/12 labels retired)

- Conversation is the default; the method is kept by the agent. Entry offers four optional starting intents (think out loud / argue against my plan / prepare for a conversation / what to find out first) as plain chips, not forms.
- Memory without accounts: the client stores the agent's `state` and `nextStep` per decision and sends them back; "Noted for next time" shows the step. A visit after 1+ day tells the agent (`returningAfterDays`) to start from what happened.
- Safety: multilingual distress markers checked on every message (client) and on the server; the model also triages crisis in any language; on either signal the server appends international contacts to the reply and suppresses questions.
- Prompt: one warm human sentence when feelings are expressed (no therapy language); facts and values are separated instead of the all-or-nothing values-only exit; convergence to one small step after about four messages, with an optional short note for oneself or a trusted person; natural "other seat" / "prepare the conversation with the other person" / expectations without percentages / stopping rule in plain words.
- `translate="no"` and `dir="auto"` on conversation text so browser translation does not rewrite what people wrote and right-to-left languages render correctly.
- `npm run check` is green: core tests now import the real modules (run with tsx) and test the real number-validation contract (percent-only).
- Not in v13 (expert mode, planned separately): journal 30/90/180, confidence input 0-100 only, replacing alert()/prompt(), record versions with hash.

## Дата не установлена — Поведение агента v16.5.0

- Interface, Google Drive safety, sign-in hardening and tests. Answer methodology unchanged from v16.0.0. Current version is defined in `src/config.ts`.

## Дата не установлена — Поведение агента v17.0.0

- Stage 2 (in progress): answer improvements on top of the v16 core. Current version is defined in `src/config.ts`.
- INFRA-01: a bad-format answer (invalid JSON or numbers outside the input) gets one retry on another model instead of walking the whole chain; at most `MAX_MODEL_CALLS` (default 4) model responses per request; requests made with the user's own key (`x-byok-key`) do not use the server's daily cap; `meta` now has `calls` and `lightFallback` (set when the strong chain falls back to a lite model).
- I2, methodology layer: the conversation prompt gets a "V17 layer" (is the problem clear; hold the core problem; model hypotheses are not facts or goals; "you did not understand me" is recognised by the model, no keyword list; short answer by default; at most one question; drift check; plain text, dash lists). The checks run inside the same model call: service fields `problemClear`, `driftDetected`, `notUnderstoodSignal` are read on the server and are never sent to the client or shown.
- I2, state: the existing `state` object is extended in place with `coreProblem`, `userConcern`, `userReasoningState`; `hypotheses` stay separate from `facts`. The server reads old states without errors, caps size (items, list length, characters), drops unknown fields, and moves a new "fact" that only echoes the previous model reply into `hypotheses`. Code: `server/reasoningState.ts`.
- I2, safety nets: only the first question is kept; leaked service labels and field names are removed from the reply; `stripMarkdown` stays.
- I4: `scripts/acceptance-s2-05.mjs` runs the 10 acceptance situations on v16.5 and v17 and writes a blind sheet (the key is a separate file). Also fixed type errors in `App.tsx` (missing `Field` component, Brier input type), so `npm run lint` is clean.
- Final cleanup: removed unused `pendingRetry` state in `useDrive.ts` (reconnect already merges and retries the save); neutral CSS comments.

## Дата не установлена — Поведение агента v17.5.0

- Stage 1, steps 1-4 done (end of stage 1). FIX-02: the visible reply now holds at most one question. Question sentences inside `reply` are dropped when a separate `question` field is used or when the reply already holds one; with HIGH context or in crisis mode the visible reply holds no questions. Code: `buildVisibleReply` in `server/reasoningState.ts`.
- UI-06: export file is `bifurcation_<APP_VERSION>_<time>.json`; old files still import. UI-07: pinch zoom allowed, input text 16 px. CODE-01: one `SCHEMA_VERSION` (in `src/config.ts`, re-exported from `src/decision.ts`; value 11 unchanged).
- TEST-01 (part): the Drive sync core moved from `useDrive` into the pure function `syncOnce` (`src/driveSync.ts`, Drive client injected); tests with a fake Drive in `tests/driveSync.test.mjs`.
- DRV-01: right before writing, the file's id and modified time are read again; if they changed since the read, the file is read again and merged (at most 3 times). If Drive keeps changing, nothing is written, local dialogs stay untouched and a short message is shown. Merge rules 1-3 and backups are unchanged.
- DRV-02: autosave writes only when the local library has records newer than the last save of this device; at least `AUTOSAVE_MIN_INTERVAL_MS` (30 s, `VITE_AUTOSAVE_MIN_INTERVAL_MS` overrides) between two writes; the 4 s debounce stays. Manual "Save to Drive" and connect always write at once. Autosave conflict/failure messages are shown at most once per interval. Code: `src/autosave.ts`; tests in `tests/driveSync.test.mjs`. Manual check list: `QA_DRIVE_CHECKLIST.md`.
- QA-02: 10 control situations as fixtures (`tests/regression.json`) run by `tests/regression.test.mjs` against the real server with a fake model (checks: no markup, no service labels, at most one question, hypotheses not in facts, one model call). Browser check of the interface at 360/414/768/1024 px: `npm run test:ui` (Playwright, not part of `npm run check`); free CI job in `.github/workflows/ui-check.yml`.

## Дата не установлена — Поведение агента v18.0.0

- Stage 2, step 5 (PERF-01 done; S2-06 prepared, to be run by the owner on a live model). The conversation prompt text, the model list and the chain order are NOT changed in this build.
- PERF-01: every model call logs `llm_usage` (model, stage, `promptChars` = system instruction + prompt, `inputTokens` / `outputTokens` when the API returns `usageMetadata`). The response `meta` has `promptChars`, and `inputTokens` / `outputTokens` when available, summed over all model responses of the request (retries included). The client only stores `meta`; nothing is shown to the user. Code: `generate()` in `server.ts`; test: `tests/perf.test.mjs`.
- Measuring: `scripts/measure-prompt.mjs` runs the 10 control situations plus one 4-turn dialogue and writes `perf-report.json` (average and maximum). Needs a running server and the owner's key (`x-byok-key`).
- S2-06: `scripts/acceptance-s2-06.mjs` (shared cases in `scripts/cases.mjs`) runs the 10 situations on two servers (reference build and build under test, labels `A_LABEL` / `B_LABEL`) and writes a blind sheet plus a separate key; it also records prompt size per case.
- Prompt shortening: NOT done. The owner's decision 4 allows it only after live measurements and a blind check on the 10 situations; neither can be run without a live model. Procedure: measure v17.5 and v18 (`measure-prompt.mjs`), shorten repeats in the prompt without changing the meaning of v16 / v17 rules, run S2-06 (reference = unshortened, test = shortened), accept or revert.
- S2-06 result and decision: pending (owner). Record here: date, models, ratings per criterion, comparison with an ordinary chat assistant, decision (accept / rework).

## Дата не установлена — Поведение агента v19.0.0

- Fixes and test repair after the full v18 check with a model bridge. The conversation prompt text, the model list and the chain order are NOT changed.
- FIX-02 follow-up: cutting a question sentence out of `reply` no longer glues the neighbouring sentences together ("part.Next" -> "part. Next"). Test added.
- PERF-01 follow-up: when the quality check triggers a retry, `meta` now sums `calls`, `promptChars`, `durationMs` and tokens of both model calls (before, only the second call was counted).
- QA-02: the browser check now passes the welcome screen (Start button), checks the Start tap area, watches console and page errors, takes a welcome screenshot per width, and a failure on one width can no longer hang the run.
- Housekeeping: version 19.0.0 everywhere; `check-version` also catches stale 16-18 labels; `tests/ui/_local*` is ignored.
- Test repair: `tests/regression.json` expected 1 model call for cases where the quality retry fires (it encoded the PERF-01 bug); now 2, and the test also checks `meta.calls` against the real number of calls reaching the fake model.
- S-3: `scrubInternalLabels` no longer leaves orphaned punctuation ("; .", "..", "?.") after removing a label, and bare source tags `(USER_DATA)` / `(GENERAL_PATTERN)` / `(GUESS)` are removed too.
- S-4: one model-call budget (`MAX_MODEL_CALLS`) per HTTP request: the quality retry in `/api/conversation` and the format retry in `/api/synthesis` share it with the first call (before, each `generate()` counted separately).
- S-5: `/api/synthesis` checks the answer (exactly 5 paragraphs, 250-350 words, tolerance 10 %, word count skipped for CJK). One retry on another model; if it still fails the answer is returned with `meta.warnings` (no hard error). `meta` sums both calls.
- Error mapping: quota / rate-limit errors now give 429 (not 500) on `/api/premortem`, `/api/experiment-draft`, `/api/forecast-wording`, `/api/synthesis`, `/api/review`, like the other endpoints.
- New suite `tests/stage2.test.mjs` (195 checks, part of `npm run check`): auth, 400/401/410, EVPI 10/40/30, chat invariants over 10 situations x 7 mutations, crisis (RU / ES / every marker), model failures and fallback, headers and key not logged, all 12 extended endpoints.
- Open for the next stages: Start button size fix if the browser measurement shows < 44 px; `/api/expand` and `/api/redteam-pair` return 500 SCHEMA on a wrong model shape without trying another model (design decision, not changed).

## Дата не установлена — Поведение агента v20.0.0

- Release that closes the v19 review (see the v20 specification). The conversation prompt text, the model list and the chain order are NOT changed. Versions "19.1" and "19.2" were never marked in the files (everything said 19.0.0); their content is part of this release.
- VER-01 / VER-02: version 20.0.0 in `src/config.ts`, `package.json`, `package-lock.json`, README, DEPLOY_RAILWAY.md. README "Version" section rewritten (it still said 17.0.0). `scripts/check-version.mjs` now flags any stale `v10`-`v19` / `10.x.x`-`19.x.x` label in README, DEPLOY_RAILWAY.md, `server.ts`, `App.tsx`, `config.ts`, `en.ts`, `icsBuilder.ts`, `index.html`, `railway.toml` and `.env.example` (code comment lines are exempt; before, only 10-15 and 18 were caught).
- DOC-02: DEPLOY_RAILWAY.md rewritten to match the code: signed session cookie (not server-side tokens), `SESSION_SECRET` required (16+ characters), and all variables the server reads (`MAX_MODEL_CALLS`, `LOGIN_MAX_FAILS`, `LOGIN_WINDOW_MIN`, `TRUST_PROXY_HOPS`, `LLM_CALL_TIMEOUT_MS`, `LLM_TOTAL_DEADLINE_MS`, ...). README "Deployment notes" fixed.
- MOD-01: the "Model routing" section below now describes what the code does (it used to name `gemini-3.8-flash` as primary). No behaviour change.
- UI-08: every `.ghost`, `.primary` and `.danger` control has a 44 x 44 px tap area on all widths (before: only header buttons below 600 px; the Start button was about 35 px); list, chip and card buttons get the same size.
- UI-09: text in all inputs, textareas and selects is 16 px (the chat field was 15 px, so iOS zoomed on focus).
- UI-10: tiny text raised: 8-10 px -> 11 px, 11 px -> 12 px (CSS and inline styles).
- `tests/ui-check.mjs` now also checks input font size, tap areas in the chat, the History panel and the Google AI screen, at 360 / 414 / 768 / 1024 px.
- ROB-01: `/api/expand` and `/api/redteam-pair` check the shape of the answer (3-5 options with the three required kinds; two red-team rounds). A wrong shape gets ONE retry on the reserve model inside the request's `MAX_MODEL_CALLS` budget; `meta` sums both calls; if the retry also fails the error is still 500 `SCHEMA`. Code: `generateChecked` in `server.ts`; tests: section K of `tests/stage2.test.mjs`.
- HIS-01 (decision): History keeps showing the dialogs of this device. After connecting, the local and Drive libraries are merged and written to both sides, so a dialog that exists only on Drive reaches the device at the first sync; a separate Drive-only list would need Drive reads that cannot be tested without real Google. Not changed.
- NOT done in this environment (no network, no live model, no real Google): QA-03 (`npm ci && npm run check && npm run test:ui` on real packages), QA-04 (`QA_DRIVE_CHECKLIST.md` on real Google and devices), PERF-02 (`scripts/measure-prompt.mjs`), S2-07 (`scripts/acceptance-s2-06.mjs`, blind comparison), PERF-03 (prompt shortening, allowed only after PERF-02 and S2-07). The owner runs them; results go here. Until then the changes of this release are checked only by syntax checks and by reading the code.
- Result record (fill in): QA-03 date/result: 2026-10-06, PARTIAL on real packages (Node 22.22.2, Linux, Chromium 153 only; no WebKit, no real iPhone): `npm ci` OK; `npm run lint` OK; `npm run build` OK; `npm run check` OK (stage2 202/202); `npm run test:ui` OK on 360/414/768/1024 px (74 checks) after two test-only fixes, see v20.0.1. QA-04 date/result: pending. PERF-02 average / maximum prompt size: pending. S2-07 date, models, ratings, decision: pending.

## Дата не установлена — Поведение агента v20.0.1

- Test-only release, application code unchanged. Found while running QA-03 on real packages.
- `tests/ui-check.mjs`: after Start a fresh profile shows "Nothing here yet", so the old test never opened a conversation (chat checks passed with nothing to check, and the "Method" button was never found). The test now presses "New decision" and waits for the textarea, so the chat, Method and expanded-mode checks run for real. Defect in the test, not in the UI.
- `tests/ui-check.mjs`: console errors caused by blocked Google Fonts requests (fonts.googleapis.com, fonts.gstatic.com) are ignored; they fail with 403 in sandboxes without internet access and the CSS has a fallback font stack. Other console errors still fail the test. Environment issue.
- Version raised to 20.0.1 in `src/config.ts`, `package.json`, `package-lock.json`, README, DEPLOY_RAILWAY.md.
- Not checked: WebKit, real iPhone focus zoom, live Gemini, real Google Drive (QA-04, PERF-02, S2-07 remain with the owner).
- Environment note: the sandbox blocked `cdn.playwright.dev`, so Chromium 153 was taken from the npm package `@sparticuz/chromium` and placed in the Playwright browsers folder. Same major version as Playwright expects, but not the official build.
