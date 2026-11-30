# BMA-Ready user journeys and edge cases

Use this map to design or rehearse one **new, fixed-location food business in Ratchathewi, Bangkok, run by a Thai individual filing in person**. P0 is the proposed competition journey until MOB confirms the announced brief. The current app implements the operator health screen. All other screens below are design and acceptance targets. S01–S19 identify surfaces, including drawers and states, in the [Open Design prompt book](OPEN-DESIGN-SCREENS.md). [Feature acceptance criteria](../README.md) · [Candidate contract](../../../contracts/candidates/public-v2-rc1.md)

## The seven-minute walkthrough

1. A café founder opens S01 → S02, describes the business in Thai and submits. S04 waits for the server. With the [missing-area input](../inputs/area-unknown.json), S03 asks for area; the checklist is empty and the service remains undetermined.
2. The founder enters [200 m²](../inputs/area-200.json). S04 → S05 identifies EH0207. S06 shows only applicable, reviewed items. Open S07 to inspect the official guide, its locator and coverage.
3. A judge edits **only the area** in S08 to [200.01 m²](../inputs/area-200-01.json). A fresh request selects EH0206. Compare the guide, the applicable evidence and the unresolved licence-form version. Partial coverage keeps the result incomplete in both runs.
4. On S10 the founder can open the correct official channel. On S12 the presenter can show the actual redacted trace for that request. The visible response, source IDs and trace must correspond. These inputs and expected checks are rehearsal specifications; the app must compute each response live.

## Applicant paths

| Journey | Trigger and actions | What the person sees or can do next | Acceptance / owner |
| --- | --- | --- | --- |
| J01 · Start without legal terminology | Enter from S01, describe the situation on S02, review privacy notice and submit. | Thai narrative remains editable. A single submission starts S04. | FR-01 · U001/U004 |
| J02 · Unknown facts | Description omits district, nationality, applicant type, filing, premises type or area. | S03 asks the next material question; no invented default. A user can correct the original text. | FR-02/04 · U002/U001 |
| J03 · Cannot answer | Select “ไม่แน่ใจ” explicitly after the first question. | Keep that fact unknown. Offer conditional guidance and S10. Returning does not trigger the same question indefinitely. | FR-04 · U001/U002 |
| J04 · Qualifying notification | All scope facts known, exact positive area at or below 200. | S05 names EH0207, S06 lists the applicable reviewed subset, S07 opens the matching source. | FR-02/03/05/06/09 · U002/U003 |
| J05 · Qualifying licence | Same facts, area above 200 through 300 inclusive. | S05 names EH0206. Show its guide and notice about unresolved evidence. | FR-03/05/09 · U003/U004 |
| J06 · Edit the narrative or answer | S08 changes an area, district, activity or declaration; S04 runs again. | Invalidate the old result immediately. Replace sources and items together. Keep only still-applicable declarations. | FR-07 · U001/U004 |
| J07 · Declare document possession | From S06 mark a known applicable item present or missing; leave others unconfirmed. | Report the user's declaration separately from source coverage. Expose the reason and source for each applicable item. | FR-05/06 · U001/U003 |
| J08 · Ask why | From an S06 row open S07; inspect guide title, locator, check date and effective date if known. | Back restores focus to the triggering row. Unknown date or contested form remains visible. | FR-09 · U001/U003 |
| J09 · Visit an authority | From S05/S07 choose S10 and open an official guide, district counter information or BMA OSS. | Explain where the person is going and what to confirm. They can return to the same draft. | FR-06/09 · U001/U003 |
| J10 · Outside scope | Another district, proxy filing, other nationality/applicant type, mobile food truck, or area above 300 is confirmed. | S09 gives the scope reason and S10 referral; correction goes through S08. No local eligibility denial. | FR-02/05 · U002/U004 |
| J11 · Dependency failure | Wait on S04; real provider or registry fails. | S11 preserves edits. Retry the current request or take a reviewed official handoff. | FR-08 · U001/U004 |
| J12 · Return after an external link | Leave through S07/S10 and navigate back. | Current session retains draft and context. Start a new assessment clears previous facts, declarations and trace association. | FR-01/07 · U001 |
| J13 · Judge changes inputs | On the demo laptop compare missing → 200 → 200.01 or 180 → 220, then inspect S12. | Correlate the latest result with stages actually run, skipped or failed. No request content, credentials or fabricated timings in trace. | U004-03 / DEMO-01 |
| J14 · Operator checks setup | On S18 run the health check and, when configured, inspect separate database/storage probes. | Observe each dependency independently. Verify the assessment with J13 before the demo. | MOB-01 / U004-03 |
| J15 · Take a summary away | P1, select S13 from a current result. Copy or print the route, reviewed items, source links, date and caveats. | Show clipboard success only after success. Offer selectable text on denial. Edits invalidate the old summary. | FR-10 · U001 |
| J16 · Different citizen service | Conditional RM03 on S14; establish same-registry move, who reports and authority to act. | Only open an assessed route after MOB approves scope, reviewed RM03 rules and compatible contract. Otherwise provide official guidance. | P1 or alternate P0 only by MOB decision |
| J17 · Discover other services | Enter S19, filter reviewed services, open S02 or S10. For a secondary obligation open S15. | Clearly distinguish supported, referral-only and unavailable. Do not turn a sign, alcohol or building question into a universal mandatory permit. | Optional · U001/U003 |
| J18 · Check a document | Optional stretch S16 → S17, only after P0 passes and a versioned template is authorized. Review findings, correct or replace the document and recheck. | Unknown template or unreadable scan stops analysis. Missing geometry yields list-only findings; edits invalidate old highlights. | [Document review proposal](../document-review-proposal.md) |
| J19 · Keyboard, assistive technology and small screens | Complete J01–J11 at 360 px, keyboard only or at 200% zoom, then inspect a citation and return. | Landmarks, visible focus, text status, Thai marks and error associations survive wrapping. Loading/retry is announced once per transition. | U001-01..03 |

## Decision and failure matrix

The two positive service IDs below correspond to EH0207 (notification) and EH0206 (licence). An area decides the route only after the other pilot facts make it applicable. Outcomes in this table are assertions for tests.

| Case | Input or boundary | Expected observation |
| --- | --- | --- |
| E01 | Empty/whitespace narrative, or 2,001 Unicode code points after trimming | Block locally with a labelled error. A direct invalid request returns 400. Test exactly 1 and 2,000, including Thai combining marks and an astral character. |
| E02 | Thai narrative says approximately 200, gives two areas, or uses an unclear unit | Clarify the actual premises area in square metres. Do not silently round, convert an ambiguous measurement or select the convenient route. |
| E03 | No area, or explicit structured `unknown` despite an older narrative value | `needs_information`, null service ID, empty checklist. Explicit structured answers override old prose. |
| E04 | `0.000001`, `199.999999`, `200`, `200.000000` | In-scope facts select EH0207. Compare integer millionths of m². |
| E05 | `200.000001`, `200.01`, `299.999999`, `300` | Select EH0206. Crossing 200 changes source and rule set. |
| E06 | `300.000001` or larger valid area | `unsupported` for this pilot. The 300 m² pilot ceiling and the official 200 m² service threshold have different meanings. |
| E07 | Zero, negative, leading zero, sign, exponent, comma, whitespace, over six decimal places, NaN or a JSON number in structured area | Return 400 for an invalid structured value. Accept a normalized ASCII decimal string or `unknown`. UI can ask for clarification before submission. |
| E08 | Self-filing is known but nationality or applicant type is absent | Do not infer one fact from another. Ask once about the material fact. Confirmed outside scope has precedence over remaining unknowns. |
| E09 | A reviewed applicable ID is present, missing, unmentioned or unresolved | Render distinct item states. A confirmed route can coexist with an incomplete assessment. |
| E10 | Complete coverage and all declarations known | With an explicit missing mandatory item, `not_ready`; with all applicable declarations present, complete verified evidence and genuine inference, `ready`. Both are conditional designs. Current partial coverage cannot establish readiness. |
| E11 | Partial evidence, conflicting form versions, sample records or unknown declarations | `needs_information` when still in scope. Keep the reviewed subset, identify the gap and link official sources. Partial guidance returns 200. |
| E12 | Duplicate or unknown item ID, simultaneous present/missing declarations, extra keys, invalid map type | 400 `invalid_request`. On route changes only previously known, now-inapplicable IDs can be ignored. |
| E13 | More than 64 answers/declarations, key/value/ID longer than 80 code points, body over 16 KiB, malformed JSON or non-JSON media | Reject per candidate HTTP contract. Preserve editable user input and avoid an automatic retry of unchanged invalid data. |
| E14 | Registry load fails, model output is malformed, unrecognized evidence ID or unsupported model claim | 503 `assessment_unavailable`. Validate before displaying; keep the draft and offer retry/handoff. A missing individual source is a partial-data case (E11). |
| E15 | Kiro invocation exceeds deadline; device loses network | 504 `timeout` for backend deadline; offline transport may have no HTTP status. Keep draft; retry only after a user action. |
| E16 | Two edits overlap, second request returns first, first response or first error arrives late | Display only the latest revision. Ignore stale successes and stale errors; prevent duplicate submissions. |
| E17 | Official link unavailable, untrusted URL, missing source date, or user closes source drawer with Esc | Never synthesize a URL, date or form download. Restore focus and offer another reviewed official channel when available. |
| E18 | Failed live run, fixture used in unit tests, or missing trace | Server owns mode. Show actual failure or missing trace. Fixture tests cannot become a live result or competition Activity Log. |
| E19 | No service matches, no results yet, clipboard denied or user edits before export | Give a meaningful empty/recovery state. Suppress export of stale or unsupported assertions. |
| E20 | Stretch upload is unsupported, file too large, wrong form version, no text layer, page rotated or geometry missing | Apply the approved file limits, explain the limitation, allow replacement. Highlight only trusted locations and support list-only navigation. Never invent field values. |
| E21 | Accidental ID number or personal data in input; user tries to substitute an instruction for facts | Explain what input is needed, minimize what leaves the UI, exclude raw text from public traces and logs. Only reviewed rule IDs and validated model output can affect advice. |
| E22 | Refresh/new tab after entering sensitive text | Treat the draft as session-local. Where restoration is unavailable, explain how to restart without implying that a server saved an application. |

If MOB selects the [proposed RC2](../../../contracts/candidates/public-v2-rc2.md), additionally exercise E03 with an unknown declaration ID: return 400 before inference. With a known declaration and unavailable global catalog, show the 503 branch of S11. With both declaration channels empty, skip the global catalog lookup. Test failures and deadlines at both classify and explain; keep the draft available for an explicit retry.

For MOB review, exercise the browser, evaluator and real HTTP adapter together for J01–J13. Record request ID, revision, mode, applicable source IDs and observed status for each live case. A unit test or a design frame can establish the expected behavior; only an actual run supplies the demo evidence.
