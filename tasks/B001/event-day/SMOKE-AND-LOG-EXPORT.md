# Smoke and log export procedure

Status: steps written by MOB on 2026-11-30. The credential smoke passed and MOB confirmed the log export method. See Results. Run each step on the team laptop and record the result in MOB-02. Steps marked UNKNOWN depend on information the organizer has not provided in writing.

## Credential and runtime smoke

1. Run `kiro-cli whoami`. Record the account shown. It must be the event-issued credential. MOB confirmed the logged-in account on 2026-11-30 at 11:17.
2. Run `bun install --frozen-lockfile`. Expect exit 0.
3. Run `bun run lint`, `bun run typecheck` and `bun run test:unit`. Expect exit 0.
4. Start the server and run `curl -i http://127.0.0.1:3199/api/health`. Expect 200 and `{"status":"ok"}`.
5. Bounded Kiro smoke: call `createKiroInvoke` from `packages/api/src/kiro/invoke.ts` once with a short synthetic prompt and a hard deadline. Record the arguments, stage, result and duration, with no secrets. A live failure must return 503 or 504 and must never be replaced by a stored result.
6. Never write a credential into a file, issue, chat output or log. Record only the account name and the result.

## Kiro Activity Log export

1. Start the event Kiro session when the event opens, and note the start time in Bangkok time.
2. Export method: MOB (`whale-devx`) confirmed on 2026-11-30 that the Kiro Activity Log is exported from the Kiro IDE Command Palette (Cmd+Shift+P). The exact command name is not recorded here; pick the export entry in the palette.
   Fallback options from the [Kiro CLI session management docs](https://kiro.dev/docs/cli/chat/session-management/), checked on 2026-11-30. Use them only if the Kiro IDE export is unavailable:
   - `/chat save <file>.zip` inside a V3 session saves a session archive. It is a zip file, not JSON.
   - `/chat save-via-script <script-path>` passes the session as JSON to a script on stdin.
   - `kiro-cli chat --list-sessions --format json` lists saved sessions as JSON. It holds session metadata, not the conversation.
   - The team also works in Kiro IDE, which may have its own export. Not checked.
3. After the last required task ends, export every relevant session as JSON.
4. Check the file: it opens as valid JSON, every session is dated 2026-11-30 and none comes from a pre-event session.
5. Scan the file for secrets and credentials before submitting, for example with `gitleaks dir <path>`, and review the result by hand. Record the scan result.
6. Submit the log with the repository by 14:00 and keep the submission receipt.

## Results

| Date (ICT) | Step | Result |
|---|---|---|
| 2026-11-30 11:10 | Kiro CLI version | `kiro-cli 3.7.1` |
| 2026-11-30 11:10 | Event credential | Not confirmed at this time, so the smoke was not run. |
| 2026-11-30 11:17 | Event credential | Confirmed by MOB (`whale-devx`): the logged-in IAM Identity Center account is the event-issued credential. |
| 2026-11-30 11:18 | Bounded smoke (step 5), before the parser fix | One synthetic `classify` call through `createKiroInvoke` with a 60 s deadline returned `failure` after 9.8 s. The CLI exited 0; the stream parser expected a different event shape. Fixed in pull request #21. |
| 2026-11-30 11:19 | Bounded smoke (step 5), after the fix | The same call returned `{"probe":"ok","sum":2}` in 8.7 s. Arguments: `chat --v3 --no-interactive --output-format stream-json --trust-tools=`. The prompt was synthetic, with no resident data. |
| 2026-11-30 11:20 | Deadline | A synthetic `explain` call with a 1.5 s deadline returned `timeout` at 1.51 s, and no `kiro-cli chat` process was left running. |
| 2026-11-30 11:10 | Runtime checks (steps 2–4) | `bun run lint`, `bun run typecheck`, `bun run test:unit` and `bun run build` passed on the M1 branch. See the M1 pull request. |
| 2026-11-30 11:10 | Log export method | Pending. The organizer's export method has not been obtained. Candidate methods are listed in step 2 of the export section. |
| 2026-11-30 11:25 | Log export method | Confirmed by MOB: Kiro IDE Command Palette (Cmd+Shift+P) export. The export itself happens at DEMO-03, after the last Kiro work. |
