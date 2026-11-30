---
name: agent-unit-003
description: "U003 delivers knowledge and trust slices for BMA-Ready, including official Thai source records, conditional rules, provenance and fail-closed applicability validation."
---

# U003 delivery batch · Knowledge and trust

Apply [skill-routing](../skill-routing/SKILL.md) when this batch starts and when the deliverable changes. Pass this unit ID, the assigned output and its acceptance criterion. Read the selected leaf skill and continue the batch here.

## Select the slice

Read the U003 [requirements](../../../.kiro/specs/u003/requirements.md), [design](../../../.kiro/specs/u003/design.md) and [tasks](../../../.kiro/specs/u003/tasks.md). Select the assigned acceptance case. Use [bma-unit-delivery](../../../.agents/skills/bma-unit-delivery/SKILL.md) for independent delivery and [mbu-flow](../../../.agents/skills/mbu-flow/SKILL.md) to resolve scope or ownership in the [B001 plan](../../../.mbu-flow/plan.yaml).

Use the plan’s literal `owned_paths`, test double and approved contract digest. Check them against the workspace before construction. If the plan is draft or the contract or fixture is missing, use the [MOB checklist](../../../MOB-CHECKLIST.md) to report the affected case, missing input and owner decision. Continue independent preparation within scope. Use the current [Kiro steering](../../../.kiro/steering/tech.md) for the Bun stack and Kiro-only AI policy.

## Deliver the batch

Build only the assigned slice using Markdown source notes, reviewed JSON and strict TypeScript checks, independent of HTTP and inference, using reviewed local rule data and the reviewed synthetic fixture. Record each rule against an official Thai source with exact provenance and an evidence lifecycle state such as draft, reviewed or stale. Evaluate coverage so it fails closed. Use the area representation from MOB. Label numeric thresholds as candidate fixture values, for example café 200 and 200.1, until source evidence confirms them. Use only actual reviewer and approval records. Deliver validated records, checks and tests.

Open the skills below as their tasks arise. For a specialized task outside this table, consult the [workspace skill guide](../../../SKILLS.th.md) and keep the same unit scope. For a multi-step change, use [incremental-implementation](../../../.agents/skills/incremental-implementation/SKILL.md) to split it into independently testable steps. For new behavior, use [test-driven-development](../../../.agents/skills/test-driven-development/SKILL.md) to specify the failing case.

| Work in this batch | Skill |
| --- | --- |
| Locate the issuing authority, guide, exact section and observed date | [bma-source-verification](../../../.agents/skills/bma-source-verification/SKILL.md) |
| Translate supported requirements into atomic conditional rules | [bma-rule-extraction](../../../.agents/skills/bma-rule-extraction/SKILL.md) |
| Validate IDs, jurisdiction, source references, conflicts and coverage | [bma-data-quality](../../../.agents/skills/bma-data-quality/SKILL.md) |
| Investigate a disputed claim and trace it back to official evidence | [fact-checker](../../../.agents/skills/fact-checker/SKILL.md) |
| Document a scoped knowledge decision or superseded record | [documentation-and-adrs](../../../.agents/skills/documentation-and-adrs/SKILL.md) |

## Verify and hand off

Use `packages/knowledge/tests/fixtures/assessment.json` as the planned double. Run `bun test ./packages/knowledge/tests` from the project root once the suite is available. Show consistent results at boundary values and unknown facts, blocked ready claims for missing, conflicting, unreviewed, outdated or untraceable evidence, and provenance resolving to exact sources. Record which boundaries have reviewed evidence and which are still candidates. Hand U004 the validation and lookup interface, evidence states, coverage result shape and unresolved source questions.

Use [code-review-and-quality](../../../.agents/skills/code-review-and-quality/SKILL.md) for the owned diff and [verification-before-completion](../../../.agents/skills/verification-before-completion/SKILL.md) to check the result. Hand off the requirement or test ID, changed paths, fixture or source revision, command, observed outcome and open decisions. Use [git-flowkit](../../../.agents/skills/git-flowkit/SKILL.md) for requested Git or PR preparation and [github-markdown-studio](../../../.agents/skills/github-markdown-studio/SKILL.md) for an assigned evidence document. Shared contract changes go through MOB.
