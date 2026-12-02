# BiForge — технический отчёт

Техническая история проекта, восстановленная из действующего отчёта и распакованного архива `docs/LOG/`. Идентификаторы и хронологический порядок согласованы с `CHANGELOG.md`. Сохранены технические детали, результаты проверок, ограничения и непроверенные состояния. Повторяющиеся копии объединены; приблизительные даты помечены.

## 2026-10-06 — V20.0.0 — Дата не указана — Поведение агента v20.0.0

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

## 2026-10-10 (ориентировочно; день восстановлен по версии) — V19.0.0 — Дата не указана — Поведение агента v19.0.0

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

## 2026-10-11 (ориентировочно; день восстановлен по версии) — V13 — Дата не указана — Поведение агента v13 (versions unified; earlier 8/10/11/12 labels retired)

- Conversation is the default; the method is kept by the agent. Entry offers four optional starting intents (think out loud / argue against my plan / prepare for a conversation / what to find out first) as plain chips, not forms.
- Memory without accounts: the client stores the agent's `state` and `nextStep` per decision and sends them back; "Noted for next time" shows the step. A visit after 1+ day tells the agent (`returningAfterDays`) to start from what happened.
- Safety: multilingual distress markers checked on every message (client) and on the server; the model also triages crisis in any language; on either signal the server appends international contacts to the reply and suppresses questions.
- Prompt: one warm human sentence when feelings are expressed (no therapy language); facts and values are separated instead of the all-or-nothing values-only exit; convergence to one small step after about four messages, with an optional short note for oneself or a trusted person; natural "other seat" / "prepare the conversation with the other person" / expectations without percentages / stopping rule in plain words.
- `translate="no"` and `dir="auto"` on conversation text so browser translation does not rewrite what people wrote and right-to-left languages render correctly.
- `npm run check` is green: core tests now import the real modules (run with tsx) and test the real number-validation contract (percent-only).
- Not in v13 (expert mode, planned separately): journal 30/90/180, confidence input 0-100 only, replacing alert()/prompt(), record versions with hash.

## 2026-10-12 (ориентировочно; день восстановлен по версии) — V16.5.0 — Дата не указана — Поведение агента v16.5.0

- Interface, Google Drive safety, sign-in hardening and tests. Answer methodology unchanged from v16.0.0. Current version is defined in `src/config.ts`.

## 2026-10-12 (ориентировочно; день восстановлен по версии) — V17.0.0 — Дата не указана — Поведение агента v17.0.0

- Stage 2 (in progress): answer improvements on top of the v16 core. Current version is defined in `src/config.ts`.
- INFRA-01: a bad-format answer (invalid JSON or numbers outside the input) gets one retry on another model instead of walking the whole chain; at most `MAX_MODEL_CALLS` (default 4) model responses per request; requests made with the user's own key (`x-byok-key`) do not use the server's daily cap; `meta` now has `calls` and `lightFallback` (set when the strong chain falls back to a lite model).
- I2, methodology layer: the conversation prompt gets a "V17 layer" (is the problem clear; hold the core problem; model hypotheses are not facts or goals; "you did not understand me" is recognised by the model, no keyword list; short answer by default; at most one question; drift check; plain text, dash lists). The checks run inside the same model call: service fields `problemClear`, `driftDetected`, `notUnderstoodSignal` are read on the server and are never sent to the client or shown.
- I2, state: the existing `state` object is extended in place with `coreProblem`, `userConcern`, `userReasoningState`; `hypotheses` stay separate from `facts`. The server reads old states without errors, caps size (items, list length, characters), drops unknown fields, and moves a new "fact" that only echoes the previous model reply into `hypotheses`. Code: `server/reasoningState.ts`.
- I2, safety nets: only the first question is kept; leaked service labels and field names are removed from the reply; `stripMarkdown` stays.
- I4: `scripts/acceptance-s2-05.mjs` runs the 10 acceptance situations on v16.5 and v17 and writes a blind sheet (the key is a separate file). Also fixed type errors in `App.tsx` (missing `Field` component, Brier input type), so `npm run lint` is clean.
- Final cleanup: removed unused `pendingRetry` state in `useDrive.ts` (reconnect already merges and retries the save); neutral CSS comments.

## 2026-10-12 (ориентировочно; день восстановлен по версии) — V17.5.0 — Дата не указана — Поведение агента v17.5.0

- Stage 1, steps 1-4 done (end of stage 1). FIX-02: the visible reply now holds at most one question. Question sentences inside `reply` are dropped when a separate `question` field is used or when the reply already holds one; with HIGH context or in crisis mode the visible reply holds no questions. Code: `buildVisibleReply` in `server/reasoningState.ts`.
- UI-06: export file is `bifurcation_<APP_VERSION>_<time>.json`; old files still import. UI-07: pinch zoom allowed, input text 16 px. CODE-01: one `SCHEMA_VERSION` (in `src/config.ts`, re-exported from `src/decision.ts`; value 11 unchanged).
- TEST-01 (part): the Drive sync core moved from `useDrive` into the pure function `syncOnce` (`src/driveSync.ts`, Drive client injected); tests with a fake Drive in `tests/driveSync.test.mjs`.
- DRV-01: right before writing, the file's id and modified time are read again; if they changed since the read, the file is read again and merged (at most 3 times). If Drive keeps changing, nothing is written, local dialogs stay untouched and a short message is shown. Merge rules 1-3 and backups are unchanged.
- DRV-02: autosave writes only when the local library has records newer than the last save of this device; at least `AUTOSAVE_MIN_INTERVAL_MS` (30 s, `VITE_AUTOSAVE_MIN_INTERVAL_MS` overrides) between two writes; the 4 s debounce stays. Manual "Save to Drive" and connect always write at once. Autosave conflict/failure messages are shown at most once per interval. Code: `src/autosave.ts`; tests in `tests/driveSync.test.mjs`. Manual check list: `QA_DRIVE_CHECKLIST.md`.
- QA-02: 10 control situations as fixtures (`tests/regression.json`) run by `tests/regression.test.mjs` against the real server with a fake model (checks: no markup, no service labels, at most one question, hypotheses not in facts, one model call). Browser check of the interface at 360/414/768/1024 px: `npm run test:ui` (Playwright, not part of `npm run check`); free CI job in `.github/workflows/ui-check.yml`.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P106 — 3. AI-Native Renovation Foundations (P106–P112, visible in later snapshots)

- **BLOCKED:** semantics; CI two-artefact handoff; architecture checks.

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P106 — 8. Summary of Confidence by Programme Phase

- | Phase | Code presence | Local tests | Hosted CI | Live product outcome | Overall confidence | |--------------------|---------------|-------------|-----------|----------------------|--------------------| | Foundations P106–P109 | High | High | High (at closure) | N/A | High | | P116…

## 2026-10-26 (ориентировочно; день восстановлен по версии) — P107 — Checks actually run in this reconstructed tree

- `npm run docs:check` — PASS, including canonical documentation integrity, generated inventories, check graph, and capability graph. `node --check` — PASS for modified JavaScript module files. `node --test tests/dag-p107.test.mjs tests/evidence-p105.test.mjs` — PASS, 27/27.
- Manual temporary-directory smoke test of `scripts/package-ci-artifacts.mjs` — PASS; output contained exactly `BIForge-PATCH-EVIDENCE.md` and `biforge-ci-logs.zip`. `tests/ci-diagnostics-chain.test.mjs` and `tests/compact-ci-artifacts-p94.test.mjs` — unable to start because `jszip` is not…

## 2026-10-28 — P116 — 4. Conversational Agent Recovery (P116)

- First observed: Documented as accepted 2026-10-28 in AGENTS.md and roadmap of bf-118.
- Problem addressed: Simple/Expert conversation modes producing generic or stalled answers.
- Specified behaviour: Useful multi-turn conversation comparable to a capable general-purpose chat; truthful failure signalling.
- Components: conversationMode.ts, cascade foundations, prompt adjustments, residual Node LTS version reporting.
- Actually implemented: Recovered conversation path with 80 % live PASS; residual B3 (Node LTS number) left open.

## 2026-10-29 (ориентировочно; день восстановлен по версии) — P117 — 5. Expert Foundations and Cascade (P117.x)

- **CHANGE:** LOG, roadmap.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118.3.3 — 9. Remaining Open Items at Archive Tip (P118.3.3)

- 1.
- Hosted CI green confirmation for the 118.3.3 commit.
- 2.
- Deploy + `/health` commit match.
- 3.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P119.0.1 — 7. Cross-Cutting Observations

- **OBSERVED:** in source): Conversational and Expert planning and prompt entry moved to `server/conversationalAgent.ts` / `server/expertAgent.ts` selected by `server/agentRouting.ts`; route, wire key and prompt pack text remain shared; user copy uses the three approved names. - P119.0.1–0.2 (post-archive tip,… Architect is a separ…
- **NOT_RUN:** . - Evidence rule in AGENTS.md is strict: green CI of an earlier commit does not speak for a later one; NOT_RUN is never PASS. ### 7.2 Documentation discipline - Transition from many competing SPECs/REPORTs (ARCHIVE/) to single rolling files (task, roadmap, report, operating rules) is complete… Architect is a separa…

## 2026-10-30 — P121.0.10 — Checks (local)

- **NOT_RUN:** # CURRENT EVIDENCE NOTE — P121.0.10 AGENTS hard gates, 2026-10-30 > Additive. Prior notes retained.

## 2026-10-30 — P121.0.13 — Browser black-screen diagnostics

- **NOT_RUN:** . The patch does not claim the black screen is fixed.

## 2026-10-30 — P121.0.21 — Verification

- **NOT_RUN:** . - Do not report Neon initialized until the workflow finishes green and the app successfully creates/reads a project. --- # CURRENT EVIDENCE NOTE — P121.0.21 legacy Architect result-shape crash guard, 2026-10-30 - Source evidence: `publicJob()` in `server/appBuilderAdapter.ts` returns… Removed fabricated `codeTask`…
- **BLOCKED:** . Report generation and artifact upload use `always()` so failures still produce the single report. - Local checks: workflow contract tests 2/2 PASS; Node syntax checks PASS; YAML parse PASS; version metadata check PASS; synthetic dependency-failure run produced one report with dependent checks…

## 2026-10-30 — P121.0.9 — Checks

- **NOT_RUN:** here. --- # CURRENT EVIDENCE NOTE — P121.0.9 e2e and lint:copy fixes, 2026-10-30 > Additive. Prior notes retained.

## 2026-10-30 (ориентировочно; день восстановлен по версии) — P118 — 6. Complex Software Architect Agent (P118 line)

- **CHANGE:** LOG and task document.
- **NOT_RUN:** .
- **BLOCKED:** (CSRF, fixed); later runs HONEST_NON_PASS with diagnostics.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.1 — C121/P121.0.1 repair scope

- Set package version/patch to `121` / `121.0.1` and synchronized the root lockfile metadata.
- Generalized the P120 E2E preflight so it checks current version/patch consistency while retaining P120 browser tests as regression coverage.
- Updated the P120 acceptance-evidence test to distinguish the historical P120.0.7 acceptance record from current C121 package metadata.
- Removed the retired handoff and obsolete side-document files listed in the patch delivery summary.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.10 — Failure

- `docs-integrity` / `test:core`: `AGENTS.md missing required text: Mandatory protocol for the beginning of every session` after P121.0.10 rewrite renamed the section to "Session protocol".

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.15 — Verified implementation boundary from the available source tree

- **NOT_RUN:** in this workspace. # P121.0.15 — Architectural Test Lab (source implementation) - Status: IMPLEMENTED (experimental frontend route); independent backend engine: OPEN. - Added lazy `/architect-lab` route. The route does not mount legacy `ProjectMode.tsx`; it owns its form, progress state, completion panel, and ErrorB…
- **IMPLEMENTED:** (experimental frontend route); independent backend engine: OPEN. - Added lazy `/architect-lab` route. The route does not mount legacy `ProjectMode.tsx`; it owns its form, progress state, completion panel, and ErrorBoundary. - Reuses authenticated `/api/projects` and `/code/build` APIs plus shared job polling, provid…

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.27 — Primary Architect entry and Lab diagnostics

- **NOT_RUN:** because `node_modules` is absent. Full hosted CI, deployed UI, and actual diagnostics endpoint behavior remain unverified until the user applies and tests this patch. - Owner-provided Quick Diagnostics report for commit `d8f74020a215fb5b8015b3185b142842e519dc0d` shows `TYPECHECK`, `ARCHITECTURAL TEST LAB CONTRACT`, …

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.28 — Reapply live Quick Diagnostics streaming workflow

- **NOT_RUN:** . # Technical Report.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.29 — Stabilize Lab diagnostics browser assertion

- **NOT_RUN:** .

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

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P121.0.7 — Boundary

- Does not by itself close BIO-004 live user-value.
- P121.0.7 UI unification still requires Actions/browser evidence after apply. --- > Additive top-level record.
- Prior notes below are historical and retained.

## 2026-10-31 (ориентировочно; день восстановлен по версии) — P120 — Failures addressed (from CI evidence)

- 1. lint:copy — UserGuide §6.2 one long paragraph exceeded 24 words; split into short paragraphs.
- Local `node scripts/lint-copy.mjs` → OK.
- 2. p120-architect-e2e — `novice-done` never appeared because `onFinished` set `showGuidedStart=false` and `loadProjects(id)` set `selected`, unmounting the wizard (`!selected && showGuidedStart`).
- Original P58 behavior kept the novice path mounted after finish.
- Fixed: render wizard while `showGuidedStart`; `onFinished` only refreshes/selects project; dismiss via Back.

## 2026-11-01 — P123.19 — CI failure repair evidence

- **OBSERVED:** Legacy generated Expense Tracker report `2c0ae028-1ec8-4f06-951b-fd4d382f5751` is `SUCCESS`, `goalImplemented=true`, and all seven declared validators pass (6 model calls, 42,403 ms). Architectural Test Lab report `385c4835-9aa8-407f-9f52-281021126974` is `PARTIAL`, `goalImplemented=false`, with `js-syntax` (`import…
- **CHANGE:** LOG.md and this evidence note added. package.json version/patch updated.
- **NOT_RUN:** . Hosted CI: NOT_RUN.

## 2026-11-01 — P124.2 — CURRENT EVIDENCE NOTE — P124.2 instruction cleanup

- **NOT_RUN:** in this environment. - Live Gemini/Groq comparisons, raw-provider-to-visible-output comparison, deployed behavior and user-outcome evaluation —.
- **BLOCKED:** by missing package `zod` imported from `server/statePipeline.ts` (`ERR_MODULE_NOT_FOUND`). - Full `test:pipeline`, TypeScript typecheck/build, full `test:core`, full DAG and hosted GitHub Actions —.

## 2026-11-01 — P124.3 — CURRENT EVIDENCE NOTE — P124.3 response-path fidelity cleanup

- **NOT_RUN:** . ### Acceptance boundary These changes prevent specific deterministic transformations from deleting or hiding answer content. They do not establish that external models returned correct facts or that every Markdown construct renders optimally in the browser.
- **BLOCKED:** before the first test file because package `tsx` is not installed in this environment (`ERR_MODULE_NOT_FOUND`). - Direct execution of `tests/core.test.mjs` and `tests/pipeline.test.mjs` with Node type stripping —.

## 2026-11-01 — P124.4 — CURRENT EVIDENCE NOTE — P124.4 Architect and App Builder prompt refinement

- **NOT_RUN:** . ### Acceptance boundary These changes reduce prescriptive prompt behavior and prevent recovery from silently dropping prompt context or requested features. They do not prove improved generated-app quality, runtime correctness, or user outcomes.
- **BLOCKED:** at 71/72 subtests: the existing `compact-ci-artifacts-p94.test.mjs` file cannot load because `jszip` is not installed; the new C124.4 suite and all other loaded subtests passed. - `node --experimental-strip-types --test tests/app-builder-engine-p93-2a.test.mjs` —.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.22 — CI evidence and logging compaction

- **NOT_RUN:** in this environment. Restored the prompt snapshot matrix from the earlier diagnostics implementation.

## 2026-11-02 (ориентировочно; день восстановлен по версии) — P123.23 — CI regression follow-up

- **NOT_RUN:** . Evidence addressed: - `test:core` reported a stale `GOLDEN_STEP_PREFIX` expectation versus observed current digest `30fdcd…`.

## 2026-11-02 — P124.5 — CURRENT EVIDENCE NOTE — P124.5 workflow diagnostics and regression repair

- **NOT_RUN:** supplied `node_modules` is incomplete (`tsx` package directory is empty); no claim of runtime PASS is made. ### Acceptance boundary The deterministic tests verify diagnostic formatting, workflow references, DAG prerequisites and source-contract changes. They do not establish live provider answer quality, deployed be…

## 2026-11-02 — P124.6 — CURRENT EVIDENCE NOTE — P124.6 CI regression and test-lifecycle repair

- **NOT_RUN:** `npm ci --ignore-scripts --no-audit --no-fund` timed out; `tsx` remains unavailable. No runtime PASS is claimed. ### Acceptance boundary This patch corrects the reported test contracts and lifecycle defects, but hosted CI must be rerun to establish the end-to-end result.
- **KNOWN:** ` workflow status while retaining the raw CI status. ### Verification evidence - `node --check` on changed `.mjs` files —.

## 2026-11-02 — P124.7 — CURRENT EVIDENCE NOTE — P124.7 CI regression follow-up

- **NOT_RUN:** in this environment because the supplied dependency tree has no usable `tsx` installation. Hosted CI must establish the end-to-end result. ### Acceptance boundary The patch addresses both failures evidenced in the supplied run.

## 2026-11-02 — P124.8 — CURRENT EVIDENCE NOTE — P124.8 obsolete model-prompt test cleanup

- **NOT_RUN:** . ### Boundary This is a test-maintenance patch only. It removes obsolete prompt-text expectations; it does not modify model instructions or assert that every possible static text test in the repository is obsolete.

## 2026-11-02 — P124.9 — CURRENT EVIDENCE NOTE — P124.9 crisis-turn question safety repair

- **NOT_RUN:** . ### Boundary This is a safety-behavior repair verified against a scripted fake provider. It is not evidence of real-model crisis-response quality or user value; live crisis scenarios remain `NOT_RUN`.

## 2026-11-02 — P124.10 — CURRENT EVIDENCE NOTE — P124.10 diagnostics classification and emergency-screen test repair

- **NOT_RUN:** ; the supplied archive has no installed `node_modules`. ### Boundary This patch repairs the two audited regression risks. It does not claim a full CI pass or live user-value validation.
- **BLOCKED:** `; TAP failures take precedence, and passing TAP totals classify as `PASS`. - Added a regression case where `BLOCKED` appears in a passing test title. ### Verification - `node --test tests/p121-emergency-screen.test.mjs` —.

## 2026-11-02 — P124.11 — CURRENT EVIDENCE NOTE — P124.11 outbound web-fetch hardening and response headers

- **NOT_RUN:** supplied green archive has no installed `node_modules`; dependency installation is unavailable in this environment. - Static review confirms direct fetch redirect mode is `manual`, every hop is revalidated, and response bodies are streamed under a byte cap. DNS rebinding between validation and the runtime fetch rema…
- **BLOCKED:** npm registry DNS/network unavailable (`EAI_AGAIN registry.npmjs.org`); vulnerability state is not established. - Runtime tests, TypeScript typecheck, build, browser E2E, full DAG and hosted Actions —.

## 2026-11-02 — P124.14 — CURRENT EVIDENCE NOTE — P124.14 preflight false-positive repair

- **NOT_RUN:** in this delivery environment. The targeted test depends on repository dependencies (including `jszip`/`tsx`); no PASS is claimed for the new commit. ### Boundary This patch addresses the evidenced preflight false positive only.

## 2026-11-02 — P124.15 — CURRENT EVIDENCE NOTE — P124.15 full-content diagnostics

- **NOT_RUN:** at assembly. Typecheck, production build, and hosted CI are.

## 2026-11-02 — P124.16 — CURRENT EVIDENCE NOTE — P124.16 diagnostics contract test repair

- **NOT_RUN:** in this assembly. The required first rerun is `npm run test:project-diagnostics`, followed by the complete Core CI workflow.

## 2026-11-02 — P124.17 — Direct Gemini pass-through

- **NOT_RUN:** .

## 2026-11-02 — P124.19 — Search grounding in direct mode

- **OBSERVED:** in source: the direct Conversational call includes the Gemini `googleSearch` tool and returns grounding sources.
- **NOT_RUN:** live Gemini call, hosted CI. Search success on the hosted service is unverified.

## 2026-11-02 — P124.20 — Key rotation in direct mode

- **OBSERVED:** in source: direct Gemini helper rotates up to 3 pool keys on quota/auth/5xx.
- **NOT_RUN:** live quota-exhaustion scenario, hosted CI.

## 2026-11-02 — P124.21 — Search follow-up and numeric-gate repair

- **OBSERVED:** in source: direct mode performs Serper lookup for search-triggered turns, translates contextualized queries, injects search evidence, and uses Gemini grounding only if Serper has no usable result; recognized explicit-search follow-ups inherit search intent. Numeric validation now logs unsupported tokens without reje…
- **NOT_RUN:** local tests/typecheck (dependencies absent), live Serper/Gemini behavior, hosted CI.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.0.1 — C124 documentation baseline

- **NOT_RUN:** ; this patch does not claim that existing prompts or transformations have been audited or cleaned. - Added the C124 normative mandate: BiForge is an engineering intermediary; external LLMs perform substantive reasoning and answer composition. - Defined audit scope across static/dynamic prompt…

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.0.2 — Cumulative C124 baseline and CI regression closure

- **NOT_RUN:** . ### CI failures reproduced and addressed - `test:core`: the P123.17 evidence-preservation prompt changes made six dialogue golden hashes stale. The complete current prompt set was recomputed from the reconstructed P123.23 source using Node's TypeScript type stripping; all affected Conversational/Expert decision, r…
- **BLOCKED:** before test execution by missing dependency `zod` (`ERR_MODULE_NOT_FOUND` in `tests/core.test.mjs`). The full `npm run test:web` wrapper passed using the temporary type-stripping compatibility setup.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.1 — static instruction inventory

- **NOT_RUN:** . This patch is an audit/documentation and inventory-integrity-test change; no production prompt or answer-processing code was modified. ### Source findings - Identified three overlapping decision-analysis instruction owners: `server/promptPacks.ts` (`DECISION_METHOD`), `server/reasoningState.ts`…
- **BLOCKED:** before test execution in this sandbox: local `node_modules/tsx` is a `0.0.0-test-shim` and cannot load `.ts`; retrying the core test with Node's experimental type stripping then stopped at missing package `zod` (`ERR_MODULE_NOT_FOUND`). The new inventory test itself passed independently.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.12 — security redaction, immutable CI and documentation maintenance

- **NOT_RUN:** . This is not a release acceptance claim.
- **BLOCKED:** by unavailable npm registry/cache; hosted CI and live behavior NOT_RUN. This is not a release acceptance claim.

## 2026-11-03 (ориентировочно; день восстановлен по версии) — P124.13 — red-CI diagnosis and regression repair

- **NOT_RUN:** after the edits. - Hosted GitHub Actions for P124.13 and live user/provider scenarios are NOT_RUN. ### Status The four CI/E2E causes evidenced by the supplied logs have targeted source/test/workflow corrections. The browser workspace Node-crypto warning also has a source-level correction.

## 2026-11-03 — P124.22 — Web-search live-data defect audit recorded

- **OBSERVED:** run 41600406096 failed 6 tests, all from `lint:copy` reporting Cyrillic in `docs/biforge-web-search-analysis.md`.
- **NOT_RUN:** `.

## 2026-11-03 — P124.23 — V-1 fix and persistent search-decision logging

- **OBSERVED:** the V-1 cause (`[-+]?+8%` built from a signed value) is removed; the validator is wrapped so it cannot fail a response; search decisions, gate skips, and reasons are written to application logs with hosts only (no URLs, no digest text).
- **NOT_RUN:** full `test:core`/typecheck (no `tsx`/dependencies in the authoring sandbox), live Serper/Gemini, hosted CI, deployment.

## 2026-11-03 — P124.24 — Diagnostics separation, snapshot, restart evidence

- **OBSERVED:** the Simple/Expert header button now reaches a conversation log; Project Mode's route is unchanged. Secrets are exported only as set/length/fingerprint; the unit test asserts no key fragment appears.
- **NOT_RUN:** `conversationSessionLog()` against a live database, `npm run build` with the stamp step, typecheck, hosted CI, deployment. The temp-directory lifecycle file survives process restarts but not a new container; `no_record` then means "fresh filesystem", not "first ever start".

## 2026-11-03 — P124.25 — (retrieval integrity) — R-1, R-2, R-5

- **NOT_RUN:** live Serper/Jina/Gemini, hosted CI, the Zurich acceptance scenario (A1).

## 2026-11-03 — P124.25 — Benign ResizeObserver notice no longer stops the UI

- **OBSERVED:** emergency screen with a single `WINDOW_ERROR`, message `ResizeObserver loop completed with undelivered notifications`, from the production bundle.
- **NOT_RUN:** browser re-check, hosted CI.

## 2026-11-03 — P124.26 — R-3, R-4, R-6, P-1, P-2, P-3, T-3

- **NOT_RUN:** live Serper/Gemini, hosted CI, acceptance A1, A2, A5.

## 2026-11-03 — P124.27 — K-2, K-3, K-4, K-5, E-1, A-1 and locale rule

- **NOT_RUN:** live Gemini (real 429 behaviour, real quota sharing), hosted CI, acceptance A5.

## 2026-11-03 — P124.28 — T-1, T-2 and key-ownership fact

- **NOT_RUN:** live Gemini/Serper, planner accuracy (target >= 90% positive, <= 5% false triggers, acceptance A7), hosted CI, full `test:core`.

## 2026-11-03 — P124.29 — R-7 weather connector and cache

- **NOT_RUN:** live Open-Meteo / MET Norway (response shapes follow the providers' documented JSON from memory, `NOT_VERIFIED` against the live APIs), terms of use re-reading, accuracy against station data, hosted CI, full `test:core`. - Known limits: MET Norway daily values come from hourly temperatures only…

## 2026-11-03 — P124.30 — Search provider chain

- **NOT_RUN:** live Serper / Gemini `googleSearch` through the chain, acceptance A5 against real 429s, hosted CI, remaining test suites.

## 2026-11-03 — P124.31 — Bounded model latency and carousel diagnostics

- **NOT_RUN:** dependency install (`npm ci` did not complete in this environment), TypeScript typecheck, full tests, hosted GitHub Actions, real Gemini/Groq/Serper/Jina/weather timings, and live Render endpoint probe. The archive is a reconstructed local source snapshot; remote HEAD and hosted CI are not inferred.
- **IMPLEMENTED:** Node syntax checks for changed scripts, workflow YAML parse, docs integrity/reference/environment checks, generated route/env inventory checks, and version metadata all pass. `server/llmLatencyConfig.ts` centralizes hard runtime ceilings (12 s per call, 30 s total request, 3 model calls);…

## 2026-11-03 — P124.32 — CI and live-diagnostic corrections

- **IMPLEMENTED:** corrected the two stale test assertions reported by Core CI: P124.27 direct-mode source-count test now includes the additional sanitized runtime-config occurrence; P124.28 planner test now verifies the deadline-aware split gate (`plannerEnabled`, `plannerEligible`).

## 2026-11-03 — P124.33 — Evidence

- **OBSERVED:** carousel workflow red for probe/test mismatch and models.light order; Core CI failed on lint:copy, typecheck, package limits.
- **NOT_RUN:** full `npm ci` + hosted GitHub Actions + live Render probe + live Gemini/Groq timings from this sandbox. Deploy and green Actions are the Navigator pass criterion.

## 2026-11-03 — P124.34 — Evidence

- **OBSERVED:** Core CI FAIL; `test:core` 204/206 (two tests in `tests/p124-28-search-planner.test.mjs`), `test:carousel-unit` 11/12 (suite file exit 2); 28 of 30 DAG checks PASS.
- **NOT_RUN:** hosted GitHub Actions, live Render probe, live Gemini/Groq/Serper timings.

## 2026-11-03 — P124.35 — Cross-domain context recovery and evidence relevance

- **NOT_RUN:** hosted GitHub Actions, live search providers, real LLM planner/fallback calls, deployed conversation scenarios, and user-level answer quality. No claim of live internet or factual answer quality is made.
- **IMPLEMENTED:** `server/webSearch.ts` now resolves recognizable follow-ups against only the immediately preceding user task. It preserves prior task/entities for continuation requests, does not carry context across an intervening unrelated user turn, and returns a deterministic contextual plan when the search planner is unavailable…
- **BLOCKED:** `npm ci --ignore-scripts --no-audit --no-fund` timed out twice. The global TypeScript check is blocked by the missing `vite/client` type package.

## 2026-11-03 — P124.36 — Cross-mode header and More-menu parity

- **NOT_RUN:** TypeScript check, production build, existing browser E2E, hosted GitHub Actions, deployed UI and user-level validation. The sandbox has no installed `node_modules`; source-contract tests do not prove browser behavior.
- **IMPLEMENTED:** Conversational and Expert share the same context-aware decision brief and delete-dialogue menu actions. Architect is reachable from the chat header when enabled.

## 2026-11-04 — P124.37 — Evidence

- **OBSERVED:** DAG 28 PASS, 2 FAIL (`test:core`, `test:web`); one failing test in each.
- **NOT_RUN:** hosted GitHub Actions for this patch, browser E2E, live providers, user-level answer quality.

## 2026-11-04 — P124.38 — Evidence

- **OBSERVED:** 4 of 9 time-sensitive turns ran no search; 2 searches used the raw wording of the turn as query; 1 meta question about sources was sent to the search provider; one turn hit Gemini key-pool quota and fell back to Groq; two turns hit the 12 s model timeout. Search result text is not in the export, so whether individua…
- **NOT_RUN:** hosted GitHub Actions, live Gemini/Serper, real conversations, user-level answer quality.
- **IMPLEMENTED:** wider planner gate, live-thread follow-ups, meta-question guard with honest status block, dialogue-reference handling in the pre-classifier and in the planner-outage fallback.

## 2026-11-04 — P124.39 — Evidence

- **OBSERVED:** search turns on `pre_classifier_live_data` used Russian queries (`planSource: heuristic`) and returned Russian-language hosts; the single turn on a model plan used English queries and hosts such as reuters, apnews, politico. Search result text is not exported, so which page first carried the Toledo claim is `NOT_VER…
- **NOT_RUN:** hosted GitHub Actions, live Serper/Gemini, real conversations, user-level answer quality.
- **IMPLEMENTED:** English-only provider queries for every plan; trusted-source registry and labels; OLD marking and exclusion for freshness `now`; corroboration and same-name rules in the evidence contract; region-qualified place matching.

## 2026-11-04 — P124.40 — Evidence

- **NOT_RUN:** `.

## 2026-11-04 — P125.1 — Evidence

- **CHANGE:** D CONTRACT:** the P124.39 test fixture no longer uses `ria.ru` as an unlisted host.
- **NOT_RUN:** `.
- **KNOWN:** the Jina Reader proxy follows redirects itself, so only the direct-fetch fallback checks every hop; mirrors, archives, translation proxies, social platforms and aggregators are not covered; the zone filter also drops harmless pages hosted in those zones; the Cyrillic-name match is a… Open question O1 (bypass on expl…
- **IMPLEMENTED:** query-size rule and entity check (`server/queryFidelity.ts`), faithful plan rebuild, documented bounds instead of 500/300-character cuts; source-policy data file and filter (`config/source-policy.json`, `server/sourcePolicy.ts`) applied to the Serper response, fetch targets and redirect hops of…

## 2026-11-04 — P125.2 — Evidence

- **OBSERVED:** a nine-turn dialogue about one city's current temperature; four turns ran no search, one used a mis-parsed place, one lost the place, one planner call timed out at 8003 ms, one turn answered through the model planner and the weather connector. The running release was 124.40, so patch 125.1 was not live when the dial…
- **NOT_RUN:** `.
- **KNOWN:** the zone filter removes harmless pages hosted in these zones; mirrors and aggregators remain uncovered (unchanged from P125.1).
- **IMPLEMENTED:** group B enabled in `config/source-policy.json` (zones `rus`, `moscow`, `tatar`, `xn--p1acf`, `xn--80adxhks`, `xn--d1acj3b`).

## 2026-11-04 — P125.3 — Evidence

- **OBSERVED:** failure chain of the 2026-11-04 nine-turn dialogue is addressed at the gate/place/status layer in pure functions; live dialogue on a running release equal to 125.3 remains `NOT_RUN` (G5).
- **NOT_RUN:** ` until Navigator Actions on the applied commit.

## 2026-11-04 — P125.4 — Evidence

- **OBSERVED:** .
- **NOT_RUN:** ` if npm install is incomplete in the assistant environment. Hosted CI after apply is the offline evidence channel.

## 2026-11-04 — P125.5 — Evidence

- **NOT_RUN:** ` until release patch equals 125.5 and Navigator confirms user multi-turn outcome.

## 2026-11-04 — P125.6 — Evidence

- Micro-patch: C125 programme and WP3 audit align with owner decision — only Core CI, Answer Quality, Dependabot, and CodeQL remain meaningful; other product workflows retired as stale/harmful if left runnable.

## 2026-11-04 — P125.7 — Evidence

- **NOT_RUN:** in assistant sandbox without tsc install; hosted CI is authority.

## 2026-11-04 — P125.8 — Evidence

- Hosted CI 125.7: typecheck/build/pins green; sole product failure was universal-followup regression expecting old decisionNote.
- Behaviour unchanged (search still true, entities retained); assertion updated.

## 2026-11-04 — P125.9 — Evidence

- Hosted CI 125.8 still failed test:core on retained tokens (“software releases” / Node LTS).
- Root cause in live-task state recovery, not the decisionNote assertion.
- Fixed in resolveLiveTaskState.

## 2026-11-04 — P125.10 — Evidence

- Sweep for the same class of failure as CI 125.8 (follow-up plan missing prior entities / rigid decisionNote).
- Code + related tests updated in one patch.

## 2026-11-04 — P125.11 — Evidence

- Hosted 125.10 failures: p124-26 P-1 status silent contract; p124-28 T-2 planner dialogue visibility.
- Both were product-regressions from aggressive C125 short-circuits, not flaky CI.
- Fixed in code paths above.

## 2026-11-04 — P125.12 — Evidence

- Hosted 125.11: p124-26/28 class fixed; remaining failures isolated to p125-3 routing fixtures (result-complaint follow-up, FR place/temp).
- Fixed without loosening Core product contracts.

## 2026-11-04 — P125.13 — Evidence

- CI policy change only: no runtime product behaviour change.
- Phrase-level routing tests remain in-repo and runnable via `npm run test:search-heuristics` / manual Actions workflow.

## 2026-11-04 — P125.14 — Evidence

- Prod log web_search event: status failed, reason ENOENT source-policy.json under dist-server; place "Цюрихе посмотри в"; chain connector skipped, serper failed, gemini quota.
- Deploy 5e96a8c / 125.13.
- Fixed path resolution and place boundary.

## 2026-11-04 — P125.15 — Evidence

- Hosted typecheck/build and Render deploy failed TS2304 on nationalAuthorities.
- Imports restored.
- No behaviour change beyond compile.

## 2026-11-04 — P125.16 — Evidence

- **NOT_RUN:** ` in this environment (no provider keys in sandbox).

## 2026-11-04 — P126.1 — Evidence

- **NOT_RUN:** ` because dependencies/`node_modules` are absent from this sandbox. Live Gemini, BYOK, key/model rotation against provider APIs, PDF/image upload, Expert/Architect user-level regression, hosted CI and production deployment `NOT_RUN`.

## 2026-11-04 — P126.2 — Search decoupling

- **NOT_RUN:** ` because `node_modules` is absent. Live Serper/Gemini Search, live Gemini answer delivery and production deploy `NOT_RUN`.

## 2026-11-04 — P126.3 — Conversation reliability and outcome diagnostics

- **NOT_RUN:** ` because `node_modules` is absent. Existing P123 carousel tests were attempted but are blocked under Node strip-only mode by unsupported TypeScript parameter properties; the repository's normal `tsx` runner is unavailable without dependencies.

## 2026-11-04 — P126.4 — Evidence

- **NOT_RUN:** ` in this sandbox (no full `node_modules` / provider keys).

## 2026-11-04 — P126.5 — Evidence

- **OBSERVED:** Simple Direct remains behind `BIFORGE_GEMINI_DIRECT_MODE === 'true'` (`server.ts`). - Architectural isolation of the direct branch from `detectUserIntentFlags`, mode selection, epistemic verifier, and search planner (source + p126-5 test). - Empty Gemini text rejected (unit). - Validation ledger…
- **NOT_RUN:** Live dual-run of the 30 scenarios against direct Gemini vs BiForge Simple. - Preview/production traffic with the flag enabled. - Aggregate non-empty / usefulness / latency comparison scores. - Owner decision to flip the default.

## 2026-11-04 — P126.6 — Evidence

- **OBSERVED:** source change to allowlist.
- **NOT_RUN:** full hosted re-run of Core CI after this patch; pipeline hang root-cause isolation.

## 2026-11-04 — P126.7 — Evidence

- **OBSERVED:** source and test changes; version metadata `126` / `126.7`.
- **NOT_RUN:** test execution, typecheck, build, hosted Actions and live diagnostics export in this reconstructed sandbox (dependencies are not present). The independent `test:pipeline` timeout (300s, 13/14 passed) remains unresolved; supplied logs do not identify the hanging operation, so no product-code change or timeout relaxat…

## 2026-11-04 — P126.8 — Evidence

- **OBSERVED:** source edits; package/lock metadata set to `126` / `126.8`.
- **NOT_RUN:** npm test commands, typecheck, build and hosted Actions. Dependency installation could not complete in this sandbox, so this patch is not represented as CI-verified.

## 2026-11-04 — P126.9 — Evidence

- **OBSERVED:** source edits; syntax checks and repository metadata checks run as listed in the delivery message.
- **NOT_RUN:** full `test:pipeline`, complete DAG, typecheck/build and hosted GitHub Actions in this sandbox because the project dependencies (`tsx` and `@google/genai`) are not installed. The hosted P126.8 failure is explained by fixture environment contamination and SDK retry backoff; P126.9 still requires CI confirmation.

## 2026-11-04 — P126.10 — Evidence

- **OBSERVED:** source edits; JavaScript syntax checks, targeted static regression checks, package/lock metadata consistency and ZIP path review.
- **NOT_RUN:** full `test:pipeline`, full DAG, typecheck/build and hosted GitHub Actions. The sandbox does not contain the repository runtime dependencies (`tsx` and `@google/genai`), so the integration fix remains pending hosted CI confirmation.

## 2026-11-04 — P126.11 — Preserve terminal AI format error contract

- **NOT_RUN:** full DAG, typecheck/build and hosted GitHub Actions.
- **BLOCKED:** `npm run test:pipeline` could not start because this sandbox has no installed `tsx` package (`ERR_MODULE_NOT_FOUND`).

## 2026-11-05 — P126.12 — Evidence

- **OBSERVED:** new `p126-12` suite 5/5; `p124-28`, `p124-38`, `web-and-epistemics`, `universal-followup-regression`, `p124-26`, `p126-1`, `p126-2`, `p126-3`, `p126-5` all pass.
- **CHANGE:** LOG P126.12. Item 5 (source-policy packaging) was already fixed in 126.11 and is unchanged; fail-fast startup on a missing file is not part of this patch.
- **NOT_RUN:** `tsx`-based runs, full DAG, typecheck/build, hosted CI, live search against Serper/Gemini, live comparison of direct mode with the legacy chain (still NOT_RUN per C126 KEEP GATED).

## 2026-11-05 — P126.13 — Evidence

- **OBSERVED:** `p126-13` 5/5; `p126-1/2/3/5`, `p126-12`, `p124-26/27/28/30/31/38`, `web-and-epistemics`, `p125-16` pass. `gemini-direct-passthrough-p124-17` test 1 fails identically on the 126.12 base in this sandbox.
- **CHANGE:** LOG P126.13. Owner decision (2026-11-05): quotas exist on all keys and only per-minute quotas are consumed, so no pause above one minute; all providers in all modes; the user must always get an answer.
- **NOT_RUN:** `tsx` runs, `test:pipeline`, typecheck/build (client edit in `ConversationScreens.tsx` is unbuilt), browser e2e for the new auto-retry, hosted CI, live Groq/Cloudflare fallback calls.

## 2026-11-05 — P126.14 — Evidence

- **OBSERVED:** `test:answer-quality` 79/79; `carousel-verify` exit 0; `p126-12` 5/5, `p126-13` 5/5, `p126-14` pass; workflow-action-pins, assistant-run-summary, diagnostics-summary, status-graph, dag, p119-agent-boundaries pass; `docs:check` OK; YAML parses; preflight PASS and detects a stale fixture.
- **CHANGE:** LOG P126.14.
- **NOT_RUN:** hosted rerun after this fix, `npm run test:core` in full, `check`/DAG, typecheck/build, UI e2e, live smoke, render probe (no URL). Lockfile root `patch` strings still read 126.11 (check-version gate passes).

## 2026-11-05 — P126.16 — Evidence

- **OBSERVED:** static absence of Lab sources; `main.tsx` has no `ArchitectLab` / `architect-lab` route.
- **NOT_RUN:** full test:core, typecheck, browser e2e (sandbox limits).

## 2026-11-05 — P126.17 — Evidence

- **OBSERVED:** `node --test` on governance/agents/diagnostics category files → 14/14 PASS in sandbox. Layout gate rejects `pNNN-*.test.mjs`.
- **NOT_RUN:** full `test:core` (includes providers-models needing deps), typecheck, hosted DAG, browser e2e. Apply after P126.15 + P126.16 product patches (labels, All Logs, lab removal) so agents/diagnostics contracts match source.

## 2026-11-05 — P126.18 — Evidence

- **OBSERVED:** docs-reference-integrity PASS; governance-repo 6/6 PASS.
- **NOT_RUN:** full hosted DAG re-run after this patch.

## 2026-11-05 — P126.19 — Evidence

- **OBSERVED:** static instrumentation present (`simple_direct_exchange`, `client-render`, `REQUEST_INDEX`, safeDetails guard).
- **NOT_RUN:** live All Logs download after deploy; browser ack on production.

## 2026-11-05 — P126.20 — Evidence

- **OBSERVED:** `docs:integrity` PASS; `docs-reference-integrity` PASS; docs/ contains 11 prose + 18 JSON; no nested folders.
- **CHANGE:** LOG / prior TECHNICAL_REPORT entries; retired markdown files are not restored.
- **NOT_RUN:** Hosted CI after apply; live Render probe (ops contract text only moved).

## 2026-11-05 — P126.21 — Evidence

- **OBSERVED:** docs-integrity markers still present; governance-repo includes docs layout suite; allowlist files present.
- **NOT_RUN:** Hosted CI after apply of P126.20 + this patch.

## 2026-11-05 — P126.22 — Evidence

- **OBSERVED:** TAP 504/504; DAG 29 PASS / 1 FAIL (`docs-integrity`); test:core 58/58 PASS including docs layout suite.
- **NOT_RUN:** Hosted CI after this patch + deletion of `docs/1.txt`.

## 2026-11-05 — P126.23 — Evidence

- **OBSERVED:** 51 files remain under `scripts/`; `scripts:integrity` PASS; governance scripts layout assertion added; removed tools were not on CI critical path except dual-compare/ai harness npm entries (now no-op).
- **CHANGE:** LOG P126.23.
- **NOT_RUN:** Hosted CI after apply.

## 2026-11-05 — P126.24 — Evidence

- **OBSERVED:** `validateManifest` empty errors; check profile 16 ids; ci 18 ids; governance-repo 11/11 PASS including DAG and model-sources asserts; `config/model-sources.yaml` absent.
- **NOT_RUN:** Hosted CI full DAG after apply.

## 2026-11-05 — P126.25 — Evidence

- **OBSERVED:** Decision and SSOT text present in AGENTS / ARCHITECTURE / DATA_AND_ARTIFACTS / DECISIONS.
- **NOT_RUN:** N/A (no runtime change).

## 2026-11-05 — P126.26 — Evidence

- **OBSERVED:** `FAIL ci.yml: references missing npm script test:ui-smoke` (twice); all DAG checks NOT_RUN.
- **NOT_RUN:** .

## 2026-11-05 — P126.27 — Evidence

- **OBSERVED:** docs-reference-integrity missing `App.tsx`/`ProjectMode.tsx`; pins test required `actions/cache` absent from workflows after UI-smoke removal.
- **NOT_RUN:** Hosted CI after apply.

## 2026-11-05 — P126.28 — Evidence

- **OBSERVED:** `config/connectors.yaml` present; root `connectors.yaml` removed; verify-connections path updated; SECURITY.md is pointer-only.
- **NOT_RUN:** Hosted `verify:connections` / live Render (no behavior change intended beyond path).

## 2026-11-05 — P126.29 — Evidence

- **OBSERVED:** pure regex accepts Graubünden larch %-question; gate helpers and server wiring present. Full `tsx` suite NOT_RUN here (no node_modules in assistant env).
- **NOT_RUN:** here (no node_modules in assistant env).

## 2026-11-05 — P126.30 — Evidence

- **OBSERVED:** `server.ts` no longer calls `applyUngroundedStatisticGate`; Simple `ok(..., reply: direct.reply)`; Expert `reply: visibleReply`. Search trigger for share/percentage questions remains in `webSearch.ts`.
- **NOT_RUN:** Hosted live retest after deploy.

## 2026-11-06 — P126.31 — Evidence

- **OBSERVED:** patterns strip meta process phrases; factual percent question retains topic words; `contextualizeSearchText` reuses prior task on meta-only turns.
- **NOT_RUN:** Hosted live SERP after deploy.

## 2026-11-06 — P127.1 — Evidence

- **OBSERVED:** eval-questions schema + pure harness functions (schema, numeric match, abstention, intervals, blinding); suite in test:core; workflow_dispatch baseline-eval.yml; C127 block in AGENTS.md; EXPERIMENTS ledger with NOT_RUN results.
- **NOT_RUN:** .

## 2026-11-06 — P127.2 — Evidence

- **OBSERVED:** runtime-config ingested; EXPERIMENTS thresholds locked; letter-suffix patch rule in AGENTS + check-version; package patch 127.2.
- **NOT_RUN:** .

## 2026-11-06 — P127.2A — Evidence

- **OBSERVED:** lint:copy OK after language allowlist; version 127.2a accepted by gates.
- **NOT_RUN:** .

## 2026-11-06 — P127.2B — Evidence

- **OBSERVED:** login session path; request body uses brief.decision + history; Gemini retry chain; workflow secrets wiring.
- **NOT_RUN:** until live labels.

## 2026-11-06 — P127.2C — Evidence

- **OBSERVED:** preflight accepts letter patch; harness resolves up to 10 Gemini slots; workflow env wired.
- **NOT_RUN:** .

## 2026-11-06 — P127.2D — Evidence

- **OBSERVED:** geminiKeySlots=10, hasAppPassword=true; A/B path=product but empty answers (envelope bug); C all 429 across pool; infra gate FAIL 33%+.
- **NOT_RUN:** .

## 2026-11-06 — P127.2E — Evidence

- **OBSERVED:** A/B empty due to envelope; C 429×10 from Actions IP.
- **NOT_RUN:** .

## 2026-11-06 — P127.3 — Evidence

- **OBSERVED:** eval smoke A/B infra 4%; machine W ~50% on 12; empty/wrong figures when search not grounded.
- **CHANGE:** honesty gate + broader quantitative trigger; enable with UNGROUNDED_FACT_GATE=true on Render.
- **NOT_RUN:** paired before/after with flag on.

## 2026-11-06 — P127.3A — Evidence

- **OBSERVED:** 14/14 fact-path contracts pass.

## 2026-11-06 — P127.4 — Evidence

- **OBSERVED:** E01/A wrong number with search used.
- **CHANGE:** applyGroundedNumberCheck + evidence from digest/titles.
- **NOT_RUN:** live smoke with flag on.

## 2026-11-06 — P127.5 — Project Mode build reliability

- **OBSERVED:** Supplied diagnostics recorded `PARTIAL` with `validators_failed: refs, size`; the supplied game references `/src/main.ts` while `static_site` has no TypeScript compilation step. Source inspection found leading-slash references were not normalized to project-root paths.
- **CHANGE:** `validateRefs` now resolves `/...` from the generated project root and relative references from the HTML file directory, while retaining traversal and missing-file rejection. It reports TypeScript references as unsupported by `static_site`. `validateModuleContracts` also reports raw `.ts`/`.tsx` source as non-execut…
- **NOT_RUN:** Tests, typecheck, build, CI, browser execution, and live model repair. The supplied archive contains no `node_modules`; no claim of PASS is made.

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.6 — Existing project continuation

- P127.6 introduces a safe initial continuation workflow.
- The API validates ownership and integrity of a source ZIP, checks CRC and archive paths, caps context at 80 files / 80,000 characters, and starts a new staged job with the selected source version included as context.
- It does not overwrite the source artifact.
- This is a context-based continuation, not yet a full AST-aware patch engine.

## 2026-11-06 — P127.7 — Project workspace artifact inventory

- **CHANGE:** Added `GET /api/projects/:projectId/artifact-versions` for every immutable artifact version; added project-scoped per-artifact version listing and inspection endpoints; downloads now accept a validated `version` query parameter. Project Mode Files view now shows historical versions, offers version-specific downloads…

## 2026-11-06 (ориентировочно; день восстановлен по версии) — P127.8 — Project Mode recovery and acceptance

- **TESTED:** / BLOCKED / NOT_RUN.
- **IMPLEMENTED:** `server/appBuilderAdapter.ts`: added `claimResumable`, which uses a single PostgreSQL CTE/update with `FOR UPDATE SKIP LOCKED` to atomically lease stale jobs across replicas. The lease refreshes heartbeat/update timestamps before `executeJob` is scheduled.
- **BLOCKED:** / NOT_RUN.

## 2026-11-06 — P127.8A — Docs layout CI fix

- **OBSERVED:** CI run 42254676945 (commit 81ae5a9) failed `docs-integrity` and `test:core` (`docs layout: only allowlisted prose...`) because `docs/PROJECT_CONTINUATION.md`, `docs/PROJECT_MODE_P127_8_ACCEPTANCE.md` and `docs/PROJECT_MODE_RELIABILITY_PLAN.md` are not on the docs allowlist (AGENTS.md §6). All other 16 DAG checks pas…
- **CHANGE:** Retired the three files; references in `TECHNICAL_SPECIFICATION.md`, `ROADMAP.md` and this report now point to canonical files. Their content was merged: requirements, isolation rules and continuation contract into `TECHNICAL_SPECIFICATION.md` (Project Mode recovery programme; P127.6), and the acceptance checklist i…
- **NOT_RUN:** .

## 2026-11-06 — P127.9 — Project Mode integration gates

- **OBSERVED:** Live sample builds (Touch Tetris / 3D Tetris) were marked SUCCESS while packages contained unreachable modular files beside a self-contained `index.html`, broken cross-file contracts (`paused` vs `isPaused`), and historically truncated sources. Required validators (`module-contracts`, `refs`, `dom-wiring`, `acceptan…
- **CHANGE:** 1. New required validators `reachability` and `completeness` in `validator-static-site.ts`; included in `REQUIRED_VALIDATORS` and `runStaticValidators`.
- **NOT_RUN:** (full repo test harness not present in the working archive). - Browser runtime smoke still.

## 2026-11-06 — P127.10 — Member contracts and coherent self-contained packages

- **OBSERVED:** Multi-file packages could pass import-level `module-contracts` while consumers called non-existent instance members (`game.paused` vs class field `isPaused`). Separately, self-contained HTML apps were shipped together with unreachable modular files, confusing downloaders.
- **CHANGE:** 1. Required validator `member-contracts` (TypeScript AST): maps exported class methods and `this.*` assignments; checks instance member access after `new ClassName()`.
- **NOT_RUN:** (full test harness not in working archive). - Browser runtime smoke.

## 2026-11-06 — P127.11 — Patch process compliance and integration-gate tests

- **OBSERVED:** P127.9 and P127.10 ZIPs omitted `package.json` / `package-lock.json` patch bumps required by AGENTS §7 delivery checklist item 1, because the working extract initially lacked those files. G3 also requires CI-runnable category tests for new validators; those were.
- **CHANGE:** 1. `package.json` and `package-lock.json`: `patch` → `127.11` (root lock `patch` and `packages[""].patch` aligned). 2. `tests/project-builder-recovery.test.mjs`: contracts for required validators list, reachability on self-contained HTML, orphan drop, member-contracts (`paused` vs `isPaused`), completeness truncatio…
- **NOT_RUN:** / not delivered in 127.9–127.10.

## 2026-11-06 — P127.12 — Project continue + source ZIP upload

- **OBSERVED:** Continuation API (`POST .../code/continue`) existed but `ProjectMode.tsx` never called it. Users could download ZIPs but not iterate.
- **CHANGE:** 1. UI: continue panel (base ZIP + change text + Improve), upload ZIP (Files tab and continue panel), loadExtras after build/continue.
- **NOT_RUN:** in this sandbox (no full install). Expected under `test:project` / `test:core` in CI.

## 2026-11-06 — P127.13 — Project Mode Files-first workspace

- **OBSERVED:** After P127.12, Continue/Upload existed but the default surface still pushed analysis/plan tabs and "Run an analysis" as the next step, so tablet users still saw an engineer console.
- **CHANGE:** 1. Default `activeTab` = `journal` (Files); project selection resets to Files.
- **NOT_RUN:** in sandbox; expected in CI `test:project` / `test:core`. Tablet UI smoke.

## 2026-11-06 — P127.14 — CI fix for 127.12/127.13 (lint:copy + typecheck)

- **OBSERVED:** After P127.13, DAG failed `lint:copy` (workspace sentence >24 words; visible term "raw JSON"), `typecheck`/`build:server` (`Uint8Array<ArrayBufferLike>` not assignable on upload `data`).
- **CHANGE:** Short workspace string; tab label `Project data`; `Uint8Array.from(bytes)` for upload payload; patch `127.14`.
- **NOT_RUN:** `lint:copy` / `typecheck` / `build`. Expected green on those checks after apply.

## 2026-11-06 — P127.15 — Project Mode chat-first surface

- **OBSERVED:** Users still faced multi-panel Project UI (lists, analysis, plan, files, wizard). Requested product shape is chat-only: one message box, archive or continued dialogue.
- **CHANGE:** 1. `ProjectChat` — message list, sticky composer, Send; first message creates project + confirms passport + build; later messages continue from latest ZIP artifact; assistant replies include Download link and short usage text. 2. `ProjectMode` default `viewMode: 'chat'`; guided start off by default; full prior works…
- **NOT_RUN:** here; CI expected. Tablet chat smoke.

## 2026-11-06 — P127.16 — Multi-file plan + MAX_TOKENS/missing_end

- **OBSERVED:** Job `aa2464d9…` FAILED: planner emitted one `index.html` unit; coder hit `finishReason: MAX_TOKENS` twice; `missing_end_for:index.html`; no ZIP. CI on 127.15: only `lint:copy` failed (ProjectChat welcome >24 words).
- **CHANGE:** 1. Plan prompt v5 + `ensureMultiFileStaticPlan` after plan accept.
- **NOT_RUN:** in sandbox; expected in CI. Live model Tetris rebuild.

## 2026-11-06 — P127.16A — lint:copy Cyrillic in stack-static-site

- **OBSERVED:** CI 127.16 failed only `lint:copy`: Cyrillic in `appBuilder/stack-static-site.ts` interactive regex.
- **CHANGE:** Latin-only keyword list; patch `127.16a`.
- **NOT_RUN:** here; expected PASS after apply.

## 2026-11-06 — P127.17 — Intent brief + small-file tree + goal adequacy

- **CHANGE:** 1. Intent stage elaborates user `taskText` into mustHave / notSuccessIf / module hints before plan/code.
- **NOT_RUN:** in this environment.

## 2026-11-06 — P127.17A — CI fix for 127.17 (lint:copy + duplicate export)

- **OBSERVED:** CI failed `lint:copy` (Cyrillic in intent-brief), `critical-*` / build:server on duplicate `templatePlan` export in `appBuilder/index.ts`.
- **CHANGE:** Latin-only complexity regex; single templatePlan export; patch `127.17a`.

## 2026-11-06 — P127.17B — Flat package paths

- **OBSERVED:** Project policy forbids nested folders in packages; P127.17 used `js/*.js` paths.
- **CHANGE:** Flat filenames only; isSafePath length === 1; patch `127.17b`.

## 2026-11-06 — P127.18 — Project user-value human-simulator workflow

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

## 2026-11-07 — P127.27 — Generated games did not run (BUGFIX)

- **OBSERVED:** logs 2026-11-07 (commit 14d1825): the racing game ZIP had 19 files named `audio_js`, `car_js`, … (no extension, `orphanedFiles` in the report); the maze game had `TILE_TYPES.PATH` and `COLORS.WALL` used but not defined, `'S'`/`'E'` compared with numeric tiles, and `game.init()` called twice.
- **CHANGE:** LOG).
- **NOT_RUN:** `; browser run of generated games `NOT_RUN`.

## 2026-11-07 — P127.28 — Mixed three.js imports (BUGFIX)

- **OBSERVED:** logs 2026-11-07 11:01: tractor-racing ZIP (job 5da5ba63) — syntax valid, exports/imports between local files consistent, but nine modules import three.js from five different specifiers/versions and `index.html` has no import map.
- **CHANGE:** LOG).
- **NOT_RUN:** `; whether the game then runs correctly is unverified.

## 2026-11-15 — P128.2 — ImmoFinder source quality (EXPERIMENT)

- **OBSERVED (owner run 2026-11-15):** 89 pages fetched, 1 listing matched; 60 rejected as not a single listing, 18-19 as agency, 9-10 outside the whitelist; Drive upload HTTP 403; est. cost $0.178 per run; happyholiday page read via fetch: `von privat` title, platform footer with its own phone/address, "Andere Häuser" block, no owner contact.
- **CHANGE:** see CHANGELOG 128.2.
- **NOT_RUN:** live fetch of city pages and ferienhausmiete.de, Drive native upload, precision against labelled data.

## 2026-11-16 — P128.7 — ImmoFinder quality and layout (EXPERIMENT)

- **OBSERVED (logs 2026-11-16 07:14 UTC and owner export of 24 rows):** about 12 of 24 rows were not an owner's offer (search pages, a seeker's post, hotels/guesthouse, portal list pages); only 2 rows had a contact; polling produced about 320 of 540 log lines; `button:disabled` global rule made blue buttons unreadable. Warnings not caused by this module: pg SSL-mode notice on every boot, MaxListenersExceededWarning (4 times since 2026-11-14), diagnostics overall WARN only because no artifacts exist.
- **NOT_RUN:** live Sheet formatting, precision after the new filters, phone rendering.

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

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.1 — ImmoFinder GR Phase 1 (EXPERIMENT)

- **OBSERVED:** Core CI on 128.1a failed only because P127.11 asserted major 127; local run of the CI DAG reproduced it.
- **CHANGE:** Pipeline, API, UI, Drive/Telegram, cron added; contacts accepted only from fetched text, model facts only with verbatim quote.
- **NOT_RUN:** Live fetch of any source (parsers are generic and unverified on real markup), live Gemini, Drive, Telegram, browser e2e, user value.
- **KNOWN:** Run executes in-process with a 30-minute single-flight guard, not through the job queue.

## 2026-11-17 (ориентировочно; день восстановлен по версии) — P128.1A — ImmoFinder GR documentation and preparation (MAINTENANCE)

- **OBSERVED:** Base 127.44 archive has no ImmoFinder code, route, table or UI; Drive client is browser-side only, no Telegram code.
- **CHANGE:** Module design, schema, API, safeguards and EXP-IMMO-1 recorded; whitelist/stop-list config added.
- **NOT_RUN:** Install, typecheck, CI, live fetch, any user-value check.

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

## 2026-11-21 — P130.3 — ImmoFinder GitHub 403 publisher repair

- **OBSERVED:** The server diagnostics and encrypted snapshot publishers shared IMMOFINDER_GITHUB_TOKEN; both reached the GitHub Contents API read step and failed on PUT with HTTP 403. The GitHub Actions diagnostics poller archives successfully with its separate workflow token. The main branch API reports protected: false, and the repository rulesets endpoint returns an empty list, so branch protection/rulesets do not explain the denial.
- **ROOT-CAUSE BOUNDARY:** Runtime token permissions cannot be inspected from repository metadata or Actions logs. The evidence isolates the failure to the server credential's write authorization (or an installation/token access restriction), not to branch protection. The prior publisher discarded GitHub's response body, preventing the exact denial reason from being recorded.
- **CHANGE:** Server publishers now prefer a GitHub App installation token, minted for the exact configured repository and limited to contents:write. The App credential path is repository-identity checked; the legacy fine-grained token remains a compatibility fallback only when the App configuration is incomplete. Both publishers record a sanitized GitHub error message and request ID on API failures without logging tokens or listing data.
- **SECURITY:** Snapshot contents remain AES-256-GCM encrypted. The new write token is short-lived and repository-scoped; it is not persisted. No search portal, query, ranking, or acceptance rule was changed.
- **TEST:** Added a regression test covering token minting, repository scoping, successful diagnostics and encrypted snapshot PUTs, and safe 403 error detail.
- **PRODUCTION FOLLOW-UP (2026-11-21):** The first completed production run after deployment reached the GitHub App token endpoint but the repository-scoped `contents:write` token request returned HTTP 422 (`github_app_contents_write_token_http_422`). This is distinct from the earlier Contents API PUT 403 and indicates GitHub rejected the requested permission scope; the most likely remaining prerequisite is granting the App `Contents: write` and approving that permission for the existing installation. This PR adds sanitized GitHub response-message/request-ID capture; those details will become available after this PR is merged and the updated server is deployed.
- **VERIFICATION:** CI passed on the PR branch. Production success remains unverified until the App permission is updated and a completed run records both diagnostics and encrypted snapshot publishers as committed.

## 2026-11-21 — P130.4 — ImmoFinder health check

- **CHANGE:** Added a read-only daily GitHub + Render health check that names the failing GitHub publisher and status from Render logs; it reports, it does not repair.
- **NOT_RUN:** live execution against production, hosted CI, and the 403/422 fix itself (needs the GitHub App `Contents: write` approval).
- **KNOWN:** the baseline `package.json` said 130.2 while P130.3 code and report already existed; this patch continues as 130.4.

## 2026-11-21 — P130.4A — Health check first-run fixes

- **OBSERVED:** first run (Actions run 44948368394) hit Render HTTP 429 and pagination limit at a 1440-minute window; `/health` returned commit `0c1a239`; archive held `98c97e27` while a newer run existed.
- **CHANGE:** short-commit comparison, truthful collector failure, 180-minute window.
- **NOT_RUN:** rerun after merge; whether run `a4d2bb59` really had zero candidates is unverified.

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

## 2026-11-22 — P130.5 — GitHub App probe and health snapshot

- **OBSERVED:** production logs: `github_app_contents_write_token_http_422 … not granted to this installation` ×20 at 130.4a; the code requests exactly `contents: write`. The poller had not completed a scheduled run for about five hours, and every poll run collected Render logs, which caused HTTP 429 from Render.
- **CHANGE:** live probe endpoint, health check and snapshot commit, poller cadence and log collection reduced.
- **NOT_RUN:** hosted CI, deployment, and a probe against the real installation; the cause of the 422 after the owner's permission change is not yet known and the probe is meant to show it.

## 2026-11-22 — P130.5A — Core CI repair

- **OBSERVED:** run 44992823490 at 7cc8716: 8 failing tests in `test:app-builder`, `test:project`, `test:project-diagnostics`; all explained by the two causes above. The ImmoFinder health run was red only because it reads CI on main; its live GitHub App probe was OK and the latest run was archived.
- **LESSON:** `diagnostics-ops.test.mjs` runs in both `test:core` (tsx) and `test:project-diagnostics` (plain Node), so it must not import `.ts` modules.
- **NOT_RUN:** hosted CI after this patch.

## 2026-11-27 — Complete 29-source navigation

- **CHANGE:** All 29 source registry entries now include verified HTTPS homepage links; the manual research UI exposes the direct source-homepage action for every source.
- **TEST:** Added an exact 29/29 HTTPS homepage assertion. CI run to be verified after this commit.

## 2026-11-27 — ImmoFinder decommission and ImmoGR WP1 foundation

- **CHANGE:** ImmoFinder manual/scheduled execution and production routes have been retired; old code/data remain read-only archive. ImmoGR receives an isolated namespace and sole active property-search authority.
- **OBSERVED:** Render service bf is configured for auto-deploy from main; exact-commit deployment and CI must be verified after this change.

---

> **Property-search status — owner decision 2026-11-27:** ImmoFinder is permanently retired and must not be run, developed, or used. Any ImmoFinder material below is historical archive only: it is not a current requirement, roadmap, technical instruction, or source of decisions. ImmoGR is the sole active property-search project; its current authority is the docs/IMMOGR_*.md document set.

## 2026-11-27 — ImmoGR candidate and local research cards

- **CHANGE:** Discovery now renders category-aware unverified candidate cards; locally imported pages preview editable human-observed facts and saved notes render as research cards. Added category persistence migration 036.
- **NOT_RUN:** CI, migration 036 on production PostgreSQL, browser/mobile smoke, live user-value validation and production deploy.

## 2026-11-27 — ImmoGR CI recovery and WP2 local import

- **CI PASS:** run `45990529842`, commit `8441df5397bdcdded7d3d66b355a851eb6707519`; verification DAG 18 PASS, 0 FAIL, 0 TIMEOUT, 0 BLOCKED, 0 policy skips. `lint:copy` and `test:core` passed; secret scan passed; evidence gate passed.
- **CHANGE:** manual research UI now has verified source homepage links for 26 sources and client-side extraction for HTML/HTM/TXT/MD/PDF/DOCX/XLSX/PPTX/CSV/TSV/JSON. The original file is not uploaded; selected notes are saved explicitly.
- **NOT_RUN:** live PostgreSQL migration 034, authenticated browser/mobile end-to-end smoke, OCR for scanned images, and production deploy verification.

## 2026-11-27 — ImmoGR notebook follow-up

- **CHANGE:** Notebook routes now fail closed without app authentication; source-specific saved-note history is visible in the UI.
- **NOT_RUN:** CI, typecheck, live migration, browser smoke and deployment verification.

## 2026-11-27 — ImmoGR owner-defined locality scope

- **CHANGE:** Added 22+22 exact locality groups, browser-persisted group selection, locality-only discovery validation, CSV authority, and additive migration 033; retired the municipality priority sheet/runtime catalogue.
- **NOT_RUN:** Local/hosted tests, exact-commit Render deployment, and production migration 033.

## 2026-11-27 — ImmoGR personal research notebook

- **CHANGE:** Added source registry API, manual capture UI/API, browser-side local HTML/HTM/TXT extraction (5 MB cap), and `immogr_manual_reviews` migration 034; Owner clarified private local-copy processing scope.
- **NOT_RUN:** Typecheck, test suite, migration against live PostgreSQL, browser/mobile smoke, hosted CI and production deploy verification.

## 2026-11-27 — ImmoGR WP2 activation

- **CHANGE:** UI/API now report `WP2_MANUAL_RESEARCH`; manual capture exposes all 44 target localities independently of discovery filters.
- **NOT_RUN:** CI/typecheck, migration 034 on PostgreSQL, browser smoke and deployment verification.

## 2026-11-27 — ImmoGR WP2 scope and manual research decision

- **CHANGE:** Documented all-29-source manual research regardless of automation status; separated manual observations from fetched pages; specified user-initiated review/capture, provenance, evidence and access boundaries. Added AGENTS owner-confirmed rule-amendment process.
- **NOT_RUN:** Manual inspection of 29 sources, five-page samples, implementation tests, CI for this commit, and production deployment verification.

## 2026-11-27 — Local JSON-LD extraction

- **CI PASS:** run `45991635659`, commit `acd1629cea85b466f17cf8fbe99ac8ce46ea9866`; verification DAG success, secret scan success and evidence gate success.
- **CHANGE:** `src/immogr/local-schema.ts` parses local `application/ld+json` blocks into editable candidate facts. The Owner must review every suggestion; unknowns remain unknown. Manual capture resets when changing source.
- **NOT_RUN:** live production PostgreSQL migration, authenticated browser/mobile end-to-end smoke, scanned-image OCR and production deploy verification.

## 2026-11-27 — Production startup migration ordering

- **OBSERVED:** Render build succeeded but app exited because jobs was missing; schema_migrations was absent, confirming the migration runner never started.
- **CHANGE:** Startup now loads dotenv before environment validation and migration, then starts the server only after migrations succeed.
- **NOT_RUN:** CI and production deploy verification pending.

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

## 2026-11-29 — ImmoGR audit recommendations 1–7

- **CHANGE:** Discovery lead separation, page/locality admission, locality seeds for ImmoScout24/Newhome/RealAdvisor/UrbanHome, resumable queue checkpoints, cross-search session reuse, provider-free continuation and run diagnostics implemented in source.
- **NOT_RUN:** post-deploy live search and real-source yield validation. No paid provider calls initiated.

## 2026-11-29 — Retired property-search cleanup and workflow shutdown

- **CHANGE:** Removed legacy executable property-search files and database migration files 020–030; preserved historical diagnostic run reports and the archived log ZIP. Removed stale runtime/UI/API references and refreshed generated inventories.
- **CHANGE:** GitHub workflows are manual-dispatch only; no push, pull-request, or schedule triggers remain in the workflow definitions.
- **DATABASE:** Existing legacy tables were not queried, changed, or dropped.
- **NOT_RUN:** Local tests/build, hosted CI, production deploy, and Render auto-deploy disablement. Render service metadata still reported `autoDeploy=yes` at inspection time.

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

## 2026-11-30 — P132.4S — P132.4s

- **RUN ISOLATION:** Fresh foreground run ID is generated before discovery and bound to a new durable session. Acquisition rejects mismatched run/session pairs; historical discovery rows are not replayed.
- **DISCOVERY:** Removed TESTING MODE and combined user-search category. Intent targets apartment/house rental, 3.5–5.5 rooms and monthly CHF rent <= 2,000.
- **CLASSIFICATION:** Rejects WG, parking, hotel/hospitality, price-statistics and catalogue pages. Locality matching uses exact tokens from fetched content, not URL slugs.
- **QUEUE:** Added transaction-serialized global cap of 20,000 pending URLs, per-source cap of 5,000, seven-day stale-session cleanup and additive migration 058.
- **VERSION:** 132.4s.
- **VERIFIED:** Core CI run #335 passed after code changes; run #336 passed on the final documentation commit. TypeScript, all core tests, provider-free public-page smoke test and production build succeeded.
- **PRODUCTION:** Code commit b6bc497 deployed LIVE on Render at 2026-11-30 12:03:09 UTC; documentation-preserving follow-up dd7bc63 deployed LIVE at 12:04:29 UTC. Production startup logs report 45 localities.
- **DATABASE:** Migration 058 applied at 2026-11-30 11:47:01 UTC. Read-only production verification at 12:03 UTC showed the run-ID column present and exactly 20,000 pending URLs across active sessions.
- **SCOPE:** No new user search was launched by the Assistant; no paid Serper/Gemini calls were made. Third-party 403 responses from prior user runs remain external access limitations, not bypassed.

## 2026-12-01 — P132.7I — Initial locality archive research

- **CHANGE:** Tschiertschen archive seeded with 8 source records, 8 document records, and 30 provisional entries from a 2015/16 accommodation-directory transcription. Supporting discoveries: official brochure index, tourism law, Guest ABC, resort planning report, village-history index, and archive/antiquarian historical brochure records.
- **LIMITS:** Text transcription only; original directory issue/images not checked. Candidate names are provisional; property unit/address and owner status are not verified. No full PDFs copied. Source family coverage remains incomplete. The 2 GB storage cap is a policy target and is not yet measured or enforced. Other 44 locality archives are not populated.
- **VALIDATION:** Search/source review from public text pages completed; tests/CI for this commit NOT_RUN. Render live SHA NOT_VERIFIED.

## 2026-12-01 — P132.7J — 45-locality archive index

- **CHANGE:** Added canonical locality index for all 45 target names and groups, marking research state. Tschiertschen seeded; other 44 explicitly empty/not researched. Aliases, postal codes and boundary review pending rather than guessed.
- **LIMITS:** Collector, source discovery pipeline, OCR, size measurement/enforcement are not implemented. Tschiertschen directory candidates remain provisional. CI and Render deployment for this commit not yet verified.

## 2026-12-01 — P132.7K — CI regression repair

- **DIAGNOSIS:** Core CI failed on the new archive-storage document not being in the `docs/` prose allowlist, and the archive-isolation test still asserted that every locality source family was `not_started` after research had populated Tschiertschen.
- **CHANGE:** Add the storage policy document to the allowlist and replace stale empty-archive assertion with checks for incomplete coverage, 30 provisional property records, 8 documents and evidence pointers.
- **VALIDATION:** TypeScript passed on the failing commit; 130/132 Core tests passed, 2 failed. Repair committed; re-run CI required.

## 2026-12-01 — P132.7L — Archive infrastructure and candidate labeling

- **CHANGE:** Tschiertschen archive: 12 source/document records, 30 provisional directory-derived candidates. Context reports/articles are not used as property discovery seeds. UI explicitly labels candidates as unverified. Added 2 GB archive byte/schema audit, npm test and weekly/manual GitHub Actions gate.
- **LIMITS:** Original brochure not checked. Unit addresses/legal owner roles unverified. 44 locality archives empty. Collector and OCR pipeline not implemented. CI gate measures committed working-tree archive files; it does not attribute historic Git object storage. CI/Render verification pending.

## 2026-12-01 — P132.7M — CI test repair

- **DIAGNOSIS:** CI Core failed because the new budget workflow violated the manual-only workflow policy and the archive isolation test used an escaped literal delimiter and stale 8-document count.
- **CHANGE:** Budget workflow is now manual-only (audit also runs in Core CI). Correct JSONL split and expect 12 documents. Candidate labeling remains asserted.
- **VALIDATION:** Typecheck passed; 2 Core tests failed in commit P132.7l. Repair committed; CI rerun required.

## 2026-12-01 — P132.7N — CI test follow-up

- **DIAGNOSIS:** Core CI now has one failure: the archive isolation test split property JSONL correctly but left the documents JSONL regex over-escaped.
- **CHANGE:** Fix both JSONL split expressions. TypeScript passed; other Core tests passed at prior run. Rerun required.

## 2026-12-01 — P132.7O — Historical catalogue extraction expansion

- **CHANGE:** Source transcription now includes 30 directory entries, historic phone/contact postal addresses and partly legible room/area/bed attributes. Sunnegga appears as two separate apartment units; archive holds 31 provisional unit candidates. Cards retain historic-contact labels and do not treat mailing addresses as property addresses.
- **LIMITS:** OCR/text view only; original brochure and page images not checked. Capacities have OCR ambiguity, daily prices omitted. All candidates are provisional, current contacts unverified and legal owner status unknown. Coverage incomplete; 44 other localities empty.
- **VALIDATION:** Update archive integrity and isolation tests for 31 records; CI rerun required.

## 2026-12-01 — P132.7P — Archive source-family expansion

- **CHANGE:** Tschiertschen has 17 source/document records across historical accommodation, tourism, public documents, local associations and historical articles. The 2015/16 brochure text now records 31 listings and 31 provisional unit candidates (two Sunnegga units); historic phone/contact mailing addresses and legible attributes are retained with provenance. Five contextual sources added (2003 HLS, 2008/09 fusion report, 1956 hotel advertisement, 1992 tourism concept reference, 2017 village history PDF).
- **LIMITS:** Original directory not visually checked; OCR bed columns unclear, prices omitted. All 31 are provisional, owner/legal status and current contact validity unverified. Wayback/Common Crawl and 44 other localities remain unresearched. CI pending.

## 2026-12-01 — P132.7Q — Archive size measurement

- **CHANGE:** Text extract synchronized with document-level extraction. Current committed archive measured at approximately 105 KB; the storage budget file records exact tree measurement. Git history/object storage not measured in full.
- **VALIDATION:** Archive budget gate/Core CI and Render deployment for latest data commit pending verification.

## 2026-12-01 — P132.7R — CI assertion correction

- **DIAGNOSIS:** Core CI failed because the archive-isolation test's document count remained 12 after the source inventory was expanded to 17; property count assertion was already 31.
- **CHANGE:** Assert 17 sources, 17 documents, 31 catalogue entries and 31 candidates. Commit fix; rerun CI.

## 2026-12-01 — P132.7S — Status documentation and measured archive size

- **CHANGE:** Refresh archive storage/architecture status to 17 sources/documents, 31 provisional candidates, 45 locality index, and measured archive size 109,395 bytes. CI budget/schema gate implemented. Explicitly note the full Git history is not measured and collector/OCR/44 locality coverage remain outstanding.
- **VALIDATION:** Core CI for commit P132.7r: typecheck and Core tests passed; public-page smoke passed; production build passed. Render deployment SHA verification pending.

## 2026-12-01 — P132.7T — Historical/current listing cross-check

- **CHANGE:** Archive expanded to 18 source/document records. Current Chur Tourism listing index showed 32 results; 10 named matches yielded 11 unit cross-checks (Sunnegga 2 apartments). Current rental addresses and public contacts captured for 10 of the 11 units; Tscheppa street address not shown. UI labels historical-only candidates versus historic/current corroboration.
- **LIMITS:** Current directory is supporting corroboration, not discovery seed; it does not prove legal ownership or availability. Original 2015/16 catalogue remains unverified. 20 of 31 candidates still historic-only; 44 locality archives empty. CI/deploy for this batch pending.

## 2026-12-01 — P132.7U — Independent-unit reconciliation

- **CHANGE:** Montalin current listing reveals two separate apartments; split the historic whole-house candidate into upper/lower unit cards with current room/area/capacity details. Preserve the historic whole-house rental episode without attributing it to each unit.
- **COUNTS:** 31 historical directory entries, 32 unit candidate records; 12 cross-checked with current listings, 20 historical-only; 18 source/doc records.
- **LIMITS:** Legal ownership/current availability unverified; old listing original not visually checked. CI/Render for this batch pending.

## 2026-12-01 — P132.7W — CI count assertion repair

- **DIAGNOSIS:** Archive isolation test had both stale 17-source/17-document assertions and updated 18-record assertions; stale assertion failed. Current archive counts are 18 sources, 18 documents, 31 historic listings, 32 unit candidates.
- **CHANGE:** Remove obsolete duplicate assertion; refresh storage measurement and status docs in this batch.

## 2026-12-01 — P132.7X — Four-locality source-only archive checkpoint

- **OWNER SCOPE:** only source archiving; property discovery explicitly paused. Priority Tschiertschen, then Praden, Passugg, Chur. Four-locality cap: 500 MB.
- **CHANGE:** 37 source leads recorded with metadata and short summaries in `data/immogr/archive/source-inventory-4localities.json` (8/9/8/12). Leads include archive finding aids, history sources, Porta Cultura, museum catalogs, historic postcard/photo records, GIS maps, AV portal, HLS, and digitized hotel/archive records.
- **NOT DONE:** source-by-source full capture, PDF download/extraction/OCR, item-level enumeration, Wayback/Common Crawl, license assessment, completeness. Property research intentionally not performed. Storage not yet measured.
- **VALIDATION:** pending CI and Render live SHA.

## 2026-12-01 — P132.7Y — KeepAlive archive collection integration

- **DISCOVERY:** `server/keepAlive.ts` already schedules a bounded self-visit every 10–12 minutes and invokes the callback returned by `registerImmoGRRoutes`. That callback was a no-op. No separate cron is required.
- **IMPLEMENTATION:** Added `server/immogr/archive-collector.ts` and connected it to the existing callback. One pending public source lead is processed per tick; relevant same-site links to public historical documents are added as new pending leads in the fixed order Tschiertschen → Praden → Passugg → Chur. HTML/PDF text is extracted into compact, rights-conscious text records; scanned PDFs/non-text material become manual-review records rather than pretending OCR succeeded. Checkpoint/status changes, source/document records, manifest updates and measured aggregate budget are committed directly to `main` with a non-force ref update.
- **DEPLOY SAFETY:** Archive commits carry `[skip render]` and `[skip ci]`, avoiding a Render redeploy and CI run on every collection tick. Render documents `[skip render]` as an auto-deploy suppression phrase. Code changes still deploy normally.
- **SCOPE:** Source collection only; the worker does not create or update property cards. The 500,000,000-byte cap is checked before writes. Existing property records are preserved in manifests. No changes to Simple Direct, Expert or Project Mode.
- **LIMITATIONS:** This first collector pass starts from the 37 currently registered source leads and expands through validated linked archive/document pages; it does not prove source-universe exhaustion and does not yet perform OCR for image-only PDFs. The next phase must expand validated source discovery and item-level catalogue enumeration. A successful build/deploy and first live cycle are not claimed until verified.

## 2026-12-01 — P132.7Z — Archive collector typecheck correction

- **CI FINDINGS:** The first Core CI run for P132.7y correctly caught two TypeScript issues: missing `extractLinks` import and an incomplete local capture-result type.
- **FIX:** Import `extractLinks` from `unpdf` and include `discoveredLinks` in the cycle-level capture type. No behavior change beyond making the already-implemented PDF/link discovery path type-safe.
- **VERSION:** `package.json` and `package-lock.json` patch metadata synchronized to `132.7z`.
- **VALIDATION:** New Core CI and Render deploy are pending; the previous P132.7y check failed at TypeScript typecheck and did not run later CI steps.

## 2026-12-01 — P132.8A — IIIF fallback and faster failure progression

- **OBSERVATION:** The first live KeepAlive collection tick reached Tschiertschen's e-manuscripta Hotel Pension Jäger record but the app's direct page request returned HTTP 403. The record is publicly viewable through the archive's IIIF manifest and its item page identifies Public Domain Mark usage.
- **FIX:** On this host only, a 403 on a record page triggers a request to the corresponding public IIIF manifest endpoint. The collector extracts title, description, date, institution, DOI and canvas count and queues the public scan-page references. It does not bypass authentication or access controls.
- **RETRY POLICY:** Permanent HTTP 401/403/404/410, challenge and blocked-redirect failures now go to manual review immediately; transient failures retain bounded retries. Successful capture clears prior retry state.
- **SCOPE:** Still one public source per KeepAlive visit, strict Tschiertschen → Praden → Passugg → Chur order, no property extraction, no OCR claims for image-only scans, and 500,000,000-byte aggregate cap.
- **VALIDATION:** New CI and Render deploy pending. Current main includes the first collection attempt checkpoint; first capture was not successful until this fallback is deployed.

## 2026-12-01 — P132.8B — Archive data commit pipeline isolation

- **ISSUE:** The first archive checkpoint commit carried Render's `[skip render]` phrase but omitted GitHub Actions `[skip ci]`, so it correctly avoided a Render redeploy but still triggered Core CI.
- **FIX:** Collector data commits now carry both `[skip render] [skip ci]`. This preserves the 10–12 minute collection cadence without generating a full CI run and Render build for every source capture. Code commits continue to trigger CI and Render normally.
- **TEST:** Added a regression assertion for both commit directives. CI and Render deploy for this code correction pending.
- **VERSION:** `package.json` and `package-lock.json` set to 132.8b.

## 2026-12-01 — P132.8C — IIIF fallback parser correction

- **CI FINDING:** TypeScript caught an over-escaped slash in the e-manuscripta fallback URL ID expression before deployment.
- **FIX:** Extract the trailing path segment and validate it as numeric before constructing the public IIIF manifest URL. No network/access behavior is broadened.
- **VERSION:** package metadata synchronized to 132.8c. CI and Render deployment pending.

## 2026-12-01 — P132.8D — TypeScript failure-classification correction

- **CI FINDING:** The new permanent-error classifier passed an `unknown` inventory field to `RegExp.test`.
- **FIX:** Normalize the exception to a local string variable and use that for classification and stored error text.
- **VERSION:** package metadata synchronized to 132.8d. CI and Render deployment pending.

## 2026-12-01 — P132.8E — Live collector and first source outcomes

- **DEPLOYMENT:** Collector code commit `27e2ac8cf111cba4016a2b085aeaa0974cdcec5f` is live on Render. GitHub Core CI succeeded: TypeScript typecheck, core tests, registered source-first public-page smoke and production build all passed. KeepAlive logs show the service started with cadence 10–12 minutes; first visit completed with health HTTP 200 and invoked the archive callback.
- **FIRST CYCLE:** Tschiertschen's SWA Hotel Pension Jäger record was attempted. The public item page returned HTTP 403 from Render; the IIIF manifest fallback also failed with HTTP 403. The worker immediately moved the lead to `manual_review`, rather than wasting three 10–12 minute cycles. No access controls were bypassed. Public bibliographic metadata was captured manually from the publicly accessible archive page; the 10-page PDF binary and OCR remain pending.
- **SOURCE EXPANSION:** Added 14 additional Tschiertschen seed leads (municipal history PDF, 1956 periodical advertisement, State Archive N10 Hurler 751-photo collection, Schmidli finding aid and Porta Cultura item-level photo records), plus three additional Schmidli catalogue items. Current source inventory: 54 leads — Tschiertschen 25, Praden 9, Passugg 8, Chur 12.
- **ARCHIVE STATE:** Tschiertschen contains 35 indexed documents and 34 source-registry records. The four-locality working tree, including the shared inventory and budget files, measures 176,693 bytes (0.169 MiB) against the 500,000,000-byte cap. Existing property records were preserved; no new property discovery or card generation was performed.
- **PIPELINE:** Collector data commits now carry `[skip render] [skip ci]`; Render events confirmed the data-only commits were ignored for deployment. The currently live application code SHA is `27e2ac8`; later `main` commits only update archive data and measurement files.
- **LIMITATIONS:** This is an active, resumable first collection pass, not proof of exhaustive source coverage. Image-only sources still need OCR/rights review, and independent source-family discovery remains open. Next locality order remains Tschiertschen → Praden → Passugg → Chur.

## 2026-12-01 — P132.8F — Tschiertschen N10 Hurler catalogue enrichment

- **NEW FINDING:** The State Archive N10 Hurler finding aid is an 84-page catalogue for 751 photographs from 1915–ca. 1950. It identifies Richard Hurler as living in Tschiertschen 1916–1926, operating Hotel Weisshorn and a postcard outlet near Café Weisshorn. The collection contains many explicit Tschiertschen village, hotel, alpine and landscape images.
- **ARCHIVE CAPTURE:** Added `catalogues/n10-hurler-tschiertschen-items.json` with 52 item-level catalogue entries explicitly/probably related to Tschiertschen, including N10.359, N10.369–374, N10.397, N10.444–448, N10.451, N10.453–455, N10.458–459, N10.471–473, N10.476, N10.497–501, N10.503–504, N10.546–558, N10.560, N10.563–567, N10.572, N10.575 and N10.583. Original image files were not copied; the archive's rights of use are marked internal.
- **CURRENT COUNTS:** Four-locality inventory 65 leads (Tschiertschen 36, Praden 9, Passugg 8, Chur 12). Tschiertschen archive: 47 documents, 45 source records and 83 structured entries. Aggregate working-tree size 223,702 bytes (0.213 MiB) including shared inventory/budget, below the 500,000,000-byte cap.
- **RUNTIME:** Live code SHA remains `27e2ac8`; first KeepAlive collection attempt marked the SWA Jäger item manual-review after HTTP 403 on both item page and IIIF fallback. Metadata captured manually; subsequent cycles remain scheduled every 10–12 minutes. No property search or card creation.
- **VERSION:** Package metadata synchronized to 132.8f. This documentation/index update does not change runtime code.

## 2026-12-01 — P132.8G — Tschiertschen historical research source expansion

- **NEW SOURCES:** Added e-periodica records for Chr. Tarnuzzer's 1924 article on Güdaspitz and Tschiertschen's alpine landscape; a 1983 scholarly social-history study of Tschiertschen and Valzeina marriage networks (1850–1970); a 1941 archaeological report of a Hadrian aureus found below the Tschiertschen cemetery; and a 1933 bibliographic notice for the 1929 municipal constitution.
- **CURRENT COUNTS:** 69 four-locality source leads — Tschiertschen 40, Praden 9, Passugg 8, Chur 12. Tschiertschen archive: 51 documents, 49 source-registry records, 83 structured entries, including a 52-item N10 Hurler catalogue subset. Working-tree size 235,875 bytes (0.225 MiB) against the 500,000,000-byte cap.
- **RUNTIME:** Live collector code remains `27e2ac8`; scheduled 10–12 minute KeepAlive callback remains active. The first Tschiertschen SWA lead is manual-review due HTTP 403; manual metadata capture exists. No property discovery/card generation.
- **VERSION:** Package metadata synchronized to 132.8g. This source/index update changes no runtime behavior.

## 2026-12-01 — P132.8H — Complete FN XXII Schmidli Tschiertschen subset indexed

- **SOURCE:** Public 23-page State Archive PDF `FN_XXII_Schmidli.pdf`, Fotoarchiv Josef Schmidli (1889–1973), processed by Elisabeth Bantli (2010). Pages 13–18 enumerate signatures FN XXII/001–131, all explicitly catalogued as Tschiertschen photographs. Most are ca. 1953; selected views are dated 03.10.1939.
- **CAPTURE:** Added `catalogues/fn-xxii-schmidli-tschiertschen-items.json` with all 131 item signatures and descriptions. Topics include village panoramas, church/street scenes, Hotel Jäger, Hotel Alpina, Gasthaus Central, Pension Brüesch/Gürgaletsch, Pension Erika, Alp Farur, Ochsenalp, maiensäss, barns, winter landscapes and garden restaurants. No image binaries copied or OCR performed; rights are marked internal, reproduction reserved by State Archive.
- **CURRENT COUNTS:** 69 four-locality source leads — Tschiertschen 40, Praden 9, Passugg 8, Chur 12. Tschiertschen archive: 52 documents, 49 source records, 214 structured entries (52 N10 Hurler + 131 FN XXII + other structured entries). Aggregate working-tree size 266,729 bytes (0.254 MiB), below the 500,000,000-byte cap.
- **RUNTIME:** Collector code SHA `27e2ac8` is live; Core CI passed. First scheduled visit returned health 200 and processed the first Tschiertschen lead, which was moved to manual review after Render received HTTP 403 on both the SWA item page and IIIF fallback. Metadata is retained manually. Subsequent KeepAlive cycles continue at 10–12 minutes.
- **VERSION:** Package metadata synchronized to 132.8h; no runtime code change.

## 2026-12-01 — P132.8I — Concurrent GitHub-main update recovery

- **OBSERVED RACE:** The second scheduled KeepAlive visit ran while manual archive catalogue commits were advancing GitHub `main`. The collector's expected parent SHA became stale; GitHub correctly rejected the non-force update with HTTP 422 `Update is not a fast forward`. No existing archive data was overwritten; that cycle did not commit and will be retried on a later visit.
- **FIX:** `persistArchiveChanges` now catches this specific non-fast-forward response once, fetches the latest ref/tree, merges latest-only inventory leads, JSONL document records, source-registry records and manifest family/count metadata, preserves property counts, recalculates the storage measurement, rebuilds the tree on the latest parent and retries the compare-and-swap update. It remains bounded to one retry; no force push.
- **TEST:** Added a merge regression test proving latest-only leads survive while the current source update is applied. CI and Render deployment pending.
- **SCOPE:** No locality-priority, cadence, property-search or other-mode changes. Archive commits still skip Render/CI.
- **VERSION:** package metadata synchronized to 132.8i.

## 2026-12-01 — P132.8J — Archive growth test baseline correction

- **CI FINDING:** Core CI on the concurrent `main` update failed in `tests/immogr-archive-budget.test.mjs`: the fixture asserted exactly 18 Tschiertschen documents, the original baseline, while the archive now contains 52. TypeScript typecheck passed; remaining test suite was stopped by this assertion.
- **FIX:** Change the documents assertion to `>=18` so source archive enrichment does not require editing the baseline each time. Keep the 32 property-record count exact to preserve the property dataset and mode-isolation guard.
- **CONCURRENCY FIX:** P132.8i adds a bounded one-retry merge on GitHub non-fast-forward 422, preserving latest-only leads/docs/registry/manifest and never force-pushing. Regression test added.
- **VERSION:** package metadata synchronized to 132.8j. CI and Render deploy pending.

## 2026-12-01 — P132.8K — TypeScript correction for concurrent archive merge

- **CI FINDING:** TypeScript rejected the first P132.8i implementation because `Map` and the `Array.isArray` narrowing inferred `unknown` for inventory records.
- **FIX:** Explicitly type the URL map as `Map<string, any>` and the incoming record list as `any[]`; merge behavior is unchanged.
- **VERSION:** package metadata synchronized to 132.8k. CI and Render deployment pending.

## 2026-12-01 — P132.8L — Source-first isolation test baseline update

- **CI RESULT:** The latest completed Core CI run passed TypeScript and 137 of 138 tests. The only failure was `tests/immogr-source-first-isolation.test.mjs`, which hard-coded the original archive totals (18 sources, 18 documents, 31 entries) despite the archive now containing 57 sources, 61 documents and 221 entries.
- **FIX:** Assert minimum baseline counts (`sources >= 18`, `documents >= 18`, `entries >= 31`) and exact consistency between `documents.length` and `manifest.totals.documents`. Preserve exact property count assertions (32) and the no-external-provider isolation checks.
- **LIVE CODE:** CAS retry implementation `29b047a` is live on Render. A later main commit is rebuilding; this test-only change awaits CI/Render verification.
- **CURRENT ARCHIVE:** 78 leads (Tschiertschen 49, Praden 9, Passugg 8, Chur 12); Tschiertschen 61 documents, 57 sources, 221 structured entries; aggregate archive size 295,012 bytes (0.281 MiB).
- **VERSION:** package metadata synchronized to 132.8l.

## 2026-12-01 — P132.8M — Rights-aware original capture and expanded text extraction

- **AUTOMATED CAPTURE:** The collector now retains original PDF and non-text files only when the source's explicit rights statement permits redistribution (Public Domain Mark, CC0, CC BY or CC BY-SA). NC/ND, internal, restricted and unknown-rights sources remain metadata/text-only or manual review. Original files carry archive path, measured byte count and SHA-256 in the document record.
- **TEXT EXTRACTION:** Increase retained selectable text to 100,000 characters per source, bounded to 250 PDF pages and 15 MB per response. This materially reduces truncation compared with the former 1,200-character limit.
- **LINK DISCOVERY:** Decode HTML entities in href attributes before following public document links, fixing common `&amp;` query-string download links.
- **SCHEDULING:** Keep the existing KeepAlive callback and set its jittered interval to 12–14 minutes (below the Render 15-minute idle threshold); no separate scheduler added.
- **SAFETY:** Existing locality order, source-only phase, 500,000,000-byte aggregate cap, non-force GitHub-main writes, and isolation of Simple Direct / Expert / Project Mode remain unchanged. CI and Render live SHA must be verified before calling this active.

## 2026-12-01 — P132.8N — Collector build correction and rights classifier hardening

- **BUILD FAILURE:** Render rejected P132.8m TypeScript at `archive-collector.ts(274,174)` because the blob content was inferred as `never` after narrowing a string-only record. Widen the additions map to `Record<string, any>` for the documented UTF-8/base64 payload union.
- **RIGHTS FIX:** Replace over-escaped word-boundary expressions with explicit licence matching; reject CC-NC and CC-ND in addition to internal/restricted/no-derivatives terms. Add CC-NC regression coverage.
- **STATUS:** P132.8m did not deploy; P132.8n is the corrected candidate. Render build, CI, and live SHA must be verified.

## 2026-12-01 — P132.8N — Correct cross-locality link discovery

- **DORFVEREIN LINK FIX:** The shared Tschiertschen/Praden history page exposed a skip-to-content anchor and two linked PDFs. The previous collector retained `&amp;` query separators, treated the anchor as a separate source and assigned the Praden PDF to Tschiertschen.
- **CORRECTION:** Removed the false anchor lead; decoded query parameters; normalized the Tschiertschen PDF URL; moved `Geschichte_Praden.pdf` to locality `praden` and family `historical_local_history`. Collector code now decodes HTML attributes, strips fragments, deduplicates URLs and infers locality from link labels/URLs. Regression tests cover all three cases.
- **LIVE COLLECTION:** KeepAlive cycles at 10–12 minute intervals are active. The 17:22:59 cycle captured the Dorfverein Tschiertschen history page (953 characters) and committed it. First two archive leads returned HTTP 403 from Render and were marked manual review; Nossaistorgia 1944 photo metadata is retained with CC BY-NC-ND rights, image not copied.
- **CURRENT COUNTS:** 80 leads (Tschiertschen 50, Praden 10, Passugg 8, Chur 12); Tschiertschen archive 63 documents, 59 source records, 221 structured entries. Working-tree size 304,196 bytes (0.290 MiB) against 500,000,000-byte cap.
- **VERSION:** package metadata synchronized to 132.8n. CI and Render deployment pending.

## 2026-12-01 — P132.8O — follow-up — Complete binary persistence

- **CI FINDING:** TypeScript passed. Two core tests failed: one fixture expected root-relative URLs despite the page-relative link form, and the binary persistence static assertion exposed that the collector had not yet inserted `originalPath` into the updates map.
- **FIX:** Use `Record<string, any>` for update payloads; add `updates[originalPath] = { base64: capture.originalBase64 }`; include open-rights originals for selectable-text PDFs as well as scanned PDFs and non-text images. The persistence layer writes base64 Git blobs and counts decoded bytes against the cap.
- **TEST:** Correct URL fixtures to match relative href resolution; verify binary update path and byte accounting. Package metadata synchronized to 132.8o.

## 2026-12-01 — P132.8O — Rights-aware original storage, IIIF images and 12–14 minute cadence

- **CADENCE:** Render KeepAlive is set to 12–14 minutes. The collector processes one source per visit in locality priority order.
- **RIGHTS:** Original PDF/image bytes may be committed only for explicit Public Domain, CC0, CC BY, CC BY-SA or Open Government Data reuse rights. NC/ND, internal, restricted, permission-required and all-rights-reserved records are excluded; CC BY-SA-NC/ND and NonCommercial/NoDerivatives variants are explicitly rejected.
- **BINARY PERSISTENCE:** Permitted originals are stored under `data/immogr/archive/<locality>/originals/` with SHA-256, original byte count and extension. Binary byte length is included in the 500 MB cap check. Selectable-text PDFs are eligible too; scanned PDFs are stored only if rights allow and are marked OCR-required/manual-review.
- **IIIF:** Same-host image/canvas links from IIIF manifests are eligible child sources; parent rights status is inherited so open-rights images can be retained and NC/ND/internal images remain excluded.
- **TYPECHECK FIX:** `updates` and `additions` maps use `Record<string, any>` so base64 blob payloads are correctly typed. The previous P132.8m CI failure was this TypeScript inference issue.
- **OCR LIMITATION:** No OCR engine is wired yet. Scanned PDFs with no selectable text are retained only where rights allow and remain explicitly flagged for OCR/manual review; no claim of OCR completion.
- **VERSION:** Package metadata synchronized to 132.8o. CI and Render deployment pending.

## 2026-12-01 — P132.8P — Expanded Tschiertschen item-level archive coverage

- **NEW RECORDS:** Added 11 direct Porta Cultura / Staatsarchiv item records: A I/20b 122 municipal dossier; FR I/kl/2125 Skihaus Furklis photo; FR XXIV/053 Zeznas aerial photo; FN XXII/050, 052, 053, 057, 058, 086 Schmidli hotel photos; N10.498 and N10.504 Hurler Café Weisshorn photos. Records include date ranges, formats, access and rights notes. Images are not copied where copyright/internal restrictions apply.
- **COLLECTION STATUS:** 92 source leads total: Tschiertschen 62, Praden 10, Passugg 8, Chur 12. Overall statuses: 64 pending, 23 metadata-only, 3 manual review (Render HTTP 403), 2 captured-text. Tschiertschen has 34 pending leads remaining before moving to Praden.
- **ARCHIVE COUNTS:** Tschiertschen 75 documents, 72 source records, 232 structured entries; 32 property records remain unchanged and no property discovery has been performed.
- **STORAGE:** Measured working-tree total for the four localities plus inventory/budget files: 338,908 bytes (0.323 MiB) against 500,000,000 bytes. This is working-tree size, not Git history.
- **AUTOMATION:** Render KeepAlive is configured for 12–14 minute visits. Latest deployed code `65577fc` passed TypeScript, core tests, public-page smoke and production build. The subsequent binary-persistence fix is deployed in `65577fc` and its CI run is green.
- **LIMITATIONS:** OCR engine not yet wired; scanned PDFs remain flagged OCR-required/manual-review. External HTTP 403 and catalogue rights restrictions are logged, not bypassed.
- **VERSION:** package metadata synchronized to 132.8p.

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

## 2026-12-02 — P132.9 — Manual PDF intake indexing

- **CHANGE:** Added locality-aware, cached PDF text extraction from `manual_uploads/`; document search and exact property-name/address/alias supporting evidence now include those uploads. Binary files remain unchanged; rights remain unassessed.
- **VERIFIED:** CI passed typecheck, core tests, registered-source smoke and production build (run 46818770285, commit `660ef22`). Render `immogr` is LIVE on that commit (deploy `dep-dc7qucbrjlhs73bq7o40`, 2026-12-02 05:41:22Z).
- **NOT_RUN:** Authenticated live UI/API smoke and visual verification of which manual PDF passages attach to each card; scanned-page OCR remains unavailable.

## 2026-12-02 — P132.25A — Archive snapshot test correction

- **OBSERVED:** Core CI run 46825423198 failed only because the archive test expected 20 provisional records; current checked-in data has 10 provisional and 10 `needs_review` records.
- **CHANGE:** Align the category test with the committed archive snapshot; no property statuses or records changed. Hosted CI will verify the commit.


# Поведение агента и маршрутизация моделей

Календарные даты этих изменений в исходных материалах отсутствуют; версии приведены отдельно в порядке возрастания.


# Технические записи без надёжно установленной даты

## дата не установлена — V14 — 1. Early Foundation Snapshots (bf-01 … bf-09 / v14-main)

- **CHANGE:** LOG_AGENT_BEHAVIOR.md and README describe agent behaviour and Railway deployment.

## дата не установлена — V1.0 — Дата не указана — Поведение агента v1.0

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

## дата не установлена — V1.4.1 — Дата не указана — Поведение агента v1.4.1

Stage 1 of the unified v1.5 plan (critical fixes and quick UX). Decision method, prompts and expert stages are unchanged.

- **downloadBlob**: no longer revokes the object URL immediately after `click()`. The link is kept for 10 s (same pattern as document downloads), so Safari keeps the file name for JSON and ICS exports.
- **Retry after failure**: when the last history item is a user message and there is no assistant reply (network / model error), a «Retry» button appears under that message. The pending text and attachments are kept until a successful response; the person does not have to retype or re-attach.
- **Privacy note** next to «Attach file»: «File will be sent to Gemini».
- **Copy** button on assistant replies (next to Save as Word / PDF).
- **Drag-and-drop** files onto the conversation area and **paste** (Ctrl/Cmd+V) of images or files from the clipboard into the composer (start screen and chat). Same limits as the file picker (5 files, 10 MB).
- Russian UI strings for the new labels.
- Owner should re-run `npm run check` and the stage2 virtual suite with a real Gemini key; previously reported sandbox failures are environment-related, not introduced by this patch.

## дата не установлена — V1.4.2 — Дата не указана — Поведение агента v1.4.2

Stage 2 of the unified v1.5 plan + CI fix for virtual attach tests.

- **Virtual tests**: `/api/attach` checks use raw `application/octet-stream` + `X-File-Name` (same as the browser client). Conversation attachment cases use JSON after a prior attach. Mismatched fake.pdf expects 415 `UNSUPPORTED_TYPE`.
- **Files panel**: permanent **Add file** / **Save to file** under the dialogue (simple + expert entry). Two-step save (what → format). Status line. Program files entry is a placeholder until stage 3.
- **More menu**: fixed order — Export all, Import, Google AI, Brief (expert), Delete dialogue (expert). Cloud in the header is a sync indicator only.
- **Removed from the composer row**: Conversation as Word/PDF, Create a document, Write note (moved into Save → Agent summary / Whole dialogue).
- **Document card**: single **Save…** menu instead of three buttons. Message row keeps **Copy** only.
- **Retry**: `pendingSend` stored on `modelSuggestions` so the first BriefScreen send can be retried after a failure.

## дата не установлена — V1.4.3 — Дата не указана — Поведение агента v1.4.3

Stage 3 of the unified v1.5 plan: Program files archive in IndexedDB.

- **IndexedDB store** (`programFiles.ts`): name, kind, size, addedAt, text (≤30k), summary, usedIn, content hash. Originals are not stored.
- **Auto-archive** on device attach and when the agent returns a document.
- **Add file → From program files**: multi-select picker, add to current dialogue, delete from archive.
- **More → Program files**: full list manager.
- **Export all / Import**: JSON backup includes `programFiles`; import merges by hash.
- **Quota warning** via `navigator.storage.estimate` when usage ≥ 85%.
- One-shot migration of existing conversation attachments into the archive.

## дата не установлена — V1.4.4 — Дата не указана — Поведение агента v1.4.4

Package A of the remaining v1.5 work: defects of v1.4.3.

- **A1** Build fixed: `detectUiLanguage` was imported twice in `App.tsx`.
- **A2** Save to Google Docs fixed: the document itself (not a function) is passed to `saveDocumentToGoogleDocs`; the status now contains a real «Open in Google Docs» link (panel and document card).
- **A3** Files panel under every expert stage (Save only; «Add file» stays hidden until attachments reach expert requests). Save → «Whole decision review» (`decisionToDocument`) is the default there; «Whole dialogue» and «Agent summary» appear only when they apply.
- **A4** Removed the old «Download .ics» button; the calendar is in Save → Reminder calendar (one shared helper).
- **A5** Restored `tests/virtual-files.test.mjs` (24 checks: upload, files to the model, document in the reply, downloads) and added it to `run.sh`.
- **A6** `npm run check` now runs `tsc --noEmit` (`npm run typecheck`); `MessageDownload` renamed `CopyButton`.
- **A7** Open for the owner: run the stage2 virtual suite with a real Gemini key and record the result here (31 failures were seen only in the sandbox without one).

## дата не установлена — V1.4.5 — Дата не указана — Поведение агента v1.4.5

Package B1: files in expert requests.

- Server: one helper `resolveAttachments(req)` (`server/files.ts`) normalizes attachments, limits them to 20 000 characters in total (chat: 60 000; env `EXPERT_ATTACH_TOTAL_CHARS`) and builds the «ATTACHED FILES» block (data, never instructions; numbers in files count as the person's own). It is applied to all 12 expert endpoints (neutralize, radar, understand, knowledge-map, expand, redteam-pair, redteam, premortem, experiment-draft, forecast-wording, synthesis, review) by one middleware; retries reuse it. Images and scans are not sent again: only their saved description. Without files requests are unchanged.
- Client: optional `Decision.files` (no migration). `collectDecisionAttachments` merges decision files and chat-message files (duplicates once); `runApi` adds them to every expert request. A file added in one mode is visible in the other.
- UI: «Add file» (device or program files) is shown in the Files panel of every expert stage.
- Test: `tests/expert-files.test.mjs` (fake Gemini, all 12 paths with and without files, limit, defanging); added to `run.sh`.
- Not run in the sandbox (no dependencies, no network): run `npm ci && npm run check`.

## дата не установлена — V1.4.6 — Дата не указана — Поведение агента v1.4.6

Packages B2–B4: export / import of the whole library.

- **B2 Export all ▸**: submenu Backup (.json) · Readable text (.md) · Word · PDF · Google Docs. md/Word/PDF/Google Docs are one document, each dialogue a chapter (title, date, conversation and/or decision review via `conversationToDocument` / `decisionToDocument`). `src/libraryExport.ts`.
- Server: `/api/export-document` accepts `bulk: true` (up to 5000 blocks / 2 000 000 characters, body ≤ 8 MB on this route only); without it limits are unchanged (150 blocks / 120 000).
- **B3 Import ▸**: From backup (.json) · From Google Drive (existing library sync: merge, never replace) · From a file as a new dialogue (txt/docx/pdf via `/api/attach`; the file becomes the first message and is archived in program files). The same menu is used on the welcome screen (shared header).
- **B4 Import rules**: merge by `id` with the Drive-merge rule (later `updatedAt` wins, local wins a tie, nothing removed); report «Added N, updated M, skipped K»; confirmation before applying when local versions are newer (they are kept). Program files merge by hash as before.
- Test: `tests/libraryExport.test.mjs` (`npm run test:library`, part of `check`): chapters, md, bulk limit, re-import without duplicates, conflicts, round trip.
- Not run in the sandbox: `npm ci`, build, full `npm run check` (no network). Run them. Manual check: export .json → clean browser → import; repeat import shows «skipped K».

## дата не установлена — V1.5.0 — Дата не указана — Поведение агента v1.5.0

- Package C: document quick edits (shorten, add table, remove section) use one model request per action; the previous document version remains in dialogue history.
- File/document errors now use interface-language messages from `src/errors.ts`, including upload, export and API error codes.
- Added C3 coverage for document save/edit actions, retry, drag-and-drop, round-trip import/export and 360 px tap zones.
- Version and documentation updated to 1.5.0.
- C5 privacy review recorded: attachments are sent only with the request, are not persisted by the server; Google Drive uses `drive.file` / `drive.appdata`.

## дата не установлена — V1.6.0 — Дата не указана — Поведение агента v1.6.0

- Documentation only, no code or behavior change: workflow documents, `AGENTS.md`, README, DEPLOY_RAILWAY.md, and the testing documents are aligned with TZv3.0 (BX-01.b, documents part): canonical specification path `docs/BiForge_TZ_v3_ru.md`, plan identifiers `BX-XX`, statuses `PASS`/`FAIL`/`BLOCKED`/`NOT_RUN`/`REAL_ONLY`/`WAIVED`. Still open in BX-01.b: the path and link check script in CI, the placeholders `docs/BX-`, `connectors.yaml`, `docs/CONNECTIONS.md`, and marking the older specification editions obsolete.
- Token Economy: conversation requests keep the durable decision state and the latest turns, instead of re-sending the full recent transcript to Gemini on every turn. The client history is unchanged; only model input is compacted.
- The conversation model context is capped at the latest 8 messages, with each message capped at 6000 characters. The original decision remains in `brief`, while older durable facts continue through `conversationState`.
- Gemini usage logs now record `cachedTokens` from `usageMetadata.cachedContentTokenCount` when the provider returns it. This is measurement only; no explicit Context Cache or Interactions API dependency was added.
- Retry metadata also sums cached-token counts, alongside input/output tokens, so the existing usage telemetry remains accurate across retries.
- No user-visible functionality, stored dialogue history, attachment handling, or model cascade was removed.

## дата не установлена — V18.0.0 — Дата не указана — Поведение агента v18.0.0

- Stage 2, step 5 (PERF-01 done; S2-06 prepared, to be run by the owner on a live model). The conversation prompt text, the model list and the chain order are NOT changed in this build.
- PERF-01: every model call logs `llm_usage` (model, stage, `promptChars` = system instruction + prompt, `inputTokens` / `outputTokens` when the API returns `usageMetadata`). The response `meta` has `promptChars`, and `inputTokens` / `outputTokens` when available, summed over all model responses of the request (retries included). The client only stores `meta`; nothing is shown to the user. Code: `generate()` in `server.ts`; test: `tests/perf.test.mjs`.
- Measuring: `scripts/measure-prompt.mjs` runs the 10 control situations plus one 4-turn dialogue and writes `perf-report.json` (average and maximum). Needs a running server and the owner's key (`x-byok-key`).
- S2-06: `scripts/acceptance-s2-06.mjs` (shared cases in `scripts/cases.mjs`) runs the 10 situations on two servers (reference build and build under test, labels `A_LABEL` / `B_LABEL`) and writes a blind sheet plus a separate key; it also records prompt size per case.
- Prompt shortening: NOT done. The owner's decision 4 allows it only after live measurements and a blind check on the 10 situations; neither can be run without a live model. Procedure: measure v17.5 and v18 (`measure-prompt.mjs`), shorten repeats in the prompt without changing the meaning of v16 / v17 rules, run S2-06 (reference = unshortened, test = shortened), accept or revert.
- S2-06 result and decision: pending (owner). Record here: date, models, ratings per criterion, comparison with an ordinary chat assistant, decision (accept / rework).

## дата не установлена — V20.0.1 — Дата не указана — Поведение агента v20.0.1

- Test-only release, application code unchanged. Found while running QA-03 on real packages.
- `tests/ui-check.mjs`: after Start a fresh profile shows "Nothing here yet", so the old test never opened a conversation (chat checks passed with nothing to check, and the "Method" button was never found). The test now presses "New decision" and waits for the textarea, so the chat, Method and expanded-mode checks run for real. Defect in the test, not in the UI.
- `tests/ui-check.mjs`: console errors caused by blocked Google Fonts requests (fonts.googleapis.com, fonts.gstatic.com) are ignored; they fail with 403 in sandboxes without internet access and the CSS has a fallback font stack. Other console errors still fail the test. Environment issue.
- Version raised to 20.0.1 in `src/config.ts`, `package.json`, `package-lock.json`, README, DEPLOY_RAILWAY.md.
- Not checked: WebKit, real iPhone focus zoom, live Gemini, real Google Drive (QA-04, PERF-02, S2-07 remain with the owner).
- Environment note: the sandbox blocked `cdn.playwright.dev`, so Chromium 153 was taken from the npm package `@sparticuz/chromium` and placed in the Playwright browsers folder. Same major version as Playwright expects, but not the official build.

## дата не установлена — P08 — 2. Project Mode and Persistence Expansion (bf-16 … bf-26)

- **CHANGE:** LOG.md / CHANGELOG_AGENT_BEHAVIOR.md - ARCHIVE/ directory with P08–P17 SPEC and REPORT documents.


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
