---
name: bma-unit-delivery
description: "Execute an assigned MBUFlow unit independently with AI-DLC/Kiro specs, ownership checks, contract freeze, test doubles, minimal dependencies and evidence-based delivery."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "90"
  owner: "Shared"
  status: "reference-draft"
---

# bma-unit-delivery

## Trigger

Execute an assigned MBUFlow unit independently with AI-DLC/Kiro specs, ownership checks, contract freeze, test doubles, minimal dependencies and evidence-based delivery.

## Goal

Let four developers work in parallel without waiting for unfinished implementation.

## Allowed evidence

Approved PRD, unit plan, ownership paths, Kiro requirements/design/tasks, frozen contracts and test fixtures. GitHub policy is controlled by the operator.

## Inputs

Assigned unit ID, reviewed Mob baseline and SHA-256, literal owned paths, acceptance criteria, test commands and local doubles.

## Workflow

1. Read AGENTS.md, steering, unit spec and current plan. Check scope, status, exact contract digest, fixtures and approvals. Report missing preflight items; a draft plan is not approved.
2. Establish a separate branch/worktree or equivalent isolation. Do not edit shared contracts, lockfiles, manifests, route registries or other units’ paths unless the plan explicitly permits it.
3. Implement incrementally using local fixtures/injection. Initial npm dependencies target zero; request review before adding one. Use only Kiro for AI.
4. Run the unit’s actual independent tests with no unfinished collaborator imports. If a prerequisite emerges, replan with Mob rather than hiding the dependency or claiming independence.
5. Review changed paths and acceptance evidence. Record commit, command, environment, exit code, failures and remaining risk in an owned evidence file or handoff; coordinate shared documentation edits.
6. Hand off to the integration owner, then verify combined contract and E2E. No autonomous policy edits, ticket creation, merges or deployments beyond approved authority.

## Outputs

Unit delivery report, observed test evidence, changed-file ownership review, open blockers and integration notes.

## Failure handling

Stop on contract drift, missing approvals, overlapping ownership or inability to isolate. Do not claim completion from a valid plan or mocked tests.

## Acceptance checks

- [ ] All four units can run their own tests with available doubles.
- [ ] Changed paths stay within declared owner paths.
- [ ] A blocked unit does not erase independently verified results.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [MBUFlow independent units](https://github.com/whale-devx/mbu-flow-skills/blob/main/skills/mbu-flow/references/UNITS.md)
- [MBUFlow verification](https://github.com/whale-devx/mbu-flow-skills/blob/main/skills/mbu-flow/references/VERIFICATION.md)
- [Kiro Agent Skills (CLI)](https://kiro.dev/docs/cli/skills/)
- [Node.js 22 test runner](https://nodejs.org/docs/latest-v22.x/api/test.html)
