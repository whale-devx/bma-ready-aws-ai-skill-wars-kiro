---
name: bma-contract-validation
description: "Validate BMA-Ready HTTP and module contracts, shared SHA-256 baseline, response schemas, rule applicability and interface compatibility without cross-unit implementation prerequisites."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "88"
  owner: "U004"
  status: "reference-draft"
---

# bma-contract-validation

## Trigger

Validate BMA-Ready HTTP and module contracts, shared SHA-256 baseline, response schemas, rule applicability and interface compatibility without cross-unit implementation prerequisites.

## Goal

Prevent contract drift and unsafe integration across the four independent units.

## Allowed evidence

Approved public contract, plan, fixtures, actual implementation exports and reviewed evidence. Do not use examples as schema authority.

## Inputs

Contract path/digest from plan, unit specs, request/response or module exports, test doubles, integration state.

## Workflow

1. Read the actual frozen contract and plan; check digest over exact bytes and approval separately. Never overwrite shared files or change the plan to pass a test.
2. Check exported signatures, request fields/types/bounds, response enums, required arrays and error shapes. Validate identifiers against approved data and reject unexpected executable markup/links.
3. Independently test API using injected assess/loadRules/validateAssessment/invoke and local fixtures. Test invalid input (400), timeout (504) and invalid output/unavailable dependency (503), where the current contract defines these mappings.
4. Check semantic invariants: sample never ready; unresolved or missing material conditions/items never ready; no dangling source references; mode set by trusted runtime, not model output.
5. After merging real modules, verify integration on actual ports and run changed-input, missing-information and failure E2E cases. Check for cross-unit import in isolated tests and ownership overlap.
6. Record exact commands, commit, contract hash, exit codes and failures. MBUFlow static validation is supplementary, not proof that code runs.

## Outputs

Contract test report, drift findings, pass/fail by interface and release blockers.

## Failure handling

On hash mismatch, unknown signature or unsupported status, stop affected integration and request Mob review. No silent coercion of errors or schema modifications.

## Acceptance checks

- [ ] A changed shared contract fails hash check.
- [ ] Invalid result with missing sources is rejected.
- [ ] Isolated API tests run without importing real engine/knowledge.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [MBUFlow independent units](https://github.com/whale-devx/mbu-flow-skills/blob/main/skills/mbu-flow/references/UNITS.md)
- [MBUFlow verification](https://github.com/whale-devx/mbu-flow-skills/blob/main/skills/mbu-flow/references/VERIFICATION.md)
- [JSON Schema object validation](https://json-schema.org/understanding-json-schema/reference/object)
- [Node.js 22 test runner](https://nodejs.org/docs/latest-v22.x/api/test.html)
- [OWASP GenAI improper output handling](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/)
