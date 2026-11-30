---
name: agent-unit-002
description: "U002 delivers AI engine slices for BMA-Ready, including intent routing, clarifying questions and validated structured assessment output through an injected Kiro port."
---

# U002 delivery batch · AI engine

Apply [skill-routing](../skill-routing/SKILL.md) when this batch starts and when the deliverable changes. Pass this unit ID, the assigned output and its acceptance criterion. Read the selected leaf skill and continue the batch here.

## Select the slice

Read the U002 [requirements](../../../.kiro/specs/u002/requirements.md), [design](../../../.kiro/specs/u002/design.md) and [tasks](../../../.kiro/specs/u002/tasks.md). Select the assigned acceptance case. Use [bma-unit-delivery](../../../.agents/skills/bma-unit-delivery/SKILL.md) for independent delivery and [mbu-flow](../../../.agents/skills/mbu-flow/SKILL.md) to resolve scope or ownership in the [B001 plan](../../../.mbu-flow/plan.yaml).

Use the plan’s literal `owned_paths`, test double and approved contract digest. Check them against the workspace before construction. If the plan is draft or the contract or fixture is missing, use the [MOB checklist](../../../MOB-CHECKLIST.md) to report the affected case, missing input and owner decision. Continue independent preparation within scope. Use the current [Kiro steering](../../../.kiro/steering/tech.md) for the Bun stack and Kiro-only AI policy.

## Deliver the batch

Build only the assigned slice in the engine package as strict TypeScript, calling inference solely through an injected Kiro invocation port and grounding output in the reviewed rules fixture. Route supported intents, ask focused questions for material unknowns, and validate structured output against the contract schema before returning it. Leave provider execution and HTTP composition to U004. Never return a ready result for ambiguous input, unsupported intent, invented facts, unsourced claims, malformed port output, or port errors and timeouts. Deliver engine code, prompts and tests using a fake invocation port.

Open the skills below as their tasks arise. For a specialized task outside this table, consult the [workspace skill guide](../../../SKILLS.th.md) and keep the same unit scope. For a multi-step change, use [incremental-implementation](../../../.agents/skills/incremental-implementation/SKILL.md) to split it into independently testable steps. For new behavior, use [test-driven-development](../../../.agents/skills/test-driven-development/SKILL.md) to specify the failing case.

| Work in this batch | Skill |
| --- | --- |
| Resolve supported intent and jurisdiction or request clarification | [bma-service-router](../../../.agents/skills/bma-service-router/SKILL.md) |
| Evaluate supplied facts, coverage and checklist status | [bma-readiness](../../../.agents/skills/bma-readiness/SKILL.md) |
| Revise a Kiro prompt for structured output | [prompt-engineering-patterns](../../../.agents/skills/prompt-engineering-patterns/SKILL.md) |
| Compare expected and actual routing, questions and item IDs | [bma-prompt-evaluation](../../../.agents/skills/bma-prompt-evaluation/SKILL.md) |
| Run an existing fixture-backed Promptfoo suite when configured | [promptfoo-evals](../../../.agents/skills/promptfoo-evals/SKILL.md) |
| Advise on a model only when choosing among authorized Kiro models | [intelligent-model-router](../../../.agents/skills/intelligent-model-router/SKILL.md) |

## Verify and hand off

Use `packages/engine/tests/fixtures/rules.json` as the planned double. Run `bun test ./packages/engine/tests` from the project root once the suite is available. Show that ambiguous input triggers clarification, that unsupported intents, facts and source claims never become ready, and that invalid port output and port failures are rejected. Use only the fake port and reviewed fixture, and label results accordingly. Hand U004 the port interface, output schema, error types and prompt files needed to compose with the real runtime and U003.

Use [code-review-and-quality](../../../.agents/skills/code-review-and-quality/SKILL.md) for the owned diff and [verification-before-completion](../../../.agents/skills/verification-before-completion/SKILL.md) to check the result. Hand off the requirement or test ID, changed paths, fixture or source revision, command, observed outcome and open decisions. Use [git-flowkit](../../../.agents/skills/git-flowkit/SKILL.md) for requested Git or PR preparation and [github-markdown-studio](../../../.agents/skills/github-markdown-studio/SKILL.md) for an assigned evidence document. Shared contract changes go through MOB.
