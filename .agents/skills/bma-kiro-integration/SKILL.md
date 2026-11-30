---
name: bma-kiro-integration
description: "Integrate authenticated Kiro CLI on the backend for BMA-Ready; implement bounded headless invocation, restricted capabilities, parsing, validation and disclosed failure recovery."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "89"
  owner: "U004"
  status: "reference-draft"
---

# bma-kiro-integration

## Trigger

Integrate authenticated Kiro CLI on the backend for BMA-Ready; implement bounded headless invocation, restricted capabilities, parsing, validation and disclosed failure recovery.

## Goal

Obtain real Kiro results securely without requiring other units’ unfinished implementation.

## Allowed evidence

Installed CLI help/version, official Kiro docs, approved contract, trusted local configuration and supplied curated rules. No alternate AI providers.

## Inputs

Synthetic validated request, structured prompt, injected invoke interface, authorized CLI credential and approved execution limits.

## Workflow

1. On the actual demo machine, verify CLI version, `kiro-cli whoami`, applicable account permissions, `kiro-cli chat --help` and documented headless flags. Do not print secrets. Confirm Kiro API key availability if required.
2. Run a minimal synthetic headless probe via stdin with a fixed argument list and no permissive tool auto-approval. Explicitly select the verified harness version where applicable. Confirm expected stdout format and real exit behavior before coding the adapter.
3. Use native child process spawning with shell disabled, fixed executable/args, bounded input/output, timeout, limited concurrency and isolated working context. Restrict tools and network according to host permissions; prevent resident input from choosing tools, paths or flags. Avoid inherited unrelated secrets.
4. Treat stdout as untrusted; parse the documented output format and extract only intended model payload; validate against the contract and approved source IDs. Runtime mode comes from the actual adapter, never the AI text.
5. Handle nonzero exit, auth failure, malformed response, process timeout/cancellation and output limit using contract errors. Clean up processes; avoid recording resident text or credentials in logs.
6. Provide fixture-only mode for tests with explicit labels. If headless unavailable, rehearse a visible operator-assisted Kiro exchange that consumes current app input and validated result; do not present replay as live or substitute other AI.

## Outputs

Backend adapter, probe evidence, deterministic injected tests and an honest documented fallback.

## Failure handling

If permissions or CLI format cannot be verified, do not broaden tool trust or expose credentials. Mark live path unavailable and use a disclosed operator-assisted path only if allowed.

## Acceptance checks

- [ ] Mock invoke simulates timeout and malformed response without real credentials.
- [ ] Real synthetic changed-input probe on demo machine is recorded separately.
- [ ] Browser cannot access KIRO_API_KEY; raw output is never executed.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [Kiro headless mode](https://kiro.dev/docs/cli/headless/)
- [Kiro authentication](https://kiro.dev/docs/cli/authentication/)
- [Kiro Agent Skills (CLI)](https://kiro.dev/docs/cli/skills/)
- [Node.js 22 test runner](https://nodejs.org/docs/latest-v22.x/api/test.html)
- [OWASP GenAI prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
- [OWASP GenAI improper output handling](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/)
