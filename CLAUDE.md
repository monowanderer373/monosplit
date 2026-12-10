# Tabby Tally — agent instructions

Cursor reads `AGENTS.md`; Claude Code reads this file. This file is a short
pointer, not a second rulebook — divergence between the two is how conflicting
instructions appear.

- **`AGENTS.md`** is the source of truth for workflow, delegation, review and
  authorization. Read it.
- **`DESIGN.md`** is the canonical visual reference. Read it before touching UI.
- **`CONTEXT.md`** holds product and data-model context.

## Non-negotiables

- Preserve existing financial semantics: immutable principals/history, `F=E-T+R`,
  integer same-currency amounts, RLS, expected versions, idempotent request ids,
  existing transactional correction/settlement/reversal RPCs. A Person is not a
  Participant. Pending candidates are not confirmed contributions.
- Keep React/TypeScript/Vite/Supabase/PWA and the lockfile-supported tools. No
  framework migration, no theme redesign without current user direction.
- Apply approved design to the real React components with scoped CSS. Design JSON
  and harness HTML are never production data or a runtime fallback.
- Never print or commit credentials, private financial data or private
  screenshots.
- Ask before production deploy, production database changes, destructive
  migrations, deleting real user data, pushing to main, or anything that costs
  money.

## Design and UI work

`DESIGN.md` is authoritative. Third-party design advice never overrides it.

Throwaway visual exploration — single-screen HTML sketches in
`.superdesign/design_iterations/` — is allowed when explicitly requested, and is
governed by `.cursor/rules/design.mdc`. It is a sketchbook:

- One screen per file, named `{design_name}_{n}.html`, iterating as
  `ui_1.html` → `ui_1_1.html`.
- No mandatory CSS framework. Flowbite, Tailwind or plain CSS are all fine in a
  sketch; none is required in the product.
- A sketch never imports a new palette, font or token into `src/`. That needs
  approval and an entry in `DESIGN.md` first.
- Confirm direction only where a wrong turn is expensive. Do not re-confirm
  decisions already approved in `DESIGN.md`.

Implementing or refining a real screen means editing the React components, not
producing another prototype.

Before claiming a UI change is correct, follow
`docs/agents/visual-verification.md`: capture the result at 320 / 390 / 430 CSS px
and compare hierarchy, spacing, type, alignment and interaction states. A passing
build is not visual evidence.

## Execution modes

Native subagent delegation is **configured but currently unavailable**. Treat the
three agent definitions as role guidance: the main agent adopts the designer,
developer and verification roles itself. Label the mode `ROLE-BASED SINGLE
AGENT`, and call the verification phase SELF-REVIEW.

Do not retry the known-failing subagents, launch background agents as a
workaround, or claim a delegation succeeded. Native unavailability is not
`BLOCKED`. Retest only when the user asks.

High-risk work — financial, settlement, multi-currency, auth, RLS, production
database — cannot substitute self-review for independent review. Mark it
`INDEPENDENT REVIEW REQUIRED`, keep it `NOT VERIFIED`, and use the handoff
contents in `AGENTS.md` to obtain a separate review.

## Agent skills

### Issue tracker

Issues live as GitHub Issues in `monowanderer373/monosplit`, managed via the `gh`
CLI. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context layout — `CONTEXT.md` + `docs/adr/` at the repo root. See
`docs/agents/domain.md`.

### Skill inventory

Installed skills, upstream commits, verification hashes, licences and the
portability/bootstrap procedure are in `docs/agents/skill-inventory.md`.
