# BiForge — AGENTS.md
## Binding rules for all assistants and contributors

This file is the governing instruction set for work in the BiForge repository. It defines the order of authority, universal constraints, execution and delivery requirements, and module-specific rules.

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
- Before execution, state in writing (maximum five lines) if the requested task conflicts with a universal hard gate, applicable current product requirements or measured data; propose a safe alternative. If the Owner repeats the instruction, follow it unless it crosses a boundary that cannot be waived.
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
| Version and patch identity | `package.json` (`version`, `patch`) | No duplicate authority. |
| Long-horizon strategy | `docs/VIX-CONCEPT.md` | Context only; open only on explicit Navigator request. |

For ImmoGR, the module-specific authority map is in Part III, §13. Its latest Owner decisions take precedence over older ImmoGR documents where they conflict.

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

1. Read this file, including the applicable module section.
2. Read the current normative top/control section of `TECHNICAL_SPECIFICATION.md`.
3. Read the control section of `ROADMAP.md` and the relevant phases; preserve history.
4. Read the latest `CHANGELOG.md` entries and relevant user-value notes.
5. Inspect the code, tests and workflows for the requested area.
6. Record actual access limits (repository/CI/Render unavailable, reconstructed tree, missing credentials, etc.).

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
20. For substantial tasks, continue through implementation, regression fixes, push, CI verification and deployment verification without asking the Owner to repeat the request. If an external blocker prevents part of the work, complete all unblocked items and state the exact blocker and omitted scope.

## 8. Repository workflow and delivery hard gates

### 8.1 Direct repository delivery (G1)

- When repository write access is available and the Owner requests implementation, edit the requested branch directly. If the Owner specifies `main`, use `main`.
- Do not create branches, forks, pull requests, draft PRs, patch ZIPs, handoff bundles or apply guides unless requested or direct repository access is unavailable.
- Group related code, tests, configuration and documentation into a coherent commit; prefer one atomic Git tree/commit.
- Do not ask the Owner to perform work the Assistant can perform through connected tools.
- Use non-force ref updates. Respect existing commit ancestry and fail closed on concurrent updates.
- After pushing, verify the exact commit's CI and deployment where access permits. A successful push/trigger is not proof of release or user value.

### 8.2 Connector execution

When a suitable connected plugin/connector is available, use it to execute the requested work directly rather than merely describing manual steps. This does not bypass hard gates, least privilege, secret handling or explicit authorization for production deploys, destructive operations, billing or data mutation.

For ImmoGR persistence, the specific GitHub-main-only requirements in Part III apply.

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

- Product patches (behaviour, measurement instrument advancing the plan, user-visible work): numeric only — `127.1`, `127.2`, … `127.99`. Never insert an extra `.0`.
- Non-product patches (CI green, allowlist, docs-only, harness typo): same numeric stem plus one Latin letter — `127.1a`, `127.2b`. The letter does not advance the product sequence. The next product patch after `127.2` / `127.2a` is `127.3` only when the next product step ships.
- Sync root lockfile version metadata with `version:sync` / `version:check`.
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

1. Update `package.json` `version` / `patch` for a new patch and keep root lock metadata consistent.
2. If preparing a ZIP, include only session-diff paths (G1); review `unzip -l` and ensure zero helper files.
3. If there are deletions, list deletion paths in chat; do not put deleted files in the ZIP.
4. Ensure `FOR_NAVIGATOR` steps contain no shell/npm (G2).
5. For UI/entry changes, address G4 in the same delivery.
6. Update automable checks/tests/workflows (G3).
7. State what ran and what is `NOT_RUN` (G5).
8. Add one combined change/evidence record to `CHANGELOG.md` for the patch.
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

The rules below apply only to the named module. All rules in Part I continue to apply.

# PART III — IMMOGR

## 13. ImmoGR scope and authority

### 13.1 Binding mission

ImmoGR's product outcome is a **Potential Landlord Register**: one record per independent residential unit with rental history, rental episodes, owner/role evidence, public direct contacts, source evidence, bounded current marketing status and an outreach-priority hypothesis.

- Scope includes every home that has ever been rented, short- or long-term, historical or existing. Homes advertised today are included and flagged.
- Search properties rented in the requested period, especially tourist/holiday/seasonal units. For Tschiertschen the working period is 2006–2026 unless the Owner changes it; elsewhere default to the most recent 20 years.
- Historical accommodation brochures/directories, tourist-office archives, municipal documents, old public PDFs, local classifieds, Wayback snapshots and individual owner websites are first-class/high-priority sources. Enumerate every relevant issue/page/entry.
- Current portals, aggregators, booking platforms, agencies and property managers are supporting sources only. They are not the target universe and are not owners by default.
- A current listing is not required. Historical-only properties remain valuable. No price, monthly-rent, room-count, capacity, availability, current-page or known-owner/contact gate is permitted.
- Distinguish Property, RentalOffer, SourceRecord, Person/Organisation, PropertyRole, ContactPoint, Evidence and ProspectAssessment. Separate apartments in one building remain separate properties.
- Distinguish owner/landlord from host, manager, agency, platform and tourism-office contact. Never misattribute a host as legal owner.
- Tschiertschen is the calibration locality only. Never build locality-specific logic around it.

### 13.2 Canonical ImmoGR documentation authority

| Area | Authority |
|---|---|
| Mission and binding research method | `docs/IMMOGR_MISSION_AND_METHOD.md` |
| Product outcome | `docs/IMMOGR_PRODUCT_SPECIFICATION.md` |
| Acceptance | `docs/IMMOGR_ACCEPTANCE_CRITERIA.md` |
| Architecture / implementation gap | `docs/IMMOGR_ARCHITECTURE.md` |
| Conceptual data model | `docs/IMMOGR_DATA_MODEL.md` |
| Evidence and quality | `docs/IMMOGR_QUALITY_STANDARD.md` |
| Source strategy and coverage | `docs/IMMOGR_SOURCE_REGISTRY.md` |
| Research workflow summary | `docs/IMMOGR_SOURCE_FIRST.md` |
| Owner decisions | `docs/IMMOGR_DECISIONS.md` (latest directive wins; conflicting old decisions are historical) |
| Programme priorities | `docs/IMMOGR_ROADMAP.md` |
| Compatibility methodology pointer | `data/immogr_universal_search_methodology.md` |

Before any ImmoGR task, read this file and `docs/IMMOGR_MISSION_AND_METHOD.md`. Read its section 0 first: it explains the mission in plain language and lists recurring mistakes (portal/agency analysis, URL counting and junk queues). Do not infer current product purpose from old code, archived reports, source registries or benchmark manifests.

Historical property lists and benchmark manifests are never property-discovery inputs. Files in `data/archive/` are audit/reference material only, not current instructions. `data/archive/tschiertschen_rentals.md` may be read only for the output-card layout described in mission §8a.

### 13.3 ImmoGR task modes — keep strictly separate

**Property discovery**
- Begin from the selected locality and research period, not from a portal list or pre-existing property list.
- Discover local historical source families and direct-owner sources independently.
- Do not use pre-existing property lists or benchmark manifests as discovery seeds.
- Keep sources, candidates and properties as separate queues. Admit a URL to the queue only after a locality/property signal; do not crawl external sites onward.
- Process every entry in each relevant historical brochure/catalogue/PDF and maintain page/entry coverage.
- Resolve one record per independent residential unit; attach rental episodes separately.
- Retain historical-only candidates and unknown facts. Do not apply retired monthly-rent, room-count, current-listing, availability or two-surface filters.
- Report property cards first; distinguish property, offer, owner, contact, intermediary, exclusion and pending-source metrics. Results are properties, not URLs, pages or card counts.
- The current product is not the former Surface A / Surface B split. Former five-fact CHF/month and room-count admission rules are retired.
- An earlier source-first crawler or endpoint does not prove this research method is implemented. Inspect code and state implementation status honestly.

**Owner-authorized manual contact enrichment**
- This is a separate workflow from property discovery. The canonical registry may be used as a target inventory, and each card's names/aliases/addresses/listing references may be used only to discover public contacts linked to that existing property.
- It does not authorize new property admission, identity merging or validation of property discovery.
- Search lawful public rental portals, listing aggregators, official property/agency/manager websites, local tourism directories, public business directories, official contact/imprint pages and other relevant public sources. Inspect actual pages, not only snippets.
- Do not narrow the research to legal owners. Capture all publicly evidenced current/historical rental decision-makers and participants: owners, former owners, landlords, lessors, hosts, co-hosts, property managers/staff, agencies, brokers, letting agents, booking intermediaries, authorised representatives and other responsible people/organisations.
- Do not infer ownership or decision-making authority. Do not attach unrelated footer, neighbour or generic locality contacts.
- No calls, emails, messages, forms, automated outreach, private-data collection, access-control bypass or unapproved paid search usage.

### 13.4 ImmoGR archive/button and collection architecture

- The ImmoGR button searches only the checked-in GitHub archive under `data/immogr/archive/<locality-id>/`. It must not invoke Serper, Gemini grounding, DuckDuckGo, the BiForge shared search carousel or any external search engine/provider.
- No remote-search fallback is allowed when an archive is empty/incomplete. Empty means not yet archived, not that no sources or properties exist.
- The button performs deterministic local repository search only. Collection is a separate, resumable workflow.
- Each locality archive has a manifest/coverage ledger, validated source registry, document/page records, extracted text or references, property records, rental episodes, owner/host/manager roles, public contacts and exact evidence provenance.
- GitHub `main` is the source of truth. Large originals may be represented by stable source/archive URLs and SHA-256 checksums; do not turn Git into an unbounded binary store.
- The retired `saved-cards.json` register must not be read, written or restored. Failed runs, benchmark manifests and legacy source seeds are not card sources.
- Simple Direct, Expert and Project Mode behaviour must remain unchanged. Reuse shared BiForge infrastructure only without changing those modes.
- Selecting a locality immediately displays its saved cards. Pressing **New search** synchronously invokes locality-scoped extraction over already captured archive documents for that locality, persists new/updated records to GitHub `main`, then refreshes visible cards. It must not discover new external sources.
- Repeated presses skip unchanged documents using parser-version + extracted-text SHA-256 and add only newly discovered properties/evidence, merging only as permitted by the current identity-preservation invariant in §13.5.
- No startup read triggers source discovery or property extraction. On startup, show one combined read-only view of the canonical registry across all 45 target localities, including Chur; label each card with locality. The locality selector filters to one locality.
- Four pilot localities remain calibration archives; 41 additional target localities are enabled in `locality-index.json`.
- External general search engines and provider-grounding calls remain disabled for the archive collector and button. Manual Owner-authorized external contact research is a separate workflow.
- The separate collector uses registered official locality portals, the Swiss newspaper archive, E-Periodica, SwissCollections, Internet Archive, OpenAlex and direct public archival indexes such as Wayback CDX.
- Scheduled archive collection runs every 5 minutes in sequential batches of five localities. Before each batch, `scripts/immogr-contact-audit.mjs` scans all 45 locality archives and writes a source-to-card contact omission report plus counts of cards still lacking captured contact data to the GitHub Actions step summary.
- Public rental portal landing pages expand per-property detail links immediately, even while unrelated locality leads remain pending. Detail links stay on the same HTTPS host and require locality-relevant archive hints. The audit flags only explicit phone/email/contact-address/name signals in matching archived source context; it must not invent details or treat unrelated footer contacts as property contacts.
- Localities with zero canonical residential cards are prioritized first. A durable discovery cursor rotates through the 45-locality set; nine successful batches cover all 45 in approximately 45 minutes under normal conditions.
- For each selected locality, registered archival/catalogue providers are probed and up to one pending source is captured before moving to the next locality, within a 240-second budget. Scheduled property extraction is a separate 10-minute workflow.
- Both scheduled workflows persist to GitHub `main` using the built-in repository token. Render KeepAlive is liveness-only by default, not the scheduler. Manual button requests bypass scheduled cursors and process exactly the selected locality. Wayback CDX is cooled down for 24 hours per locality.
- `.github/workflows/immogr-self-test.yml` runs focused archive parser/processor regression tests and a production build on relevant changes, daily or manual dispatch. It is read-only against production archives and does not call external search providers. Parser changes must bump `PROPERTY_EXTRACTION_PARSER_VERSION` so prior zero-candidate checkpoints are reconsidered once.

### 13.5 Canonical registry, identity and absolute no-delete invariant

**Current highest-priority identity rule (Owner instruction, 2026-12-05):**

- No automated collector, parser, processor, canonicalizer, deduplicator, migration, export, scheduled workflow or UI projection may delete, suppress, hide, omit or merge away a saved card or plausible residential lead.
- The canonical registry is append-only with respect to card identity. Every existing `propertyId` must remain represented after every successful write.
- Distinct property IDs remain distinct cards even if address, URL, room count, area, title or building appears similar. Only additive evidence/contact/field enrichment for the exact same `propertyId` is allowed. Preserve every prior value, contact, role, rental episode, alias and evidence item.
- Admission filters such as `isValidCurrentTourismPropertyRecord`, `isResidentialUnit`, `isAggregateCatalogueRecord`, `isBuildingLevelCandidate`, source-quality checks and identity heuristics may add review flags/status only. They must never remove an existing card or newly extracted plausible lead from the canonical registry or rendered inventory.
- Source-document cleanup may remove a source document from the processing queue only if it cannot remove or mutate any property card or provenance. Source-level exclusion is not authority to delete cards.
- Every registry write compares pre-write and post-write `propertyId` sets and fails closed if any pre-existing ID is absent. CI must test preservation for incomplete, ambiguous, aggregate-looking, building-level, non-residential-flagged and same-address/different-ID records.
- Every archive `properties.jsonl` write must union the worker proposal with the latest remote file snapshot before commit, even when Git reports no ref conflict. A stale worker must never overwrite a newer locality archive; retry/conflict handling alone is insufficient.
- `data/immogr/registry/excluded-properties.jsonl` is audit metadata only. Its presence must never prevent the same card from appearing in `properties.jsonl` and the compact HTML.
- Preserve uncertain and overlapping records separately and annotate uncertainty. Missing identity information is a research task, not an exclusion reason. All 525 cards identified by the 2026-12-04 Owner directive were research obligations; do not treat that historical count as a permanent current count if the registry has since changed.

**Conflict resolution / superseded identity rules:**

Earlier directives allowed merging on exact locality + normalized full address + room count + dwelling area, or deduplication by true listing-detail URL, GWR dwelling EWID, or address + explicit unit identifier and compatible characteristics. Those rules are superseded wherever they would merge, remove or collapse distinct `propertyId` records. Do not apply them to canonical identity. They may be used only as non-destructive candidate signals/review annotations; never merge distinct IDs or hide a card. This explicit 2026-12-05 no-delete invariant wins over all earlier ImmoGR merge/deduplication wording.

**Canonical source and derived views:**

- `data/immogr/registry/properties.jsonl` is the only source of property cards and the sole write target for canonical property enrichment. The application screen, saved-card API and compact HTML must derive exclusively from this full registry.
- Per-locality `data/immogr/archive/<locality-id>/` files are ingestion staging and source-document provenance only; never use them as fallback card sources.
- `data/immogr-properties-compact.html` is the only derived card file permitted. Do not generate/retain a Markdown card export, second/full HTML card export or legacy saved-card JSON file.
- `data/immogr/recovery/PROPERTY_CARDS_ARCHIVE_401.original.md` is immutable audit-only provenance. Its one-time migration is complete; do not read it for future rebuilds/runtime rendering and never overwrite it.
- `data/immogr/registry/excluded-properties.jsonl` is audit metadata only and never a filter for canonical cards.
- Make every correction, split, review annotation or source exclusion in the canonical registry and its audit ledger first; regenerate derived view(s) only from the canonical registry.
- Retain plausible residential leads even when address, room count, rent/price or dwelling area is missing. Mark them for review and research missing fields. Missing information alone is never a deletion/exclusion reason.
- An aggregate or building-level-looking record may receive a review flag, but cannot be removed from the saved-card inventory under the no-delete invariant.

**Historical directive retained as source-classification guidance only:** the 2026-12-03 registry directive described target records as independent apartments, houses and chalets and treated hotels/rooms, parking, lift access, offices, commercial premises and generic accommodation search pages as non-dwellings. Under the newer no-delete rule, these classifications may guide new candidate review and labels but must not remove an existing card or plausible lead from canonical/user-facing inventory. Agency contact/impressum pages, locality/category pages, address alone, EGID and EGAID are not dwelling identities.

### 13.6 ImmoGR counted manual-enrichment runbook

This execution contract applies when the Owner explicitly requests additional information for a specified number of existing property cards (e.g. “research the next N properties”, “enrich the next N cards”). It does not authorize changes to the archive collector, in-app New search button or scheduled workflows.

**Exact batch selection**
1. Treat N as an instruction to complete exactly N next not-yet-researched canonical cards, not as a suggestion or plan. Do not ask for confirmation, propose a pilot or stop after reporting findings.
2. Use `data/immogr/registry/properties.jsonl` as the sole inventory and write target. Preserve canonical order.
3. Use `data/immogr/enrichment/manual-research/progress.json` as durable cursor and completed-card ledger. Select the next N card IDs after the cursor, skipping IDs already recorded completed; never silently skip an unresolved card.
4. If the ledger is missing/inconsistent, reconcile it against Git history and canonical registry before researching; never guess the cursor.
5. Research all N selected cards in this run. A no-new-finding card counts as researched only after required searches/checks were actually performed and outcome/limits recorded. If blocked or time prevents completion, mark PARTIAL/BLOCKED and continue where feasible; do not advance the completed cursor past it or claim the batch complete.
6. Do not expand/shrink the batch based on quality, locality, apparent duplicates or ease. Never delete, hide, suppress, merge away or omit a card.

**Per-card research procedure**
1. Read the full canonical record: display name, aliases, full/partial address, postcode, locality, property/building/project names, room/area/type, rental episodes, all contacts/roles, every evidence entry and source IDs. Inspect original source context where relevant; do not rely only on shortened evidence quotes.
2. Build exact and variant searches from address, postcode/locality, title, aliases, building/project name and historical listing/source IDs. Search relevant local languages (German, Romansh, Italian, French and English). Search lawful public property-specific listings/archives, official owner/host/operator/manager/agency pages, tourism/accommodation directories, public business directories, official company-register-derived pages and other relevant sources.
3. Open actual detail pages and official source pages. Search snippets are discovery leads only, never sufficient evidence for extracting names, roles, phone, email, price, floor, area, availability or ownership. Verify the exact property/unit, not merely locality, street, neighbouring number, building, agency or another unit in the complex.
4. Capture all relevant public professional/business contacts evidenced as involved in renting, hosting, marketing, managing, brokering, administering or arranging the specific property, current or historical. Include owners/landlords where evidenced, hosts/co-hosts, named advertisers, managers/staff, agencies, brokers, letting agents, booking intermediaries and responsible representatives. Do not narrow to owners.
5. For every new/corrected fact preserve source URL, page/document title, retrieval date, concise supporting evidence, confidence and review status. For contacts preserve exact published value, person/organisation, evidenced role, directness, time context and property-linkage class. Keep `property_linked`, `building_or_address_candidate`, `regional_routing_contact` and `historical_contact` distinct. Address association/project involvement alone does not prove a current mandate.
6. Never infer legal ownership from an advertiser, host, agency, manager, developer, directory entry or contact address. Label owner/landlord only when explicitly supported. Keep plausible candidates with candidate role, medium/lower confidence and `requires_confirmation`; do not promote them to confirmed owner.
7. Update all defensible missing fields, not only contacts: identity/aliases, unit characteristics, floor, price/period, rental dates/episodes, current marketing status, direct property URL, roles and public contacts. Do not transfer building-level GWR facts to a dwelling without defensible unit match. Do not replace reliable existing facts with weaker conflicting data.
8. Record useful negative findings narrowly (source/page/query checked and what it did not establish). Never claim universal absence of contact, owner or listing from a finite search. Respect robots, terms/access controls, paywalls, CAPTCHA and rate limits. No calls, emails, messages, enquiry/form submissions, automated outreach, private-data collection or access-control bypass.

**Write-through to GitHub main**
1. Make additive, provenance-backed changes directly in `data/immogr/registry/properties.jsonl`. Preserve every untouched line/card, all existing evidence, contacts, roles and rental episodes. Do not use a staging branch, feature branch, fork, PR or draft PR.
2. Update `data/immogr/enrichment/manual-research/progress.json` after each completed card (or small recoverable commit sequence): card ID, completion date, outcome, source families actually checked and COMPLETE/PARTIAL/BLOCKED status. Advance cursor only over consecutively completed cards. A zero-finding fully researched card may be COMPLETE with explicit coverage; partial search is not COMPLETE.
3. Commit canonical data and ledger directly to GitHub `main` as soon as evidence is verified. The explicit count request authorizes these non-destructive additive updates; do not wait for approval of individual findings.
4. Before editing, fetch current file and SHA. Before finishing, re-fetch changed records and ledger; verify commit is on `main`, JSONL parses, exactly intended IDs were processed, provenance exists, no cards were lost and prior evidence/contacts were preserved. If a write fails or concurrent changes invalidate SHA, fetch latest, reconcile and retry safely; never overwrite concurrent work.
5. Do not modify Render services, application code, archive-collector behaviour, scheduled workflows or in-app search behaviour during a card-enrichment batch unless separately requested.

**Completion response for counted enrichment**
Report requested N and exact completed count; list each processed card by ID/address with concise findings or “no defensible new finding” and source/coverage limits. Separately count new owner/landlord attributions, direct contacts, intermediary contacts, unresolved candidates, partial/blocked cards and unchanged cards. State GitHub `main` commit(s) and link registry/ledger. Never claim completion if any selected card is PARTIAL/BLOCKED. Deliver actual research/write-through, not merely an essay or proposal.

**Existing progress record (historical fact, 2026-12-04):** The initial pilot researched the first ten cards in this order: `backup-54e37c9540c46802a4`, `backup-fb13bab89fe0b2ba85`, `other-096`, `other-073`, `other-084`, `other-083`, `backup-49dc0a4a975e74879e`, `other-085`, `backup-2e4bd4ff59e11b63e1`, `other-180`. The next counted batch therefore started at canonical position 11 at that time. The first pilot's one direct card enrichment and research report are committed in `data/immogr/enrichment/manual-research/pilot-first-10-2026-12-04.md`. Reconcile the live ledger before relying on this historical cursor.

### 13.7 ImmoGR evidence, contacts and source quality

- For each card, research missing identity fields and other gaps across accessible internal archives/documents/evidence and lawful public external sources. Search aliases, historical/current addresses, listing names/references, source context, rental episodes, public institutional records, tourism catalogues, agency/manager pages, archived pages and public directories as applicable.
- Record which source classes were actually checked, query/identity variants, dates checked, useful negative results and access limits. Never claim exhaustive coverage unless the searched sources and limits demonstrate it.
- For every contact preserve exact public phone/email/website/business address as published, name, evidenced role, direct/intermediary status, current/historical period if known, property linkage, source URL/document/page and supporting passage, date checked, confidence and review status.
- Keep distinct contacts and historical roles; do not overwrite/collapse them into a generic agency record.
- Keep exact property-linked contacts separate from address/building candidates, regional routing contacts and historical contacts. Do not attach unrelated footer/neighbour contacts.
- Do not infer legal ownership, decision-making authority or current mandate without evidence. Use review/candidate labels for uncertain attribution.
- A contact need not be an owner to be relevant. Do not filter by ownership, present-day involvement or presumed seniority.
- Do not claim exhaustive research unless the actual coverage supports it.

### 13.8 ImmoGR presentation and export

- Compact HTML export and application screen use one uniform card layout.
- Begin with an alphabetical four-column locality index showing object counts. Group cards by locality and sort alphabetically by title.
- Primary visible fields: locality via group heading, address, property type/characteristics, verified direct page for the exact object when available, room count, price, Google Maps link, contact information and short description.
- A direct object page must be a stable, property-specific detail URL whose evidence matches card identity. Never substitute locality/category feed, portal search results, agency home page or contact/impressum page. If none qualifies, display `No direct link found`.
- Supplementary fields and provenance remain behind collapsed `Additional details`. Anchors and disclosure summaries use standard blue link styling.
- Include all 45 target localities in the index, including zero-count localities.
- Presentation limits must not mutate canonical data. A shared brochure/catalogue/PDF URL is source provenance, never a dwelling identity. Use the shared display model `src/immogr/property-display-model.ts` for UI and Markdown export; follow documented field/typography budgets and keep overflow expandable.
- After every manual/automated enrichment changing `data/immogr/registry/properties.jsonl`, regenerate `data/immogr-properties-compact.html` from the complete canonical registry in the same delivery/commit sequence using `npm run immogr:export-cards`. Never hand-edit compact HTML as an independent data source.
- Verify exported canonical card count and updated IDs, primary fields, links, contacts and supplementary evidence against the registry. If export cannot run, do not claim synchronization; record the limitation and keep the registry as sole source of truth.

### 13.9 ImmoGR response and session completion

For every ImmoGR response to the Owner, end with a clearly labelled **Next actions** section containing numbered concrete immediate actions. Each action identifies the actor (Assistant or Owner), exact task and expected observable outcome/verification. If none is required, say “No further action required” and why. Do not ask the Owner to perform work the Assistant can execute through connected tools. If an external dependency blocks work, name the exact missing access/credential/approval/provider response and the smallest Owner action needed.

Before ending an ImmoGR session, deliver the work: commit to GitHub `main` when write access works; otherwise provide a ZIP containing only changed files at repository paths. Never leave completed work only in chat. If context is nearly exhausted, export first and summarize afterwards.

The standard counted-enrichment completion format in §13.6 applies when the task is a counted manual enrichment. For discovery runs, report numbered property cards with count first, in the Owner's sample layout (mission §8a), not an essay/overview. If a workflow phase is unsupported, state NOT_IMPLEMENTED or PARTIAL; never quietly substitute the existing crawler.

## 14. Retired product note

ImmoFinder was permanently retired on 2026-11-27. It is historical archive only and is not a source of current requirements. Do not restore its behaviour or treat its archived material as current product direction without a new explicit Owner instruction.
