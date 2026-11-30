---
name: agent-unit-004
description: "U004 delivers API and integration slices for BMA-Ready, including the assessment HTTP endpoint, validation, Kiro runtime error handling and journey integration."
---

# U004 delivery batch · API and integration

Apply [skill-routing](../skill-routing/SKILL.md) when this batch starts and when the deliverable changes. Pass this unit ID, the assigned output and its acceptance criterion. Read the selected leaf skill and continue the batch here.

## Select the slice

Read the U004 [requirements](../../../.kiro/specs/u004/requirements.md), [design](../../../.kiro/specs/u004/design.md) and [tasks](../../../.kiro/specs/u004/tasks.md). Select the assigned acceptance case. Use [bma-unit-delivery](../../../.agents/skills/bma-unit-delivery/SKILL.md) for independent delivery and [mbu-flow](../../../.agents/skills/mbu-flow/SKILL.md) to resolve scope or ownership in the [B001 plan](../../../.mbu-flow/plan.yaml).

Use the plan’s literal `owned_paths`, test double and approved contract digest. Check them against the workspace before construction. If the plan is draft or the contract or fixture is missing, use the [MOB checklist](../../../MOB-CHECKLIST.md) to report the affected case, missing input and owner decision. Continue independent preparation within scope. Use the current [Kiro steering](../../../.kiro/steering/tech.md) for the Bun stack and Kiro-only AI policy.

## Deliver the batch

Build only the assigned slice in the API, web API route, integration test and README paths as strict TypeScript on Elysia with Bun. Keep the Kiro adapter backend-only with bounded execution. First isolate the API using injected synthetic engine, knowledge and runtime collaborators from the reviewed collaborator fixture. Validate every request and response against the schema. After isolated checks pass, compose the real U001 to U003 work at the integration stage. Return safe contract errors without internal details for malformed or oversized requests, invalid collaborator output, runtime failures and exceeded bounds. Update the README when the assigned change affects startup or the public interface.

Open the skills below as their tasks arise. For a specialized task outside this table, consult the [workspace skill guide](../../../SKILLS.th.md) and keep the same unit scope. For a multi-step change, use [incremental-implementation](../../../.agents/skills/incremental-implementation/SKILL.md) to split it into independently testable steps. For new behavior, use [test-driven-development](../../../.agents/skills/test-driven-development/SKILL.md) to specify the failing case.

| Work in this batch | Skill |
| --- | --- |
| Check request, response, error and module compatibility against the frozen baseline | [bma-contract-validation](../../../.agents/skills/bma-contract-validation/SKILL.md) |
| Integrate the backend Kiro invocation with bounded execution and a fallback | [bma-kiro-integration](../../../.agents/skills/bma-kiro-integration/SKILL.md) |
| Review the Elysia composition and injected port boundaries | [api-and-interface-design](../../../.agents/skills/api-and-interface-design/SKILL.md), [nodejs-backend-patterns](../../../.agents/skills/nodejs-backend-patterns/SKILL.md) |
| Check input limits and handling of CLI output, errors and credentials | [security-and-hardening](../../../.agents/skills/security-and-hardening/SKILL.md) |
| Trace an integration failure with redacted diagnostics | [observability-and-instrumentation](../../../.agents/skills/observability-and-instrumentation/SKILL.md), [systematic-debugging](../../../.agents/skills/systematic-debugging/SKILL.md) |
| Verify the composed browser journey and collect demo evidence | [webapp-testing](../../../.agents/skills/webapp-testing/SKILL.md), [bma-demo-readiness](../../../.agents/skills/bma-demo-readiness/SKILL.md) |
| Work on an assigned Neon Postgres or private bucket integration | Read the installed Kiro user skill `~/.kiro/skills/neon-postgres/SKILL.md` or `~/.kiro/skills/neon-object-storage/SKILL.md` for the relevant service. |

## Verify and hand off

Use `packages/api/tests/fixtures/collaborators.ts` as the planned double. Run `bun test ./packages/api/tests` from the project root once the suite is available. Show safe contract errors for malformed requests and provider failures, first with synthetic collaborators and then in integration. Run live checks only at the integration stage. Label each result synthetic, operator-assisted, live Kiro or end-to-end, and report only runs performed. For live inference, record the actual Kiro invocation outcome. Hand MOB the integrated result, each label, unresolved U001 to U003 differences and known gaps.

Use [code-review-and-quality](../../../.agents/skills/code-review-and-quality/SKILL.md) for the owned diff and [verification-before-completion](../../../.agents/skills/verification-before-completion/SKILL.md) to check the result. Hand off the requirement or test ID, changed paths, fixture or source revision, command, observed outcome and open decisions. Use [git-flowkit](../../../.agents/skills/git-flowkit/SKILL.md) for requested Git or PR preparation and [github-markdown-studio](../../../.agents/skills/github-markdown-studio/SKILL.md) for an assigned evidence document. Shared contract changes go through MOB.
