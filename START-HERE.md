# BMA-Ready workspace

## Competition day · 30 November 2026

Start with the [copyable Kiro kickoff prompt](tasks/B001/event-day/FIRST-START.md) and the [16 prefilled GitHub issues](tasks/B001/event-day/ISSUE-PACKET.md). Read the [organizer notice](tasks/B001/event-day/ORGANIZER-NOTICE.md) and [preparation checks and event-day gates](tasks/B001/event-day/READINESS.md) before creating the submission repository.

U001 can work from the [user journeys and edge cases](tasks/B001/event-day/USER-JOURNEYS.md) and [Open Design screen prompts](tasks/B001/event-day/OPEN-DESIGN-SCREENS.md). U003 can review the [district evidence crosswalk](tasks/B001/review-staging/RATCHATHEWI-EVIDENCE.md).

## Workspace background

Start with [PRD v2.0](PRD.md) and the [MOB checklist](MOB-CHECKLIST.md). The v3 workspace serves a Thai setup page and a same-origin Elysia health endpoint. See the [local quick start](README.md) and [architecture](DESIGN.md). B001 is in inception.

Local verification on 2026-11-26 passed a frozen Bun install, Biome, strict type checking, the Next.js production build, two Bun API tests and one Playwright test in Chrome. The browser test used the Thai status button to call the running API. The MBUFlow validator stops at the missing `contracts/public.md`.

The four Kiro specs describe proposed ownership and acceptance criteria. The [MBUFlow plan](.mbu-flow/plan.yaml) is a draft and becomes eligible for validation once MOB confirms the actual GitHub target, contract, test doubles, and unit readiness. The [policy](.mbu-flow/policy.yaml) has ticket automation disabled and an empty repository allowlist.

After the user confirms the [Prompter](.kiro/skills/prompter/SKILL.md) prompt, each unit starts with [skill-routing](.kiro/skills/skill-routing/SKILL.md). For direct routing, give Kiro the deliverable and expected evidence. Browse alternatives in the [Thai skill guide](SKILLS.th.md). It includes a searchable list of the 95 underlying workspace skills.

| Unit | Spec | Delivery skill |
| --- | --- | --- |
| U001 Frontend and UX | [Requirements](.kiro/specs/u001/requirements.md) | [agent-unit-001](.agents/skills/agent-unit-001/SKILL.md) |
| U002 AI engine | [Requirements](.kiro/specs/u002/requirements.md) | [agent-unit-002](.agents/skills/agent-unit-002/SKILL.md) |
| U003 Knowledge and trust | [Requirements](.kiro/specs/u003/requirements.md) | [agent-unit-003](.agents/skills/agent-unit-003/SKILL.md) |
| U004 API and integration | [Requirements](.kiro/specs/u004/requirements.md) | [agent-unit-004](.agents/skills/agent-unit-004/SKILL.md) |

Use the Kiro execution brief in PRD §26 after opening the intended application checkout and recovering its existing documents. Reconcile these drafts with any existing project files before adopting them.
