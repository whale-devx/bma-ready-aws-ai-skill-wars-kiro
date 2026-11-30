# BMA-Ready research and action plan notes

[ภาษาไทย](RESEARCH-AND-PLAN.th.md)

Pre-competition draft • 29 November 2026 • Prepared in Kiro using an account the team authorized for event preparation

Track work by time window and open the draft of 16 issues for the four MOB Units and the demo/submission team from [B001 checklist and draft GitHub Issues](tasks/B001/README.md)

## Proposal

We ask the team to choose a single project for AI Skill Wars for Developer: an assistant that helps prepare a coffee shop opening application, with the following initial scope.

- Ratchathewi District
- Individual of Thai nationality
- Self-filing
- Permanent premises with an area of more than 0 and up to 300 m²

These four conditions define the prototype scope. The team will review them again when the organizers release additional requirements, using the existing Bun, Next.js and Elysia setup.

Total event time is 4 hours, from 10:00 to 14:00. The parallel build phase for the 4 Units is 75 minutes (10:25–11:40). The judging criteria weight functionality at 30% and AI depth at 25%, so the team should complete one case end to end, from data intake to the validation result.

## Competition rules

The schedule and submission list below are based on the organizers' announcement shared by the team in chat. Additional requirements and the Activity Log format are to be confirmed at the start of the event.

## Information from the BMA manual

| Fact | Source |
|---|---|
| Area ≤ 200 m² follows the notification route, and the manual specifies form สอ.1 | [GOV.BKK notification manual](https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf) |
| Area > 200 m² follows the licence application route. The building control law authorization evidence in item 10 of the list applies when the area exceeds 300 m² | [GOV.BKK licence manual](https://gov.bangkok.go.th/ServiceDetail?id=8e02a846-0fb9-438a-a35a-60c458937e2b) |
| Both services require proof of the right to use the premises, with a lease agreement given as one example | Document list: item 10 in the notification manual and item 13 in the licence manual |
| RM03 is "Notification of moving out and moving in within the same registration office jurisdiction", an optional item | [GOV.BKK RM03](https://gov.bangkok.go.th/ServiceDetail?id=59abc65d-98f3-4ed8-9b84-ecec2bd70e4f) |

**The licence form number is not yet settled**

- The current GOV.BKK manual specifies form สอ.2 in document item 4
- [BMA Public Health Department process flowchart (PDF)](https://foodsanitation.bangkok.go.th/assets/uploads/guidelines/document/20221219_52218.pdf) dated 15 Dec 2022, page 1, step 3, specifies form สอ.1 for new licence applications
- These two sources conflict. The research result is not settled, so the licence form number will not be confirmed until the responsible district office confirms it
- Assessment results and UX text should use the step name, show the official link, and state that the form number is pending confirmation. Do not include a licence form number
- This conflict does not affect the route split at 200 m²

**Fee field error**

The original seed set 1,500 baht for every area in the notification route, which conflicts with the fee section for the ≤ 10 m² tier in the [notification manual](https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf). We therefore propose removing the fee calculation and linking to the official page

**Using the data in the app**

U003 records each rule with its conditions, location in the manual, and URL so reviewers can trace it. The source access date is 29 Nov 2026, and the effective date is still pending confirmation

## Local research evidence

There are two local baselines

- `../workshop-aws-ai-skill-wars-kiro/tests/rules.test.mjs` passes 20/20 against the compiled core and includes area edge cases
- `../workshop-aws-ai-skill-wars-kiro/data/rules.seed.json` states its draft status and notes that the document list is incomplete
- `../workshop-aws-ai-skill-wars-kiro/evidence/sources.json` stores sample URLs `urn:todo`, while the original human-readable reader (`../workshop-aws-ai-skill-wars-kiro/apps/api/src/extract/extract.controller.ts`) returns 503 for a well-formed request

The current workspace has a health check and 2 passing API tests. The API file is at [packages/api/src/app.ts](packages/api/src/app.ts). There is no `contracts/public.md` yet and no real `/api/assess` yet. The plan is at [.mbu-flow/plan.yaml](.mbu-flow/plan.yaml)

The proposal is to reuse the boundary tests and logic after review, without moving the repo, its history or its dependencies

The SHA-256 v1 value is in [MOB-CHECKLIST.md](MOB-CHECKLIST.md)

## Priorities for tonight

- Recover the original contract byte for byte and request approval, or have the MOB approve a clearly versioned replacement contract
- After the problem is released, the MOB confirms the contract and SHA-256, and freezes the schema, test doubles, config and design tokens before work is divided by each Unit's area
- Prepare input-only test cases and review the reference sources
- Check the display equipment and backup equipment, and prepare the draft slides
- At the event, confirm the Kiro JSON export format with the organizers

B001 selects headless Kiro CLI as the runtime for the AI feature. U004 calls it from the backend using the event credential and the model the organizers permit. Keep evidence when testing passes through the real adapter. [Team decision](DESIGN.md#assessment-ai-runtime)

## 4 Units of work

Each Unit has a functional owner, adds no dependencies and does no ticket automation

- U001 owns the Thai-language UX
- U002 owns classification and data extraction with Kiro, real clarifying questions, and text generation under constraints
- U003 owns deterministic rule lookup, validation and source attribution
- U004 owns the assembly of `/api/assess` and the timeout/retry integration, preserving the data the user has entered

AI extracts facts and explains. The area threshold is decided by deterministic code. No mock output is used in the demo

### AI Integration Depth evidence (25%)

Status as of 29 Nov 2026: the team has a design for a coffee shop in Ratchathewi District. Calling Kiro from the app and tracing the full request remain to be proven on the demo machine. This table describes the route once the area is specified, per the [contract awaiting MOB certification](contracts/candidates/public-v2-rc1.md)

| Step | What must be visible in a live run |
|---|---|
| Classify | Kiro reads the Thai narrative and extracts intent and facts. The system merges the user's most recent corrections before choosing a route. |
| Retrieve | Once the route is identified, the system uses that request's service and facts to look up the reviewed rules, along with rule IDs and sources. |
| Analyze | It compares the facts and documents the user reported against the applicable rules, separating what is missing, what is still unknown, and how much the sources cover. |
| Decide | The rules decide whether to ask a follow-up question, refer the user to the district office, or generate a preparation checklist. If the area is still missing, the system asks for it right after Classify and skips the service-specific rule lookup. |
| Generate | Kiro uses the facts, the qualifying checklist items, and the reference IDs from the previous steps to explain in Thai what the user should prepare next and why. |
| Validate | The system validates the schema, the mandatory checklist, and the source of each item, then sets the status according to the rules before display. If the model cites a nonexistent ID, the system stops and reports an error. |

**Developer Mode for judges**: Enable the trace from the backend on the demo machine and match it to the request on the web page using the same request ID. Each step shows a redacted input/output summary, the time in milliseconds, the status, and the rule IDs or sources used. If a step is skipped or fails, state the reason. Count Kiro calls from the actual adapter for that request. The draft has two prompt types, `classify` and `explain`, and the number of calls depends on the route run. Keep these details on the presenter's side. For the Kiro Activity Log JSON that must be submitted, use the file exported from the competition-day session.

**How to prove it on stage**: Use the same shop message all three times. Start with the area left out so the follow-up question appears. Add 200 m² to open the EH0207 notification preparation checklist. Then change only the area to 200.01 m² so the judges can compare the advice, the reasons, and the source of the EH0206 licence route. Both routes show that the document data gives partial coverage. During rehearsal, test both a Kiro timeout and a rule registry load failure. Keep the trace of the point where it stopped, the message the user saw, and the retry result. The integration card and the demo rehearsal card specify the evidence to collect. [U004-03](tasks/B001/issues/cards/U004-03.md) · [DEMO-01](tasks/B001/issues/cards/DEMO-01.md)

## Acceptance criteria

- No area: the system asks for the area and makes no determination.
- District unknown: the system asks which district the shop is in. If it is outside the pilot area, it links to BMA OSS or recommends the Environment and Sanitation Division of the district office where the shop is located.
- 200 m² gets the notification route.
- 200.01 m² gets the licence route, stating that the form number is pending confirmation.
- The judge changes the area from 180 to 220. The result changes from notification to licence, and no old answer remains.
- No reference source is found: the system does not confirm the rule and states that no source exists.
- Provider timeout: the system reports an error, allows a retry, and keeps the data the user entered.

## Event-day schedule, 30 Nov 2026

- 09:00–09:30 Registration
- 09:45–10:00 Opening: receive the brief and credentials, and create the event-day GitHub repo. Every commit is made after 09:45. Do not auto-generate a README. Transfer files only.
- 10:00–10:25 MOB reviews the brief and contracts, runs one live smoke test, and confirms the JSON export.
- 10:25–11:40 Build 4 Units in parallel (75 minutes)
- 11:40–12:25 Integration
- 12:25–13:00 Fix defects and rehearse a full 10 minutes
- 13:00–13:40 Record a backup video from a working run and export the slides
- 13:40–13:50 Check accessibility, open the activity JSON to verify playback and length, and submit all 4 items
- 14:00 Submission deadline
- From 14:45 onward: 7-minute presentation, 2-minute Q&A, 1-minute team changeover

**Pass criteria at each checkpoint**

- 10:25 A live request can be sent to Kiro, and the actual JSON export file path has been confirmed.
- 12:25 There is an end-to-end result from one changed-data case, with source references.
- 13:50 All 4 items are submitted.

**If the live connection fails at 12:25**

Spend the remaining time fixing the core and cut the optional features: RM03, fees, and 3D. The system returns an error along with the data the user entered. The backup video may be used only if it was recorded from a genuinely working run. Using the backup video incurs a 5-point deduction, and it remains a required submission item.

## 7-minute presentation script

0:00–1:00 Tell the case of the coffee shop owner who will visit the district office • 1:00–4:00 Live demo from a narrative missing the area; the judges change the area and open the evidence • 4:00–5:30 Show the data Kiro reads, the rules the system selects, and the source-verification step • 5:30–7:00 Propose a one-district pilot that measures request preparation time and completeness against reading the manual by oneself. Impact figures must come from the pilot.

## Pre-submission checks

- [ ] The repo is public, or access is granted to the judges. Test opening it from the recipient's perspective. Every commit was made after 09:45 on 30 Nov 2026.
- [ ] `/api/assess` calls Kiro for real, with no mocks.
- [ ] All acceptance criteria cases pass.
- [ ] Links match the ledger, no self-calculated fees appear, and no licence form number is included.
- [ ] Video ≤ 3:00 and plays correctly.
- [ ] Slides ≤ 8 content pages, not counting the cover and thank-you page.
- [ ] The Kiro Activity Log (JSON) from the competition-day session opens and matches the format the organizers accept.
- [ ] Submit all 4 items before 14:00.
