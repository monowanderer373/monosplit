# Skill inventory

Audit-first record of the skills this repository depends on. Update this file
whenever a skill is added, updated, or removed — not on a schedule.

**Audit date:** 2026-12-09 (V2.1 re-verification, same day as V2.0)
**Environment:** Cursor **3.33.38** on Windows (V2.0 recorded 3.33.23 — the app
updated; no configuration changed). Subagents in `.cursor/agents/`, project
skills in `.cursor/skills/`, user skills in `~/.cursor/skills/`, plugin cache in
`~/.cursor/plugins/cache/cursor-public/`.

## Install policy

1. Search every root before installing anything.
2. Reuse an identical install. Do not create a second copy.
3. Update an outdated install only when the change is additive; back up first.
4. Never overwrite a locally customized skill.
5. Prefer project scope for repo-specific capability; leave user-authored global
   skills where the user put them.
6. No unattended updates. No installs merely because a skill is popular.
7. Run `git -C <clone> rev-parse HEAD` and compare `SKILL.md` hashes before
   trusting this table.

## Installed for this project (`.cursor/skills/`)

Ten skill directories. The recurring "eight versus nine" discrepancy is resolved:
**eight third-party skills were installed** in V2.0 and **`monosplit-context` is a
pre-existing project skill** (not installed), giving **nine directories**. V2.2
added a tenth, `react-best-practices`.

| Skill | Status | Upstream | Commit / version | `SKILL.md` SHA-256 (first 16) | Assigned to |
| --- | --- | --- | --- | --- | --- |
| `impeccable` | INSTALLED | pbakaus/impeccable | `446a8aa` | `05AFA07DF7C803B9` | designer, reviewer |
| `ui-ux-pro-max` | INSTALLED | nextlevelbuilder/ui-ux-pro-max-skill | `9ea32ac` | `409044746849293D` | designer |
| `emil-design-eng` | INSTALLED | emilkowalski/skills | `fba220c` | `9B54D1A70CAE6B69` | designer |
| `animate` (dir `emil-animate`) | INSTALLED | emilkowalski/skills | `fba220c` | `FD5E5FFFD62A152D` | designer |
| `web-design-guidelines` | INSTALLED | vercel-labs/agent-skills | `5a37a63` | `5A9D26E34BA5A054` | reviewer |
| `supabase-postgres-best-practices` | INSTALLED | supabase/agent-skills | `c9be0e9` | `4D7D1BD60F2AD7FD` | developer |
| `systematic-debugging` | INSTALLED | obra/superpowers | `22f0b46` | `51C6435D98C83C42` | developer |
| `verification-before-completion` | INSTALLED | obra/superpowers | `22f0b46` | `2BEFE7FC55BCADAA` | reviewer, developer |
| `react-best-practices` | **ADAPTED** | vercel/vercel-plugin | plugin 0.53.0, skill 1.0.0 | local rewrite — see below | developer |
| `monosplit-context` | REUSED (pre-existing) | this repository | — | `A4712ED2195C76F5` | all roles |

**Discovery verified in a fresh session on 2026-12-09:** every skill resolves,
each with a valid `name` and `description` in its frontmatter. No project skill is
shadowed by a user skill. `emil-animate` declares `name: animate` internally but
is discovered under its directory name, so the two names are the same skill — do
not "fix" one into a duplicate.

Installed from a `--depth 1` clone, files copied unmodified except:

- `ui-ux-pro-max/scripts/tests/` removed (upstream development tests, ~1MB, not
  used by the skill at runtime).
- `emil-animate` keeps the upstream folder name `animate` in its frontmatter; the
  directory is prefixed only to avoid a future name collision.
- `react-best-practices` is a deliberate React-only adaptation; see its
  `ADAPTATION.md` and the entry below.

Total added to the repository is ~5.8 MB across the nine third-party skills
(`react-best-practices` contributes only 95 KB because the Next.js half was
dropped). Every other installed `SKILL.md` is unmodified and diffable against
upstream.

### `react-best-practices` — adapted install (V2.2)

| Item | Value |
| --- | --- |
| Upstream | `vercel/vercel-plugin`, skill `react-best-practices`, skill version 1.0.0 |
| Plugin version | 0.53.0 |
| Source used | local plugin cache `~/.cursor/plugins/cache/cursor-public/vercel/3b472643…` (no network install) |
| Licence | **Apache-2.0**, Copyright 2026 Vercel, Inc. — `LICENSE` included |
| Scope | project only |
| Supporting files | 56 rule files under `rules/`, `ADAPTATION.md`, `LICENSE` |
| Runtime dependencies | none (markdown only) |
| Customization | **modified** — Next.js/RSC content removed |
| Assigned to | developer role; also useful in self-review |

Removed: 10 `server-*` (React Server Components / SSR) rules,
`async-api-routes` (Next route handlers), `bundle-dynamic-imports`
(`next/dynamic`), and both `rendering-hydration-*` rules. Also not copied: the
112 KB compiled Next.js `AGENTS.md` and the 76-file pristine `upstream/`
duplicate. `SKILL.md` was rewritten to drop Next.js framing, the `server-`
category and the `app/components` path patterns, and to state that financial
correctness and `DESIGN.md` outrank any performance suggestion.

Because `SKILL.md` is a local rewrite, its hash will never match upstream. Do not
treat that as corruption, and do not refresh the directory without re-applying the
same exclusions.

**Re-adaptation procedure** (follow this instead of overwriting on any upstream
update):

1. Read the new upstream `SKILL.md` and `metadata.json`; note the new version.
2. Copy only `SKILL.md` and `rules/` into `.cursor/skills/react-best-practices/`.
3. Delete `rules/server-*.md`, `rules/async-api-routes.md`,
   `rules/bundle-dynamic-imports.md`, `rules/rendering-hydration-no-flicker.md`
   and `rules/rendering-hydration-suppress-warning.md`. Check the new version for
   any additional readme asserting server/RSC behaviour and remove it too.
4. Do not copy `upstream/`, or any compiled all-in-one guide.
5. Rewrite `SKILL.md`: keep the `name`, replace the description with the
   React 19 / Vite wording, drop the `server-` category and its priority row,
   drop `app/components` path patterns, and keep the project-constraints section.
6. Re-add `LICENSE` if the upstream licence text changed, and update this table's
   version fields.
7. Confirm discovery in a new session and that the skill no longer mentions
   Next.js, RSC, SSR hydration or server actions.

The uncommitted `ADAPTATION.md` in the skill directory carries the same record in
more detail; this section is the copy that survives cloning, because the skill
directory is deliberately git-ignored (see the licence section below).

### `impeccable` — capability audit and launcher status

Skill version 4.13.1 (Apache-2.0), engine pinned to **0.1.35**. The skill is
markdown-first: 24 command playbooks, craft floor, critique rubric and mode
guidance all work by reading files. A separate compiled **engine** powers the
interactive and automated parts.

**Engine is not installed.** `~/.impeccable` does not exist, `IMPECCABLE_BIN` is
unset, and the skill ships no `bin/windows-x64/impeccable.exe`. Every launcher
call therefore goes down the download path.

Verified from `.cursor/skills/impeccable/scripts/impeccable.cmd`,
`VERSION` and `engine-checksums.txt`:

| Item | Value |
| --- | --- |
| Release base | `https://github.com/pbakaus/impeccable/releases/download` |
| Tag / asset | `engine-v0.1.35` / `impeccable-windows-x64.exe` |
| SHA-256 | `e1c43dcb3affab0c6a06e37ecdba4a81f10f05b904ae918164636542901e1bd8` |
| Platforms in manifest | darwin-arm64, darwin-x64, linux-x64, linux-arm64, **windows-x64 only** (no Windows arm64; ARM64 Windows falls back to x64) |
| Cache | `%USERPROFILE%\.impeccable\bin\0.1.35\`, plus a `.verified` stamp |
| Transport | `curl.exe`; requires network on first run only |
| Integrity | `certutil -hashfile … SHA256` against the pinned manifest, compared case-insensitively; **fails closed** on mismatch, empty file, or vanished file |
| Hardening already present | sets `NoDefaultCurrentDirectoryInExePath` so a project-local `impeccable.exe` cannot be picked up; probes a candidate binary with `engine-probe` and rejects the retired 3.x npm CLI; verifies a sibling binary's reported version against `VERSION` |
| Version pin check | `engine-checksums.txt` has **no** Windows-arm64 line, so the launcher skips that asset rather than guessing |

**What the engine touches if run:** it is a self-contained binary launched with
the project as its working directory. It reads `PRODUCT.md` and `DESIGN.md`,
reads project source, and for `shot` / `live` / `generate` drives a local browser
against a running dev server. It needs write access to its cache and read access
to the project. Nothing in the launcher handles credentials, but a binary with
the project as cwd can read anything in it, including `.env`. It is not required
for editing or planning.

**Degraded mode (current, and upstream-supported).** Impeccable's own SKILL.md
specifies the fallback: do not retry the launcher; say "Context loading did not
run; I'll read the existing project context directly"; then read `DESIGN.md`
directly, follow the same playbooks, and read `reference/craft-floor.md`
immediately before any UI edit.

| Capability | Degraded mode |
| --- | --- |
| 24 command playbooks, craft floor, critique rubric, mode guidance | **Available** — reference files only |
| Reading and applying `DESIGN.md` / product context by hand | **Available** |
| Manual design critique, audit against a checklist, copy and spacing review | **Available** |
| `impeccable context` (automatic context assembly) | **Unavailable** |
| `shot` (engine-captured screenshots) | **Unavailable** — use Playwright instead |
| `live` / `generate` (in-browser variant iteration) | **Unavailable** |
| `pin`, `foundations` script, automated detectors | **Unavailable** |

**Decision: stay in degraded mode.** The launcher's own integrity handling is
good, but the binary content is unreviewed and closed to inspection here, and
every lost capability has a working substitute in this repository (Playwright +
`e2e/home-ui-visual.spec.ts`, and direct reading of `DESIGN.md`).

Enabling full capability is a single, explicit action requiring the user's
approval. It is not a routine step: download `impeccable-windows-x64.exe` for
0.1.35, confirm the SHA-256 above, run a security review of the binary, then
either let the launcher fetch it or place it at the cache path and set
`IMPECCABLE_BIN`. Do not execute it before that review, and do not disable
antivirus or TLS inspection to make it work.

`ui-ux-pro-max` needs Python 3 (verified: `python` → 3.12.10). It runs local
scripts against bundled CSVs with no network access and no external packages.
`emil-*`, `web-design-guidelines`, `supabase-postgres-best-practices`,
`systematic-debugging` and `verification-before-completion` are markdown only.

## Reused, not reinstalled

| Capability | Where it already lives | Decision |
| --- | --- | --- |
| Vercel React best practices | `~/.cursor/plugins/cache/cursor-public/vercel/3b472643…/skills/react-best-practices` | **RESOLVED in V2.2.** The `vercel` plugin is in `~/.cursor/plugins-disabled/vercel`, so its skills were not offered; V2.0's "REUSED" note was wrong and V2.1's "NOT AVAILABLE" was accurate at the time. The single skill is now installed at project scope as a React-only adaptation (see the table above). The plugin was deliberately not re-enabled. |
| Matt Pocock `tdd` | `~/.cursor/skills/tdd` | REUSED. SHA-256 `969583080CAF842A…`, identical to `mattpocock/skills@1fffdf0`. Still discoverable. |
| Matt Pocock `code-review` | `~/.cursor/skills/code-review` | UPDATED in V2.0. SHA-256 `479120F4…`, byte-identical to upstream. Still discoverable. Previous revision preserved at `~/.cursor/skill-backups/code-review-2026-12-09/SKILL.md` (moved out of `~/.cursor/skills/.backup/` in V2.1 so it can never be discovered as a second `code-review`). |
| Other Matt Pocock skills (`ask-matt`, `grilling`, `domain-modeling`, `codebase-design`, `diagnosing-bugs`, `implement`, `pr`, `retro`, `to-spec`, `to-tickets`, `grill-with-docs`, `setup-matt-pocock-skills`, `writing-for-agents`, `improve-codebase-architecture`, `implement-spec`) | `~/.cursor/skills/` | LEFT AS INSTALLED. Not in this task's scope; all still resolve. |
| Superpowers plugin | `~/.cursor/plugins/cache/cursor-public/superpowers` v6.1.1 | NOT ACTIVE (its skills are not offered to the agent), so the two needed skills were installed at project scope from upstream v7.0.2 instead. |

Duplicate roots: the same Matt Pocock and `supabase-*` skills also exist under
`~/.agents/skills/`. **Verified 2026-12-09:** discovery de-duplicates by name and
prefers `~/.cursor/skills-cursor/` then `~/.cursor/skills/` — `tdd` and
`code-review` each appear exactly once, resolving to `~/.cursor/skills/`. Nothing
was deleted; removing user-global skills needs the user's explicit authorization.

**Backup location changed in V2.1.** The previous `code-review` revision lived at
`~/.cursor/skills/.backup/`, inside the discovery root. It was not being
discovered, but a future change to recursive discovery would have registered a
second `code-review`. It now lives at
`~/.cursor/skill-backups/code-review-2026-12-09/SKILL.md`, outside every skill
root. `~/.cursor/skills/` contains no dot-directories.

## Not installed, and why

| Requested | Verdict |
| --- | --- |
| Vercel `next-best-practices` / `vercel-labs/next-skills` | NOT APPLICABLE. Tabby Tally is a Vite SPA; Next.js guidance would be actively misleading. The upstream repo is also a tombstone — it now only points at `vercel/next.js/tree/canary/skills` (`c522619`). |
| Remaining `emilkowalski/skills` (22 total) | Deliberately omitted. `emil-design-eng` + `animate` cover the requested interaction and motion work; the rest target SwiftUI, React Native, library selection and full redesigns. |
| Remaining `obra/superpowers` (15 skills) | Deliberately omitted. The mandatory multi-stage planning, brainstorming and plan-execution workflows would conflict with the Level 1 workflow in `AGENTS.md`. |
| `supabase/supabase` skill | Not needed. It is an MCP-oriented general Supabase skill; the project already has `supabase-database`, `supabase-auth`, `sql-optimization` and the postgres best-practices skill. |
| `web-design-guidelines` from the Vercel plugin | Not present in the plugin cache; installed from `vercel-labs/agent-skills` instead. |

## Portability — reproducing this environment elsewhere

The project skills are committed with the repository, so a clone already has
them. The gap is the **global** layer, which lives outside git.

### What travels with the repository

- `.cursor/skills/` — all nine project skills and `monosplit-context`.
- `.cursor/agents/` — the three subagent definitions.
- `.cursor/rules/design.mdc` — the scoped sketchbook rule.
- `AGENTS.md`, `DESIGN.md`, `CONTEXT.md`, `docs/agents/`.
- Runtime dependency for `ui-ux-pro-max`: Python 3 (verified 3.12.10). It reads
  bundled CSVs and needs no network and no extra packages.

### What must be installed separately, per machine

| Item | Why it is not in git | Bootstrap |
| --- | --- | --- |
| Matt Pocock `tdd`, `code-review` | User-global by convention | Install from `mattpocock/skills` and verify SHA-256 `969583080CAF842A…` / `479120F4…`. |
| `component-generator`, `responsive-layout`, `sql-*`, `supabase-*` user skills | User-global | Only needed if you rely on them; the project skills cover the essential paths. |
| Cursor itself, 3.33.x | Application | Subagent behaviour differs by build; record the version in the session report. |
| Playwright browsers | `node_modules` is not committed | `npm ci` then `npx playwright install`. |

### Deliberately excluded from git

Credentials and `.env` files; downloaded executables (the Impeccable engine
binary); caches; `test-results/` screenshots; `~/.cursor/skill-backups/`;
machine-specific settings; `.superdesign/design_iterations/` output and the
`.tmp-*` scratch folders.

### Licence status (upstream inspected, not assumed)

A missing local `LICENSE` file does **not** mean the upstream project is
unlicensed. The upstream licences were inspected for this audit:

| Skill | Upstream licence | Evidence |
| --- | --- | --- |
| `react-best-practices` | **Apache-2.0** | `LICENSE` in the Vercel plugin: "Copyright 2026 Vercel, Inc. … Apache License, Version 2.0". Copied into the skill directory. |
| `impeccable` | **Apache-2.0** | Declared in `SKILL.md` frontmatter (`license: Apache 2.0`); upstream repo `pbakaus/impeccable`. |
| `supabase-postgres-best-practices` | **MIT** | Declared in `SKILL.md` frontmatter (`license: MIT`); upstream `supabase/agent-skills`. |
| `web-design-guidelines` | MIT (per inventory) | Upstream `vercel-labs/agent-skills`. Not re-verified from a licence file in this pass. |
| `ui-ux-pro-max`, `emil-design-eng`, `emil-animate`, `systematic-debugging`, `verification-before-completion` | **not recorded locally** | Frontmatter carries no licence field and no `LICENSE` was copied. The upstream repos are `nextlevelbuilder/ui-ux-pro-max-skill`, `emilkowalski/skills`, `obra/superpowers`; the licence must be read from those before redistribution. |

Obligations if these directories are published:

- **Apache-2.0** requires shipping the full licence text and any `NOTICE`.
  Satisfied for `react-best-practices` (licence included). **Not satisfied** for
  `impeccable`.
- **MIT** requires the copyright and permission notice. **Not satisfied** for
  `supabase-postgres-best-practices`.
- The five with no recorded licence have **no confirmed grant** yet.

Verification performed: no `.exe`, `.dll`, `.so`, `.dylib`, `.bin`, `.msi` files,
no `.env`/`.pem`/`.key` files, and no `sk-`, `eyJhbGciOi`, `AKIA` or service-role
patterns anywhere under `.cursor/skills` or `.cursor/agents`.

**Decision for the proposed commit.** Track project-authored artefacts and leave
the third-party skill directories out of git until each has its licence text.
They stay on disk, stay discoverable, and are reproducible from the table and the
bootstrap below. This is a commit-scope decision, not a runtime dependency.

**Enforced by `.gitignore`:** the nine third-party directories are listed
explicitly, so a broad `git add .` cannot pick them up. `monosplit-context` is
project-authored and is not ignored. Removing the ignore lines is a deliberate
action, not an accident.

- **Track:** `.cursor/agents/`, `.cursor/rules/`, `AGENTS.md`, `DESIGN.md`,
  `CLAUDE.md`, `CONTEXT.md`, `docs/agents/`, `docs/WORK_LOG.md`,
  `docs/PROJECT_STATUS.md`, and `monosplit-context` (ours).
- **Exclude:** the nine third-party skill directories, credentials, binaries,
  caches, `.tmp-*`, `.superdesign/` output, user backups, machine-specific proxy
  settings and any Modelsfair configuration.

### Concise bootstrap

Each entry in the installed table can be reproduced from its pinned commit. The
pattern, per skill:

```bash
tmp=$(mktemp -d)
git clone --quiet --no-checkout https://github.com/pbakaus/impeccable "$tmp/s"
git -C "$tmp/s" checkout --quiet 446a8aa
cp -R "$tmp/s/skills/impeccable" .cursor/skills/impeccable
rm -rf "$tmp/s"
# verify the copy is what the table recorded
sha256sum .cursor/skills/impeccable/SKILL.md   # expect 05AFA07DF7C803B9…
```

Repositories and commits are in the installed table above. Verify the `SKILL.md`
hash after copying; a mismatch means the upstream reference moved and the table
must be re-audited rather than silently accepting the change. `ui-ux-pro-max`
additionally needs Python 3 and its `scripts/tests/` directory is dropped.

### Auto-update policy

None. No scheduled updates, no install-on-demand. A skill changes only when a
task needs the change, and the change is recorded in this table.

## Maintenance

- Check upstream: `git clone --depth 1 <repo>` to a temp dir, compare
  `git rev-parse HEAD` with the table, then diff `SKILL.md`.
- Update only on additive, compatible changes; back up the previous file first
  and record the old and new hash here.
- Preserve any local edit. If upstream and a local edit conflict, report it
  rather than resolving it silently.
- After any update, confirm the skill is still discoverable from a fresh session.
- No scheduled or automatic updates.
