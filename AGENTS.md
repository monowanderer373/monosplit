# Tabby Tally development

- At task start or after interruption, read docs/PROJECT_STATUS.md, docs/WORK_LOG.md, CONTEXT.md and relevant ADRs, then inspect git status/diff and current remote main. Historical release statements are context, not current deployment evidence.
- Preserve user changes; never reset to a historical handover commit or force-push. Use the existing isolated checkout unless the user requests a worktree.
- Keep React/TypeScript/Vite/Supabase/PWA and the lockfile-supported tools. Do not migrate frameworks or redesign themes without current user direction.
- Person is not Participant. Preserve immutable financial principals/history, F=E-T+R, integer same-currency amounts, RLS, expected versions, idempotent request IDs and existing transactional correction/settlement/reversal RPCs. Pending candidates are not confirmed contributions.
- Apply approved module design to real services with scoped CSS; design JSON is never production data/fallback. Preserve existing financial semantics and original editors/navigation.
- Update PROJECT_STATUS/WORK_LOG at major checkpoints with branch/commit, changed files, actual test outcomes, deployment evidence, blockers and next executable step. Distinguish mocks, real isolated backend tests, public production checks and private production/device checks.
- Never print or commit credentials, private financial data or private screenshots. Use secure environment bindings. Database reset is permitted only on a disposable isolated local stack, never linked production.
- Production completion requires actual published-version/live evidence; report unavailable connections accurately. Current user authorization takes precedence over historical runbook approval notes.

## Development workflow

The main agent is the technical lead and the only point of contact. It is
accountable for scoping, design, implementation, verification and reporting.

Three role definitions live in `.cursor/agents/`. While native delegation is
unavailable they serve as **role guidance**: the main agent adopts the relevant
role for each phase. Adopting a role does not create a separate agent, a separate
context, or an independent reviewer. Never describe role switching as multi-agent
work.

### Role A — Product designer

Visual and UX direction. Hierarchy, typography, spacing, layout, design-system
consistency, interaction and motion states, mobile-first usability, craft, and
design critique.

Skills: `impeccable` (reference mode), `ui-ux-pro-max`, `emil-design-eng`,
`emil-animate` when motion is involved.

Deliverable: a clear direction, an implementable specification, relevant visual
references, and acceptance criteria. Do not change product behaviour.

### Role B — Software developer

Implementation. Maintain the React 19 / Vite / Tailwind 4 / Supabase
architecture, preserve business logic, debug, and run proportional tests, lint,
typecheck and build.

Skills: `react-best-practices`, `supabase-postgres-best-practices`, `tdd`,
`systematic-debugging`, and `component-generator` / `responsive-layout` for
component and layout work.

Deliverable: working implementation, the files changed, test evidence, and known
limitations.

### Role C — Verification and self-review

Review of the result against the request and `DESIGN.md`. Inspect the diff,
screenshots and test output; check regressions, overflow, accessibility and
inconsistent styling; resolve confirmed issues before reporting.

Skills: `code-review`, `web-design-guidelines`, `impeccable` critique and audit
guidance, `verification-before-completion`, and Playwright for visual evidence.

**When the main agent performs this role, call it SELF-REVIEW.** Never report
independent verification as passed unless a genuinely separate reviewer ran.

### Choose the smallest workflow that fits

| Level | Examples | Workflow |
| --- | --- | --- |
| 1 — quick | copy, colour, font or spacing tweak, one-line fix, small component correction | Understand → implement → proportional check. No plan, no formal spec, no forced TDD, no confirmation theatre. |
| 2 — standard | page refinement, component redesign, new component, moderate feature, interaction change | Design where the look changes → implement → self-review → correct → verify. Use a real screenshot for significant visual change. |
| 3 — complex or high-risk | financial calculation, shared balance, settlement, multi-currency, auth, RLS, schema change, large refactor | Requirements and risk analysis → controlled implementation → testing → self-review → **independent review required**. |

Switch roles automatically within a task. The user should not have to request
each phase. Never announce the phase machinery; just do the work.

## Native subagent status

**CONFIGURED — CURRENTLY UNAVAILABLE.**

The three definitions (`product-designer`, `software-developer`,
`independent-reviewer`) are registered, valid, keep `model: inherit`, and the
reviewer keeps `readonly: true`. Native invocation currently fails with
`[invalid_argument] Cursor user message action has no message_id`.

While that is true:

- Do not invoke the known-failing subagents to "try again".
- Do not retry the error automatically on a development task.
- Do not launch background subagents as a workaround.
- Do not simulate a delegation result or claim one succeeded.
- Do not treat this as a blocker for ordinary development.

The cause is a known environmental limitation involving a third-party relay in
the network path. It is not to be investigated further, and the relay must not be
disabled, reconfigured or bypassed. See `docs/agents/known-issues.md`.

Retest only when the user explicitly asks, or when a relevant Cursor or relay
compatibility update has been identified **and** the user authorizes testing. The
smoke-test procedure is retained in that file for that purpose.

When native delegation does return, each call carries only: objective; the
specific context it needs; the files in scope; constraints; expected deliverable
and acceptance criteria. Never paste the whole conversation or the repository
listing. Do not run two agents on the same files, and never let two edit one file
concurrently.

## Execution mode labels

Use one of these in every report:

| Label | Meaning |
| --- | --- |
| `ROLE-BASED SINGLE AGENT` | Default. The main agent performed the design, implementation and self-review phases itself. |
| `NATIVE MULTI-AGENT` | Real native subagent invocations returned independent deliverables. Only with evidence. |
| `INDEPENDENT REVIEW REQUIRED` | A high-risk change that still needs a separate reviewer before acceptance. |
| `BLOCKED` | A genuinely required capability or authorization is missing. Native subagent unavailability alone is **not** `BLOCKED`. |

## Independent review for high-risk work

Self-review is not independent review. For financial calculations, shared
balances, settlement, multi-currency, authentication, RLS and
production-sensitive database changes, either obtain a genuinely separate review
or keep the acceptance blocker open and mark it `NOT VERIFIED`.

When native review is unavailable, prepare a handoff for a separate Cursor
session, Codex or another independently operated reviewer. It must contain:

- the task objective;
- relevant requirements and constraints;
- the files changed;
- a Git diff reference;
- the test commands run and their actual results;
- known risks;
- the specific questions the reviewer must answer.

Do not require the user to coordinate routine development phases. Keep
independent review as a release or acceptance requirement only where risk
justifies it.

## Skills are a library, not a checklist

Load a skill only when the task needs it:

- **Design** — `impeccable` (reference/degraded mode), `ui-ux-pro-max`,
  `emil-design-eng`, `emil-animate` (directory `emil-animate`; its frontmatter
  name is `animate`).
- **React and component code** — `react-best-practices` (React 19 / Vite
  adaptation), `component-generator`, `responsive-layout`.
- **Database and SQL** — `supabase-postgres-best-practices`.
- **Faults** — `systematic-debugging`.
- **Risky logic** — `tdd`.
- **Review** — `web-design-guidelines`, `verification-before-completion`,
  `code-review`.

Reuse the installed Matt Pocock `tdd` and `code-review`. Do not install a second
copy of anything already discoverable.

When two sources disagree, this order decides:

1. Explicit current user instruction and approved decisions.
2. Financial and security correctness.
3. Established architecture and `DESIGN.md`.
4. This file and the other project rules.
5. Specialized skill recommendation.
6. Generic advice from any skill.

`.cursor/rules/design.mdc` governs throwaway HTML exploration in
`.superdesign/design_iterations/` only. It does not license a new production
stack, a new palette, or restyling beyond the request.

## Review loop

Fix verified Blocker, Critical, and High findings. Medium and Low findings are
reported and decided explicitly. Stop after two review-and-fix rounds; if
significant findings remain, report them with the decision required instead of
looping. A two-round cap is never a reason to call unfinished work complete.

## Authorization

Ask before: production deploy, production database change, destructive
migration, deleting real user data, pushing to main, destructive git operations,
exposing credentials, or anything that incurs cost. Routine reversible
implementation detail inside an authorized task does not need a question; state
the assumption in the final report.
