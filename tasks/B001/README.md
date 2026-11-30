# B001 competition preparation and draft GitHub Issues


Draft for the BMA-Ready team • 29–30 November 2026 • Bangkok time

The proposed case is a Thai-national individual operator filing in person for a fixed-location coffee shop in Ratchathewi District, with an area of more than 0 up to 300 m². This scope is for demo planning. The MOB should record the decision again when additional requirements are received. [Research and plan](../../RESEARCH-AND-PLAN.md)

## Planned GitHub issues

[Per-feature acceptance criteria FR-01 to FR-10](#per-feature-acceptance-criteria) follow the queue table. Each card below contains the issue closing criteria and the evidence the owner must attach.

The [B001 architecture report (PDF)](../../output/pdf/b001-architecture/B001-architecture.th.pdf) states the pre-competition API check results, the scope of each Unit, and the evidence to be collected for all 5 criteria. [Editable source](../../output/pdf/b001-architecture/B001-architecture.md)

The MOB prepares the draft contract, the reviewed rules, and 3 input types for the team before 30 Nov 2026 in the [preparation repo](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro). MOB-01 and MOB-02 include the steps for receiving the new brief, creating the competition submission repo, and recording decisions on the day. DEMO-01 to DEMO-04 are shared by all four members, with duties divided between the rehearsal and the actual submission.

There are 16 draft issues in B001. The 10 development items are divided by code owner across 4 Units, the MOB is responsible for 2 items, and the demo/submission team is responsible for 4 items. The codes in the table are the team's task codes. The link column is for recording the actual issue number after it is opened on GitHub.

| GitHub title (copy verbatim) | Issue description in English | Owner | Target time | Issue link |
|---|---|---|---|---|
| `[MOB-01] Set up the event-day repo and record scope from the actual brief` | [Create the event repository and record the announced scope](issues/cards/MOB-01.md) | MOB coordinator · [@whale-devx](https://github.com/whale-devx) | 10:00 | [#1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/1) |
| `[MOB-02] Approve the contract and freeze shared data for the four units` | [Approve the contract and freeze shared inputs](issues/cards/MOB-02.md) | Contract / MOB maintainer · [@whale-devx](https://github.com/whale-devx) | 10:25 | [#2](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/2) |
| `[U001-01] Accept the shop description and ask for missing facts` | [Collect the shop description and ask for missing facts](issues/cards/U001-01.md) | [Thanathat Surakhup](https://github.com/iThanathat) | 11:40 | [#3](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/3) |
| `[U001-02] Show the preparation checklist with sources and submission channels` | [Show documents, sources and filing channels](issues/cards/U001-02.md) | [Thanathat Surakhup](https://github.com/iThanathat) | 11:40 | [#4](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/4) |
| `[U001-03] Keep the latest answers and allow retry after a timeout` | [Keep the latest response and support retry after a timeout](issues/cards/U001-03.md) | [Thanathat Surakhup](https://github.com/iThanathat) | 11:40 | [#5](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/5) |
| `[U002-01] Extract facts and choose follow-up questions from Thai input` | [Extract facts and select follow-up questions from Thai input](issues/cards/U002-01.md) | [Saharat Paynok](https://github.com/bytesbanana) | 11:40 | [#6](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/6) |
| `[U002-02] Generate explanations from rules and validate the model response` | [Explain the rules and validate model responses](issues/cards/U002-02.md) | [Saharat Paynok](https://github.com/bytesbanana) | 11:40 | [#7](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/7) |
| `[U003-01] Build the rule and evidence registry for the two routes` | [Record rules and evidence for both routes](issues/cards/U003-01.md) | [thanakit-pi](https://github.com/thanakit-pi) | 11:40 | [#8](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/8) |
| `[U003-02] Select the 200 sq m route and check evidence completeness` | [Route at the 200 m² boundary and check the evidence](issues/cards/U003-02.md) | [thanakit-pi](https://github.com/thanakit-pi) | 11:40 | [#9](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/9) |
| `[U004-01] Call Kiro from the backend and end requests that time out` | [Call Kiro from the backend and terminate timed-out requests](issues/cards/U004-01.md) | [whale-devx](https://github.com/whale-devx) | 11:40 | [#10](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/10) |
| `[U004-02] Expose POST /api/assess per the MOB-approved contract` | [Expose POST /api/assess under the MOB-approved contract](issues/cards/U004-02.md) | [whale-devx](https://github.com/whale-devx) | 11:40 | [#11](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/11) |
| `[U004-03] Prove the live assessment path on the demo machine` | [Verify the live assessment on the demo machine](issues/cards/U004-03.md) | [whale-devx](https://github.com/whale-devx) | 12:25 | [#12](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/12) |
| `[DEMO-01] Export the pitch deck and rehearse a full run` | [Export the pitch deck and rehearse the full presentation](issues/cards/DEMO-01.md) | Whole team (All) · Presenter | 13:30 | [#13](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/13) |
| `[DEMO-02] Record and check the backup video from a real run` | [Record and check the backup video from a real run](issues/cards/DEMO-02.md) | Whole team (All) · Demo maintainer | 13:40 | [#14](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/14) |
| `[DEMO-03] Export the event-day Kiro Activity Log` | [Export the competition-day Kiro Activity Log](issues/cards/DEMO-03.md) | Whole team (All) · Evidence maintainer | 13:40 | [#15](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/15) |
| `[DEMO-04] Check judge access and submit all four deliverables` | [Verify judges’ access and submit all four deliverables](issues/cards/DEMO-04.md) | Whole team (All) · Submitter | 13:50 | [#16](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/16) |

**How to use on competition day** After the brief is released, the MOB adjusts the scope and owners to match the actual brief. In the repo created on competition day, search for the task codes in both open and closed issues. For tasks that are still missing, the responsible person copies the Title from the table and the content from the Description file. After opening, fill in the actual link in the table. Every commit in the competition submission repo must be made after 09:45 Thailand time.

**MBUFlow** uses the existing plan to define the responsibility areas of the four Units. The automatic ticket generator is still disabled, and the generator's policy limits it to 4 tickets per intent. The 16 draft files in the table are a backlog for the team to manage manually on GitHub. The example Unit-level tickets in the tool plan are not counted in this total. [B001 plan](../../.mbu-flow/plan.yaml) · [Policy](../../.mbu-flow/policy.yaml)

**Scope of each Unit** See the editing area, spec, and test double for each unit in [U001](issues/U001.md), [U002](issues/U002.md), [U003](issues/U003.md) and [U004](issues/U004.md). The contract certification steps are tracked in the [MOB log](../../MOB-CHECKLIST.md).

## Per-feature acceptance criteria

Applies to the proposed Ratchathewi coffee shop case for B001 per [PRD §§6 and 19](../../PRD.md). T codes are test cases in the PRD. The HTTP values and status names below refer to [public-v2-rc1](../../contracts/candidates/public-v2-rc1.md). When the MOB selects the baseline in MOB-02, compare the values against the certified version before acceptance.

| Feature | Conditions that determine a pass | Card that holds the evidence |
|---|---|---|
| FR-01 · Receive Thai text (P0) | A description that has 1–2,000 Unicode code points after trimming leading and trailing whitespace can be submitted and remains editable. Empty text, whitespace-only text, or 2,001 code points is rejected before Kiro is called. | [U001-01](issues/cards/U001-01.md) Form · [U004-02](issues/cards/U004-02.md) API · T01, T14 |
| FR-02 · Classify service and district (P0) | An in-scope new fixed-location shop case in Ratchathewi receives service based on area. If the district is missing, ask for it. If a district or activity outside the scope is specified, `unsupported` with a path forward. | [U002-01](issues/cards/U002-01.md) Results from all three Thai text inputs · T02, T08 |
| FR-03 · Rule retrieval (P0) | For the notification and licence paths, return only rules that are reviewed and apply to that case. Every ID points back to the actual source. If loading the whole registry fails, the API returns 503. | [U003-01](issues/cards/U003-01.md) Registry · [U003-02](issues/cards/U003-02.md) Retriever · [U004-03](issues/cards/U004-03.md) System aggregate · T02, T09 |
| FR-04 · Follow-up question (P0) | When only the area is missing, ask about the area using `serviceId=null` and an empty checklist. If the user answers "ไม่ทราบ" (don't know), give advice based on the available information or the district channel, ending the follow-up on that question. | [U001-01](issues/cards/U001-01.md) Form · [U002-01](issues/cards/U002-01.md) Questions and responses · T05 |
| FR-05 · Readiness assessment (P0) | When the area is 200 m², select EH0207, and when it is 200.01 m², select EH0206. When coverage is `partial`, the result must be `needs_information` even if the user states that all documents are present. When all other information is complete and the user confirms that a mandatory item is missing, the result must be `not_ready`. As for `ready`, it must be live, all rules must be verified, and the user must state that all mandatory items are present. | [U003-02](issues/cards/U003-02.md) Rule test results · [U004-03](issues/cards/U004-03.md) Actual results of both routes · T03, T04, T07, T10 |
| FR-06 · Case-specific checklist (P0) | Show the items that apply to the premises, the reason for each, the document status as stated by the user, and the source of each item. When a document status is changed, other items that have not been confirmed must keep their previous status. The user can open the official submission channel. | [U001-02](issues/cards/U001-02.md) component test · [U002-02](issues/cards/U002-02.md) Explanation from rules · T02, T07 |
| FR-07 · Reassessment (P0) | When the area is changed from 200 to 200.01, the user gets a new checklist and the source of the new route. The system drops selections that applied only to the old route, even if the earlier answer comes back later. The screen continues to show the result for 200.01. | [U001-03](issues/cards/U001-03.md) order-swap test · [U004-03](issues/cards/U004-03.md) Live run result after the area change · T04, T13, T19 |
| FR-08 · Error recovery (P0) | If incorrect data is submitted, the user gets a 400 and corrects it before resubmitting. If the model returns an incorrect result or the registry fails, the user gets a 503. If the request times out, the user gets a 504. The user still sees the entered data and can retry the assessment. | [U004-01](issues/cards/U004-01.md) timeout · [U004-02](issues/cards/U004-02.md) HTTP · [U001-03](issues/cards/U001-03.md) retry · T01, T11 |
| FR-09 · Source and coverage verification (P0) | The user can open the official source from each item to the reference location and see the verification date. If the model returns a nonexistent ID or cites a rule from the wrong route, reject it. If item-level sources conflict, state the limitation and the district office channel, for example a licence form number that is still awaiting confirmation. | [U003-01](issues/cards/U003-01.md) Sources · [U003-02](issues/cards/U003-02.md) Result verification · [U001-02](issues/cards/U001-02.md) Source display · T09, T10 |
| FR-10 · Summary export (P1) | When P1 is done after P0 passes, the user can copy or download a draft from the latest result. When opened, the draft's route, checklist, scope, sources, and limitation notice must match the screen. | [U001-02](issues/cards/U001-02.md) Exported sample · T16 |

Draft 2 issues for MOB that use the resolution and the evidence of the repo/contract setup. The other 4 issues for the demo team use the deck, rehearsal time, video, Activity Log, and handover receipt according to the criteria on each card. For product work, keep unit test results that use fixtures separate from the U004-03 system-integration results with the real Kiro. The acceptance criteria fields that are written in are items awaiting acceptance.

## The night before the competition, 29 November

- [ ] The MOB coordinator selects the owners of all four units, the person who goes on stage, and the person who actually presses submit. Record the topics to ask the organizers when the problem statement is opened.
- [ ] The contract maintainer finds `contracts/public.md` and the approval evidence, and compares the bytes against the SHA-256 recorded in [MOB checklist](../../MOB-CHECKLIST.md). If it cannot be found, submit a replacement with a clearly stated version to MOB for consideration.
- [x] Review the manuals for both routes and record the conflict over form numbers, with links and locations in [EH0207 and EH0206 rule notes](../../knowledge-vault/food-premises-routing.md).
- [x] Prepare hypothetical inputs that change only the area, ready to use one file at a time in the JSON format of the `POST /api/assess` request: [area not specified](inputs/area-unknown.json), [200 m²](inputs/area-200.json), and [200.01 m²](inputs/area-200-01.json).
- [ ] In the live rehearsal, change 180 to 220 m² and try submitting again after an error occurs. Keep the results from the actual run.
- [ ] MOB prepares test doubles under the standing path of each of the four Units. Each unit checks that it can use the shared contract. Per-unit acceptance testing comes after the development period.
- [ ] The equipment owner opens the app following the steps in the README and tests HDMI, Wi-Fi, the charging cable, and the slide file on the laptop that will go on stage. Prepare food and water according to the BYOD announcement.
- [ ] The presenter drafts slides on the problem, users, demo steps, the role of Kiro, and the one-district trial. Leave places for screen examples and measured results to be filled in from the actual run.

## 09:00–09:30 Registration

- [ ] The MOB coordinator collects the wristbands at the front of Amber 1–2, BITEC Buri (Bangna) and records that everyone has registered, by 09:30 on 30 Nov 2026.

## 09:45–10:00 Opening

- [ ] The Kiro maintainer receives the credentials and checks with the organizers how to use the team's 400 USD credit. Keep the credentials at the backend and start a session to collect evidence for competition day.
- [ ] The MOB coordinator notes the new problem statement, selects only P0, and defers the extras, by 10:00.
- [ ] The repo maintainer creates the event-day repo after 09:45 without creating a default README, and ensures every commit is made after 09:45, by 10:00.
- [ ] The repo maintainer moves files only: no old .git, no design documents with an embedded .git, no .env.local, no node_modules, and keeps the license file, by 10:00.

## 10:00–10:25 MOB locks the scope

- [ ] The MOB coordinator confirms the main cases and the verified rules, records the version and SHA-256 of the contract, and freezes the schema, fixtures, design tokens, and central config under MOB, including the manifest and Bun lockfile, by 10:25.
- [ ] The contract maintainer checks the v2 scope in the policy against the v3 path in the plan, and coordinates with the maintainers to fix the relevant parts before the plan is reviewed, by 10:25.
- [ ] The evidence maintainer confirms that the real smoke test goes only through the activity account at the backend, exports the JSON log by a method the organizers certify, and attaches brief evidence, by 10:25, without enabling ticket automation.

- [ ] The MOB coordinator marks the additional problem-statement review, states which Unit or acceptance criteria changed, and opens or links an issue for each work item per the table above.

## 10:25–11:40 Parallel build

- [ ] The owners of U001 to U004 work from their unit's issue, run tests separately with the test doubles that MOB has confirmed, and send the revision, test results, and limitations to U004, by 11:40.

## 11:40–12:25 Integration

- [ ] U004 collects backend traces for the three inputs and the failure case, and gives them to the presenter to rehearse Developer Mode per the [AI Integration Depth proof plan](../../RESEARCH-AND-PLAN.md#ai-integration-depth-evidence-25) and the [U004-03 closing criteria](issues/cards/U004-03.md).
- [ ] The U004 owner integrates the system, runs `bun install --frozen-lockfile`, `bun run lint`, `bun run typecheck`, `bun run test:unit`, and `bun run build`, and then runs `PLAYWRIGHT_CHANNEL=chrome bun run test:e2e`, by 12:25.
- [ ] The evidence maintainer runs the live case that changes 180 to 220 m² and the unknown-area case, and collects the source links, run mode, and redacted evidence, by 12:25.

Rehearsal input example: "I want to open a regular coffee shop in Ratchathewi District. I am a Thai-national individual and will file in person. What do I need to prepare?" Have the demonstrator answer the area question, then have a second person change the figures themselves. Observe the changes in the procedure name, checklist and links. Keep the results after the run.

## 12:25–13:00 Fix and rehearse

- [ ] MOB coordinator decides whether the live connection passes. If it does not pass, fix the core and cut RM03, 3D, export and fees. Do not replay the example and claim it is a live run. By 12:25.
- [ ] Tester checks errors, retries, answers arriving out of order, and starting the system from a clean state. By 12:50.
- [ ] Presenter does a full timed 10-minute rehearsal. By 13:00.

## 13:00–13:40 Assemble the submission package

- [ ] Repo maintainer makes the repo public or shares it with the judges, then records the link. By 13:15.
- [ ] Evidence custodian exports the official Kiro Activity Log JSON for the competition session only, then checks that the JSON is valid and covers the Kiro usage that must be submitted as evidence. By 13:40.
- [ ] Presenter exports slides with no more than 8 content pages, not counting the cover and thank-you pages. By 13:30.
- [ ] Equipment custodian records a backup video of no more than 3 minutes from the actual run, then tests playback. If it is used, a 5-point deduction applies. By 13:40.

## 13:40–14:00 Check and submit

- [ ] Submission checker opens the repo and all three files with the permissions the judges will use, and checks the submitted commit, the JSON, the page count and the video length. By 13:45.
- [ ] Submitter submits all four items together, then records the acknowledgement evidence. By 13:50. The deadline is 14:00.

## 14:45–18:00 Live presentation

- [ ] Stage manager tracks the random draw of the running order, and prepares the HDMI laptop and the form page for new input. Start timing when the presenter speaks the first word.
- [ ] Presenter uses 0:00–1:00 to describe the problem before filing an application, 1:00–4:00 to let the judges change the area and open the guide, 4:00–5:30 to show what Kiro reads and which rule the system selects, and 5:30–7:00 to propose how to measure preparation time and completeness in the pilot. Prepare a 2-minute Q&A and a 1-minute team changeover.
- [ ] Team coordinator follows the results announcement and the closing ceremony at 18:10–18:30.

## Team submission record

| Item | Actual owner | File or link submitted |
|---|---|---|
| GitHub repo and commit that the judges can open | | |
| Kiro Activity Log for the competition day (.json) | | |
| Backup demo video and verified length | | |
| Pitch deck and verified number of content pages | | |
| Submission time and acknowledgement evidence from the organizer | | |
