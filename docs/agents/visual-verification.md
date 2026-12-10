# Visual verification protocol

How a UI change is proven. A passing build, a green test run or a clean diff is
**not** evidence that a screen looks or behaves right.

## What is actually available

Verified 2026-12-09. Do not assume more than this:

| Capability | State | Notes |
| --- | --- | --- |
| Playwright + Chromium/Edge | **Available** | `@playwright/test` 1.62.1 installed; `playwright.config.ts` defines `mobile-chromium` on the Pixel 7 profile (412 × 915). `npm run test:e2e`. |
| Existing visual-test pattern | **Available** | `e2e/home-ui-visual.spec.ts` sets explicit viewport widths, asserts DOM geometry, checks overflow, and writes PNGs to `test-results/home-ui/`. Copy this pattern. |
| In-editor browser (screenshot + snapshot) | **Available** | `cursor-ide-browser`. Good for a quick look and for accessibility-tree snapshots. No tab was open at audit time; open one before relying on it. |
| Figma MCP | **NOT AVAILABLE** | No Figma MCP server is configured (`~/.cursor/mcp.json` has Notion only). A disabled `figma` plugin exists in the cache; it is not connected. |
| Paper MCP | **NOT AVAILABLE** | Not configured anywhere. |
| Hosted screenshot diffing service | **NOT AVAILABLE** | No baseline store is configured; do not claim visual-regression coverage. |

Only the first three can be cited as evidence. Anything else is `NOT VERIFIED`.

## Viewports

Use CSS widths, never physical resolution:

- `320` — smallest supported. Must not overflow.
- `390` — primary phone target.
- `430` — large phone. Upper end of the Honor Magic 7 Pro design band.
- `412 × 915` — Pixel 7, the automated baseline in CI.

**Honor Magic 7 Pro** is roughly 1280 × 2800 physical at ~3.0 density, which is
about 427 × 933 CSS px. That figure is inferred and has not been confirmed on the
device; it is deliberately not used as a hard breakpoint. Verify on hardware
before claiming device-level QA.

## The seven steps

1. **Name the approved reference.** Which screen, `DESIGN.md` section, sketch, or
   screenshot is the target? If there is no reference, say so and get one before
   changing pixels.
2. **Capture the current state.** Screenshot the screen as it is, at the
   viewports in scope. This is the before-evidence.
3. **Implement only the requested change.** No opportunistic restyling, no token
   invention, no new palette. See `DESIGN.md` provenance labels.
4. **Capture the result** at the same viewports, same data, same scroll position.
5. **Compare** hierarchy, spacing, typography, alignment, and interaction states
   (default, hover, focus-visible, pressed, disabled, loading, empty, error).
6. **Check accessibility and responsiveness.** Keyboard order, visible focus,
   44px targets, labels that are not placeholders, `prefers-reduced-motion`,
   contrast, and no horizontal overflow at 320px.
7. **Record discrepancies and the correction** for each. "Looks fine" is not a
   finding.

## Evidence rules

- A significant visual change needs an actual screenshot. A build log is not one.
- Prefer the Playwright pattern over ad-hoc screenshots: it is reproducible and
  it asserts geometry numerically, which catches a 1px regression that the eye
  misses.
- When you assert geometry, assert numbers — the existing spec checks that the
  nav tray is 48 × 22, the add button 52 × 52, and that their centres align
  within 1px. Do the same for anything you touch.
- Never treat a passing E2E suite as visual approval; most suites assert
  behaviour, not appearance.

## Privacy

`playwright.config.ts` sets `trace`, `screenshot` and `video` to `off`
deliberately: those artifacts can retain authenticated URLs, request headers and
invite tokens. Keep those off globally. When a specific visual test needs a
screenshot, write it into the gitignored `test-results/` tree and never commit it.
No private financial data or private device screenshots go into the repository.

## Recording a visual check in a report

State: the reference used, the viewports captured, the exact command, what
matched, what did not, and the severity of each mismatch. If a viewport or a
state could not be captured, write `NOT VERIFIED` and why.
