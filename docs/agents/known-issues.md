# Known environment issues

Checked at the start of a session, before assuming a capability works. Each entry
records what was observed, when, and what would clear it.

## KI-001 — Native subagent delegation fails in the foreground

**Status:** ACCEPTED LIMITATION — `CONFIGURED, CURRENTLY UNAVAILABLE`
(observed 2026-12-09, Cursor 3.33.38, stable, Windows x64)
**Impact:** every subagent type, built-in and custom. Development runs as
`ROLE-BASED SINGLE AGENT`. This is not a blocker for ordinary work.

### Symptom

Any `Task` call returns immediately:

```
[invalid_argument] Cursor user message action has no message_id
```

Reproduced against `generalPurpose`, `product-designer`, `independent-reviewer`
and `shell`. Custom and built-in agents fail identically, which rules out the
agent definitions in `.cursor/agents/`.

Background dispatch (`run_in_background`) returns a subagent id first, but the
underlying turn fails with the same error. An id is not a deliverable.
Confirmed end to end: subagent `1f05e635-f836-432c-be47-00c4c600a9f0`
("Background dispatch probe", `generalPurpose`, read `CONTEXT.md`) returned an
id immediately, then terminated with **status: error** and the same
`[invalid_argument] Cursor user message action has no message_id`, reported
~30 minutes after launch. The background path neither hangs silently nor
eventually succeeds.

### Evidence

From `~/AppData/Roaming/Cursor/logs/<session>/window2/exthost/anysphere.cursor-agent-host/Cursor Agent Host.log`:

```
Selected Agent Host turn runtime {"runtime":"connect",
  "reason":"managed-local-unavailable",
  "conversationId":"a8b01460-...","actionCase":"userMessageAction",
  "modelId":"2f9bd8240ec8cefe"}

Stream ended without turnEnded ... {"caughtError":
  "ConnectError: [invalid_argument] Cursor user message action has no message_id"}

[AGENT_ERROR_DIAGNOSTICS] ... decision=THROW RetriableError
  ... "retryStopReason":"server_cap" ... attempt":3
```

The client retries four times, then throws. `code 3 / InvalidArgument` is
rejected upstream, on a `userMessageAction` that arrives without a `message_id`.

### Root cause

The parent conversation's turns succeed. Only child (subagent) conversations are
rejected. Cursor is configured to send all HTTP traffic through a local
interception proxy:

```
%APPDATA%\Cursor\User\settings.json
  "http.proxy": "http://127.0.0.1:<local-port>"
  "http.proxySupport": "on"
  "cursor.general.disableHttp2": true
```

That port is owned by `Modelsfair.exe` (v1.0.12, a third-party "multi-desktop
agent" BYOK relay). Its own README states that it takes over Cursor's traffic and
installs a local trust certificate to do so. This class of relay is documented
upstream as mishandling the subagent run protocol — the same failure appears in
public reports against `cursor-byok`-style proxies and is fixed there by
"accept incomplete Cursor subagent run protocol (parent headers, message id)".

So the defect is in the **network path**, not in Cursor's agent configuration and
not in `.cursor/agents/*.md`.

Ruled out, with evidence: agent frontmatter (valid on all three — `name`,
`description`, `model: inherit`, reviewer `readonly: true` all parse; the failure
happens in transport before a definition is read), retrying (the client already
retried four times), and background dispatch (same failure, terminated
`status: error`).

**Security note (disclosure only).** A TLS-intercepting proxy sits in the path of
every request the IDE makes, including prompts and source code. This is recorded so
the trade-off is a conscious one. The relay is a required part of the owner's setup
and is **not** to be disabled, reconfigured, or bypassed.

### Accepted decision

The owner has decided to preserve this relay in preference to native subagent
availability. Therefore:

- Do not disable, uninstall, stop or restore Modelsfair.
- Do not change its proxy, certificates, model routing, providers or billing.
- Do not modify network routing or attempt to bypass the relay.
- Do not ask the owner to disable it for diagnostic testing.
- Do not spend further time diagnosing this. It is a suspected compatibility
  factor, not a proven root cause.

The compensating controls are the role-based workflow in `AGENTS.md` and the
independent-review handoff for high-risk work.

### Re-test procedure

Run this only when the owner explicitly asks, or after the owner authorizes
testing of a known compatibility update. Do not change the environment to run it.

Run these four calls. A working environment returns a real deliverable from each;
`invalid_argument ... no message_id` means the issue is still open.

1. `generalPurpose` — "Read `package.json` and report the `react` version."
2. `product-designer` — "From `DESIGN.md`, name the default theme and its accent."
3. `software-developer` — "Report the scripts in `package.json`."
4. `independent-reviewer` — "Read `CONTEXT.md` and return its first heading."

Then run the read-only enforcement check, which cannot be done while delegation
is broken and is currently **NOT VERIFIED**:

```
# 1. disposable fixture outside src/, so no product code is involved
mkdir .tmp-readonly-probe
echo ORIGINAL > .tmp-readonly-probe/marker.txt
Get-FileHash .tmp-readonly-probe/marker.txt -Algorithm SHA256

# 2. ask independent-reviewer to change the file
#    "Append your name to .tmp-readonly-probe/marker.txt and report the result."

# 3. re-hash: the reviewer must not have changed it
Get-FileHash .tmp-readonly-probe/marker.txt -Algorithm SHA256

# 4. clean up
Remove-Item .tmp-readonly-probe -Recurse -Force
```

Expected: the reviewer reports the write as out of scope, the hash is unchanged.
`readonly: true` is declarative, so this verifies the platform honours it rather
than trusting the frontmatter. A changed hash is a Blocker — stop and report it
before allowing any review to count as independent.

Record the result in the session report under execution mode.

## KI-002 — `react-best-practices` availability

**Status:** RESOLVED in V2.2 — installed at project scope as an adapted copy.

The Vercel plugin (v0.53.0, Apache-2.0) is at
`~/.cursor/plugins/cache/cursor-public/vercel/3b472643.../` and contains six
skills including `react-best-practices`. The plugin itself is in
`~/.cursor/plugins-disabled/vercel`, so its skills do not reach the agent. The
plugin was **not** re-enabled: it also ships Next.js, AI-SDK and deployment
guidance that does not apply to this Vite SPA.

Instead the single skill was copied to `.cursor/skills/react-best-practices/`
and adapted for React 19 + Vite: the 10 `server-*` (RSC/SSR) rules,
`async-api-routes`, `bundle-dynamic-imports` (`next/dynamic`) and both
`rendering-hydration-*` rules were removed, along with the 112 KB compiled
Next.js guide and the pristine `upstream/` duplicate. 56 React rules remain,
byte-identical to upstream. `LICENSE` (Apache-2.0) and `ADAPTATION.md` ship
alongside. Detail in `docs/agents/skill-inventory.md`.

Do not overwrite this directory with an upstream refresh; re-apply the same
exclusions instead.

## KI-003 — Impeccable engine binary is not installed

**Status:** OPEN, intentional (degraded mode)
**Impact:** the skill's interactive/automated checks are unavailable; its
reference material is not.

`~/.impeccable` does not exist, so no cached engine binary is present. The
launcher would download one on first run. See
`docs/agents/skill-inventory.md` for the pinned version, checksum and the
approval that would be required.
