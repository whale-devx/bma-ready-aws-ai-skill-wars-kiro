# B001 issue packet

Each section contains the exact title, GitHub assignees and ready-to-publish body. Replace the two URL tokens with the event repository URL and its actual root commit. Keep acceptance boxes open. Use the [first-start prompt](FIRST-START.md) to publish under the event repository’s policy or to fill its native forms. The [original backlog](../README.md) owns the work; these are the same 16 cards.

## MOB-01

Title: `[MOB-01] Set up the event-day repo and record scope from the actual brief`

Assignees: @whale-devx

Form: `01-mob-gate.yml`

```markdown
### MOB / Bolt reference

B001 / MOB-01 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/MOB-01.md)

### Owner / deadline (ICT)

MOB coordinator · @whale-devx · 2026-11-30 10:00 ICT

### Dependencies / readiness

Can start immediately, according to the times in the plan

### Observable outcome

The team has a clean competition-day repo, with a P0 scope record and owners, based on the actual brief announced on 30 Nov 2026

- [ ] Receive the additional brief, note what changed from the original scope, and then select the P0 tasks with their owners.
- [ ] Create the competition-day repo without bringing over the old .git or .env.local, and check that every commit is after 09:45 Thai time, including the auto README.

### Decision / shared baseline

Record the new repository, first commit and announced requirements. Name the P0 journey and confirmed owners.

### Acceptance criteria

- [ ] The new repo opens and contains no old .git files or .env.local from the previous project.
- [ ] The scope record states what changed, and lists every P0 task and its owner.
- [ ] The first commit has a recorded SHA, and its commit time is after 09:45 Thai time.

### Gate release checklist

- [ ] Event repository, root SHA, time, brief and scope decision recorded.

### Evidence at handoff

Pending. At handoff, attach the competition-day repo link, the SHA of the first commit, and the scope record file. Record the actual revision, time, exit status and limitations.

```

## MOB-02

Title: `[MOB-02] Approve the contract and freeze shared data for the four units`

Assignees: @whale-devx

Form: `01-mob-gate.yml`

```markdown
### MOB / Bolt reference

B001 / MOB-02 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/MOB-02.md)

### Owner / deadline (ICT)

MOB contract maintainer · @whale-devx · 2026-11-30 10:25 ICT

### Dependencies / readiness

MOB-01

### Observable outcome

The team freezes the contract and shared data that all four Units can use together, after a verifiable certification

- [ ] Review public-v2-rc1 against the v1 discovery notes and confirm the SHA-256 certified by MOB. Then copy the original bytes to contracts/public.md, recording the approver and adjusting the plan.
- [ ] Freeze the approved schemas, design tokens, Bun config and doubles for the four Units, and confirm the credential smoke steps and the backend log export for the task.

### Decision / shared baseline

Compare public-v2-rc1 (SHA-256 20b60101fdc87120af0fe8dab0bdb8936b5075b0de65b7b049d432265ef40308) and the proposed public-v2-rc2 (SHA-256 9028e8a752bad8c12350206fe9e78a5a1e3e8f1dfa4f4c75c968740a100b9c51). Approval, time, frozen types/fixtures and unit release are pending. Record the actual MOB decision here.

### Acceptance criteria

- [ ] The hash of contracts/public.md matches the certified hash, and the approver's name is recorded.
- [ ] All four Units can pull and use the same set of schemas, tokens, config and doubles.
- [ ] The smoke and log export steps are written down and confirmed by the owner.

### Gate release checklist

- [ ] Verify approved bytes, four fixtures, owned paths and independent unit readiness before release.

### Evidence at handoff

Pending. At handoff, attach the commit of contracts/public.md with its hash, the approver record, the adjusted plan, and the smoke/log export procedure document. Record the actual revision, time, exit status and limitations.

```

## U001-01

Title: `[U001-01] Accept the shop description and ask for missing facts`

Assignees: @iThanathat

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U001-01 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U001-01.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u001/requirements.md)

### Unit

U001 · Frontend / UX

### Owner / deadline (ICT)

U001 · Thanathat Surakhup (@iThanathat) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

MOB-02

### Observable outcome

Users can type a shop description in Thai and answer any missing facts, including answering that they do not know

- [ ] Build a shop description input field that supports Thai mobile keyboards, with correct focus and label, together with follow-up questions that can be answered with "don't know".
- [ ] Wire the assessment call through the injected fetch, and make the district and area editable.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-01, FR-04, FR-06, FR-07, FR-08, FR-09, FR-10. Planned cases: T01, T05, T07, T11, T13, T14, T16, T18.

Owned paths: `apps/web/src/app/page.tsx`, `packages/ui/src/`, `packages/ui/tests/`

Planned independent double: `packages/ui/tests/fixtures/assess-http.json`.

### Acceptance criteria

- [ ] FR-01 The form accepts a Thai description that is 1 to 2,000 Unicode code points after leading and trailing whitespace is trimmed. If the text is empty, whitespace only, or 2,001 code points long, the form shows a message asking the user to correct it and does not call fetch. The user can still edit the original text.
- [ ] Keyboard and screen reader testing confirms that focus and labels are correct.
- [ ] The user can select "Unknown" for every question and is not forced to guess a value.
- [ ] Unit tests can use a fake fetch without making real network calls.
- [ ] The user can edit the district and area after the system has extracted the values.

### Independent verification / handoff

`bun test ./packages/ui/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach unit test results, a mobile screenshot of the form, and the component commit. Record the actual revision, time, exit status and limitations.

```

## U001-02

Title: `[U001-02] Show the preparation checklist with sources and submission channels`

Assignees: @iThanathat

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U001-02 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U001-02.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u001/requirements.md)

### Unit

U001 · Frontend / UX

### Owner / deadline (ICT)

U001 · Thanathat Surakhup (@iThanathat) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

MOB-02

### Observable outcome

The user sees a list of the documents to prepare, together with verifiable sources and submission channels.

- [ ] Show the status of each document with the reason and an indication that the information is only partly covered.
- [ ] Show the official link or referral point for submission, and make it usable with the keyboard.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-01, FR-04, FR-06, FR-07, FR-08, FR-09, FR-10. Planned cases: T01, T05, T07, T11, T13, T14, T16, T18.

Owned paths: `packages/ui/src/`, `packages/ui/tests/`, `apps/web/src/app/assessment/`

Planned independent double: `packages/ui/tests/fixtures/assess-http.json`.

### Acceptance criteria

- [ ] FR-06 When the user marks a document as missing and then changes it to present, the screen reflects the latest status with the reason. Other items that are still unconfirmed keep their previous status.
- [ ] For partly covered cases, show a clear message stating this.
- [ ] FR-09 Each item opens its official source, with a reference location and the date checked. The user can reach both the source and the submission channel using the keyboard.

**Enhancement work after P0 passes**

**FR-10 · P1** Check this only if the team chooses to build the export. If it is deferred, record that P1 is deferred and close the P0 portion of the card against the criteria above.

- [ ] T16 From a case where the area was edited, copy or download the summary. Open the exported text and check that it is a draft of the latest result. Check that the route, document list, scope, official sources and limitation notice match the screen. Attach the copied text or the downloaded file as evidence.

### Independent verification / handoff

`bun test ./packages/ui/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach component test results, a screenshot of the document list, and keyboard usability check results. Record the actual revision, time, exit status and limitations.

```

## U001-03

Title: `[U001-03] Keep the latest answers and allow retry after a timeout`

Assignees: @iThanathat

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U001-03 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U001-03.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u001/requirements.md)

### Unit

U001 · Frontend / UX

### Owner / deadline (ICT)

U001 · Thanathat Surakhup (@iThanathat) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

U001-01, U001-02

### Observable outcome

The screen shows only the latest answer, and the user can retry after a timeout without losing the entered data.

- [ ] Write the logic that discards the old answer when responses arrive out of order while the area is changed from 180 to 220.
- [ ] Add a timeout state with a retry button that keeps the entered values and clears any stale document selections.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-01, FR-04, FR-06, FR-07, FR-08, FR-09, FR-10. Planned cases: T01, T05, T07, T11, T13, T14, T16, T18.

Owned paths: `packages/ui/src/`, `packages/ui/tests/`

Planned independent double: `packages/ui/tests/fixtures/assess-http.json`.

### Acceptance criteria

- [ ] When two responses arrive out of order, the screen shows the result for 220, not 180.
- [ ] FR-08 Test both 503 and 504 to confirm that the entered values are retained. When the user presses retry, the request must be sent with the latest values and the newly received result must be shown. For 400, the user must correct the data before resubmitting.
- [ ] Stale document selections are cleared after the data changes.

### Independent verification / handoff

`bun test ./packages/ui/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach test results for the out-of-order response and timeout cases, with the commit. Record the actual revision, time, exit status and limitations.

```

## U002-01

Title: `[U002-01] Extract facts and choose follow-up questions from Thai input`

Assignees: @bytesbanana

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U002-01 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U002-01.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u002/requirements.md)

### Unit

U002 · AI engine

### Owner / deadline (ICT)

U002 · Saharat Paynok (@bytesbanana) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

MOB-02

### Observable outcome

The system extracts facts from Thai text and selects follow-up questions without guessing information that was not stated.

- [ ] Write the classifier and extractor that call the model through the injected invoke. Separate missing information from facts confirmed to be out of scope.
- [ ] Write the logic that selects follow-up questions, and give values explicitly edited by the user precedence over the descriptive text.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-02, FR-04, FR-05, FR-06. Planned cases: T02–T09, T12, T15, T17, T18.

Owned paths: `packages/engine/src/`, `packages/engine/prompts/`, `packages/engine/tests/`

Planned independent double: `packages/engine/tests/fixtures/rules.json`.

### Acceptance criteria

- [ ] Text that does not state the district or nationality is not filled in with values.
- [ ] FR-02 / FR-04 If only the district is missing, ask for the district. If only the area is missing, ask for the area. In both cases the result is `needs_information`, `serviceId=null` and an empty checklist. If the user answers "Unknown", provide a way forward without asking the same question again. `unsupported` with a referral channel is returned only when the district or activity is clearly stated to be out of scope.
- [ ] Values edited by the user override values extracted from the text.
- [ ] All tests use a fake invoke and do not call a real model.

### Independent verification / handoff

`bun test ./packages/engine/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach unit test results with a set of Thai sample texts, and the commit. Record the actual revision, time, exit status and limitations.

```

## U002-02

Title: `[U002-02] Generate explanations from rules and validate the model response`

Assignees: @bytesbanana

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U002-02 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U002-02.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u002/requirements.md)

### Unit

U002 · AI engine

### Owner / deadline (ICT)

U002 · Saharat Paynok (@bytesbanana) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

U002-01

### Observable outcome

The system generates explanations from verified rules and rejects invalid model responses.

- [ ] Generate explanations from the injected rules, with the model returning only the explanation and the reference ids.
- [ ] Validate the response schema and ids, and reject the response when the schema is wrong, an id does not exist, or it contains an instruction to switch provider or ask again.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-02, FR-04, FR-05, FR-06. Planned cases: T02–T09, T12, T15, T17, T18.

Owned paths: `packages/engine/src/`, `packages/engine/prompts/`, `packages/engine/tests/`

Planned independent double: `packages/engine/tests/fixtures/rules.json`.

### Acceptance criteria

- [ ] A response with the wrong schema is rejected.
- [ ] An id that is not in the rules is rejected.
- [ ] A message instructing a switch of provider is rejected.
- [ ] No question that has already been asked is asked again.
- [ ] In a unit test, check what is passed into `explain` when the user changes the area from 200 to 200.01 m². The explanation must use the facts, rules and reference codes of the latest route. If the area is not yet specified, ask the user for it before looking up service-specific rules.

### Independent verification / handoff

`bun test ./packages/engine/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach unit test results for each type of rejection, and the commit. Record the actual revision, time, exit status and limitations.

```

## U003-01

Title: `[U003-01] Build the rule and evidence registry for the two routes`

Assignees: @thanakit-pi

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U003-01 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U003-01.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u003/requirements.md)

### Unit

U003 · Knowledge / trust

### Owner / deadline (ICT)

U003 · thanakit-pi (@thanakit-pi) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

MOB-02

### Observable outcome

The team has a reviewed rule registry with evidence for both routes, without deciding on the form numbers that still conflict.

- [ ] Convert the review results from the available official sources into a catalogue with stable ids, URL, issuer, reference location, and the date checked and effective date where the official source states them.
- [ ] Include the evidence on occupancy rights and the selected maps, and mark the form numbers that GOV.BKK and the Health Department do not agree on as pending confirmation.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-03, FR-05, FR-09. Planned cases: T02–T06, T09, T10, T15, T18.

Owned paths: `knowledge-vault/`, `packages/knowledge/data/`, `packages/knowledge/tests/`

Planned independent double: `packages/knowledge/tests/fixtures/assessment.json`.

### Acceptance criteria

- [ ] Every rule has an id, URL, issuer, reference location and date checked. Effective dates that cannot yet be confirmed must be recorded as unknown.
- [ ] Conflicting form numbers have a pending-confirmation status and no value is chosen.
- [ ] There are no blanket fees.
- [ ] Workshop seed data is not used as real data.

### Independent verification / handoff

`bun test ./packages/knowledge/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach the rule catalogue file, schema validation results, and the source record. Record the actual revision, time, exit status and limitations.

```

## U003-02

Title: `[U003-02] Select the 200 sq m route and check evidence completeness`

Assignees: @thanakit-pi

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U003-02 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U003-02.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u003/requirements.md)

### Unit

U003 · Knowledge / trust

### Owner / deadline (ICT)

U003 · thanakit-pi (@thanakit-pi) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

U003-01

### Observable outcome

The system selects the route based on the 200 m² area threshold and checks evidence completeness deterministically, without relying on a model.

- [ ] Write the route selector using precise decimal values, where 200 m² falls in group EH0207 and values above 200 up to 300 fall in group EH0206, with statuses for unknown, invalid, and beyond the pilot range.
- [ ] Write a completeness checker that does not return a ready status when the evidence is partially covered or contradictory.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-03, FR-05, FR-09. Planned cases: T02–T06, T09, T10, T15, T18.

Owned paths: `packages/knowledge/src/`, `packages/knowledge/tests/`

Planned independent double: `packages/knowledge/tests/fixtures/assessment.json`.

### Acceptance criteria

- [ ] FR-03 / FR-05: An area of 200 selects EH0207, while 200.01 and 300 select EH0206. The retrieval result contains only the reviewed rules for that route and source IDs that are actually usable.
- [ ] If no area is provided, return a result stating that a follow-up question is required (`serviceId=null`). For values above 300, `unsupported`. Malformed values, such as 0 or decimals with more than six decimal places, are rejected at the API before reaching the route selector.
- [ ] FR-05 tests the sequence `unsupported > needs_information > not_ready > ready`. Cases with partial coverage, contradictory data, or unconfirmed documents must yield `needs_information`. For in-scope cases, when all other data is complete and a mandatory item is confirmed missing, the result must be `not_ready`. The condition `ready` requires all of the following: verified rules are complete, the mandatory item list states that all items are present, and real Kiro is used. Check the conditions in the test suite without using fixtures to claim ready results in the demo.
- [ ] FR-09: The checker rejects source IDs that do not exist, IDs that exist but belong to a different route, and answers that omit mandatory items. Compare results against the reviewed rule registry.
- [ ] Re-running with the same input produces the same result without calling the model.

### Independent verification / handoff

`bun test ./packages/knowledge/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach unit test results for boundary values and the re-run output of the checker. Record the actual revision, time, exit status and limitations.

```

## U004-01

Title: `[U004-01] Call Kiro from the backend and end requests that time out`

Assignees: @whale-devx

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U004-01 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U004-01.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u004/requirements.md)

### Unit

U004 · API / integration

### Owner / deadline (ICT)

U004 · whale-devx (@whale-devx) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

MOB-02

### Observable outcome

The backend calls Kiro CLI headlessly through the `invoke` port for `classify` and `explain`, and terminates the subprocess on timeout.

- [ ] Write a caller with fixed arguments, a defined invocation scope, and a deadline that terminates the process on timeout.
- [ ] Separate the event smoke test from unit tests, and handle provider failures without exposing internal details to the user.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-01, FR-05, FR-07, FR-08, FR-09. Planned cases: T01, T04, T08–T13, T17–T19.

Owned paths: `packages/api/src/`, `packages/api/tests/`

Planned independent double: `packages/api/tests/fixtures/collaborators.ts`.

### Acceptance criteria

- [ ] Requests that exceed the deadline are terminated.
- [ ] The arguments used are fixed and accept no values from the user.
- [ ] Errors that are emitted contain no secrets or internal details.
- [ ] In the event smoke test, send the prompt via stdin from the adapter using the event credentials, read the response from the CLI's event stream, and validate the schema. Attach the CLI version, the step invoked, the check result, and the time taken, with secrets redacted and results kept separate from unit tests.

### Independent verification / handoff

`bun test ./packages/api/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach unit test results, secret-redacted event smoke results, and the commit. Record the actual revision, time, exit status and limitations.

```

## U004-02

Title: `[U004-02] Expose POST /api/assess per the MOB-approved contract`

Assignees: @whale-devx

Form: `02-unit-task.yml`

```markdown
### Work reference

B001 / U004-02 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U004-02.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u004/requirements.md)

### Unit

U004 · API / integration

### Owner / deadline (ICT)

U004 · whale-devx (@whale-devx) · 2026-11-30 11:40 ICT

### Priority

P0 · Core / blocker

### Dependencies / readiness

MOB-02

### Observable outcome

POST /api/assess works according to the contract certified by the MOB and can be tested independently of the runtime.

- [ ] Create an endpoint that accepts an injected port and validates the request and response schemas against the contract.
- [ ] Handle malformed and oversized requests with contract-defined errors, while keeping the existing health and OpenAPI endpoints unchanged.

### Contract / owned paths / test double

Baseline pending MOB-02. Record approved version and SHA-256 before construction.

Requirements: FR-01, FR-05, FR-07, FR-08, FR-09. Planned cases: T01, T04, T08–T13, T17–T19.

Owned paths: `packages/api/src/`, `packages/api/tests/`, `apps/web/src/app/api/`

Planned independent double: `packages/api/tests/fixtures/collaborators.ts`.

### Acceptance criteria

- [ ] A valid request receives a response that matches the schema.
- [ ] FR-01: Empty text or text longer than 2,000 Unicode code points, a body larger than 16 KiB, and `area_sqm` that is "0" or has more than six decimal places all receive a 400 `invalid_request` without calling Kiro.
- [ ] FR-08: When the registry fails or the model output violates the schema, return 503 `assessment_unavailable`. When Kiro times out, return 504 `timeout`. Both cases return `retryable=true`, while 400 returns `retryable=false`.
- [ ] Tests run with a fake port and do not require a real runtime.
- [ ] Health and OpenAPI continue to work as before.

### Independent verification / handoff

`bun test ./packages/api/tests`

Run independently, label the test mode, and hand U004 the accepted revision, evidence and remaining limitations.

### Evidence at handoff

Pending. At handoff, attach aPI test results, the actual generated OpenAPI, and the commit. Record the actual revision, time, exit status and limitations.

```

## U004-03

Title: `[U004-03] Prove the live assessment path on the demo machine`

Assignees: @whale-devx

Form: `04-integration-gate.yml`

```markdown
### Work reference

B001 / U004-03 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/U004-03.md) · [Unit spec]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/.kiro/specs/u004/requirements.md)

### Owner / deadline (ICT)

U004 · whale-devx (@whale-devx) · 2026-11-30 12:25 ICT

### Dependencies / readiness

U001-03, U002-02, U003-02, U004-01, U004-02

### Approved baseline / unit revisions

Contract ID and digest pending MOB-02. For each of U001, U002, U003 and U004, attach the accepted revision, independent result and limits.

### Live scenarios / expected results

The live assessment path works end to end on the demo machine with real ports, after each Unit has been proven separately.

- [ ] Connect the real ports from U001 through U004 on the demo machine, and run from a clean initial state through the README steps, lint, typecheck, unit, build, and e2e.
- [ ] Try the case with no area specified and then change the input, showing the sources, as well as a failure case that must respond safely without replaying old results.
- [ ] Build a Developer Mode for the presenter on the demo machine, allowing the trace to be viewed from the backend by request ID. For Classify → Retrieve → Analyze → Decide → Generate → Validate, record a redacted summary of input/output, status, time taken, and the rule or source IDs used. Record the reason when a step is skipped or fails. Count Kiro calls at the adapter as they actually occur. Keep the trace internal, while preserving the public response format defined by the MOB contract.

Run missing area, 200 and 200.01 m², stale responses, timeout and unavailable registry on the stage machine.

### Integration acceptance checklist

- [ ] Every step from lint through e2e passes from a clean initial state.
- [ ] The case with no area specified receives a follow-up question, and when the area is corrected from 180 to 220 m², the live assessment changes from a notification to a licence, with references for the new route.
- [ ] No recorded results are replayed.
- [ ] Failure cases show a safe message.
- [ ] Keep the real Kiro trace together with the on-screen results for all three inputs in `tasks/B001/inputs/`. It must show why the case with no area asks a follow-up question, and, when 200 is changed to 200.01 m², which rules, references, and recommendations change. Both routes show the limitations of the document data.
- [ ] Rehearse the Kiro timeout case and the rule registry load failure case separately. Record the step where it stopped and the retry result. The screen keeps what the user entered and shows the error defined by the contract. In the case where rules load only partially, the available items must still be visible together with their sources and limitations.

`bun run build && PLAYWRIGHT_CHANNEL=chrome bun run test:e2e`

### Evidence at handoff

Pending. At handoff, attach logs of every command step, e2e results, and a screen recording of the actual run. Record the actual revision, time, exit status and limitations.

```

## DEMO-01

Title: `[DEMO-01] Export the pitch deck and rehearse a full run`

Assignees: @iThanathat, @bytesbanana, @thanakit-pi, @whale-devx

Form: `05-demo-submission.yml`

```markdown
### Demo work reference

B001 / DEMO-01 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/DEMO-01.md)

### Owner / deadline (ICT)

@iThanathat, @bytesbanana, @thanakit-pi, @whale-devx · The whole team (All) · The presenter's main duty in this task · 2026-11-30 13:30 ICT

### Dependencies / readiness

Can be drafted before the competition, and uses the U004-03 result for the submission version of the slides

### Observable outcome

The presenter has a final, submission-ready Pitch Deck and has rehearsed a full run on time

- [ ] Draft the deck in advance, then adjust it into the final version after U004-03 is complete and has real results, with no more than 8 content slides, not counting the cover and thank-you slides
- [ ] Rehearse with a timer: demo and slides total 7 minutes, followed by a 2-minute Q&A and 1 minute for going on and off stage. Include the pilot metrics without making up any figures
- [ ] Before export, adjust the case on the slides and the speaking script to match the input used on stage. The current draft uses 180 → 220 m², while the run that shows the route split point uses 200 → 200.01 m²

### Deliverable type

DEMO-01 · Pitch deck / rehearsal

### Acceptance / evidence required

- [ ] The deck can be exported and has no more than 8 content slides
- [ ] The demo and slides finish within 7 minutes from the first word. The full rehearsal finishes within 10 minutes
- [ ] In the AI showcase, let the judges see the follow-up question when the area is not specified, then compare the live results for 200 and 200.01 m². Open Developer Mode for the request just run, and point out the data Kiro extracted, the rule that changed, the advice with its sources, and the number of actual Kiro calls. Use the evidence from U004-03
- [ ] Pilot metrics come from real results, or are stated as having no data yet
- [ ] During the 10-minute rehearsal, keep the app open on the stage machine throughout. Test from data entry through to opening the manual, and try another assessment near the end. Record the actual time and any freezes or system restarts encountered
- [ ] Have a non-developer try to find the route from the BMA manual, then try an equivalent case in the app without the demonstrator telling them the answer. Record the questions where they got stuck, the time taken, and whether they can say what to prepare next. Use what was observed to support the telling of the problem and the usage
- [ ] The presenter explains how the Thai description that Kiro reads and the missing facts affect the next question. The presenter then names the person proposed to maintain the rules, the cost to be measured per case, and what must be checked when expanding to the next district.

### Evidence at handoff

Pending. At handoff, attach the exported deck file and the rehearsal timing log. Record the actual revision, time, exit status and limitations.

```

## DEMO-02

Title: `[DEMO-02] Record and check the backup video from a real run`

Assignees: @iThanathat, @bytesbanana, @thanakit-pi, @whale-devx

Form: `05-demo-submission.yml`

```markdown
### Demo work reference

B001 / DEMO-02 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/DEMO-02.md)

### Owner / deadline (ICT)

@iThanathat, @bytesbanana, @thanakit-pi, @whale-devx · Whole team (All) · Primary role for this task is demo operator · 2026-11-30 13:40 ICT

### Dependencies / readiness

U004-03

### Observable outcome

The team has a backup video from a real run that has been checked for playback

- [ ] Record a video of a real run on the demo machine after U004-03 passes. Length must not exceed 180 seconds.
- [ ] Play the file from start to finish to check picture and sound.

### Deliverable type

DEMO-02 · Backup video

### Acceptance / evidence required

- [ ] The video is no longer than 180 seconds.
- [ ] It is a real run, not a replayed recording.
- [ ] It plays in full.

The organizers deduct 5 points only if the backup clip is used during the presentation.

### Evidence at handoff

Pending. At handoff, attach the video file or link, with a record of its length and the playback check result. Record the actual revision, time, exit status and limitations.

```

## DEMO-03

Title: `[DEMO-03] Export the event-day Kiro Activity Log`

Assignees: @iThanathat, @bytesbanana, @thanakit-pi, @whale-devx

Form: `05-demo-submission.yml`

```markdown
### Demo work reference

B001 / DEMO-03 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/DEMO-03.md)

### Owner / deadline (ICT)

@iThanathat, @bytesbanana, @thanakit-pi, @whale-devx · Whole team (All) · Primary role for this task is evidence keeper · 2026-11-30 13:40 ICT

### Dependencies / readiness

Start collecting when the event opens, export after U004-03, and after the Kiro activity to be submitted as evidence has ended

### Observable outcome

The team has a Kiro Activity Log from competition day that was actually exported and checked to contain no secrets

- [ ] Start recording from the opening of the event using the method approved by the organizers. Then export every session for the relevant work after the last required task is finished.
- [ ] Open the JSON file and check that it is from competition day, not a pre-event log, and that it contains no secrets.

### Deliverable type

DEMO-03 · Kiro Activity Log

### Acceptance / evidence required

- [ ] The JSON file opens and contains all sessions for the work.
- [ ] No pre-event data is mixed in.
- [ ] The check found no secrets or credentials.

### Evidence at handoff

Pending. At handoff, attach the exported JSON file and the check result record. Record the actual revision, time, exit status and limitations.

```

## DEMO-04

Title: `[DEMO-04] Check judge access and submit all four deliverables`

Assignees: @iThanathat, @bytesbanana, @thanakit-pi, @whale-devx

Form: `05-demo-submission.yml`

```markdown
### Demo work reference

B001 / DEMO-04 · [Source card]({{EVENT_REPO_URL}}/blob/{{ROOT_SHA}}/tasks/B001/issues/cards/DEMO-04.md)

### Owner / deadline (ICT)

@iThanathat, @bytesbanana, @thanakit-pi, @whale-devx · Whole team (All) · Primary role for this task is submitter · 2026-11-30 13:50 ICT

### Dependencies / readiness

DEMO-01, DEMO-02, DEMO-03, U004-03

### Observable outcome

The team has submitted all four deliverables, accessible to the judges, and holds a confirmation receipt

- [ ] Check that the repo and commit are public or shared, together with the JSON file, a backup video of no more than 3 minutes, and content slides of no more than 8 slides.
- [ ] Open every link from a judge's perspective, submit by 13:50 ahead of the 14:00 deadline, and record the receipt.

### Deliverable type

DEMO-04 · Submission / judge access

### Acceptance / evidence required

- [ ] All four links open from an account or browser that does not belong to the team.
- [ ] The submitted commit matches the one that was checked.
- [ ] Submission is completed by 13:50 at the latest, and a receipt exists.

### Evidence at handoff

Pending. At handoff, attach screenshots of the link check results, and the submission receipt with its timestamp. Record the actual revision, time, exit status and limitations.

```
