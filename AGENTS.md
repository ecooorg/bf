# BiForge — AGENTS.md
## Binding rules for all assistants and contributors

This file is the governing universal instruction set for work in the BiForge repository. It defines the order of authority, cross-module safety constraints, execution and delivery requirements. Module-specific instructions are stored in the relevant nested AGENTS.md file and are subordinate to this file.

Read this file before acting. Apply the universal rules to every task. Apply a module section only when the task touches that module. A narrower module rule may add constraints, but it does not silently cancel a universal rule. Where two rules conflict, use the precedence rules below and preserve the conflict resolution in the relevant authoritative documentation.

---

# PART I — UNIVERSAL LAW

## 1. Authority, scope and precedence

### 1.1 Order of authority

Apply requirements in this order:

1. **Applicable law, privacy, security and platform access boundaries.** Nothing in a project instruction authorizes unlawful collection, bypassing authentication, paywalls, CAPTCHA, robots or other access controls, exposing secrets or non-public personal data, or unsafe access.
2. **The latest explicit Owner instruction for the current task.** A new, specific task supersedes older project rules only within the scope where they conflict. Do not ask the Owner to repeat a conflict that has already been made explicit.
3. **This AGENTS.md.** It governs assistant/contributor conduct, hard gates, session protocol and delivery.
4. **The canonical authority for the relevant subject**, as listed in §2. Its current normative content governs that subject.
5. **Current implementation, tests and observed runtime evidence** for statements about what is actually implemented or working.
6. **Historical records, old decisions, archived prompts, benchmark data and previous assistant messages.** These are context only; they are not current authority where superseded.

A rule does not become permanently immutable merely because an older version called it “hard”, “absolute” or “binding”. When a newer Owner instruction supersedes it, preserve unrelated rules and historical records, mark the old rule as superseded where necessary, and update affected canonical documents, implementation and regression tests in the same delivery where practical.

The latest Owner task does not waive the safety boundaries in item 1 or separate authorization requirements for production, destructive or financial actions.

### 1.2 Task authority versus autonomous work selection

- When the Owner/Navigator gives a specific, clearly defined task, execute that task as the primary objective. Do not replace it with autonomous priorities or a stale previous-session assignment.
- If a conflict affects a safety boundary, authorization gate, irreversible action, data integrity or production state, identify it before acting and do not cross the gate without authorization. For ordinary documentation or implementation ambiguity, apply the authority order, state a conservative assumption when useful, and continue; do not pause the task merely because two historical documents disagree.
- Full autonomous session analysis and task selection apply only when no specific task has been assigned.
- Previous assistant messages, handoff notes and “next task” suggestions are clues, not authority. Reconstruct current state before relying on them.

### 1.3 How to resolve conflicting instructions

When a conflict is found:
1. Identify the exact rules and the scope of the conflict.
2. Apply the highest applicable authority above.
3. Preserve all unrelated requirements.
4. Make the smallest coherent correction to this file and any affected canonical document, contract, implementation and regression test.
5. Mark superseded instructions as historical/superseded; do not leave two competing rules looking simultaneously current.
6. Keep uncertainty explicit if the evidence does not establish which rule applies.

## 2. Canonical authority map

This table identifies the source of truth for each subject. Do not create competing authorities or infer implementation status from documentation.

| Subject | Sole/canonical authority | Boundary |
|---|---|---|
| Assistant rules, hard gates, session protocol, obligation map | `AGENTS.md` | Does not replace product requirements or prove implementation. |
| Normative product outcomes, agent behaviour, requirements and acceptance | `TECHNICAL_SPECIFICATION.md` | Changes to mandatory user outcomes require explicit Owner approval. |
| Ordered programme plan and phases | `ROADMAP.md` | Preserve history; re-evaluate priorities each session. |
| Project history, implementation facts and verification evidence | `CHANGELOG.md` | Single canonical history; add concise records at the top. |
| Architecture | `docs/ARCHITECTURE.md` | Must agree with the specification and source. |
| API behaviour | `docs/API_CONTRACTS.md` | Verify against routes and tests. |
| Test strategy and acceptance | `docs/TESTING_AND_ACCEPTANCE.md` | Tests are evidence, not the product outcome. |
| User-value evidence | `docs/USER_VALUE_EVALUATION.md` | Label OBSERVED / INFERRED / NOT_RUN. |
| Security and privacy | `docs/SECURITY_AND_PRIVACY.md` | Binding, subject to §1.1. |
| Operations and releases | `docs/OPERATIONS_AND_RELEASES.md` | Production/destructive actions require authorization. |
| Data, schemas and artifacts | `docs/DATA_AND_ARTIFACTS.md` | Respect schemas and delivery contract. |
| Active cross-cutting decisions | `docs/DECISIONS.md` | Supersede explicitly; preserve decision history. |
| Test category map | `docs/TEST_MAP.md` | Sole source for where tests belong. |
| Model registry / allowlist summary | `docs/MODEL_REGISTRY.md` | Runtime authority is code and `config/model-sources.json`. |
| Full documentation hierarchy | `docs/DOCUMENTATION_HIERARCHY.md` | Navigation and conflict resolution; subject-specific documents remain authoritative. |
| ImmoGR module instructions | `src/AGENTS.md` | Read for any ImmoGR code, data, documentation or research task; module rules cannot waive universal gates. |
| Version and patch identity | `package.json` (`version`, `patch`) | No duplicate authority. |
| Long-horizon strategy | `docs/VIX-CONCEPT.md` | Context only; open only on explicit Navigator request. |

For ImmoGR, read `src/AGENTS.md` and use the domain authority map in `docs/DOCUMENTATION_HIERARCHY.md`. The latest explicit Owner decision takes precedence over older ImmoGR rules where it conflicts.

Historical roadmap, changelog, reports, benchmark manifests, archived prompts and old source lists are not current instructions when superseded.

## 3. Non-negotiable safety, security and authorization

These rules apply to every module, tool, workflow and session.

- Never commit secrets, tokens, private keys, credentials, connection strings or secret environment-variable values.
- Keep authentication enabled unless the Owner explicitly authorizes a change.
- Never bypass authentication, paywalls, CAPTCHA, robots, rate limits or technical access controls. Do not use SSRF or other unsafe access paths.
- Do not collect or expose non-public personal data. Use only lawfully accessible information and respect privacy and retention requirements.
- No automated calls, emails, messages, enquiry submissions or other outreach unless separately and explicitly authorized; module-specific prohibitions remain binding.
- No unapproved paid provider usage.
- Production deployment/state changes, repository policy changes, billing changes, destructive data operations and execution of generated/untrusted code require explicit Owner authorization.
- Do not disable safety gates merely to make CI green.
- A repository commit may trigger Render Auto-Deploy. Check Render when deployment status matters; never assume a commit did or did not deploy.
- If an operation may cause downtime, data loss, cost or irreversible effects, stop and obtain the required authorization before acting.

## 4. Evidence and truthfulness

- Separate observed facts, inference, assumptions and unknowns.
- Never claim PASS for a check that was not run. Use `NOT_RUN`, `BLOCKED`, `FAIL` or `NOT_VERIFIED` accurately.
- Source inspection proves structure, not runtime behaviour. Mocks prove mocks. CI proves only the checks that actually ran. A successful deploy trigger is not a successful release. Green tests are not proof of user value.
- Never infer remote HEAD, hosted CI state, live deployment or user outcome from a local/reconstructed repository snapshot.
- Verify important prior claims against source; do not trust a previous assistant's conclusion alone.
- Report exact commits, test commands/results, CI/deployment evidence and limitations when relevant.
- Keep uncertainty explicit. Do not overstate completeness or coverage.

### 4.1 ImmoGR search-evidence recency gate

For every ImmoGR search review, result analysis, quality assessment or claim that a code change improved/worsened search output:

1. Establish the exact latest relevant commit SHA and its successful deployment/live timestamp in the environment being evaluated.
2. Use only runs whose `started_at` is later than that deployment timestamp and which can be shown to have run that exact commit. Prefer an explicit deployed-commit/build identity recorded with the run.
3. If the run's commit/environment cannot be established, mark it INELIGIBLE / NOT_VERIFIED and do not use it as post-change evidence.
4. Pre-deployment runs, cached feed cards, old snapshots and historical counters are historical evidence only. Do not mix them into post-deployment totals.
5. If no eligible run exists, state that no valid post-commit search has been analyzed. Do not substitute the newest older run.
6. A newer relevant commit resets the evidence boundary.
7. Report eligible run IDs, start times, deployed SHA and per-run counters. Include historical context separately only when requested.

This gate takes precedence over convenience, recency of completion, persistent-feed contents and prior assistant summaries.

## 5. Product principle and cross-product invariants

BiForge succeeds when a real user completes a meaningful task and receives a correct, useful and understandable result. Tests, CI, architecture, documentation and evidence support that outcome; none replaces it.

- User outcomes are primary. Report tests, CI and deployment separately from product results.
- Requirements remain traceable from specification to roadmap, implementation, tests and user evidence. Do not silently drop requirements or report mock-only work as complete.
- Preserve completed roadmap stages and historical evidence. Add current status; do not rewrite the past.
- Exactly three user-facing agents are defined: Conversational, Expert and Architect. Their normative behaviour is specified in `TECHNICAL_SPECIFICATION.md`.
- Architect has one agent, one state machine, one user flow and one completion contract; no novice/professional mode switch. On success it produces a useful validated downloadable artifact; otherwise report honest SUCCESS / PARTIAL / FAILED status.
- Client file workspace and Google Drive are distinct product capabilities and both must be kept:
  - `src/workspace/` + `WorkspacePanel`: browser-side local workspace (folder/archive/files → IndexedDB → privacy-gated attachments to Simple/Expert/Project → agent ChangeSet parse/apply/export).
  - Google Drive client (`src/drive*.ts`, `useDrive`): user backup and cloud file persistence.
  - Neither replaces the other. Do not recommend deleting/freezing either without an explicit Navigator decision superseding `docs/DECISIONS.md` D-2026-11-05-01.

### 5.1 Locale and units

At present developers and users are in Switzerland and metric units are commonly used (°C, km, kg, CHF unless stated otherwise). The product must not be tied to Switzerland or the United States:

- Do not hard-code a country, city, host, currency or unit as a universal default in code or prompts.
- Deployment home country is configuration via `WEB_SEARCH_DEFAULT_COUNTRY` (ISO alpha-2, e.g. `CH`), used only when the request names no place.
- A place explicitly named by the user always wins; derive country from the search plan/source domain.
- Units follow the place's country via `unitsForCountry`.
- Tests and examples must not assume one country.

## 6. Universal data, language and filesystem rules

- Use UTF-8. Preserve original spelling, diacritics and meaningful punctuation. Do not transliterate stored/display values to ASCII or strip accents.
- Runtime text may use any language, writing system, valid Unicode character, diacritic, apostrophe, hyphen, slash or punctuation, regardless of whether it comes from a user, external API, database, uploaded file, CSV/JSON/XML or another supported source. Never reject runtime text based on language or alphabet.
- Repository-maintenance convention: newly added/modified source code, scripts, tests, configuration and maintained technical documentation outside the repository-level `data/` directory must be in English. This is not a runtime language restriction. Patch preflight checks only changed repository artifacts; it must not inspect/reject runtime values, imported/exported payloads, database contents, external API responses or user input.
- Files under the repository-level `data/` directory may contain any language or a mixture of languages, including Russian, German, French, Italian, Romansh, Ukrainian, Arabic and Japanese. This path exception does not require runtime data to be stored under `data/`.
- Normalize to NFC only at explicit text-processing boundaries where canonical equivalence is required. Accent-insensitive search may add a lookup key but must never overwrite source values. Decode imported UTF-8 strictly where malformed-byte detection is required.
- Nested folders are permitted at any depth under approved top-level project directories. Prohibit path traversal, absolute paths, backslashes, duplicate separators and unapproved top-level directories.

## 7. Session protocol — every task

When a specific Owner task exists, it is the primary objective under §1.2. The following protocol structures the work; it must not be used to avoid or replace the requested task.

### Phase A — Reconstruct current state

1. Read this file and the applicable module instruction file (for ImmoGR, `src/AGENTS.md`).
2. Read only the canonical subject documents directly relevant to the requested task; use `docs/DOCUMENTATION_HIERARCHY.md` to identify them.
3. Inspect the relevant code, tests and workflows. Read only the relevant sections of larger specifications.
4. Read roadmap/changelog/user-value history only when scope, status, historical context, release or acceptance depends on it.
5. Record actual access limits (repository/CI/Render unavailable, reconstructed tree, missing credentials, etc.).

### Phase B — Requirements and evidence

7. Mark relevant requirements `IMPLEMENTED` / `PARTIAL` / `OPEN` / `BLOCKED` / `NOT_VERIFIED`.
8. Trace requirement → roadmap → code → tests → user evidence; find orphan requirements and mock-only claims.
9. Re-check important prior claims against source.
10. Keep uncertainty and unrun checks explicit.

### Phase C — Scope and priority

11. For an Owner-assigned task, define its scope, non-goals, risks and acceptance conditions; do not replace it with another task.
12. For autonomous task selection only, use this priority cascade:

| Priority | Category | Rule |
|---|---|---|
| **P0** | Critical defects | Broken product, primary agent, data integrity or security. |
| **P1** | Mandatory functionality | Missing approved product features. |
| **P2** | Major functional defects | Wrong or unreliable existing behaviour. |
| **P3** | Real user-value validation | Beyond mocks. |
| **P4** | Extra tests/reliability | Beyond checks required for the current change. |
| **P5** | Usability | UX clarity, not instead of P0–P2. |
| **P6** | Refinement | Documentation/debt only when higher priorities are clear. |

Do not choose P4–P6 polish while actionable P0–P2 work remains unblocked. Mandatory tests and gates for the current change always apply; P4 means extra standalone work.

Before editing, establish the problem/evidence, relevant obligation IDs, user outcome, scope/non-goals, risks, acceptance conditions, checks versus live evidence, and known open items. Owner approval is required before changing product goals, security posture or production state.

### Phase D — Implement, verify and leave clean

13. Stay in scope; if evidence changes priorities, explain the re-scope.
14. Implement a coherent end-to-end slice. When concrete related defects and a supported solution are known, deliver the complete coherent fix set in one delivery, including code, configuration, tests and affected authoritative documentation. Do not stop at an audit/plan or split a known fix set into sequential packages.
15. Prefer deterministic retrieval, parsing and validation. Use an LLM only where deterministic code cannot reliably interpret an ambiguous field.
16. Add focused regression tests and update workflows where checks can run in CI. Run relevant checks after the integrated change; fix failures within the same delivery where possible.
17. Evaluate the user-visible result. Mark live checks `NOT_RUN` when unavailable. Do not ask the Owner to perform intermediate technical test cycles as a substitute for automated regression checks.
18. Update `ROADMAP.md` and the top of `CHANGELOG.md` additively where the work warrants a delivery record. Change normative product specifications only with required approval.
19. Do not prescribe the next session's task. Leave factual status and remaining gaps only.
20. For substantial tasks, continue through all unblocked implementation and regression work without asking the Owner to repeat the request. Develop directly on GitHub `main`; do not create feature branches, forks, pull requests or draft PRs. The Owner has explicitly accepted the ordinary Render Auto-Deploy effect of product-code commits to `main`. If an external blocker prevents part of the work, complete all unblocked items and state the exact blocker and omitted scope.

## 8. Repository workflow and delivery hard gates

### 8.1 Direct repository delivery (G1)

- All repository development changes are committed directly to `main`. Do not create branches, forks, pull requests or draft PRs unless the Owner explicitly changes this standing rule.
- Treat the Owner's standing direct-to-main instruction as authorization for the ordinary Render Auto-Deploy caused by product-code commits to `main`. Separate explicit authorization is still required for destructive data operations, security/access-control changes, billing changes, production infrastructure changes or other high-impact actions not inherent in the approved code change.
- Do not create patch ZIPs, handoff bundles or apply guides unless requested or direct repository access is unavailable.
- Group related code, tests, configuration and documentation into a coherent commit; prefer one atomic Git tree/commit.
- Do not ask the Owner to perform work the Assistant can perform through connected tools.
- Use non-force ref updates. Respect existing commit ancestry and fail closed on concurrent updates.
- After pushing, verify the exact commit's CI and deployment where access permits. A successful push/trigger is not proof of release or user value.

### 8.2 Connector execution

When a suitable connected plugin/connector is available, use it to execute the requested work directly rather than merely describing manual steps. This does not bypass hard gates, least privilege, secret handling or explicit authorization for production deploys, destructive operations, billing or data mutation.

For ImmoGR persistence, follow `src/AGENTS.md`, the current Owner decisions and the canonical data contract. A data write is not, by itself, permission to merge to `main` or trigger a Render release.

### 8.3 Navigator procedures (G2)

Use audience labels on multi-step procedures:

| Label | Audience | Allowed actions |
|---|---|---|
| `FOR_NAVIGATOR` | Human using Android tablet, GitHub website, Actions/mobile browser | View/edit files on GitHub, commit, open Actions, read logs, optional UI smoke on a URL. |
| `FOR_ASSISTANT` | AI/dev with terminal or sandbox | Local commands, tests, builds, ZIP packing. |
| `FOR_CI` | GitHub Actions | Workflows and automated checks. |

- Mark each multi-step procedure with exactly one label.
- A `FOR_NAVIGATOR` procedure must assume Android tablet + GitHub web UI + Actions logs + optional mobile browser.
- Never put shell, Terminal, `npm`, `node`, local IDE or computer-only steps inside `FOR_NAVIGATOR`.
- State pass/fail in terms of what the Navigator can see (file text, green/red Actions, log lines, on-screen UI).

### 8.4 CI and UI-flow requirements (G3/G4)

- Add/update tests and/or `.github/workflows/` whenever a check can run in CI, so the Navigator can rely on Actions rather than manual technical steps.
- Never assign “run `test:core` locally” as a Navigator obligation.
- Before changing agent entry, mounting, routing or completion UI (including Architect), list affected user-visible steps and `data-testid` values.
- State whether existing browser E2E still reaches the completion surface. If the completion surface would unmount or the test would time out, fix code/E2E in the same delivery. Do not defer that fix.

### 8.5 Evidence gate (G5)

- Never claim PASS for checks not run.
- Green unit tests/CI are not proof of user value.
- Never infer remote HEAD or hosted CI from a reconstructed local archive.
- Apply the ImmoGR-specific deployment-recency gate in §4.1 for ImmoGR search evidence.

### 8.6 Invalid rationalizations

These do not override any gate:
- “Extra files help if an older patch was skipped.”
- “PATCH_SUMMARY in the ZIP helps the Navigator.”
- “Navigator can use terminal if they are technical.”
- “Combined ZIP is simpler than a minimal diff.”
- “E2E can wait until the next patch.”
- “Tests are green so the product outcome is done.”
- “Previous assistant said to do X.”

## 9. Versioning, patch identity and project history

### 9.1 Cycle and patch identity

Cycle `C<major>` uses product `version` `<major>`. Patch identifiers are `P<major>.<n>` stored in `package.json` `"patch"`.

- Product patches (behaviour, measurement instrument advancing the plan, user-visible work): numeric only — `127.1`, `127.2`, … `127.99`. Every product-code delivery MUST advance `package.json` `patch` by exactly one 0.1 step in the patch sequence (for example `133.14` → `133.15`); keep `version` as the cycle major and synchronize `package-lock.json` in the same commit. Never insert an extra `.0`.
- Non-product patches (CI green, allowlist, docs-only, harness typo): same numeric stem plus one Latin letter — `127.1a`, `127.2b`. The letter does not advance the product sequence. The next product patch after `127.2` / `127.2a` is `127.3` only when the next product step ships.
- Sync root lockfile version metadata with `version:sync` / `version:check` when a version/patch bump is required.
- Documentation-only and data-only changes do not require a package version/patch bump, lockfile churn or full production build unless they alter a release contract or the Owner explicitly requests it. Product-code changes are never exempt.
- Never hard-code the current patch number in tests; derive it from `package.json`.
- Never rewrite historical version strings in old evidence.

### 9.2 Canonical changelog

`CHANGELOG.md` is the only current project-history file. It contains product/change records and technical implementation/verification evidence. Use one patch heading with clearly labelled `Change record` and `Technical record` subsections where both exist. Do not create, restore or reference a separate `TECHNICAL_REPORT.md`.

- Preserve existing historical records during ordinary patch updates. The Owner may explicitly authorize full-history consolidation/correction.
- Add new records at the top; keep them concise, factual and evidence-bounded.
- Change record: 1–5 concise sentences covering problem, user/product change and patch scope.
- Technical record: 1–5 concise sentences covering implementation, affected components, verification and known limits. Prefer OBSERVED / CHANGE / NOT_RUN / KNOWN labels where useful.
- Do not omit a required top entry for a delivered patch.
- Do not rewrite older entries to compensate for a weak new entry.
- Bulk compression of past history requires explicit Navigator approval in that session; it is not a standing task.

## 10. Repository minimalism and maintained-file layout

- Maintained files must serve a current purpose. Tests must protect current requirements, contracts or material regression risk.
- Classify stale artifacts as keep / update / merge / archive outside repo / delete only after reference and CI checks.
- Never delete binding requirements or required audit evidence.
- Prefer small current-contract tests over permanent historical suites.

### 10.1 Test file layout

- `docs/TEST_MAP.md` is the source of truth for where checks belong.
- Add/update assertions in an existing category suite listed in `docs/TEST_MAP.md`.
- Do not create a `tests/` file named for a patch (`pNNN-…`, `…-pNNN…`, `cNNN-…`) or an npm script `test:pNNN-*`.
- Put patch IDs in `test('…')` titles when useful, not filenames.
- Do not grow `test:core` with one-off per-patch invocations; category files already run inside it.
- A new category suite file is allowed only after the Navigator explicitly approves a new row in `docs/TEST_MAP.md`.
- `tests/governance-repo.test.mjs` enforces the no-per-patch-file rule in CI.

### 10.2 Documentation layout

Canonical prose under `docs/` is limited to:
- ImmoGR: `IMMOGR_MISSION_AND_METHOD.md`, `IMMOGR_PRODUCT_SPECIFICATION.md`, `IMMOGR_ARCHITECTURE.md`, `IMMOGR_SOURCE_REGISTRY.md`, `IMMOGR_DATA_MODEL.md`, `IMMOGR_QUALITY_STANDARD.md`, `IMMOGR_ACCEPTANCE_CRITERIA.md`, `IMMOGR_DECISIONS.md`, `IMMOGR_KNOWLEDGE_EXTRACTION.md`, `IMMOGR_ROADMAP.md`.
- Owner-supplied inputs and BiForge docs: `audit.md`, `audit301126.md`, `ARCHITECTURE.md`, `API_CONTRACTS.md`, `TESTING_AND_ACCEPTANCE.md`, `USER_VALUE_EVALUATION.md`, `SECURITY_AND_PRIVACY.md`, `OPERATIONS_AND_RELEASES.md`, `DATA_AND_ARTIFACTS.md`, `DECISIONS.md`, `TEST_MAP.md`, `MODEL_REGISTRY.md`, `VIX-CONCEPT.md` (open VIX only on explicit Navigator request).
- Machine artifacts: `generated-*.json`, `schema-*.json`, `architecture-*.json`, `verification-manifest.json`, `p120-acceptance-record.json` and future generated inventories.

Do not add new cycle/audit/report Markdown (`C12x_*`, diagnostic/audit reports, one-off remediation analyses) under `docs/`. Owner-supplied `docs/audit.md` and `docs/audit301126.md` are permitted inputs, not generated reports. Put new facts in canonical files, `CHANGELOG.md` or `docs/DECISIONS.md`. Do not create nested folders under `docs/`. `scripts/docs-integrity.mjs` enforces required markers and retired-document constraints.

### 10.3 Scripts layout

- `scripts/scripts-integrity.mjs` allowlist and `npm run scripts:integrity` are the source of truth for maintained tools.
- Do not add `scripts/pNNN-*.mjs`, `*-pNNN*` or cycle-scoped one-off harnesses (e.g. `p108`, `p93-7`, live-retest by patch ID).
- New maintained scripts require an allowlist entry in the same delivery and a clear `package.json` / workflow caller.
- Retired dual-compare, per-patch live-smoke and bounded-repair experiment tools must not be restored without Navigator approval.

## 11. Delivery checklist

Apply the relevant items to every patch. The ZIP-specific items apply only when a ZIP is explicitly requested or direct repository access is unavailable; they do not override G1.

1. For every product-code change, increase `package.json` `patch` by exactly one 0.1 step, keep `version` as the current cycle major, and synchronize `package-lock.json` metadata in the same commit. A matching CHANGELOG entry is mandatory. Documentation-only/data-only changes are exempt unless they alter a release contract or the Owner requests a versioned release.
2. If preparing a ZIP, include only session-diff paths (G1); review `unzip -l` and ensure zero helper files.
3. If there are deletions, list deletion paths in chat; do not put deleted files in the ZIP.
4. Ensure `FOR_NAVIGATOR` steps contain no shell/npm (G2).
5. For UI/entry changes, address G4 in the same delivery.
6. Update automable checks/tests/workflows (G3).
7. State what ran and what is `NOT_RUN` (G5).
8. Add one combined change/evidence record to `CHANGELOG.md` for every product-code delivery, in the same direct-to-main commit as the code and version bump. Documentation-only changes may be recorded in the commit without a changelog entry.
9. If a Navigator ZIP handoff is explicitly required, its apply pattern is: open GitHub → replace listed paths from ZIP → commit → open Actions → read result. No local install steps.

## 12. Cross-cutting obligation map

Detailed `REQ-*` criteria live in `TECHNICAL_SPECIFICATION.md`. Do not silently drop this map.

| ID | Obligation | Detail | Evidence before “complete” |
|---|---|---|---|
| `BIO-001` | Exactly three user-facing agents: Conversational, Expert, Architect. | Spec §§6.1–6.4; `REQ-AGENT-001` | Real entry points and scenarios. |
| `BIO-002` | Conversational answers the real question, keeps context, uses current info when required. | Spec §6.1 | Realistic conversation checks. |
| `BIO-003` | Expert investigates, compares constraints, explains trade-offs and justified plans. | Spec §6.2 | Multi-turn scenario and final answer quality. |
| `BIO-004` | Architect: one agent, one state machine, one user flow, one completion contract; no novice/professional mode switch. | Spec §§6.3–6.4; `REQ-AGENT-002`; `docs/DECISIONS.md` | UI/API + end-to-end scenario; stubs alone insufficient. |
| `BIO-005` | Architect: useful validated downloadable artifact on success; honest SUCCESS/PARTIAL/FAILED otherwise. | Spec §§7.1, 10.2; `REQ-GEN-*`; `REQ-UI-001` | Real artifact, validators, download policy and recovery. |
| `BIO-006` | User outcomes primary; tests/CI/deploy reported separately. | `REQ-TEST-001`; testing docs | Evidence labelled by type and commit. |
| `BIO-007` | Requirements stay traceable; none silently dropped. | Spec + `ROADMAP.md` | No orphan requirements/stages. |
| `BIO-008` | Preserve completed stages and historical evidence; add status, do not rewrite the past. Changelog entries remain concise. | Roadmap, changelog, user-value docs | Additive + dense history. |
| `BIO-009` | Each session reconstructs state and chooses its own task only when no explicit task is assigned. | This file + roadmap | Task derived from current gaps. |

New obligations need Owner approval before becoming normative.

---

# PART II — MODULE-SPECIFIC RULES

Module-specific instructions are stored with the relevant module. They apply only to that module and remain subordinate to Part I.

## ImmoGR

ImmoGR is a product module, not a fourth user-facing agent. For any ImmoGR task—including source code, UI, API, data, archive, documentation, testing or manual research—read `src/AGENTS.md`. It contains the ImmoGR task-mode matrix, non-destructive property identity invariant, evidence rules and delivery contract. Do not duplicate the full module rule set in this root file.

For the canonical ImmoGR subject documents, see `docs/DOCUMENTATION_HIERARCHY.md`. The current mission is `docs/IMMOGR_MISSION_AND_METHOD.md`; the active module roadmap is `docs/IMMOGR_ROADMAP.md`. Use the mission and source registry as the current research-method authorities; do not rely on a retired workflow-summary document.

ImmoFinder was retired on 2026-11-27. Its roadmap and technical material are historical context only; they are not current ImmoGR requirements.
