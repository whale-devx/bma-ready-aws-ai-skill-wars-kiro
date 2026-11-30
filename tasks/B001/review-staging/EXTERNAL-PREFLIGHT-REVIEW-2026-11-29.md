# B001 — External preflight review and research delta

[ภาษาไทย](EXTERNAL-PREFLIGHT-REVIEW-2026-11-29.th.md)

Review date: 29 November 2026 (Bangkok)\
Base reviewed through the GitHub connector: [22bb68b90043599af8991db77f5965c09d55ce62](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/commit/22bb68b90043599af8991db77f5965c09d55ce62)

**Status: EXTERNAL REVIEW / PENDING HUMAN AND KIRO REVIEW / NOT FOR SUBMISSION.** This document was created with ChatGPT/Web research at the request of the team to support human review. It was not created with Kiro; `production_import_allowed: false`. It is not approved knowledge, a public contract, an implementation, a product test result or Kiro activity evidence. Keep it as a research snapshot in the preparation repo. Any findings the team will use in its competition work must be checked in the team's Kiro environment and against the competition-day rules first. It does not change the original scope of work. [AGENTS.md](../../../AGENTS.md), [MOB-CHECKLIST.md](../../../MOB-CHECKLIST.md), [B001 backlog](../README.md).

**Team note, 30 Nov.** The team chose headless Kiro CLI as the backend runtime, with U004 maintaining the adapter. The version checked on the preparation machine is 3.7.1. The version numbers and PR statuses in the notes below are a snapshot of the original research and still await a smoke test with the competition credentials.

## 1. Observed deltas from GitHub

- main changed from b9c9a88 to 22bb68b. The recursive tree that was checked was not truncated.
- `.env.example` and `.gitignore` already exist; do not create them again. Only the example variable names were checked: DATABASE_URL, DATABASE_URL_UNPOOLED, AWS_ENDPOINT_URL_S3, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY. KIRO_API_KEY is not yet in the example. .env.local and credentials were not read. .gitignore keeps .env.example and already excludes .env/.env.* and .neon. Not finding .neon in Git is consistent with the ignore rule. It is not a reason to commit metadata or secrets. The README must explain how to connect Neon on a new machine if needed.
- The SHA-256 was computed from the base64 in the GitHub file response, after decoding it to the actual bytes of `contracts/candidates/public-v2-rc1.md` (11,022 bytes): `20b60101fdc87120af0fe8dab0bdb8936b5075b0de65b7b049d432265ef40308`. It matches the value recorded in MOB-CHECKLIST. **Integrity verified; approval still pending.** `contracts/public.md` was not found, and no v1 matching bytes were found in this check. The v1 expected digest according to MOB is `94ab727cdc9526afc1746cd795d99f2b4e188eeeda0bbc65fe677ff7fd7a85f1`. No approval history was fabricated.
- Slide PDF, PPTX, HTML and UI audit files exist. The binary exports were not opened to count pages/slides or to view the actual output. No backup video was found in the tree that was checked.
- There is a [Draft PR 1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/pull/1) for the existing knowledge-vault research (16 sources, 18 claims, 7 blockers, 10 proposed checks per the PR description); not yet merged. The ledger and the report in the diff have been read. No duplicate ledger is created, and no files in [PR 1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/pull/1) are edited. This review is an independent delta.
- packages/contracts, packages/engine and packages/knowledge have manifests but no implementation visible in the tree; the API and UI have scaffolds; the visible test suite covers health/workspace only. This review found no evidence of E2E assessment or a Kiro runtime.
- The app, Kiro, unit tests, builds, migrations, network/HDMI and user research were not run.

## 2. Regulatory evidence delta — for U003 to check in Kiro before acceptance

Scope originally proposed by the team: new fixed-location restaurants/coffee shops, Ratchathewi, Thai-national natural persons filing in person, area greater than 0 up to 300 m²; 300 is a prototype ceiling, not a legal ceiling. The 200 inclusive area rule is still supported by [S1/S2] below; the GOV.BKK direct fetch failed in this round, but the indexed official text contains the conditions for both routes. If the area size is unclear, ask or refer onward; do not guess. Do not round before routing.

| Issue | Evidence and location | Still to be closed |
|---|---|---|
| Notification version | S3, PDF pages 1–3 (counted from 1), screenshot visually checked successfully: Royal Gazette announcement of 30 Mar 2026, effective 31 Mar; Clause 3 replaces Clause 40; the annex uses รสอ.1 | Confirm actual usage at the OSS/district office. Do not present the former สอ.1 as the current form |
| Licence version | S3 Clause 40 separates the licence and uses the form announced by the Governor; S2 document item 4 cites สอ.2; S5 specifies สอ.1 at the application-receipt stage and in document item 3 | Find the form under the current Governor's announcement; the form number is not yet confirmed |
| Building evidence | S2 item 10 requires this document when the area exceeds 300 m²; S5 item 7 does not state such a ceiling; S4 item 7 likewise | Some district manuals cite older versions of the law; do not conclude from its absence in the notification form that building law does not apply |
| Documents and conditions | S3 page 3 distinguishes evidence showing the original and an attached copy; S4/S5 give details on the right to use the premises, map, training, health documents and floor plan | Separate applicable / evidence mode / conditional / conflict. No real ID card numbers or medical certificates are stored in the demo; only an indication that the document exists is used |
| Fees | The S5 fee section uses 2,000 baht for areas up to 300; S2 states 2,800 baht. S4 also cites the former rate | Keep out of scope; check the fee ordinance and its amendments before adding a calculator; no price quotes in the prototype |
| Document completeness | S3 Clause 4 amends Clause 43, paragraph three, on the defect record/additional evidence and the deadline; S4/S5 note that the time count starts after the documents are checked as complete | This is evidence that a document-correction step exists in the process, not a statistic on how many people submit incomplete documents |
| Sept 2026 guidance | The S6 search index found the topics "licensing consideration" of 24 Sept and "area calculation method" of 9 Sept; the cached version of the directly opened list does not show these two topics | The full text has not been read; U003 asks for the actual document and records the area calculation method before supporting multi-floor/total-area cases |
| Filing channel | S1/S2 specify the Environment and Sanitation Division at the district office where the shop is located, or BMA OSS; the S4/S5 district manuals give 02-354-4214 | Check the current phone number/link with the district office; do not claim it was confirmed by phone |

The S4/S5 PDFs can be read via text extraction, but the screenshot cache missed in this round, so the actual documents must be opened again before use. Do not choose which manual prevails from the URL or year alone. Keep partial / needs_information; ask the district office only about the conflicting points and show the official handoff. Do not import this table as runtime. U003 should record, for each claim, source ID, title, publisher, URL, locator, publication/effective/retrieved date (null if unknown), reviewer, scope, applicability, evidence mode, coverage and conflict disposition, per the approved contract.

## 3. Evidence for problem fit / business — not a confirmed TAM

| Figures reported by official sources | Period/population | How far it can be used |
|---|---|---|
| 97,387 applications; 83,701 within the time frame (85.95%) | S7, 1 Oct 2025–30 Sept 2026; reported 1 Oct 2026; KR 7373 | Workload of the overall BMA service, not the number of people opening shops or incomplete documents, and the 13,686 difference does not prove a cause |
| 114 premises surveyed: 32 restaurants with licences, 81 shops with notification certificates, 1 market with a licence | S8, 30 Sept 2026; survey for rat-control measures in Ratchathewi | Example of pilot-district context; 113 restaurants in the survey, not a census of all shops or the number of new entrants |
| 3,343 newly established restaurant/food-service business juristic persons (+543, +19.39% YoY) | S9, Jan–Sept 2026, nationwide, per DBD | Signal of new business activity, not new entrants in Bangkok only; does not include or substitute for all natural persons |
| 25,731 newly established juristic persons in Bangkok in 2025 | S10, Annex 3 (data from an indexed PDF table; not yet used as a visually verified claim) | Cross-sector context only; the actual table must be opened before use; do not multiply the restaurant share from sources with different populations |

The NSO/OSMEP evidence and the new ordinance are already in [PR 1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/pull/1). They do not duplicate the earlier set. Not found in this round: the number of new EH0206/EH0207 applicants per year by district and applicant type, the proportion of incorrect or incomplete submissions, the number of return visits, and the time and cost before submission. Request anonymised aggregate data from district offices and the BMA OSS owner (specify fiscal year, first applications separated from renewals/amendments, channel, numerator/denominator). The provincial DBD CSV S11 is used only to check legal-entity context. Do not claim adoption, cost savings or partnerships that have not been measured.

**Proposed pilot measurement (not yet trialled):** Compare the same task using the GOV.BKK/BMA OSS guide versus the BMA-Ready flow. Use hypothetical cases within the same scope, and have reviewers check the route and the citable items. Measure (a) the proportion of correct route selections, (b) the time to identify the route and the missing documents, (c) the number of errors/backtracks, and (d) the number of necessary questions and understanding of limitations. Record n, protocol, denominator, median, range and failures. Have real people test and consent before claiming impact. The pilot targets are not observed results. If there are no real users, report acceptance results on a demo machine only and do not call it customer validation.

**Proposed operating model:** The users are new shop owners. The possible operator is the district public service team/knowledge steward (no agreement yet). BMA-Ready sits before submission and does not replace the official review. Cost = Kiro processing/credits actually used per assessment + hosting + data/storage actually used + human time to review the rules. Record the number of live requests, calls per request, elapsed time, credits before/after and failures under trial conditions. If the price/entitlement is unknown, mark it TBD. Do not state hypothetical baht amounts as fact.

## 4. Gap register — use the existing B001 backlog; do not open duplicate tickets

| Owner / issue | Outstanding items found | Gate / required evidence |
|---|---|---|
| MOB-01 | Actual submission repo, scope, rules, and presenter/submitter not yet recorded | Organiser confirms; new repo/first commit after the time permitted by the README |
| MOB-02 | Candidate hash matches, but formal adoption, public.md, shared types and approved fixtures are still missing | Record approver, version, timestamp, exact digest; freeze the schema before parallel build |
| MOB-02 | plan.yaml repository placeholder/contract public-v1; policy allowed_paths v2; four units draft | Reconcile the actual submission repo, paths, digest, intent/tickets; keep autonomy disabled; treat the 16 manual issues as backlog; do not increase quota or enable automation to fix drift |
| MOB/U001 | packages/ui/tests/fixtures/assess-http.json not found | Fixture passes the approved contract and shows clarification/success/error; label the fixture |
| MOB/U002 | packages/engine/tests/fixtures/rules.json not found | fixture covers boundary, missing area, unsupported, evidence |
| MOB/U003 | packages/knowledge/tests/fixtures/assessment.json not found | fixture covers partial, source conflict, applicability |
| MOB/U004 | packages/api/tests/fixtures/collaborators.ts not found | Fixture covers success, invalid response, timeout; no live claim |
| U001-01/02/03 | WorkspaceStatus only; still missing Thai input, follow-up, editable declarations, source links, retry, stale response protection | mobile/keyboard flow; input preserved; partial/conflict safe display |
| U002-01/02 | Engine manifest only | Kiro extracts explicit facts/asks material unknowns; grounded generation constrained to retrieved rules; validate output, never let model decide mode |
| U003-01/02 | Markdown partial; executable registry not yet found | versioned rules and provenance reviewed by humans; exact decimal boundary and scope; conflict cannot become ready |
| U004-01/02 | health endpoints, no POST /api/assess | live Kiro behind backend, timeout/cancellation, request+response validation; safe 400/503/504 per approved baseline |
| U004-03 | no observed clean-start live E2E; current test paths health/workspace only | changed input, clarification, provider failure/retry; capture real evidence |
| DEMO-01 | files exist; slide count/time and actual product screenshot not verified | Exported PDF/PPTX <=8 slides (per team requirement, confirm with the organiser); replace the concept only after an observed run |
| DEMO-02/03/04 | video/log/submission/access not observed | actual video <=180s, Kiro activity log, judge access and submission receipt according to organizer |

Shared config/fixtures/contracts are MOB-owned per AGENTS.md. This review changes none of them. Run `shasum -a 256 contracts/candidates/public-v2-rc1.md` locally (or sha256sum), then confirm same bytes before adopting. Do not mark candidate as approved based on matching hash alone.

## 5. Kiro runtime and security preflight (U002 + U004)

S12 documents headless authentication via KIRO_API_KEY, stdin context, noninteractive command and least privilege. Direct docs version fetched in this review is dated 4 Aug 2026; the prior Deep Research reported newer V2/V3 streaming flags. Do not assume either harness works with installed CLI 3.6.2: check installed help and event-permitted credential/model access. No external models. `whoami` success recorded in MOB is auth evidence only. Do not request or paste secrets into GitHub, prompts, logs, screenshots or front-end. Add only empty sample name to .env.example if and when Kiro-led implementation is authorized. Run with isolated cwd and minimal agent/tool permissions; never trust all tools for resident-supplied input. Pass data via stdin, no shell interpolation, bounded output/time, abort child on timeout, redact logs; validate allowed keys/IDs, provenance and schema before rendering. Verify output format and exact flags with installed help before writing adapter. Explicitly separate Kiro-derived facts/explanation from deterministic routing; no invented URLs or docs.

Suggested human/Kiro verification (not executed):
```sh
git rev-parse HEAD
git status --short
kiro-cli --version
kiro-cli whoami
kiro-cli chat --help
shasum -a 256 contracts/candidates/public-v2-rc1.md
bun install --frozen-lockfile
bun run typecheck
bun run lint
bun test
bun run build
PLAYWRIGHT_CHANNEL=chrome bun run test:e2e
```
Use README startup on actual demo machine (`bun run dev --hostname 127.0.0.1 --port 3100`), GET /api/health first. Test database/storage separately only if needed; no secret values in evidence. Use source registry fallback only if approved by MOB and clearly labeled. Candidate contract currently recognizes live and fixture only; **operator-assisted Kiro is not a supported runtime mode under that candidate**. If headless cannot work, MOB must obtain organizer approval and adopt a versioned contract amendment before an operator-assisted demo; app must visibly import/validate a fresh Kiro result for judge-edited input. Otherwise show failure honestly; no replay as live.

## 6. Acceptance evidence targets — NOT EXECUTED

Use `tasks/B001/inputs/` (three prepared request bodies already exist) and approved contract; no fake responses. Candidate v2 serviceId values are food-premises-notification (EH0207) and food-premises-license (EH0206), not literal EH codes in serviceId.

| Scenario | Expected target per candidate; recheck on adoption |
|---|---|
| Missing area | 200 HTTP / needs_information, serviceId null and no checklist; ask focused area question |
| Explicit unknown repeated | Stop asking same thing; safe district/OSS handoff; never guess |
| 200 / 200.01 / 300 | 200: notification; 200.01 and 300: license; retain partial -> needs_information |
| Live 180 -> 220 | Re-evaluate new facts, route and applicable docs/explanation change; stale response cannot overwrite |
| Explicit area 0/negative/invalid format, unknown item IDs, conflicting declarations | 400 invalid_request, no unnecessary Kiro call; do not interpret ambiguous prose as invalid structured value |
| Confirmed >300 / unsupported district / outside persona | 200 unsupported, null serviceId; explain pilot scope and handoff; not a legal prohibition |
| Conflicting form / incomplete source coverage | needs_information and partial; preserve source warnings; never ready |
| Registry unavailable / invalid model output | 503 assessment_unavailable; retryable true; no fabricated result |
| Kiro timeout | 504 timeout, retryable true, retain edited input and allow retry |
| Old requests finishing after edit | Render only latest valid response |
| Fixture mode | explicit fixture; no live/ready claim |
| Clean start and delivery | actual commands, versions, HTTP JSON, screenshots, time, commit, export counts, second-device access, submission receipt |

For each observed run record timestamp/timezone, commit, scenario, sanitized request/response, mode, status, elapsed, expected vs actual, reviewer, source IDs, evidence link. Only mark passed after observing. Redact IDs, personal docs, account details and secrets. Use prepared synthetic cases, not real personal documents.

## 7. Competition gate and critical path

The repository research plan specifies 10:00–14:00 and unit build 10:25–11:40; README requires new repo / first commit after 09:45 Thai time. Public event listing S13 confirms event day/time but not all competition restrictions. Confirm with organizer slides: allowed preparation/AI tools (including this external review; if disallowed close), Kiro CLI inference/credentials, pre-existing dependencies/design/data, first-commit rule, exact start/stop, permitted fallback, repo visibility and judge access, slide/video limits, activity log export and submission portal. Keep Kiro-only policy; do not copy this review or [PR 1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/pull/1) into competition repo without permission.

| Proposed checkpoint (relative to start; align to official timing) | Observable goal |
|---|---|
| 0–30 min | scope + formal contract decision + one real Kiro response for Thai scenario; if blocked, clarify approved fallback, do not build blind |
| 30–120 min | approved shared doubles + independent unit tests + editable input to validated app result; cut DB/persistence/export/polish if not core and MOB approves |
| 120–180 min | changed input, missing/repeated unknown, conflict, invalid input, provider failure and retry; fix highest-impact blocker |
| 180–240 min | freeze scope, clean start, verify exported deck and video limits, rehearse, check judge access and submit before verified deadline |

Tonight: designate MOB approver, presenter, submitter and demo evidence owner (unit owners already identified); verify machines/account access, HDMI/Wi-Fi/charger and backup; keep only permitted preparation. Tomorrow: record actual approvals and run tests in authorized Kiro workflow. Do not mark checkboxes merely from this report. No new skills, dashboard, expansion or additional presentation animations.

## 8. Source register

All URLs checked/searched on 29 Nov 2026 Bangkok time unless specified. Summaries are paraphrases, not an official checklist; no raw government files or logos redistributed. Sources to be opened and verified by U003/MOB in authorized Kiro before use.

| ID | Publisher / source | Location / access / caution |
|---|---|---|
| S1 | [GOV.BKK — notification](https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf) | Service conditions; official indexed excerpt, direct fetch cache miss; effective date unknown |
| S2 | [GOV.BKK — new license](https://gov.bangkok.go.th/ServiceDetail?id=8e02a846-0fb9-438a-a35a-60c458937e2b) | conditions, doc 4/10, fees; official indexed excerpt, direct fetch cache miss; effective date unknown |
| S3 | [Gazette BMA ordinance (No. 2) 2569](https://foodsanitation.bangkok.go.th/assets/uploads/document/document/20260410_27078.pdf) | Vol. 143, special part 85 Ngor, printed p. 74, 30 Mar 2026; PDF pp. 1–3 visually verified; effective the next day |
| S4 | [Ratchathewi notification manual](https://webportal.bangkok.go.th/public/user_files_editor/97/ITA/2567/O7/BMAOSS/02/O7_67_02_17.pdf) | process, documents, fee and legal references; extracted text only; screenshot unavailable, publication date not stated |
| S5 | [Ratchathewi new license manual](https://webportal.bangkok.go.th/public/user_files_editor/97/ITA/2567/O7/BMAOSS/02/O7_67_02_18.pdf) | document list items 3/7, fee, notes; extracted text only; screenshot unavailable; older references |
| S6 | [BMA Food Sanitation guidelines](https://foodsanitation.bangkok.go.th/content/index/guidelines) | indexed entries 9 and 24 Sep 2026; opened cache differs; full texts not reviewed |
| S7 | [BMA OSS project profile](https://policy.bangkok.go.th/genseal/site/projectviewun?ID=56694) / [report timeline](https://policy.bangkok.go.th/watch/tbproject/view?ID=56694) | KR7373, 1 Oct 2026; indexed official reporting |
| S8 | [Ratchathewi survey report](https://policy.bangkok.go.th/watch/tbproject/view?ID=65524) | P253(1), 30 Sep 2026; indexed official reporting |
| S9 | [DBD September 2569 business registrations](https://www.dbd.go.th/news/01327102569) | national 9-month analysis; official indexed article; not district-specific |
| S10 | [DBD 2568 annual data report](https://www.dbd.go.th/fileupload/document_file/ebook/2568/DBD_datareport2025.pdf) | appendix 3 indexed table, not visually verified; contextual only |
| S11 | [Open DBD — monthly new legal entities by province](https://opendata.dbd.go.th/dataset/dataset_12_01) | CSV catalog, metadata update 30 Jun 2569, Open Data Common stated; not permit demand; no dataset downloaded |
| S12 | [Kiro Headless](https://kiro.dev/docs/cli/headless/) | direct HTML page updated 4 Aug 2026, auth / command / least privilege; verify installed CLI flags |
| S13 | [Event listing](https://web.zipeventapp.com/e/MEGA-AI-SKILL-FEST) | 30 Nov 2026, 09:00–18:00 UTC+7; listing, not complete competition rulebook |
| S14 | [BMA project confirming 2569 ordinance publication](https://policy.bangkok.go.th/genseal/site/projectviewun?ID=56802) | report 24 Apr 2026; indexed official confirmation |

## 9. Review disposition (human-owned, unchecked)

- [ ] Before carrying material into the event submission, check the announced rules and record the permitted scope.
- [ ] MOB confirms scope, official rules, approval record, exact bytes, and permitted Kiro route.
- [ ] U003 reconciles official form versions, document applicability and September guidance; verifies all sources and flags partial coverage.
- [ ] U001–U004 confirm paths and independent acceptance; perform all implementation/review in permitted Kiro environment.
- [ ] DEMO owner verifies actual outputs and evidence; no unobserved metrics, runtime claims or submissions.

This branch contains external review only. No application code, config, contract, fixtures, pitch deck, runtime rules or existing approved sources are changed. No claim of legal completeness, app readiness or Kiro execution.
