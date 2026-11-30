---
name: agent-unit-001
description: "U001 delivers Thai browser and accessibility UI slices for BMA-Ready, including intake, clarification, source-backed checklist, official handoff and error-recovery screens."
---

# U001 delivery batch · Frontend and UX

Apply [skill-routing](../skill-routing/SKILL.md) when this batch starts and when the deliverable changes. Pass this unit ID, the assigned output and its acceptance criterion. Read the selected leaf skill and continue the batch here.

## Select the slice

Read the U001 [requirements](../../../.kiro/specs/u001/requirements.md), [design](../../../.kiro/specs/u001/design.md) and [tasks](../../../.kiro/specs/u001/tasks.md). Select the assigned acceptance case. Use [bma-unit-delivery](../../../.agents/skills/bma-unit-delivery/SKILL.md) for independent delivery and [mbu-flow](../../../.agents/skills/mbu-flow/SKILL.md) to resolve scope or ownership in the [B001 plan](../../../.mbu-flow/plan.yaml).

Use the plan’s literal `owned_paths`, test double and approved contract digest. Check them against the workspace before construction. If the plan is draft or the contract or fixture is missing, use the [MOB checklist](../../../MOB-CHECKLIST.md) to report the affected case, missing input and owner decision. Continue independent preparation within scope. Use the current [Kiro steering](../../../.kiro/steering/tech.md) for the Bun stack and Kiro-only AI policy.

## Deliver the batch

Build only the assigned slice in U001's UI paths as strict TypeScript in Next.js React, using TanStack Query with an injected fetch backed by the reviewed HTTP fixture. Keep Thai copy, editable state, keyboard order, focus movement and mobile layout in the UI. Leave service selection and rule decisions to the assessment contract. Prevent stale responses replacing current results, input loss on errors, partial responses shown as ready, and lost focus. Deliver screens and fixture-driven tests. Touch export (P1) only if the slice needs it.

Open the skills below as their tasks arise. For a specialized task outside this table, consult the [workspace skill guide](../../../SKILLS.th.md) and keep the same unit scope. For a multi-step change, use [incremental-implementation](../../../.agents/skills/incremental-implementation/SKILL.md) to split it into independently testable steps. For new behavior, use [test-driven-development](../../../.agents/skills/test-driven-development/SKILL.md) to specify the failing case.

| Work in this batch | Skill |
| --- | --- |
| Map intake, clarification, uncertainty and official handoff states | [bma-civic-ux](../../../.agents/skills/bma-civic-ux/SKILL.md) |
| Write Thai labels, questions and recovery messages | [bma-thai-copywriting](../../../.agents/skills/bma-thai-copywriting/SKILL.md) |
| Implement the page or component against injected fetch | [frontend-ui-engineering](../../../.agents/skills/frontend-ui-engineering/SKILL.md) |
| Check focus order, errors and touch targets | [accessibility-engineering](../../../.agents/skills/accessibility-engineering/SKILL.md) |
| Exercise mobile, keyboard and late-response behavior in a browser | [webapp-testing](../../../.agents/skills/webapp-testing/SKILL.md) |
| Polish an assigned layout or visual hierarchy | [impeccable](../../../.agents/skills/impeccable/SKILL.md) |

## Verify and hand off

Use `packages/ui/tests/fixtures/assess-http.json` as the planned double. Run `bun test ./packages/ui/tests` from the project root once the suite is available. Show a mobile, keyboard-only run of the assigned journey with Thai text, a stale-response test where the older reply does not overwrite the current one, and error cases that keep input and offer recovery. Label results fixture-based until U004 integration. Hand U004 the request and response shapes consumed, proposed fixture changes and open contract questions.

Use [code-review-and-quality](../../../.agents/skills/code-review-and-quality/SKILL.md) for the owned diff and [verification-before-completion](../../../.agents/skills/verification-before-completion/SKILL.md) to check the result. Hand off the requirement or test ID, changed paths, fixture or source revision, command, observed outcome and open decisions. Use [git-flowkit](../../../.agents/skills/git-flowkit/SKILL.md) for requested Git or PR preparation and [github-markdown-studio](../../../.agents/skills/github-markdown-studio/SKILL.md) for an assigned evidence document. Shared contract changes go through MOB.
