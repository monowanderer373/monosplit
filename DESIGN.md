# Tabby Tally design DNA

Canonical visual and interaction reference for all UI work in this repository.
Read this before designing, implementing, or reviewing any interface.

This document records decisions that are **already in the product**. It does not
introduce new ones. Anything inferred rather than verified is listed under
[Uncertain or inferred](#uncertain-or-inferred) at the end.

**Verified against source on 2026-12-09** (Cursor 3.33.38). Every token and
mechanism below was checked against the imported stylesheets, not against older
notes. Where a claim could not be checked it is labelled, not guessed.

### Status of this document

This file records three different things, and they are not interchangeable:

- **Current implementation (baseline).** What the product renders today. It is
  evidence of what exists, **not** automatic proof that every decision in it is
  permanently approved. A baseline can be improved.
- **Approved decisions.** Explicit direction the user or a project rule has
  committed to. These are constraints; do not change them without new direction.
- **Unverified assumptions.** Inferred or partially observed. Listed under
  [Uncertain or inferred](#uncertain-or-inferred); never treat one as approved.

**Proposed improvements** are not recorded here. A future idea belongs in a
sketch under `.superdesign/design_iterations/` or in an issue, and only becomes a
design decision once the user approves it and it is added to this file. This
keeps one source of truth instead of a wish list that reads like a spec.

Provenance labels used in this file:

- **Approved** — a decision the user or a project rule has committed to.
- **Verified** — observed in source during the 2026-12-09 audit.
- **Uncertain** — inferred, or observed only partially. Listed at the end.

Precedence: explicit user direction > financial/security correctness >
established architecture and this document > project rules > third-party skill
advice. A third-party design skill never overrides this file.

## Identity

Tabby Tally looks like a well-kept paper ledger, not a SaaS dashboard.

- **Matte Paper.** Flat stock colours, hairline edges, a very light paper grain
  texture, and a soft cast shadow. Depth comes from the material and the lift,
  never from a shaded or gradient surface.
- **Stationery / scrapbook.** Restrained tape, stitch, seal, and torn-edge
  details. Decoration is quiet and never receives pointer input.
- **Warm paper, denim accent.** Warm off-white paper carries the whole screen.
  The primary accent is washed denim blue (`#35678B`) and marks action and
  identity. Red (`#AD412E`) means expense or money owed; green (`#236C62`) means
  income or money owed to you. Do not swap those two semantics.
- **Compact and intentional.** Financial information density is a feature.
  Whitespace is spent on hierarchy, not on emptiness.
- **Mobile-first.** Designed for one thumb on a phone in portrait, then widened.

## Themes

Two user-selectable themes exist. They are registered in `src/lib/themes.ts`;
`resolveThemeId` maps unknown or retired ids to `solid-vintage`.

| Id | Name | Scope |
| --- | --- | --- |
| `solid-vintage` | Denim & Paper | Default. Whole app. |
| `ticket-stub` | Ticket Stub | Whole app, gated by `html[data-theme="ticket-stub"]`: `src/ticket-stub-theme.css` plus `src/components/quick-add-ticket-stub.css` for Quick Add. |

Rules:

- Never add global `--ms-*` overrides outside the gated theme layer. Ticket Stub
  restyles only inside `html[data-theme="ticket-stub"]`, so Denim & Paper is
  provably unchanged.
- Adding a palette means one entry in `THEMES` plus a matching
  `[data-theme="…"]` block. Never repaint components one at a time.

### Denim & Paper tokens (`src/denim-paper.css` — verified active)

`src/denim-paper.css` is imported in `src/main.tsx` before the Ticket Stub
layer. That layer is fully gated by `html[data-theme="ticket-stub"]`, so for
Denim & Paper these remain the values the product renders. `src/lib/themes.ts`
declares the same palette as `--ms-*` fallbacks.

| Role | Token | Value |
| --- | --- | --- |
| Page / paper | `--tt-paper` | `#F7F5EF` |
| Record surface | `--tt-surface` | `#FFFCF7` |
| Ink | `--tt-ink` | `#24374A` |
| Secondary ink | `--tt-secondary` | `#576779` |
| Muted ink | `--tt-muted` | `#7D8790` |
| Primary (action, identity) | `--tt-primary` | `#35678B` |
| Primary hover / pressed | `--tt-primary-hover` / `--tt-primary-pressed` | `#2E5C7E` / `#274F6D` |
| Primary soft fill | `--tt-primary-soft` | `#DDEAF1` |
| Wallet surface | `--tt-wallet` | `#E1EDF3` |
| Collect (owed to you) | `--tt-collect` | `#FBEADB` |
| Pay (you owe) | `--tt-pay` | `#E9F0F3` |
| Expense / negative | `--tt-expense` | `#AD412E` |
| Income / positive | `--tt-income` | `#236C62` |
| Leather (accent garnish) | `--tt-leather` | `#D6A57C` |
| Border / hairline | `--tt-border` | `#D7DEDF` |
| Focus ring | `--tt-focus` | `#35678B` |
| Scrim | `--tt-overlay` | `rgb(36 55 74 / .34)` |
| Paper grain | `--paper-grain` | `/denim-paper/paper-grain.svg`, repeated at `128px`, `opacity: .07` on `body::before` |

`--ms-*` is the compatibility layer. `denim-paper.css` aliases it onto `--tt-*`
so both resolve to the same palette; do not fork them.

**Do not read tokens from `src/matte-paper.css` or `src/paper-system.css`.**
Both files exist in the tree but are imported by nothing, so they do not affect
the rendered product. Their palette (`#f4efe6` paper, `#ad3e35` red accent,
`#38281c` ink) is a retired direction, and `paper-system.css` also holds the
irregular "cut paper" card radius. Treating them as current is the easiest way
to design a screen that does not match the app.

An opt-in dark theme exists as `[data-tt-theme="paper-dark"]` in
`denim-paper.css`. Nothing in `src/**/*.tsx` sets that attribute today, so it is
dormant. Do not build UI that assumes it.

### Ticket Stub tokens (`src/lib/themes.ts`, `src/ticket-stub-theme.css`, `src/components/quick-add-ticket-stub.css` — verified active)

Gated by `html[data-theme="ticket-stub"]`. The whole-app layer maps the
`--tt-*`, `--ms-*`, `--i-*`, `--sa-*`, `--me-*`, `--cp-*`, `--ttmc-*`, `--tw-*`,
`--ue-*`, `--fx-*` scopes and the routed-settlement `--paper`/`--surface` shell
tokens onto the Ticket Stub palette, so page CSS keeps its own structure while
the paper, ink and accent change. Quick Add keeps its dedicated file because its
layout is also theme-specific.

| Role | Value |
| --- | --- |
| Paper | `#F2EADF` / `#FBF7EE` |
| Ink | `#1A2340` / `#4A5470` (secondary) |
| Cobalt (primary) | `#2647C8` / `#1B348F` (pressed) |
| Coral (stamp) | `#E8735A` / `#C9543E` (pressed) |
| Coral ink (small text, selection borders) | `#A83A2B` |
| Mustard | `#E0AE3F` |
| Sage | `#6F9A94` |
| Rules / hairline | `rgba(26, 35, 64, .22)` / `.46` |
| UI font | Instrument Sans |
| Vintage display font | Cinzel |
| Mono font | Space Mono |

Those three Ticket Stub fonts load from Google Fonts via `@import` at the top of
`quick-add-ticket-stub.css`, unlike the self-hosted Departure Mono used by Denim
& Paper.

**2026-12-10 Ticket Stub whole-app scope (approved).** Ticket Stub is a
whole-app theme, not a Quick Add skin. The CSS layer is
`src/ticket-stub-theme.css`, imported once from `src/main.tsx`, and every
selector starts with `html[data-theme="ticket-stub"]`. It maps each page's local
token scope onto the palette above and applies paper surfaces, hairline rules,
4px card radius and stamp buttons. Quick Add keeps
`src/components/quick-add-ticket-stub.css` because its layout is theme-specific.
Refinement is incremental per screen; a screen not yet refined still inherits the
correct palette from the token map. Micro labels on the surrounding app run at
9–10px Space Mono with uppercase tracking; the Quick Add floor recorded below
applies to its own labels.

**2026-12-10 accessibility pass (approved).** Light coral remains the stamp and
surface accent. Small coral text, active underlines, selection borders and
checks use `#A83A2B` (`5.33:1` on paper). Coral-filled primary actions use
`#A83A2B` with white text (`6.35:1`). Ticket Stub micro labels have a 10px
floor, and actionable/status labels use 11px. The small header circles and the
ledger caption keep their visual size but carry a 44px hit area.

**2026-12-10 Ticket Stub Quick Add layout (approved).** At `≤359px` the Quick
Add card is full-bleed (`100dvh`, no border, radius or shadow); from `360px` up
it remains the floating ticket. The keypad tray reserves `380px` of scroll space
so Paid with / Split with can be reached above it. The masthead shows `TODAY`
only when the occurred date is today; for another date it shows that weekday,
with the full date underneath.

## Typography

- **Body and money:** Inter (`index.html` loads weights 400–700). Fallbacks
  `"PingFang SC", "Microsoft YaHei", system-ui, sans-serif`.
- **Brand only:** Departure Mono, self-hosted from `/fonts/`. Logo, wordmark,
  and small labels. Never body copy, never amounts.
- **Tabular figures everywhere.** `font-variant-numeric: tabular-nums` is set on
  `:root`. Amount columns must line up; this is the most load-bearing rule in
  the app.
- **Currency code is subordinate.** `.tt-money-currency` / `.ms-currency` render
  at `0.66em`, weight 400, secondary ink, left-aligned against the amount.
- **Hierarchy is three text levels only** (`--ms-text`, `--ms-text-secondary`,
  `--ms-text-muted`) so contrast decisions stay decidable. Secondary and muted
  are currently the same value; do not add a fourth level.
- Observed scale (from `src/index.css`): hero amount `clamp(2.375rem, 11vw, 2.875rem)`
  with `-0.03em` tracking, section title `1.25rem`, body `0.9375rem`, supporting
  `0.8125rem`, micro label `0.6875rem` with wide tracking.

## Shape, elevation, spacing

- Radii: card `1.375rem`, row `1rem`, field `0.875rem` (`src/index.css`).
  `denim-paper.css` overrides the button radius to `10px`. The irregular
  "cut paper" card radius (`17px 14px 18px 15px / 15px 18px 14px 17px`) exists
  only in the unused `paper-system.css`; do not apply it to product UI.
- Elevation is the only hierarchy tool and has three steps:
  `--ms-elev-1` hairline lift, `--ms-elev-2` card lift, `--ms-elev-3` for the
  single most important element on screen. `--ms-elev-accent` only under the
  primary action. `denim-paper.css` maps these onto `--tt-shadow-*`.
- Pressed state moves the element down `1px` and drops to
  `--tt-shadow-pressed`. `prefers-reduced-motion` removes the transition.
- Inputs are de-chromed (`-webkit-appearance: none`) with the field radius.
- Focus is `2px solid var(--tt-focus)` at `2px` offset, on
  `button, input, select, textarea` via `:focus-visible`. Never remove it.
- Touch targets: interactive rows and buttons are at least **44px** tall
  (`--tt-touch-min: 44px`; nav bar `62px`, centre add `52px`).

## Component vocabulary

Use the existing classes; do not invent parallel ones.

- Layout: `.ms-page` (max-width 688px), `.ms-card`, `.ms-card-soft`,
  `.ms-card-hero`, `.ms-row`, `.ms-list`, `.ms-divider`, `.ms-label`.
- Controls: `.ms-btn-primary`, `.ms-btn-ghost`, `.ms-input`, `.tt-chip`,
  `.tt-icon-button`, `.tt-context-tabs`.
- Navigation: `.tt-nav-surface`, `.tt-nav-item`, `.tt-nav-tape`.
- Paper: `.tt-paper`, `.tt-paper-list`, `.tt-record-card`, `.tt-sheet-panel`,
  `.tt-paper-dialog`, `.home-sheet`, `.home-frame`.
- Money: `.tt-money-number`, `.tt-money-currency`, `.ms-amount`,
  `.ms-amount-hero`.
- Sheets follow one grammar: header with a dashed stitch divider, one centred
  primary action at the bottom, no stacked nested containers.

## Motion

Motion explains state change; it never slows a financial task.

- Transitions are short and eased out. Verified durations in
  `denim-paper.css`: control `140ms`, switch `160ms`, sheet `200ms`.
- Animate transform and opacity. Do not animate width, height, or box-shadow
  for common interactions.
- `prefers-reduced-motion: reduce` must disable transitions for buttons and
  the recorded-notice timer path. `denim-paper.css` already does this for
  `.ms-btn-primary`, `.ms-btn-ghost` and `.tt-icon-button`; keep it that way
  when adding motion.
- No decorative looping animation on any screen that records or settles money.

## Layout and viewport

Verified, currently exercised CSS viewports (not physical resolutions):

- `320` — smallest supported width; must not overflow.
- `390` — primary phone target.
- `430` — large phone.
- `412 × 915` — the `Pixel 7` profile in `playwright.config.ts`, the automated
  browser baseline.
- `≥ 640px` page padding widens to 24px (`design.css`); `≥ 1024px` desktop
  layout applies (`index.css`).

Primary device: **Honor Magic 7 Pro, portrait.** See
[Uncertain or inferred](#uncertain-or-inferred) for its CSS viewport.

## Do not

- Generic AI SaaS aesthetics: indigo or blue-violet as the primary, glass cards,
  gradient hero surfaces, uniform rounded everything. The approved denim blue
  (`#35678B`) is a washed, desaturated cloth tone and is not the generic SaaS
  blue this forbids — do not replace it with a saturated blue, and do not treat
  it as licence to add blue-violet.
- Rounded cards inside rounded cards inside rounded containers.
- Gradients used as surface shading, or decorative shadows with no hierarchy job.
- Badges, pills, and labels added for visual interest.
- Emoji as icons.
- Removing or restyling focus rings.
- Animation on the Quick Add, keypad, or settle paths that adds latency.
- Redesigning screens outside the requested scope.

## Prioritise

1. A correct amount, readable at a glance, with the currency code subordinate.
2. One obvious primary action per screen.
3. Consistent spacing and the three-level text hierarchy.
4. Fast expense capture: amount → what for → who → save.
5. Accessible states: visible focus, 44px targets, 4.5:1 body contrast, labels
   that are not placeholders.

## Bottom navigation and Quick Add keypad

**2026-12-10 A + 2 navigation (approved).** The bottom bar is one 68px paper
rail with five equal columns: Daily, Shared, Quick Add, Insights, Me. Icons are
21px, labels 10px, and each hit area is at least 48px. The active icon lifts
4px, scales to 1.08 and turns ink while its label gains weight and a 16 × 2px
underline; only the icon moves. The centre control is a 34px brick-red ticket
(5px radius) centred in the rail and raised 3px, with a paper grain, dark edge,
light inner rim and a 16px plus. A press lifts it 18px for 150ms, then calls the
existing Quick Add opener once; rapid presses coalesce, route changes and
unmounts cancel the call, and reduced motion opens immediately. Colours map to
each theme's tokens (`--tt-surface`, `--tt-border`, `--tt-ink`, `--tt-primary`,
`--tt-expense`), so Denim & Paper and Ticket Stub both keep their palettes.

**2026-12-10 Quick Add ticket keypad (approved).** The Ticket Stub keypad is a
four-column calculator: `7 8 9 ÷ / 4 5 6 × / 1 2 3 − / 0 . ⌫ + / C % = OK`.
Backspace sits next to zero for thumb reach, operators share the right column,
and the equals key is cobalt. The keypad has no save key; the form's Save stamp
remains the save action. `=` evaluates without closing, while `OK` dismisses the
keypad and returns focus to the amount. The grip above the keys can be pulled
down to dismiss and snaps back below the threshold; dragging up is resisted.
Denim & Paper keeps its original keypad and Quick Save key. Clicking the dim
backdrop closes Quick Add while clicks inside the sheet do not.

**2026-12-10 Quick Add composition (approved).** With the keypad closed the
Ticket sheet shrinks to its content (maximum `94dvh`) instead of stretching to a
fixed height; opening the keypad restores the fixed height for the tray. The
Category block has one header line — `CATEGORY` left, `ALL CATEGORIES ›` right —
above the 4 × 2 stamps, replacing the centred All Categories row. Paid with and
Split with sit in one Details paper card, separated by a dashed rule, rather
than two floating cards.

## Where design explorations live

Throwaway visual exploration follows `.cursor/rules/design.mdc` and writes
single-screen HTML into `.superdesign/design_iterations/`. That folder is a
sketchbook, and the rule applies only there. **Approved module design is only
real once it is applied to the React components with scoped CSS**; design JSON
and harness HTML are never production data or a runtime fallback.

## How a UI change is proven

A green build is not evidence that a screen looks right. The protocol is in
`docs/agents/visual-verification.md`. In short: name the approved reference,
capture the current state, change only what was asked, capture the result at
320 / 390 / 430 CSS px, compare hierarchy, spacing, type, alignment and
interaction states, then check accessibility and overflow. Screenshots come
from the existing Playwright visual pattern
(`e2e/home-ui-visual.spec.ts` → `test-results/home-ui/`, which is gitignored).

For the primary device, **Honor Magic 7 Pro**, use the 390–430 CSS px band. Do
not use the physical 1280 × 2800 resolution as a viewport width.

## Measured contrast (2026-12-09 audit)

WCAG 2.1 ratios computed from the shipped `denim-paper.css` values. AA body text
needs `4.5:1`; large text needs `3.0:1`.

| Pair | Ratio | Verdict |
| --- | --- | --- |
| `--tt-ink` on `--tt-paper` | 11.20 | PASS |
| `--tt-ink` on `--tt-surface` | 11.93 | PASS |
| `--tt-secondary` on `--tt-paper` | 5.32 | PASS |
| `--tt-primary` on `--tt-paper` | 5.56 | PASS |
| `#FFFFFF` on `--tt-primary` | 6.06 | PASS |
| `--tt-expense` on `--tt-paper` | 5.39 | PASS |
| `--tt-income` on `--tt-paper` | 5.68 | PASS |
| `--tt-muted` (`#7D8790`) on `--tt-paper` | 3.36 | FAIL for body text |

`--tt-muted` is the one risk. It is defined but **consumed by no rule**, so the
product currently never renders it. `--ms-text-muted` resolves to
`--tt-secondary` (`5.32:1`, PASS), which is what muted text actually uses. If a
screen starts using `--tt-muted` for real copy, it needs a darker value first.

## Uncertain or inferred

Recorded honestly so nobody treats a guess as an approved decision.

- **Honor Magic 7 Pro CSS viewport.** Inferred as approximately
  `427 × 933` CSS px (1280 × 2800 physical at density 3.0). Not confirmed on
  the physical device. Treat 390–430 as the design band and verify on hardware
  before claiming device-level QA.
- Expense/income semantics above are verified in Denim & Paper. Ticket Stub
  keeps the same semantic mapping: coral ink means expense or money owed, sage
  means income or money owed to you.
- The `font-size` values above are the ones observed in `src/index.css`; there is
  no formal type-scale token set. Do not invent one without approval.
- `src/matte-paper.css` and `src/paper-system.css` are unreferenced. It is not
  recorded *why* they were left in the tree — they may be a deliberately kept
  alternative direction. Deleting them is a separate decision, not a design
  audit action.
- The adopted card shadow (`--tt-shadow-card`) and the number of elevation steps
  that screens actually use were not audited screen by screen.
