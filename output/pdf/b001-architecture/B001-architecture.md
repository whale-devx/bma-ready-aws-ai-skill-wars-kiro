# BMA-Ready | Architecture and evidence for B001

[ภาษาไทย](B001-architecture.th.md)

## What the team can decide before competition day

**Findings from the review on 29 November 2026** The system can accept a health check request, but it has no assessment route for coffee shops yet. The first task that moves the demo forward is to connect the Thai-language screen to `POST /api/assess` for one case through Kiro, the reviewed rules, and the checker for the result before it returns to the screen

| Where it was checked | Evidence obtained from the preparation workspace |
|---|---|
| Route registration | The API has health, database/storage readiness and OpenAPI. The main page calls the status check. The engine and knowledge sets have a manifest |
| Direct handler call on the local machine | `GET /api/health` returned **200**, while `POST /api/assess` returned **404** for all three cases: area not specified, 200 and 200.01 m², tested with the same three input files |
| Check the source of the pass result | `bun run test:unit` passed **2/2**, by testing a successful health check and a URL that does not exist. The browser test suite inspected in the source clicks the status button. Neither suite yet covers an assessment request |
| Evidence scope | Reviewed the product code at commit `40b44d7` and called the handler in-process, without calling external services. This test does not yet measure Kiro latency, on-stage use, or impact on users |

**Proposal for the first round** Use a regular coffee shop newly opening in Ratchathewi, a Thai-national individual applicant filing in person, with an area of more than 0 and up to 300 m². Help the shop owner choose between notification and licence, prepare documents, and proceed to the district office channel. Officials decide on the request

**Decision-makers and owners** MOB takes on additional requirements and freezes the contract, then U001–U004 build in their own areas. U004 integrates the system. The whole team checks from the machine that goes on stage. The target in the plan is to have a live assessment result by 12:25 and to submit the work by 14:00 on 30 Nov, Thailand time

**Can be deferred** FR-10 summary export (P1), the RM03 residence registration transfer service, fee calculation and expansion to additional districts. P0 covers FR-01 through FR-09 under [PRD §6](../../../PRD.md). See the initial evidence in the [API](../../../packages/api/src/app.ts), [browser test](../../../tests/integration/workspace.spec.ts) and [pending MOB decision](../../../MOB-CHECKLIST.md).

## Proposed assessment route

**Use a workflow with a defined sequence** The Thai that users provide varies in detail, so Kiro helps extract facts and explain what relates to that shop. Area comparison, checklist verification and status determination use code that can be re-checked against the manual

![Proposed route from a Thai-language request, through service selection, rule lookup, and explanation check](assessment-flow.svg)

**Reading the diagram** The Kiro via U004 column shows the two points where the engine calls the model through the U004 adapter. When the area is missing, end the request with a question. When a case is confirmed to be out of scope, refer it onward. Answering a question or correcting the area starts a new request. When the registry fails or Kiro times out, end at the error page as in the example table

**Why this pattern was chosen** Forms and rules alone are easy to use when the customer knows what to fill in. A single model call can read Thai, but the team would find it hard to check rule selection and coverage. Lookup from the registry by service ID gives direct provenance and can be tested within four hours. A two-service scope does not yet need vector search, multiple agents, or cross-user memory

## How the units work and the contracts between them

| Unit / Capability | Inputs, decision method, and output passed on |
|---|---|
| **U001 · Request intake and fact correction** | Sends `situation`, `answers`, `declaredItems` through the same-origin API. Keeps the data the user is currently correcting on the current page, tags requests with an in-page revision, shows only the result of the latest revision, and keeps the text when the user retries |
| **U004 · Entry control and Kiro** | Checks type, size and format before calling the model. Reads credentials on the server side. Uses only the providers and arguments the team allows. Removes unnecessary personal data before sending. Checks the deadline before each call starts and returns errors according to the contract |
| **U002 · Classify** | Accepts Thai text as data and extracts intent, district, nationality, applicant type, in-person filing, premises characteristics and area, only as actually stated. Merges the user's latest corrected answers over the original text. Unknown values are sent back as questions only for items that change the route. A repeated "unknown" answer ends with limited advice or the district office channel |
| **U003 + U002 · Retrieve, Analyze, Decide** | Selects the service using the area threshold from the verified facts. Loads `loadRules(serviceId, facts)` from a single registry version per request. Compares the items actually required with the documents the user says they have, are missing, or have not yet confirmed. Separates information the user can still provide from evidence still missing in the registry |
| **U002 · Generate** | Uses the `explain` prompt only when a rule set is provided. Arranges the context as facts, applicable items, reasons and reference codes. Kiro composes the advice in Thai. Readiness, obligations, form numbers and URLs come from verifiable data |
| **U003 + U004 · Validate and display** | Checks the schema, IDs, the relationship between claims and rules, completeness of mandatory items, and coverage. The proposal for P0 is to limit the explanatory text to being composed from reasons tied to rules. Reject any new claim that cannot be verified, even if the ID exists. U004 fills in the trusted `mode` and `notice` |

**Draft contract response shape.** On success or a follow-up question, use HTTP 200 with `serviceId, status, questions, checklist, sources, dataStatus, mode, notice`. Each source reference must include a URL, the location within the document, and the date checked. Statuses are ordered `unsupported → needs_information → not_ready → ready`. For partial information, use `needs_information` and state the district office contact channel.

**Materials shared by the team.** The spec is in `.kiro/specs/`, split into 4 units. The two prompt types and the Thai-language evaluation belong to U002. The rule registry and review belong to U003. MOB owns the schema, fixtures, config and tokens, and keeps using the existing Bun / Next.js / Elysia stack. [Full draft contract](../../../contracts/candidates/public-v2-rc1.md)

## Example walkthrough from intake to acceptance check

Use the text from [team input](../../../tasks/B001/inputs/area-unknown.json). The user says they will open a new fixed-location coffee shop in Ratchathewi, is a Thai-national individual, and will file in person. All three files use the same narrative, and the user has not said whether they have any documents. The list below is the **criteria for checking the next run**. The result measured in this check round was 404 for all three requests.

| Event | What must be visible on screen and in the trace of the same request |
|---|---|
| Blank area | The remaining key fact is the area. Follow-up question, `serviceId=null`, empty checklist. The service-specific rule lookup and rule-based explanation steps are skipped, with the reason given. |
| Fill in **200** sq m | Compare with 200,000,000 sub-units. Select EH0207 notification. Show reviewed items, for example the premises-use rights evidence in manual item 10, with its source and status `partial`. |
| Change to **200.01** sq m | Compare with 200,010,000 sub-units. Select EH0206 licence. Switch to citing the new manual, for example premises-use rights evidence at item 13, drop the earlier items that no longer apply, and show the limitation on the form number pending district office confirmation. |
| Upper boundary | 300 sq m is still within the pilot. Above 300, or when the user confirms the premises are outside the district, hand off. An entry of 0, or a decimal with more than 6 places, is a malformed structured answer. Return 400 and let the user correct the value. |
| Partial registry / registry failure | When reviewed rules exist but item-level evidence is missing, return 200 with the limitations and the route to the district office. If the registry cannot be loaded, return 503 and keep the data the user entered. |
| Model returns bad output / times out | Fabricated IDs, claims the evidence does not support, or omitted mandatory items return 503. On timeout, return 504 and stop the process. On retry, evaluate the latest input and discard any older answer that arrives later. |

**Semantic checking method.** U003 compares the mandatory items against a manual independent of the prompt, counting omitted items and items the system added on its own. U002 checks the follow-up question using Thai text that leaves out the district/nationality, plus a corrected answer. U001 tests two requests whose responses return in swapped order. U004 checks HTTP, retry and trace. For bad-output cases created for unit tests, state that they are test doubles, kept separate from live demo evidence.

**Source scope.** The team reviewed some conditions and items on 29 Nov. The manual's effective date is unknown. The licence form number conflicts between the two sources. Show the step names and the district office destination. [Notes on locations in both manuals and the conflicting document](../../../knowledge-vault/food-premises-routing.md)

## Limits, stopping, and trustworthy evidence

| Subject | Requirements from the draft contract or proposals for MOB to trial |
|---|---|
| Request scope | The draft contract sets the body at no more than 16 KiB, text of 1–2,000 Unicode code points, and answers and notified items at no more than 64 each. Check types before forwarding. Convert the area to an integer in millionths of a unit. Decide on the full value. |
| Number of rounds and timing | **Proposed:** one round per submit, at most 1 classify call and at most 1 explain call, with no auto-retry or answer-correction loop. The PRD proposes a total deadline of 45 seconds. U004 should measure this with a job ledger and confirm the number of concurrent requests before the demo. On timeout, terminate and return 504. |
| Tokens and costs | The organizer states a credit of $400 per team, which includes the team's Kiro usage. Proposed: U004 measures the actual tokens/cost of the two prompts, if the provider shows them. MOB then sets per-call input/output caps and a demo budget before launch. Check the cap before sending and limit stdout. If a limit is reached, stop and alert the maintainer. Cost per case and latency have no measured results yet. |
| Permissions and side effects | From the app, only bounded inference calls and registry reads are allowed. The Kiro profile must disable tool-calling and file-writing permissions. U004 defines the call endpoint, with the backend as the single entry point. The website lets the user open a link and file on their own. On timeout, treat provider-side cost as unknown. Pressing retry is a new inference request and may incur cost. |
| State and stopping | Keep the data draft on the web page for editing, and use stateless resubmission. If there is no new information for the same question, offer the district office channel. When the registry or provider is unavailable, the operator sees where it stopped, and the user sees a Thai message with a way to retry. |
| Trace and personal data | Record the request ID, revision, steps done/skipped/failed, timing, rule/source IDs, rule set version, and call counts from the adapter. Summarize inputs/outputs with only the necessary data, for the presenter to view from their own machine. Do not store raw prompts, ID card data, addresses or credentials. Stop showing the trace when the demo ends and keep only a redacted copy used to submit evidence. |

**How to collect evidence per round.** Link each screenshot or clip to the request ID in the backend log. Record the SHA of the code and contract, the prompt/rule versions, how it was run, live mode or fixture, the measured time, and the reviewer's name. If the checker rejects, keep a short cause alongside the status on the web page. The Kiro Activity Log JSON file submitted to the organizer must come from a competition session.

**Conditions for withholding a success claim.** While the contract is still awaiting approval, label it as a proposal. If the Kiro connection or the provenance cannot be verified, report only where it is stuck and the information available. When evidence supports only some items, show only that scope and the agency link.

## Scoring criteria and delivery plan

| Criteria from the organizer | Owners and the evidence that will be used to close the work |
|---|---|
| **30 · Functionality & Execution** | U004 integrates U001–U003 on the stage machine, captures real E2E runs of the three inputs and the failure case, keeps the app open throughout the 10-minute rehearsal, then reassesses near the end. Record any restart. |
| **25 · AI Integration Depth** | U002 + U003 + U004 open the trace of the latest request, showing the facts Kiro extracted, the follow-up question or rule selection, and the evidence used to check the explanation. Capture the actual number of calls and latency, including skipped steps. |
| **20 · Innovation & Problem Fit** | The whole team has non-developers work through the BMA manual task and the comparable in-app task. Record points of confusion, timing, missed items, and questions that help them choose the correct path. Separate individual observations from district-level impact. |
| **15 · Pitch & Business Viability** | The whole team rehearses a 7-minute demo with slides, plus 2 minutes of Q&A and 1 minute for walking on and off stage. Show the users, Kiro cost, and rule-maintenance effort that must be measured. Identify the proposed maintainer and the review step when expanding to other districts. The trial with 5 shop owners is a proposal. |
| **10 · UX / Design** | U001 has a Thai-speaking user correct the area, open the source, and explain the next step on their own. Observe the stage screen and check keyboard use. Note points where they get stuck, test that data persists after a retry, and test that the new result replaces the old one. |

**Handoff sequence for 30 Nov** MOB confirms the task and baseline by 10:25. After the competition repo is started with a fresh history and a first commit after 09:45, U001 iThanathat, U002 bytesbanana, U003 thanakit-pi and U004 whale-devx test separately against fixtures certified by 11:40. U004 integrates and captures actual results by 12:25. The whole team rehearses until 13:00. Check the backup clip (≤3 minutes), the deck (≤8 content pages), an openable repo, and the Activity Log JSON in time for submission at 14:00.

**Decision status** Confirmed from source: health/404 and the route-splitting rules. Requirements from the user: the 5 competition criteria and the owners of all 4 units. Proposals: the workflow, the call ceiling, and the trace format. Assumption: the coffee-shop case is selected as P0. Open issues for MOB: scope after the task is revealed, contract approval, rule version, model/budget, and a workable deadline. Filing on the user's behalf and running background jobs across sessions are out of scope.

**Handoff documents** Candidate `public-v2-rc1` has SHA-256 `20b60101fdc87120af0fe8dab0bdb8936b5075b0de65b7b049d432265ef40308`. Compare the digest and record the approver before using it as the baseline. [MOB-02](../../../tasks/B001/issues/cards/MOB-02.md) · [U004-03 integration](../../../tasks/B001/issues/cards/U004-03.md) · [Rehearsal DEMO-01](../../../tasks/B001/issues/cards/DEMO-01.md) · [All 16 original work items](../../../tasks/B001/README.md)
