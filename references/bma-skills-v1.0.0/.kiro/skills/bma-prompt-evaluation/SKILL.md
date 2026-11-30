---
name: bma-prompt-evaluation
description: "Evaluate Kiro prompts and structured readiness results with fixture-based deterministic assertions, live Kiro regression cases, grounding checks and failure tests."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "84"
  owner: "U002"
  status: "reference-draft"
---

# bma-prompt-evaluation

## Trigger

Evaluate Kiro prompts and structured readiness results with fixture-based deterministic assertions, live Kiro regression cases, grounding checks and failure tests.

## Goal

Detect failures in routing, clarification, grounding and readiness before demo.

## Allowed evidence

Approved contract, reviewed expected results and local fictional fixtures. No external AI evaluator or model API.

## Inputs

Prompt version, dataset revision, contract hash, rules, injected invoke, expected invariants and Kiro availability.

## Workflow

1. Define case IDs and expected behavior independently of the model: valid route, missing material facts, changed input, unsure, unsupported, incomplete coverage, fabricated source, malformed JSON and injection.
2. Use deterministic assertions for shape, allowed enums/IDs, required applicable items, non-applicable exclusions, known/unknown status and mode/data labels. Compare sets rather than wording unless copy is material.
3. Use injected invocations and native node:test for isolated reproducible cases. Include negative tests for false readiness and untrusted model strings. Do not count mocked outputs as live AI quality.
4. For live tests, use authenticated Kiro only with synthetic data; record CLI version, harness, prompt and rule revision, latency, case ID and pass/fail. Run changed-input pair and at least one unresolved case.
5. Calculate pass rate as passed/evaluated with denominator and run mode; list failures and unrun cases. Avoid unsupported accuracy or impact claims.
6. Fix the root cause in owned paths and rerun relevant regressions. Escalate contract conflicts instead of changing expected behavior to make a test pass.

## Outputs

Evaluation report with case matrix, deterministic assertions, observed evidence and separate fixture/live results.

## Failure handling

If live Kiro is unavailable, report not run and use fixture tests for engineering only. Block release on false readiness or unsupported citations.

## Acceptance checks

- [ ] Inject malformed JSON and reject.
- [ ] A fabricated source ID is rejected.
- [ ] Changed-input pair has distinct expected applicable rules.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [Node.js 22 test runner](https://nodejs.org/docs/latest-v22.x/api/test.html)
- [JSON Schema object validation](https://json-schema.org/understanding-json-schema/reference/object)
- [OWASP GenAI prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
- [OWASP GenAI improper output handling](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/)
- [Kiro headless mode](https://kiro.dev/docs/cli/headless/)
