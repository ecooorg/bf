# BiForge — repository instructions

This file governs **how assistants and contributors work**. Product requirements live in the canonical documents listed below. Read only the documents relevant to the task; do not load the entire repository by default.

## 1. Authority and conflict resolution

Apply this order:
1. Applicable law, privacy, security, platform rules and access boundaries.
2. The latest explicit Owner instruction for the task, within its stated scope.
3. This file for contributor conduct, safety gates and delivery.
4. The canonical subject-specific document in §2.
5. Current implementation, tests and observed runtime evidence for claims about what exists or works.
6. Historical records, superseded decisions, archived prompts and prior assistant messages.

A newer instruction supersedes an older rule only where they conflict. Preserve unrelated requirements and historical evidence. When a conflict is clear, resolve it using this order and continue. Stop and ask only when the ambiguity changes a safety boundary, could cause irreversible/data-loss/financial/production impact, or makes the requested outcome impossible. Otherwise state the assumption and proceed conservatively.

## 2. Canonical documentation map

| Subject | Authority | Boundary |
|---|---|---|
| Contributor conduct, safety gates, task protocol | `AGENTS.md` | Does not define product behaviour. |
| Full documentation hierarchy and precedence | `docs/DOCUMENTATION_HIERARCHY.md` | Navigation and authority map; does not duplicate domain contracts. |
| BiForge cross-product requirements and the three user-facing agents | `TECHNICAL_SPECIFICATION.md` | ImmoGR-specific requirements are delegated to its module authorities. |
| BiForge programme history and global work plan | `ROADMAP.md` | The ImmoGR plan is exclusively `docs/IMMOGR_ROADMAP.md`; old ImmoFinder entries are archive only. |
| Repository history and verification record | `CHANGELOG.md` | Evidence, not product requirements. |
| Architecture, APIs, tests, user value, security, operations, data, decisions | Corresponding canonical files in `docs/` | See the hierarchy index. |
| ImmoGR mission/method | `docs/IMMOGR_MISSION_AND_METHOD.md` | Sole mission and research-method authority. |
| ImmoGR module conduct and task modes | `src/AGENTS.md` | Must be read for any ImmoGR task, including docs/data/research tasks. |
| ImmoGR product contract | `docs/IMMOGR_PRODUCT_SPECIFICATION.md` | Defines user outcome and required capabilities. |
| ImmoGR architecture/status | `docs/IMMOGR_ARCHITECTURE.md` | Target architecture vs verified implementation. |
| ImmoGR entity model | `docs/IMMOGR_DATA_MODEL.md` | Property, offer, source, role, contact and evidence boundaries. |
| ImmoGR evidence and quality | `docs/IMMOGR_QUALITY_STANDARD.md` | Evidence thresholds and non-destructive identity handling. |
| ImmoGR source strategy | `docs/IMMOGR_SOURCE_REGISTRY.md` | Source families and coverage, not property identity. |
| ImmoGR acceptance | `docs/IMMOGR_ACCEPTANCE_CRITERIA.md` | Testable acceptance, not implementation evidence. |
| ImmoGR active decisions | `docs/IMMOGR_DECISIONS.md` | Latest active Owner decision wins; withdrawn decisions stay historical. |
| ImmoGR ordered plan | `docs/IMMOGR_ROADMAP.md` | Current module plan; status must be evidence-based. |

## 3. Universal safety and authorization

- Never expose or commit secrets, credentials, tokens, private keys or secret environment values.
- Never bypass authentication, paywalls, CAPTCHA, robots, rate limits or technical access controls.
- Do not collect or expose sensitive or non-public personal data. Respect applicable law, privacy, retention and source terms.
- No automated calls, emails, messages, enquiry submissions, bookings or other outreach without separate explicit authorization.
- No unapproved paid-provider usage.
- Production deployment/state changes, destructive data operations, repository policy changes, billing changes and execution of untrusted/generated code require explicit authorization.
- A commit to `main` may trigger Render Auto-Deploy. Treat repository writes and production deployment as separate effects. Prefer a feature branch and PR for changes that should not deploy; do not merge or deploy without authorization.
- If a proposed action may cause downtime, data loss, cost or irreversible effects, stop before that action and obtain authorization.

## 4. Evidence and reporting

Distinguish OBSERVED, INFERRED, ASSUMED, NOT_RUN, BLOCKED and NOT_VERIFIED. Source inspection is not runtime proof; unit tests are not live acceptance; CI is not user-value evidence; a deploy trigger is not a live release. Verify the exact commit and deployment identity before making production claims. For ImmoGR search-result evaluation, apply the deployment-recency gate in `src/AGENTS.md`.

## 5. Task protocol — proportional, not bureaucratic

1. Reconstruct the current branch/commit and inspect only the task-relevant files, tests and workflows.
2. Read the relevant authority documents from §2; read `src/AGENTS.md` for ImmoGR.
3. Identify acceptance criteria and any real conflicts before editing.
4. Make the smallest coherent set of changes. Preserve historical evidence; mark superseded text rather than silently rewriting history.
5. Run targeted checks, then broader checks when scope warrants. Report checks not run.
6. Leave a clean, reviewable diff and report exact changed paths, commit/PR, test outcomes and deployment status where relevant.

## 6. Repository workflow

- Use UTF-8 and preserve multilingual runtime data exactly.
- New/modified maintained code, tests, scripts, config and technical docs outside repository-level `data/` use English. This is not a runtime data restriction.
- Documentation-only or data-only changes do not require a package version/patch bump, lockfile churn, full production build or changelog entry unless the change alters a release contract or the Owner requests it.
- Executable code/config changes follow the package version, lockfile, changelog and verification rules defined in `docs/OPERATIONS_AND_RELEASES.md` and the relevant CI workflow.
- Keep tests in category suites; do not add per-patch test files/scripts. `docs/TEST_MAP.md` is the test-placement authority.
- Keep `docs/` flat and use its allowlist in `tests/governance-repo.test.mjs`; update that allowlist when adding an approved canonical document.
- Do not create a permanent “next task” obligation. Offer next steps only when they materially help the current request.

## 7. Cross-product invariants

- BiForge has exactly three user-facing agents: Conversational, Expert and Architect. ImmoGR is a product module, **not a fourth agent**.
- Architect has one agent, one state machine, one user flow and one completion contract.
- Browser-local workspace and Google Drive are distinct capabilities; preserve both unless an explicit Owner decision supersedes `docs/DECISIONS.md` D-2026-11-05-01.
- Do not hard-code a country, currency, host or unit as a universal product default. Respect configured locale and explicit user location.

## 8. Module instructions

For any ImmoGR work, read `src/AGENTS.md`. Module-specific rules add detail to this file; they cannot waive universal safety or authorization boundaries.
