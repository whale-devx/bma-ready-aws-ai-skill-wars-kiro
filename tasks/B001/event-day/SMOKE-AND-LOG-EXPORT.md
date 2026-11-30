# Smoke and log export procedure

Status: steps written by MOB on 2026-11-30. Not yet confirmed by a run, see Results. Run each step on the team laptop and record the result in MOB-02. Steps marked UNKNOWN depend on information the organizer has not provided in writing.

## Credential and runtime smoke

1. Run `kiro-cli whoami`. Record the account shown. It must be the event-issued credential. On 2026-11-30 it showed a different, non-event email, so this check is still open.
2. Run `bun install --frozen-lockfile`. Expect exit 0.
3. Run `bun run lint`, `bun run typecheck` and `bun run test:unit`. Expect exit 0.
4. Start the server and run `curl -i http://127.0.0.1:3199/api/health`. Expect 200 and `{"status":"ok"}`.
5. Bounded Kiro smoke: UNKNOWN until U004-01 exists. When it does, record the exact command, a hard timeout, the exit status and a redacted trace. A live failure must return 503 or 504 and must never be replaced by a stored result.
6. Never write a credential into a file, issue, chat output or log. Record only the account name and the result.

## Kiro Activity Log export

1. Start the event Kiro session when the event opens, and note the start time in Bangkok time.
2. The organizer's export method and JSON format: UNKNOWN. Ask the organizer on site and record the answer here before relying on it.
   Candidate methods from the [Kiro CLI session management docs](https://kiro.dev/docs/cli/chat/session-management/), checked on 2026-11-30. None of them is named "Activity Log", so use one only after the organizer confirms it:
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
| 2026-11-30 11:10 | Event credential | Not confirmed. The logged-in account was not confirmed as the event-issued credential, so the bounded smoke (step 5) was not run. |
| 2026-11-30 11:10 | Runtime checks (steps 2–4) | `bun run lint`, `bun run typecheck`, `bun run test:unit` and `bun run build` passed on the M1 branch. See the M1 pull request. |
| 2026-11-30 11:10 | Log export method | Pending. The organizer's export method has not been obtained. Candidate methods are listed in step 2 of the export section. |
