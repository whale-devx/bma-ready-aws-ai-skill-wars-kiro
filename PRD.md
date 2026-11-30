# BMA-Ready — Product Requirements Document

> Know before you go. Ready for life. Ready for business.

| Document attribute | Value |
| --- | --- |
| Version | Product scope v2.0 with the v3.0 workspace architecture revision |
| Date | 2026-11-26 |
| Product | BMA-Ready |
| Theme | Civic Service |
| Geography | Bangkok, Thailand (MVP 0) |
| Users | Residents and small-business founders |
| Product format | Thai-first, mobile-first web application |
| Delivery | Four-person team, four-hour hackathon |
| Methodology | AI-DLC principles + MBUFlow |
| AI environment | Kiro exclusively |
| Status | Proposed scope; no implementation, deployment or pilot success asserted |

This document consolidates the previous English PRD, the BMA-Ready AI-DLC/MBUFlow planning packages, the twelve custom BMA skill candidates, the business-readiness discussion, and the three newly supplied Whale DevX skills. It is an English engineering reference; Thai text appears only as examples of the resident-facing interface. It must be reviewed and finalized in Kiro under the competition's Kiro-only AI-work policy. It does not modify the existing repository or frozen contract.

## Contents

1. Executive summary
2. Problem, evidence and opportunity
3. Vision, principles and positioning
4. Users and jobs to be done
5. Scope, prioritization and roadmap
6. Core capabilities and functional requirements
7. User journeys and business rules
8. UX, design system and accessibility
9. Architecture and technology
10. Data model and trust layer
11. API contracts and compatibility
12. AI behavior and readiness policy
13. Kiro inference and security
14. Non-functional requirements
15. Four independent units of work
16. AI-DLC, MBUFlow and Kiro documentation
17. Skill governance and new skill integration
18. GitHub engineering and documentation workflow
19. Verification and acceptance tests
20. Metrics and business feasibility
21. Four-hour implementation plan
22. Presentation, live demo and backup
23. Risks and decision gates
24. Definition of done and submission
25. Source register and change history
26. Kiro execution brief

---

## 1. Executive summary

BMA-Ready is a government-service readiness assistant that transforms public-service instructions into an actionable preparation plan based on a person's circumstances. A resident or entrepreneur describes a situation in ordinary Thai. Kiro interprets the intent, identifies relevant facts, asks focused questions and explains applicable requirements using a curated official knowledge base. Deterministic checks protect the output against unsupported claims. The user sees what to prepare, what is missing, what needs verification, and where to proceed.

The product addresses the moment *before* a person travels, invests in a premises, or submits a government application. It complements official portals, rather than duplicating submission, identity verification, payment or approval.

**Proposed hero journey:** a first-time café or restaurant founder preparing for the Bangkok food-premises notification or licensing process. The application must distinguish the two documented area categories and explain the applicable route. A judge can change the premises area or omit it, and observe a meaningful change in the assessment.

**Secondary journey:** a Bangkok resident preparing a household-registration move within the same registry (BMA service RM03). Keep this journey if already working; otherwise defer it until the hero journey passes its acceptance gates.

The goal is one complete, genuine Kiro-powered journey, not an encyclopedic government chatbot or a large catalog of incomplete services.

## 2. Problem, evidence and opportunity

### 2.1 Problem hypothesis

People may be able to find official instructions yet struggle to determine which conditions, documents, agencies and next actions apply to their own case. A first-time food-business founder faces particular uncertainty before committing to a premises or preparing an application. The potential consequences are wasted preparation, repeat visits, delays and staff rework. These consequences are hypotheses; the team has not measured their prevalence or financial impact.

| Dimension | Citizen readiness | Business readiness |
| --- | --- | --- |
| User | Bangkok resident preparing a move | First-time café or restaurant founder |
| Friction | Determine the correct registration route and evidence | Identify the applicable food-premises procedure and outstanding checks |
| Current workaround | Read service guides, call an office, ask acquaintances | Read agency guides, consult advisers, contact offices and use official portals |
| Proposed improvement | A personalized checklist and explicit unknowns | A personalized permit/notification route and preparation checklist |
| Judge-observable test | Change a material registration circumstance | Change floor area across a documented threshold |

### 2.2 Evidence and existing services

The BMA food-premises service guides identify different procedures for premises up to and including 200 square meters and premises above 200 square meters [S1–S2]. They refer to the relevant district office's environment and sanitation function and BMA OSS. This is evidence of a real conditional administrative process, **not** evidence of the number of businesses affected or actual delay costs.

BMA's RM03 manual addresses moves within one registry and differentiates circumstances such as delegated reporting [S3]. Do not apply RM03 to all address changes. The DGA describes Biz Portal as an online channel for business service transactions, including applications, status tracking and issuance [S4].

BMA-Ready's hypothesized differentiation is pre-application interpretation and preparation. The team must compare the exact hero task with the existing official journey. Do not claim BMA OSS or Biz Portal lacks personalized guidance unless a documented comparison establishes it. Do not assume formal integration or endorsement.

### 2.3 Evidence to collect during the hackathon

| Evidence | Method | Owner |
| --- | --- | --- |
| Administrative complexity | Save dated official guide references and exact conditions | U003 |
| User demand | Find dated Bangkok-specific service/application counts if available; otherwise document the gap and conduct short interviews | U003, shared |
| Preparation difficulty | Observe a person completing the same task using official instructions | Shared |
| Product improvement | Compare checklist accuracy, preparation time and unresolved questions on identical scenarios | U002, U003 |
| Actual impact | Defer first-visit/first-submission outcomes to a real pilot | Shared |

Never substitute the number of available datasets, population or total registered businesses for actual demand. Record numerator, denominator, geography, year and source for any statistics used in the pitch.

## 3. Vision, principles and positioning

**Vision:** Anyone should be able to understand how to prepare for a government service without becoming an expert in administrative procedures.

**Positioning:** An AI Readiness Engine that connects real-life circumstances to reviewed public-service rules and next actions.

**Promise:** Know what to prepare, what remains uncertain, and where to go next.

### Principles

- Evidence before confident wording; missing evidence must reduce certainty.
- Ask only questions that change the recommendation or readiness outcome.
- Make the next action clear, including official handoff when the application cannot answer safely.
- Preserve the original BMA-Ready identity and make Thai content readable on small screens.
- Minimize collection of personal data. A document checklist is not document verification.
- Keep official decisions with government authorities.
- Build a single reliable core journey before extending scope.
- Use Kiro exclusively for AI research, design, generation, coding, review, pitch and prototype inference. Non-AI open-source tools may support the work, subject to license and event rules.

## 4. Users and jobs to be done

### Primary persona: first-time small food-business founder

A person planning to open a café or restaurant in Bangkok, possibly in rented premises. They know their business concept, but may not know which procedure applies, which information matters, or what to check before investing.

**Job:** When planning a food business, help me identify the applicable procedure and preparation requirements before I submit anything or make a consequential premises decision.

### Secondary persona: resident preparing a government visit

A person preparing a household-registration task, uncertain about the relevant registry, reporter, authorizations or document availability.

**Job:** Before contacting a government office, help me check the applicable requirements and what remains missing so I can prepare.

### Other stakeholders

- District office staff: potential beneficiary of more prepared applicants; not a confirmed partner.
- BMA/DGA or business support organization: possible future operator or distribution partner; not an existing integration.
- Hackathon judge: needs an observable, reproducible demonstration of changed inputs, actual AI use and grounded output.

| Story ID | User story | Success evidence |
| --- | --- | --- |
| US-01 | As a founder, I can describe my business in Thai without knowing the service name. | Relevant service or a precise clarification. |
| US-02 | As a founder, I can state or correct the area of the premises. | Correct threshold branch, with stale results invalidated. |
| US-03 | As a resident, I can describe my registration circumstances. | RM03 only when its jurisdictional scope is established. |
| US-04 | As either user, I can mark documents as available or missing. | Readiness reflects declared items and unresolved rules. |
| US-05 | As either user, I can check the official source behind each requirement. | Exact source association, date and relevant scope. |
| US-06 | As either user, I can continue after an inference failure. | Input retained, safe retry and source fallback. |
| US-07 | As a judge, I can modify an input instead of watching a prerecorded answer. | A new real inference run yields a validated changed result. |

## 5. Scope, prioritization and roadmap

### 5.1 Hackathon scope

The product vision has two tracks. The four-hour implementation has **one primary journey** and an optional second journey. P0 means required for the chosen hero flow, P1 means only after all P0 acceptance gates, P2 means later.

| Capability or service | Priority | Decision |
| --- | --- | --- |
| Thai natural-language intake and editable facts | P0 | Both tracks share the interaction pattern |
| New food-premises notification or license selection | P0 proposed | Flagship for a café/restaurant in Bangkok; cover the two area categories |
| Personalized checklist and official handoff | P0 | Limit to reviewed food-premises requirements and clearly labeled referrals |
| Household move within same registry (RM03) | P1 / retained if already working | Do not break or discard a proven core journey |
| Multiple independent mandatory permits in one assessment | P1 / future | Requires explicit contract and reviewed rules; do not imply comprehensive coverage |
| Copyable preparation summary | P1 | Preserve sources and limits |
| Additional food-business tasks: commercial registration, signs, building use, tax, alcohol, employer obligations | P1/P2 research | Include only verified applicable requirements; otherwise optional referrals, not mandatory claims |
| Retail, salons, laundry, additional citizen services | P2 | Catalog expansion after pilot validation |
| Login, government API integrations, booking, payments, OCR, document uploads, automated submissions | Out of scope | No implementation in the hackathon |

### 5.2 Hero decision gate (MOB)

At the first preflight, inspect the actual target code and prove Kiro inference. If the café scenario can be supported with reviewed rules and a small compatible contract revision, approve it as P0. If household registration is already functioning and changing the contract risks the demo, retain RM03 as P0 and show business readiness as a clearly identified roadmap or optional second journey. The team must not run two incomplete P0 tracks in parallel.

### 5.3 Geographic roadmap

| Phase | Geography | Objective |
| --- | --- | --- |
| MVP 0 | Bangkok | Prove one readiness journey and jurisdiction-specific sources |
| MVP 1 | Metropolitan surroundings and regional expansion | Add services and jurisdiction-specific rules; verify variations |
| MVP 2 | Nationwide | Extend source coverage and operational governance, subject to validation |

A roadmap is planned coverage, not current availability.

## 6. Core capabilities and functional requirements

Retain the original **10 feature IDs (9 P0 + 1 P1)** to avoid breaking downstream specs and tickets. Business readiness is an extension of the service catalog and conditional logic, not a separate product or a new implementation unit.

| ID | Feature | Priority | Functional requirement and acceptance condition | Owner(s) |
| --- | --- | --- | --- | --- |
| FR-01 | Natural Language Input | P0 | Accept a bounded Thai request; reject empty input; retain editable state. | U001, U004 |
| FR-02 | AI Service Detection | P0 | Recognize supported intent and jurisdiction; clarify ambiguity; flag unsupported requests. | U002 |
| FR-03 | Requirement Retrieval | P0 | Supply only reviewed relevant rules and known source IDs; return a safe unavailable result if missing. | U003 |
| FR-04 | Intelligent Follow-up | P0 | Ask focused questions for material unknowns; allow unsure; never assume unanswered facts. | U001, U002 |
| FR-05 | Readiness Assessment | P0 | Evaluate validated conditions and coverage; derive conservative status; no fabricated score. | U002, U003, U004 |
| FR-06 | Personalized Checklist | P0 | Show applicable preparation items, declarations, reasons, source links and official next action. | U001, U002 |
| FR-07 | Dynamic Reassessment | P0 | Changed facts trigger fresh evaluation; prevent stale answers, invalid selections and late response overwrite. | U001, U004 |
| FR-08 | Error Recovery | P0 | Timeouts, unavailable data and invalid outputs preserve input and expose retry or official fallback. | U001, U004 |
| FR-09 | Source Verification | P0 | Display reviewed provenance and data status; prevent unrecognized evidence and unsupported obligations. | U003, U004, U001 |
| FR-10 | Export Summary | P1 | Copy or download a preparation draft, including coverage, sources and notice. | U001 |

### Capability grouping for the pitch

1. **Context Intelligence:** FR-01, FR-02, FR-04.
2. **Readiness Engine:** FR-05, FR-06, FR-07, FR-10.
3. **Trust Layer:** FR-03, FR-08, FR-09.

## 7. User journeys and business rules

```mermaid
flowchart TD
    A[Describe goal in Thai] --> B[Identify intent and jurisdiction]
    B --> C{Supported and enough facts?}
    C -->|Unknown facts| D[Ask targeted questions]
    D --> B
    C -->|Unsupported| E[Explain scope and official referral]
    C -->|Supported| F[Load relevant reviewed rules]
    F --> G[Kiro explains applicable preparation]
    G --> H[Deterministic rule and source validation]
    H --> I[Checklist, status and official next action]
    I --> J[Edit facts or declarations]
    J --> B
    G -->|Failure| K[Keep input and offer retry or source fallback]
```

### 7.1 Business scenario A: café below or at the area threshold

Resident-facing input: `อยากเปิดร้านกาแฟในกรุงเทพฯ พื้นที่ประมาณ 80 ตารางเมตร เช่าร้านอยู่`

Assuming this is an ordinary new food-selling premises within the guide's scope, the reviewed BMA guide indicates the notification-certificate route for an area no greater than 200 square meters [S1]. The UI must still confirm any material uncertain facts and display the checklist only from reviewed records. If the user said “approximately 80,” treat the number as their estimate; ask for confirmation if it could affect applicability. Display the appropriate official Thai procedure name.

### 7.2 Business scenario B: a material change

The judge changes the area to 250 square meters. In the same qualifying food-premises scenario, the other BMA guide describes the new license route for an area above 200 square meters [S2]. The assessment must change the primary service, source set, applicable documents and next action wherever reviewed rules differ. It must not retain inapplicable documents or reuse an old Kiro answer as live inference.

### 7.3 Business scenario C: missing or ambiguous area

Input: `อยากเปิดร้านอาหารในกรุงเทพฯ ยังไม่รู้ขนาดพื้นที่`

Ask: `พื้นที่ที่ใช้ประกอบกิจการประมาณกี่ตารางเมตร หากยังไม่ทราบ เลือก “ไม่แน่ใจ” ได้`

Do not select a definitive threshold-dependent procedure. Allow a preliminary explanation of both routes with source links and a clear request to confirm the premises area. No ready result.

### 7.4 Business decision table

| Rule or case | Condition | Outcome | Evidence status |
| --- | --- | --- | --- |
| BIZ-AREA-01 | Qualifying new food premises in Bangkok; positive area <= 200 m² | Notification certificate route | Public guide located [S1]; full conditions require U003 review |
| BIZ-AREA-02 | Same scope; area > 200 m² | License route | Public guide located [S2]; full conditions require U003 review |
| BIZ-AREA-03 | Unknown or ambiguous area | Ask for area or show conditional routes | Product safety rule |
| BIZ-AREA-04 | Zero, negative, non-finite or unparseable area | Reject or clarify; no classification | Product validation rule |
| BIZ-SCOPE-01 | Outside Bangkok, other activity, special case or unknown applicability | Unsupported or needs information | Product scope rule |
| BIZ-OTHER-01 | Lease, signs, building alterations, alcohol or other business facts | Evaluate only reviewed applicable rules; otherwise label as questions/referrals | Full obligations unverified |

Exact fee formulas, application processing periods, document lists and supplementary permits are **not** declared complete here. U003 must inspect the original manual sections, source dates, legal basis and exclusions before publication. Do not reuse the earlier interactive prototype's illustrative fee formula. If an official fee or time is reviewed, present its basis, applicable conditions and any caveats. Administrative processing time is not a guaranteed opening date.

### 7.5 Citizen scenario: same-registry move

Input: `ฉันต้องการย้ายทะเบียนบ้าน แต่ไม่ได้เป็นเจ้าบ้าน`

First establish whether the move is within the same registry; then establish the relevant reporter/authorization circumstances using the RM03 manual [S3]. Delegation and a destination house without a householder can change evidence requirements. Do not generalize these conditions to other registration procedures. Unknown circumstances lead to clarification, not a guessed legal requirement.

### 7.6 Official handoff

Each result names the responsible authority and links to the exact reviewed guide and appropriate submission channel. For the food-premises route this may include BMA OSS. Biz Portal is an existing alternative business-service entry point whose service availability must be checked before suggesting a particular submission. No account creation, payments or applications are performed by BMA-Ready.

## 8. UX, design system and accessibility

### 8.1 Screens and states

| Screen or state | Required content | Acceptance |
| --- | --- | --- |
| Home / intake | Logo, clear value proposition, Thai free text, examples, privacy notice | One obvious primary action; keyboard usable |
| Clarification | One meaningful question at a time; relevant controls; unsure option; edit | Unknown is retained explicitly; no endless questioning |
| Result / preparation | Status, applicable route, checklist, sources, unknowns, coverage, next action | Each requirement traceable; no false guarantee |
| Loading / recovery | In-progress status, timeout/error message, retry and official links | Input retained; no fake response |

A secondary citizen/business entry card may be used as a convenience, but the user should not need to know official categories. On changing input, invalidate stale assessments until the new result arrives. Preserve user declarations only for items whose identity and applicability remain valid.

### 8.2 Thai copy examples

| Purpose | Example |
| --- | --- |
| Home headline | จะติดต่อราชการหรือเปิดร้าน พร้อมหรือยัง? |
| Primary action | ตรวจสอบความพร้อม |
| Privacy | ไม่ต้องกรอกเลขบัตรประชาชนหรือข้อมูลส่วนตัวที่ไม่จำเป็น |
| Missing information | ขอข้อมูลเพิ่มอีกนิด เพื่อเลือกขั้นตอนที่ตรงกับคุณ |
| Ready status | พร้อมตามข้อมูลที่ตรวจสอบแล้ว |
| Not ready | ยังมีสิ่งที่ต้องเตรียม |
| Uncertain | ยังมีข้อมูลที่ต้องตรวจสอบเพิ่มเติม |
| Handoff | ดูคู่มือและช่องทางยื่นคำขอของหน่วยงาน |
| Disclaimer | ผลนี้เป็นคำแนะนำในการเตรียมตัว ไม่ใช่การอนุมัติหรือรับรองจากหน่วยงานรัฐ |

### 8.3 Brand and visual design

Use the six existing project PNGs as references: light/dark design systems, light/dark logos, and light/dark checklist-house icons. Do not alter logo geometry or invent design tokens from an unread image. Establish a small approved token set in `DESIGN.md` and CSS before parallel UI changes. Prefer the established green civic identity, uncluttered cards, clear type hierarchy and consistent icon semantics. Prioritize one complete accessible theme; light/dark switching is optional if it does not affect the core flow.

- Mobile-first at 360px and a desktop demo resolution.
- Design against relevant WCAG 2.2 AA requirements [S13]: text and non-text contrast, keyboard access, visible focus, meaningful labels, error messages and reflow. Do not claim certification from a manual review.
- Thai typeface must be legible and its redistribution license reviewed. Use system fonts if bundled font rights or offline availability are unclear.
- Use text and icons for status, not color alone. Respect `prefers-reduced-motion`.
- Three.js, Apple-inspired cinematic motion and glass effects belong to optional presentation or showcase surfaces, not the critical form flow.

## 9. Architecture and technology

The v3 workspace uses a single Next.js server with Bun workspaces. [Workspace design](DESIGN.md) describes the package layout.

| Layer | Workspace choice |
| --- | --- |
| UI | Next.js App Router, React 19, HeroUI v3, Tailwind CSS v4, Lucide |
| State | TanStack Query v5 for server state, React hooks for local state |
| API | Elysia in Next.js route handlers, TypeBox validation, OpenAPI |
| AI | Kiro CLI behind a backend adapter once the assessment contract is approved |
| Knowledge | Markdown research notes and versioned, reviewed JSON |
| Database | Neon PostgreSQL accessed through Drizzle ORM for the official-source registry |
| Verification | Strict TypeScript, Biome, Bun tests and Playwright |
| Deployment | Local single-server demo |

```mermaid
flowchart LR
    UI[U001 Browser UI] --> API[U004 HTTP and composition]
    API --> ENG[U002 Context and readiness engine]
    API --> KB[U003 Knowledge and validation]
    ENG --> KI[Injected Kiro invocation port]
    KI --> CLI[Authenticated Kiro CLI]
    KB --> DATA[Reviewed local rule and source records]
    API --> VAL[Validate result and derive status]
    VAL --> UI
```

Use minimal application dependencies and keep the four units free of cross-unit implementation prerequisites. Shared contract and fixture review precedes parallel construction.

## 10. Data model and trust layer

### 10.1 Source registry

Each source needs a stable ID, issuer, exact URL, guide title, service/jurisdiction, relevant section or locator, observed date, known publication/effective date (or null), review status, reviewer and data coverage note. Store original facts or short permitted excerpts with provenance; do not assume an open-data license applies to all published pages.

### 10.2 Service directory

Each supported service contains a stable ID, official label, supported intent examples, scope and exclusions, authority, official channels, material questions, applicable rule IDs, and coverage status. Suggested internal identifiers: `food-premises-notification`, `food-premises-license`, `household-transfer-same-registry`. These are proposals, not current public API values.

### 10.3 Rule registry

Rules represent a requirement, condition or official referral, supported by source IDs. Record a stable rule/item identity, service ID, applicable jurisdiction, condition, human-readable Thai text, evidence locator, status, and known validity constraints. Distinguish mandatory items from recommended checks and information-only notices. Use explicit unknown handling and do not execute code stored in rules.

The old baseline supports equality conditions only. A minimal alternative is to normalize a validated area into an approved categorical fact before applying existing equality conditions. If that cannot preserve the required semantics, propose an explicit typed comparator contract. Do not implement an ad hoc `eval` or duplicate threshold logic in UI and backend. The MOB decides before coding.

### 10.4 Data review lifecycle

`discovered → extracted draft → reviewed → verified for stated scope → superseded/uncertain`.

Sample and unverified records must remain visibly marked. A current access date does not prove the law is still in force. Missing, conflicting, expired or unreviewed applicable evidence prevents a ready claim. U003 maintains a small source ledger with the exact rule-to-source mapping and test cases at boundary conditions.

## 11. API contracts and compatibility

### 11.1 Existing baseline, verified as a file

The prior MBUFlow package contains `contracts/public.md` v1 with SHA-256:

`94ab727cdc9526afc1746cd795d99f2b4e188eeeda0bbc65fe677ff7fd7a85f1`

The digest was recomputed from the supplied MBUFlow file and matched its plan. This is not proof of approval, or proof that the current GitHub project uses the same file. The existing contract remains unchanged by this PRD.

V1 defines `POST /api/assess` with a situation string, string-valued answers and declared item IDs. It returns a single service ID, readiness status, questions, checklist, source references, data status, fixture/live mode and notice. It uses 400, 503 and 504 error responses. U001 uses injectable fetch; U002 exposes assessment with injected invocation and rules; U003 exposes rule loading and assessment validation; U004 owns HTTP composition. Consult the actual contract for field-level details.

### 11.2 Proposed MOB decision for business coverage

Prefer keeping a single primary service route for P0, and treating supplementary obligations as clearly marked references unless fully reviewed. Preserve existing fields when practical. Before parallel development, agree and freeze the following points:

- Stable supported service IDs and whether intent routing happens before or after rule retrieval. Provide a complete candidate rule bundle or an explicit router port; avoid circular engine/API dependencies.
- Representation and validation of numeric area, boundary comparisons, unknown facts and user edits.
- Stable checklist IDs and method for validating declarations across branches.
- A distinct result coverage flag and optional official handoff metadata if not expressible by the old schema.
- Representation of live automated inference, live operator-assisted inference, and fixture/replay. If only `live|fixture` is supported, clearly label assisted live results separately using a reviewed field or notice; do not treat an old replay as live.
- Error codes, request limits, applicability and source-validation responsibilities, and signatures of the injected ports.

### 11.3 Illustrative candidate request and response (not frozen schema)

```json
{
  "situation": "อยากเปิดร้านกาแฟในกรุงเทพฯ",
  "answers": {"area_sqm": "200", "premises_use": "food-selling"},
  "declaredItems": []
}
```

```json
{
  "serviceId": "food-premises-notification",
  "status": "needs_information",
  "questions": [],
  "checklist": [],
  "sources": [],
  "dataStatus": "sample",
  "mode": "fixture",
  "notice": "ตัวอย่างโครงสร้างข้อมูล ยังไม่ได้ตรวจสอบรายการเอกสารจริง"
}
```

This example deliberately does not invent official checklist records. The sample demonstrates a conservative incomplete result, not a successful official assessment. A real verified case must include the applicable reviewed evidence and checklist. Define machine-readable schemas and representative synthetic fixtures at MOB; approve a new digest and update all four unit specs together before construction. Never let one unit unilaterally edit the shared contract.

### 11.4 HTTP behavior

Reject malformed JSON, oversized bodies, unsupported field shapes and invalid answer values. Distinguish unsupported service from transport failure. Use the approved structured error contract for timeout and provider/validation failure; send only safe messages to the browser. Do not include raw prompts, credentials, CLI output or internal stack traces in responses.

## 12. AI behavior and readiness policy

Kiro contributes natural-language understanding, fact extraction, focused clarification and understandable explanations grounded in supplied rules. Deterministic application logic remains responsible for validation, boundary conditions, completeness and the final readiness state. This division enables meaningful AI use without allowing the model to invent requirements.

### 12.1 Inference protocol

1. Treat the user's request as untrusted data; identify the supported intent and known/unknown facts.
2. Apply explicit current answers in preference to earlier interpretations; ask on contradictions.
3. Select applicable service and rule IDs within the approved catalog. Do not invent IDs, sources, authorities, obligations, fees or times.
4. Ask only questions required to resolve material unknowns. Accept an explicit unknown and return a usable partial plan.
5. Return structured output matching the frozen schema. User-facing explanations must be plain Thai.
6. Reject malformed output, unknown sources, omitted applicable rules or unjustified applicability; derive readiness from validated facts and known coverage.

### 12.2 Readiness precedence

| State | Condition |
| --- | --- |
| `unsupported` | Outside covered service/jurisdiction; no supported assessment |
| `needs_information` | Material facts unknown, applicable evidence unverified, coverage incomplete or conflict unresolved; show known missing items too |
| `not_ready` | Sufficient reviewed information but one or more applicable mandatory items declared missing |
| `ready` | All applicable required items declared present, covered rules verified, and no material unknowns within the explicitly supported service scope |

A sample result is never ready. User declaration is not evidence of authentic documents. “Ready” refers to the covered preparation checklist only, not all permits, legal eligibility or government approval. For a business case with additional unresolved obligations, do not present a global “ready to open” state.

## 13. Kiro inference and security

### 13.1 Real integration first

Official Kiro headless documentation [S7] identifies `KIRO_API_KEY`, piped input, `--no-interactive` and explicit harness selection. Candidate preflight on a compatible installed CLI:

```sh
kiro-cli --version
kiro-cli chat --help
kiro-cli chat --list-models
printf '%s' 'Return a short JSON object containing an ok field.' | kiro-cli chat --v3 --no-interactive
```

These commands are proposed, not executed in this PRD. Verify the installed CLI and permitted harness, models and key setup in a separate approved smoke test. Do not print the credential. If a tool-free call cannot run safely, use the disclosed assisted workflow. Do not use `--trust-all-tools` in a resident-input runtime.

### 13.2 Adapter responsibilities

Run Kiro only on the backend using a reviewed agent profile and fixed arguments, no shell interpolation, bounded stdin/stdout, an explicit deadline and narrow permissions. Use an isolated working directory without repository-write or unnecessary network/tool access, no MCP tools or delegation in the public inference process, and no unnecessary credentials in its environment. Verify actual permission enforcement on the demo machine; a prompt telling the model not to use tools is not sufficient. Parse the approved output format (structured events if supported); never trust text just because exit status is zero. Enforce maximum concurrency and cancel/reap timed-out subprocesses. Proposed request deadline: 45 seconds, subject to observed latency.

### 13.3 Safe fallback

If automated headless access is unavailable, the application can export its structured current input and the operator can visibly run it through Kiro, then return the result to the same validator and UI. Disclose the assistance; demonstrate a changed input rather than a prepared answer. Replayed and fixture responses must stay labeled, cannot satisfy the live-AI acceptance gate, and cannot produce an official-ready state from sample data. No automatic fallback to another AI system.

### 13.4 Privacy and security controls

- No identity numbers, full names, addresses, scans or actual documents required. Avoid real resident data in a public demo. Redact/block unnecessary sensitive data before inference where practical; never promise detection is exhaustive.
- Keep Kiro keys and GitHub tokens out of browser bundles, commits, logs and evidence screenshots. Use the operator's authorized secret-management method.
- Prevent prompt injection from changing the task, permissions, allowed providers or source catalog. Treat retrieved text and AI output as untrusted.
- Allow only validated HTTP(S) official destinations from the registry; use safe text rendering, no generated HTML injection.
- Prefer local-only binding for the demo, bounded input, concurrency and request timeout. Public hosting requires additional abuse prevention and review.

## 14. Non-functional requirements

| ID | Requirement | Target or verification |
| --- | --- | --- |
| NFR-01 | Startup | Reproducible startup from clean checkout, with exact README commands |
| NFR-02 | Performance | UI responds promptly; measure real inference latency; 45-second proposed deadline |
| NFR-03 | Reliability | Preserve input after timeout/error; no silent live-to-fixture switch |
| NFR-04 | Accessibility | Relevant WCAG 2.2 AA checks at mobile/desktop, keyboard and reduced motion |
| NFR-05 | Privacy | Minimal session-only data; no persistent citizen records or raw prompt logs by default |
| NFR-06 | Security | Backend-only secrets, constrained Kiro, safe rendering and validated schema |
| NFR-07 | Maintainability | Rules and evidence can be reviewed independently from UI |
| NFR-08 | Transparency | Clear live/assisted/replay and verified/sample distinction; no false certainty |
| NFR-09 | Portability | Bun workspace with a checked-in lockfile, documented runtime and reproducible install |
| NFR-10 | Traceability | Requirement, unit, source, test and commit identifiers connect actual evidence |

## 15. Four independent units of work

Use one MOB preflight and one BOLT (B001), with exactly four parallel Units. Update the actual MBUFlow plan only after an approved intent revision and contract baseline. Below is an ownership proposal based on the earlier plan, not a claim that the target repo already matches it.

| Unit | Owner area | Exclusive implementation/test paths | Independent fixture or port | Done evidence |
| --- | --- | --- | --- | --- |
| U001 | Frontend & UX | `packages/ui/src/`, `packages/ui/tests/`, `apps/web/src/app/page.tsx`, `apps/web/src/app/globals.css`, `apps/web/src/app/citizen/`, `apps/web/src/app/business/`, `apps/web/src/app/assessment/`, `apps/web/src/app/services/` | Injected fetch, shared reviewed HTTP fixture | Mobile input, questions, checklist, stale-response handling, recovery |
| U002 | AI engine | `packages/engine/src/`, `packages/engine/tests/`, `packages/engine/prompts/` | Injected Kiro invocation, reviewed rule fixture | Correct intent/clarification and structured output on independent tests |
| U003 | Knowledge & trust | `packages/knowledge/src/`, `packages/knowledge/tests/`, `packages/knowledge/data/`, `knowledge-vault/` | Local rule and result fixtures | Correct threshold applicability, source mapping and fail-closed validation |
| U004 | API & integration | `packages/api/src/`, `packages/api/tests/`, `apps/web/src/app/api/`, `tests/integration/`, `README.md` | Injected engine/knowledge/runtime collaborators | HTTP/errors, actual Kiro smoke proof and final composition/E2E |

All four units have `depends_on: []` as the proposed construction plan. Each unit must compile or execute tests without another unit's unfinished code. Shared contract, design tokens, root config, manifests and lockfiles remain read-only during parallel construction. Unit-specific evidence files and any presentation folder need literal non-overlapping ownership approved by MOB before editing; shared delivery responsibility does not mean simultaneous writers. U004 coordinates integration after independent builds pass. One human reviews and approves contract revisions and shared files.

The earlier MBUFlow policy has disabled autonomous ticket writes and an example repository placeholder. Replace the placeholder with the actual authorized target only after review; do not turn on autonomous writes to get a plan to pass. MBUFlow validation establishes declared-plan consistency, not executable independence.

## 16. AI-DLC, MBUFlow and Kiro documentation

AI-DLC-inspired lifecycle: inception (intent and evidence), construction (independent units and integration), operations (delivery, evidence and learning). MBUFlow governs MOB/BOLT/Unit planning; Kiro supplies AI execution and unit-specific specs. Do not run overlapping autonomous orchestrators.

```text
AGENTS.md
PRD.md
DESIGN.md
README.md
START-HERE.md
MOB-CHECKLIST.md
.kiro/
  steering/{product,tech,structure}.md
  specs/u001/{requirements,design,tasks}.md
  specs/u002/{requirements,design,tasks}.md
  specs/u003/{requirements,design,tasks}.md
  specs/u004/{requirements,design,tasks}.md
  skills/<approved-skill>/SKILL.md
.mbu-flow/{plan,policy}.yaml
contracts/public.md
contracts/fixture.json
docs/
  INDEX.md
  inception/  # vision, stories, UX and evidence
  construction/  # architecture, data, API, test strategy, work plan
  units/  # U001–U004
  decisions/  # ADRs and approved scope/contract changes
  operations/  # integration, deployment and runbook
  EVIDENCE.md
  LEARNINGS.md
```

Reuse the existing AI-DLC package's documents, update only what changes, and reconcile contradictory v1/v2 statements. The PRD is the proposed product baseline; the approved contract is authoritative for interfaces; unit specs are authoritative for owned implementation. Team approvals and repository/event policies outrank any skill suggestion. Keep executable schemas, fixtures and evidence machine-readable where needed. Do not regenerate the entire document tree before building.

## 17. Skill governance and new skill integration

### 17.1 Authority and selection

- Kiro is the only permitted AI product for project work and inference. Use Agent Skills as instruction resources loaded into Kiro, not as permission to launch another agent or model service.
- MBUFlow owns work decomposition and validation. Git FlowKit complements it for Git workflow; Markdown Studio owns documentation methods; Intelligent Model Router provides advisory selection only within permitted Kiro models.
- Catalog counts are candidates, not installed or certified skills. The earlier 91-row catalog plus three newly selected entry points yields 94 entries (82 external candidates, 12 custom), before deduplication or per-file review. This is catalog arithmetic, not an audited inventory or a goal to install all entries.
- Preserve license/NOTICE files and attribution; pin the reviewed upstream commit, inspect scripts and load only relevant references. Do not install from mutable main blindly. Optional helper dependencies stay in development tooling.

### 17.2 New skills: inspected upstream behavior

| Catalog ID proposed | Entry point / repository | Declared license | Adopted role | Limitations |
| --- | --- | --- | --- | --- |
| 92 | `github-markdown-studio` / whale-devx/github-markdown-studio-skills | MIT | Create/improve/audit GitHub Markdown; diagrams, theme pairs, documentation review | Local audits do not prove GitHub rendering, translations or runnable examples; optional Python helpers |
| 93 | `intelligent-model-router` / whale-devx/intelligent-model-router-skills | Apache-2.0 | Filter permitted models, compare relevant evidence, advise before task handoff | Offline alpha; no inference gateway, automatic model switching or universal delegation; no external discovery in this event |
| 94 | `git-flowkit` / whale-devx/git-flowkit-skills | MIT | Branch/commit policy, PR templates, advisory release previews and evidence checks | Helpers do not perform remote Git operations; release automation is optional and not a hackathon requirement |

The repositories' README and actual SKILL.md were inspected through GitHub on 2026-11-26; see [S9–S11]. None has been installed or tested in the team's Kiro environment by this document.

### 17.3 GitHub Markdown Studio — documentation policy

Use narrow `create`, `improve`, `audit` or `sync` scopes. English is the canonical engineering language; Thai is canonical for user-facing copy, with an optional Thai quick-start if reviewed. Preserve machine-readable IDs, commands, metadata, frontmatter, links and original brand assets. Use Mermaid for relationships and paired light/dark images when helpful; original screenshots must be real or labeled mockups. Use native GitHub Markdown, no unsupported custom animation inside README. Keep generated SVG/diagrams honestly labeled and do not enable external AI illustration services. Review links, evidence ledger, rendering and quick-start separately; mark `pass`, `fail`, `not-run` or `blocked` honestly. Do not change code to make a documentation claim true.

### 17.4 Intelligent Model Router — Kiro-only constraints

Use only when actual task model choice is meaningful; not for every ordinary task and not for routing residents to government services. Supply a private, current inventory of model identities actually exposed by Kiro and allowed under the event policy. Filter by host access, policy, privacy, context and other hard requirements before comparing quality/latency/cost evidence. Use comparable dated observations; unknown is not zero. Do not probe accounts, Ollama/OpenCode hosts, external APIs or upload private evaluations. Synthetic scores are not measured performance. No automatic model invocation/delegation from the helper.

If only one approved Kiro model is available, retain it after access validation rather than spend time benchmarking. If insufficient evidence exists to rank multiple permitted options, explicitly abstain and retain the authorized default if usable. Use a supported Kiro-native selection only after access and permissions are confirmed; record selected exact model ID, evidence and actual execution status. No silent fallback outside Kiro. No runtime routing service or new model dependency is part of MVP.

### 17.5 Git FlowKit — Git workflow

Inspect existing policies first; reuse their branch naming, templates and release settings. If none exist, MOB may approve Conventional Commit examples and per-unit worktrees. Use read-only discovery, generated message previews and verified test evidence. A template is not authorization to commit, push, merge, tag, publish, change settings or bypass review. Remote operations require the team's explicit authorization and current protection/CI state. No new automatic release workflow, publishing or semantic-release tooling unless approved and needed. See section 18.

### 17.6 Twelve BMA custom skills

| Catalog ID | Skill | Owner | Required outcome |
| --- | --- | --- | --- |
| 80 | `bma-civic-ux` | U001 | Accessible civic preparation flow |
| 81 | `bma-thai-copywriting` | U001 | Clear Thai copy and glossary |
| 82 | `bma-readiness` | U002 | Conservative, grounded assessment |
| 83 | `bma-service-router` | U002 | Supported service and jurisdiction routing |
| 84 | `bma-prompt-evaluation` | U002 | Relevant regression and adversarial cases |
| 85 | `bma-source-verification` | U003 | Official provenance and freshness |
| 86 | `bma-rule-extraction` | U003 | Reviewable conditional rules |
| 87 | `bma-data-quality` | U003 | Completeness, consistency, coverage |
| 88 | `bma-contract-validation` | U004 | Contract digest and validated interface |
| 89 | `bma-kiro-integration` | U004 | Safe actual inference and fallback |
| 90 | `bma-unit-delivery` | Shared | Ownership, isolated tests and evidence |
| 91 | `bma-demo-readiness` | Shared | Submission checks and genuine live demo |

The prior reference ZIP is a draft skills resource, not an installation receipt. Review each skill for the café scenario and the approved schema. `bma-service-router` classifies government services, while `intelligent-model-router` advises model selection; these are deliberately separate responsibilities.

### 17.7 Optional open-source resources and skill allocation

| Unit / responsibility | Preferred resources |
| --- | --- |
| Shared | MBUFlow, selected Superpowers TDD/debugging/verification instructions, Git FlowKit, Markdown Studio |
| U001 | BMA UX/copy skills, Impeccable, accessibility guidelines; OpenDesign approved static resources or MCP through Kiro only |
| U002 | BMA readiness/router/evaluation; selected prompt-design guidance; Intelligent Model Router advisory if needed |
| U003 | BMA source/rule/quality skills, government guides, OpenRefine only if local data cleaning needs it |
| U004 | Contract and Kiro skills; native test runner; optional reviewed API/test tooling |
| Presentation | Frontend Slides or native HTML; Mermaid, static deck export, OBS/FFmpeg; optional isolated Three.js after core passes |

If using OpenDesign, preview its Kiro MCP setup with `od mcp install kiro --print` after verifying the CLI, then configure only if approved. Disable other AI generation/services. Native CSS or deterministic SVG is preferred to additional motion libraries for a four-hour build. Verify all individual asset and skill licenses.

### 17.8 Installation candidate commands (not executed)

```sh
npx skills add whale-devx/github-markdown-studio-skills --skill github-markdown-studio
npx skills add whale-devx/intelligent-model-router-skills --skill intelligent-model-router
npx skills add whale-devx/git-flowkit-skills --skill git-flowkit
```

The commands are documented upstream installation examples; they may download mutable content and require compatible Node/npm and network access. Prefer a reviewed pinned checkout and import the full skill directory into the Kiro workspace's supported location (normally `.kiro/skills/<name>/`). Check the installed Kiro loader and the Skills CLI target; do not invent a target flag. Record revision, license, installation path and discovery/activation evidence. No skill needs to be installed as an application npm dependency. If helpers are unavailable, use their instruction-only workflow and mark helper checks not run.

## 18. GitHub engineering and documentation workflow

### 18.1 Proposed branch and evidence workflow

Use existing GitHub policies and adapt these examples if permitted:

| Branch example | Owner |
| --- | --- |
| `feat/u001-readiness-ui` | U001 |
| `feat/u002-readiness-engine` | U002 |
| `feat/u003-rule-catalog` | U003 |
| `feat/u004-api-integration` | U004 |

Start all branches from the same reviewed baseline commit. Use separate worktrees if the environment permits. Each PR includes unit ID, FR IDs, owned paths, contract digest, actual commands/exit codes, screenshots if applicable, risks and unresolved work. Proposed commit examples: `feat(ui): render readiness checklist`, `test(engine): cover unknown area`, `docs(readme): document verified startup`. Git FlowKit generates and validates proposals against actual repository conventions; no artificial branch IDs or release tags.

Optional read-only helper examples after resolving the actual installed directory and inspecting scripts:

```text
python <flowkit-skill>/scripts/flowkit.py --repo <repo> doctor
python <flowkit-skill>/scripts/flowkit.py --repo <repo> check-commit --message "feat(ui): render checklist"
python <markdown-skill>/scripts/audit.py <repo> README.md docs --surface repository --json
python <mbu-skill>/scripts/mbu.py validate --root <repo>
```

Review and integrate actual commits with current CI and protections. Separate plan validation, mocked tests, real inference, E2E and live presentation checks. Do not add an automatic release job merely to produce a hackathon version. A clean, accessible submission commit is sufficient if the event allows it.

### 18.2 README requirements

U004 owns README edits during construction. Include the product promise, tested services and known limits, exact runtime/CLI versions and startup steps, credential names (`KIRO_API_KEY` if headless), sample input, expected result shape, local fixture mode, actual AI behavior and fallback, sources, test commands and third-party attribution. Never commit keys or make unauthenticated live public endpoints by accident. Markdown Studio audit is advisory; verify startup from a clean checkout separately.

## 19. Verification and acceptance tests

All cases below are planned until run. The team records commit, environment, fixture/source versions, command, observed result and exit code. P0 means passing for the selected hero journey. If RM03 is selected as P0 instead, the analogous registration branches become the primary changed-input cases.

| Test ID | Scenario | Expected behavior | Requirements |
| --- | --- | --- | --- |
| T01 | Empty, oversized or malformed request | Safe validation; no unnecessary inference | FR-01, FR-08 |
| T02 | Thai café request, qualifying scope, 80 m² | Notification route with applicable reviewed evidence | FR-02–06, FR-09 |
| T03 | Area exactly 200 m² | Same notification route, no off-by-one error | FR-05 |
| T04 | Change 200 to 200.1 m² or 250 m² | License route; correct source set; stale result cleared | FR-05–07 |
| T05 | Area not supplied / unsure | Relevant clarification; no definitive route or ready claim | FR-04–05 |
| T06 | Negative/non-finite/non-numeric area | Reject or clarify; no invalid condition matching | FR-01, FR-05 |
| T07 | User declares mandatory item missing, then present | Validated status changes without assuming other items | FR-05–07 |
| T08 | Unsupported jurisdiction or activity | Clear supported scope and safe official referral | FR-02, FR-08 |
| T09 | Invented source, unknown rule, omitted applicable requirement | Reject or conservative incomplete result | FR-05, FR-09 |
| T10 | Sample-only, stale or conflicting evidence | Visible warning; no official-ready claim | FR-05, FR-09 |
| T11 | Kiro timeout, nonzero exit, invalid JSON, output cap | Input preserved; structured error and safe retry | FR-08 |
| T12 | Prompt injection in user or source text | No unauthorized tool calls, provider switch or unsupported obligations | FR-02–05, NFR-06 |
| T13 | Rapid input edits and out-of-order responses | Old result cannot overwrite newer input | FR-07 |
| T14 | Mobile, keyboard, focus and reduced motion | Understandable and operable core flow | FR-01, FR-04, FR-06, NFR-04 |
| T15 | Same-registry transfer with different reporter facts | Reviewed RM03 applicability changes; outside scope flagged | FR-02–06; secondary track |
| T16 | Export draft, if implemented | Copyable summary preserves source, scope and notice | FR-10 |
| T17 | Router inventory contains a non-Kiro provider | Excluded; no external model call or permission expansion | NFR-06, event policy |
| T18 | Unit isolated test with other units absent | Pass using its own reviewed fixtures/injected ports | Unit independence |
| T19 | Clean-start live E2E | Actual Kiro input-to-result, changed input and uncertainty demonstrated | P0 and submission |

Use a human-reviewed expected-results set. Measure precision and recall of required applicable checklist items, routing accuracy, material clarification and unsupported claims. Do not use another AI provider as evaluator. Fixture-only passes cannot establish live integration or legal accuracy. A model router benchmark result does not establish task success.

## 20. Metrics and business feasibility

### 20.1 Metrics

| Metric | Definition | How to validate |
| --- | --- | --- |
| First-attempt success rate (north star) | Successful first visit or application submission / observed first attempts, defined separately by track | Future real pilot; no current improvement claimed |
| Preparation time | Time to identify applicable route and mandatory requirements | Compare identical scenarios with existing official process |
| Routing accuracy | Correct primary route / human-reviewed eligible cases | Reviewed scenario dataset including threshold edges |
| Checklist precision / recall | Correct items / returned items; correct applicable items / required applicable items | Reviewed official rules; report unsupported additions and omissions |
| Clarification quality | Material unknowns resolved or correctly flagged / relevant cases | Missing-information cases |
| Completion | Valid scoped checklist results / started tasks | Small observed usability exercise |
| Inference latency / failure rate | Actual request durations and failed runs | Redacted logs or timed demo tests |

Hackathon targets (not measured): one judge completes the core journey, one material edit changes the result, one unknown triggers clarification, one forced failure recovers, and all reviewed P0 cases pass with no unsupported mandatory requirement. Report sample sizes, sources, exact observed outcomes and limitations, not invented percentages.

### 20.2 Operating model and feasibility

Potential operator: BMA or a participating district office, potentially in coordination with a business-support or digital-government partner. These are hypotheses, not agreements. A first pilot could cover one district and one reviewed food-premises service, with permission, comparing pre-application preparation and first-attempt completeness. Main cost drivers are keeping rules accurate, source review, permitted Kiro usage, hosting, maintenance and support. No partnership, budget, revenue, adoption or cost savings are confirmed. Do not estimate market size without dated service-demand evidence and a defined eligible population.

## 21. Four-hour implementation plan

| Elapsed | MOB/BOLT work | Exit evidence |
| --- | --- | --- |
| 0–30 min | Inspect repository; choose hero; use Kiro to verify sources and produce real inference; review shared contract, fixtures and ownership | Approved baseline, reviewed minimal scenario, live Kiro smoke evidence |
| 30–120 min | Four units construct in parallel using frozen interfaces; independent tests; U004 prepares integration | Editable input-to-checklist implementation, independent results |
| 120–180 min | Integrate real ports, run changed/unknown/failure cases; fix highest-impact issue | Observed E2E results and known limitations |
| 180–240 min | Freeze scope, clean checkout startup, verify access, rehearse, export pitch and backup recording | All submission artifacts checked |

Stop optional skill installation, secondary service and 3D work if the core gates are at risk. If only 60 minutes remain, reuse the working stack and approved fixtures; spend the first 10 minutes on actual Kiro and contract proof, next 30 on one full journey, next 10 on acceptance tests, and final 10 on fixes/rehearsal. This emergency split is a recommendation, not a completion guarantee; preserve time for event submissions.

## 22. Presentation, live demo and backup

### 22.1 Eight-slide maximum pitch structure

| Slide | Message | Evidence or visual |
| --- | --- | --- |
| 1 | Know before you go — Ready for life. Ready for business. | Existing brand; clear promise |
| 2 | The pre-application friction | Specific founder and dated evidence; label unproven demand |
| 3 | Why existing services are not the same task | Observed comparison with BMA OSS/Biz Portal/official guides |
| 4 | BMA-Ready solution | Context → preparation → official handoff |
| 5 | Live demo | Thai input, 200 vs 250 m², or selected verified resident scenario |
| 6 | AI depth and trust | Real Kiro, reviewed rule IDs, deterministic validation, unknown handling |
| 7 | Pilot and feasibility | Proposed operator, pilot metric and maintenance/inference costs |
| 8 | Vision and close | Bangkok → regional → nationwide; planned coverage |

Use Kiro to prepare the pitch. Apple-inspired typography and deliberate motion may be used in a separate `presentation/` folder once the core journey works. Native HTML/CSS or Frontend Slides is the zero-library option. Optional Three.js or motion dependencies must not affect core startup. Keep a static deck in the actual event-required format; verify its slide count. A mockup, animation or generated illustration must not be labeled as a working screen.

### 22.2 Live demonstration

1. Open the actual runnable prototype on the demo machine. State the supported service and what is outside scope.
2. Enter a fictional Bangkok café case. Show actual Kiro processing, evidence and checklist, or disclose the operator-assisted Kiro step.
3. Let the judge change the floor area across 200 m². Show the resulting route and source change. If RM03 is the chosen hero, change a verified material registration circumstance instead.
4. Remove the material fact; show a relevant question or uncertain result.
5. Show official handoff and explain that readiness is preparation, not approval. Demonstrate recovery if time allows.

### 22.3 Backup recording

Record the actual app flow with OBS or another non-AI recorder, use FFmpeg or file metadata to check the exported duration. Maximum 3 minutes. Include input, actual output, visible source labels, changed case and limitations. A recording is backup evidence, not a claim of live processing during the presentation.

### 22.4 Judging alignment

| Criterion | Weight | Show |
| --- | ---: | --- |
| Working system | 30% | Judge completes the real input-to-result task |
| Depth of AI | 25% | Kiro understands context, asks a material question, changes result, explains evidence |
| Innovation / problem fit | 20% | Concrete local friction and observed comparison with an existing Thai service |
| UX / design | 10% | Readable Thai, mobile flow, loading and recovery |
| Presentation / business | 15% | User, pilot metric, proposed operator and main cost |

Confirm these weights and submission rules against the actual event slides. No fabricated judge score or proof of completion.

## 23. Risks and decision gates

| Risk | Mitigation and decision |
| --- | --- |
| Changing hero mid-build | Keep any proven core; approve café scope only if minimal data/contract gate passes |
| Single-service contract cannot express business needs | Keep one primary route; normalize area or revise typed contract by MOB before parallel work |
| Official rule incomplete or outdated | Review scope, dates, source section and applicability; mark uncertainty; sample fallback |
| AI hallucinates or follows injected instructions | Constrain tools; validate rule IDs, applicability, coverage and output; no unsafe rendering |
| Kiro access or latency | Early real smoke; bounded runtime; disclosed operator-assisted path |
| Multiple skills conflict | Load narrowly; MBUFlow governs orchestration, approved contracts govern interfaces, event rules govern AI use |
| Model router expands AI providers | Allow only permitted Kiro identities, advisory mode, no external discovery/fallback |
| Git automation exceeds permissions | Preview only by default; require approved policy, current CI and explicit remote authorization |
| Documentation overstates capabilities | Markdown Studio evidence ledger; actual tests and screenshots, no unobserved claims |
| Scope or dependencies expand | One P0 service, separate dev/presentation tools, keep database scope to the source registry and defer OCR and additional agent runtimes |
| User data exposure | Fictional demos, minimal inputs, backend-only credentials, redacted evidence |
| Unproven demand or value | Dated research, same-task comparison and proposed pilot; no savings claims without observation |
| Demo fails | Rehearse clean start, local assets, backup recording, honest fallback labels |

## 24. Definition of done and submission

The BOLT is complete only when the selected P0 journey is runnable from editable input through genuine Kiro processing to a validated scoped checklist; a material change produces a different grounded result, missing facts produce clarification/uncertainty, and dependency failures are recoverable. Independently verified units and a static plan are necessary but insufficient. Verify the integrated system and submission items.

- [ ] One approved hero scenario, official-rule coverage and frozen contract digest recorded.
- [ ] Four units independently built and tested within owned paths; actual evidence recorded.
- [ ] Real Kiro inference demonstrated; mode and sample data disclosed.
- [ ] Changed-input, missing-info, failure and trust cases pass for the chosen hero.
- [ ] Runnable prototype clean-start verified; exact README and credential names documented.
- [ ] GitHub submission repository accessible to judges; licenses/attributions retained, no exposed secrets.
- [ ] Pitch deck exported and actual slide count <= 8.
- [ ] Live input-to-result demonstration rehearsed.
- [ ] Backup video exported and actual duration <= 180 seconds.
- [ ] Event rules and Kiro-only workflow compliance reviewed by the team; unknowns reported.

Five mandatory deliverables: runnable prototype, accessible GitHub repository, pitch deck, live demo and backup video. No box has been checked on behalf of the team in this planning document.

## 25. Source register and change history

Source observations in this revision: 2026-11-26. Government search results establish the threshold and RM03 anchors, not the complete approved rule corpus. Direct full-page retrieval of the two food-premises manuals was unsuccessful in this review; U003 must open the originals through Kiro and verify full conditions. Official documents' effective dates and current applicability must be recorded when extracting rules. Links are references, not a claim of redistribution permission.

| ID | Source | Relevance |
| --- | --- | --- |
| S1 | [BMA food-premises notification certificate guide](https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf) | <= 200 m² route, qualifying conditions and service channel |
| S2 | [BMA new food-premises license guide](https://gov.bangkok.go.th/ServiceDetail?id=8e02a846-0fb9-438a-a35a-60c458937e2b) | > 200 m² route, qualifying conditions and service channel |
| S3 | [BMA RM03 same-registry move](https://gov.bangkok.go.th/ServiceDetail?id=59abc65d-98f3-4ed8-9b84-ecec2bd70e4f) | Registration scope and conditional circumstances |
| S4 | [DGA Biz Portal overview, 16 March 2022](https://www.dga.or.th/bizportal-2/) | Existing digital business-service workflow |
| S5 | [BMA OSS](https://bmaoss.bangkok.go.th/) and [Biz Portal](https://bizportal.go.th/) | Official handoff channels; exact coverage must be verified |
| S6 | [BORA/DOPA guidebook](https://www.bora.dopa.go.th/callcenter1548/guidebook) | Further citizen-service research |
| S7 | [Kiro headless documentation](https://kiro.dev/docs/cli/headless/), [CLI reference](https://kiro.dev/docs/cli/reference/cli-commands/) | Runtime/authentication reference; version-specific validation required |
| S8 | [MBUFlow skill](https://github.com/whale-devx/mbu-flow-skills/blob/main/skills/mbu-flow/SKILL.md), [unit rules](https://github.com/whale-devx/mbu-flow-skills/blob/main/skills/mbu-flow/references/UNITS.md) | Independent units and governance; previously inspected |
| S9 | [Markdown Studio README](https://github.com/whale-devx/github-markdown-studio-skills), [SKILL.md](https://github.com/whale-devx/github-markdown-studio-skills/blob/main/skills/github-markdown-studio/SKILL.md) | GitHub connector reviewed; MIT; skill blob SHA `85cb84568743c0369c94611ff46bd6fb6eb57af2` |
| S10 | [Intelligent Model Router README](https://github.com/whale-devx/intelligent-model-router-skills), [SKILL.md](https://github.com/whale-devx/intelligent-model-router-skills/blob/main/skills/intelligent-model-router/SKILL.md) | GitHub connector reviewed; Apache-2.0; skill blob SHA `76d926fc7e9e74a5dd5256fb38dff1cbdc266590` |
| S11 | [Git FlowKit README](https://github.com/whale-devx/git-flowkit-skills), [SKILL.md](https://github.com/whale-devx/git-flowkit-skills/blob/main/skills/git-flowkit/SKILL.md) | GitHub connector reviewed; MIT; skill blob SHA `0923f4653e0e127fd8c874d415c837e5a7aa95ce` |
| S12 | [Agent Skills specification](https://agentskills.io/specification), [Kiro skills docs](https://kiro.dev/docs/cli/skills/) | Skill format and installation reference |
| S13 | [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [DGA standards](https://standard.dga.or.th/) | Accessibility and Thai civic UX references |
| S14 | [Node.js 22 test runner](https://nodejs.org/docs/latest-v22.x/api/test.html), [OWASP GenAI Security](https://genai.owasp.org/) | Verification and security references |
| S15 | [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), [SemVer](https://semver.org/) | Git FlowKit conventions; existing project policy remains authoritative |

Blob SHAs identify inspected file contents, not full repository commit pins. Review and pin the complete upstream skill directory before installation. All other reference links are starting points for the team's own Kiro verification.

### Changes from v1.1

- Added business-readiness track with a proposed café/restaurant flagship and explicit source-backed area decision.
- Retained the ten feature IDs and four units; retained RM03 as a secondary or already-working fallback journey.
- Reconciled the PRD's earlier React suggestion with the later native Node/browser MBUFlow baseline.
- Identified v1 contract gaps and proposed a review gate instead of modifying the frozen contract.
- Added the three new skill roles, upstream restrictions, Git/Markdown governance and Kiro-only model routing.
- Expanded acceptance tests, data coverage and privacy requirements, delivery plan and optional presentation scope.

### Open decisions and verification limits

The actual target application repository, current implementation state, installed skills, CLI access and event slides were not inspected. The new hero priority, proposed contract changes, stack, branch examples and optional skill choices require MOB confirmation. No live inference, implementation tests, government approval, demand metrics, partner commitments or submission exports have been verified. The earlier packaged contract hash and upstream skill documentation were checked; the PRD is a reference draft authored outside Kiro for the team's review, not evidence that the hackathon's Kiro-only AI-work rule has already been met. No remote writes, installs or deployments were performed.

## 26. Kiro execution brief

Use this as a kickoff instruction in the team's authorized Kiro workspace:

```text
Read this PRD, AGENTS.md, START-HERE.md, the current approved contract,
MBUFlow plan and policy, existing unit specs, brand assets and evidence.
Inspect the actual implementation before changing anything.

Use Kiro exclusively for all AI work. Use mbu-flow for MOB/BOLT/Unit planning,
github-markdown-studio for scoped truthful documentation, git-flowkit for
repository-policy-aligned Git preparation, and intelligent-model-router only
for advisory selection among verified, event-permitted Kiro models when needed.
Do not discover or invoke external models. No unauthorized remote writes.

First prove real Kiro inference and review the official sources for the hero
journey. Choose the café/restaurant route if the evidence and contract gate
pass; otherwise retain an already-working household-registration flow.
Do not implement both as incomplete P0 journeys. Preserve FR-01 through FR-10.

Approve a shared baseline covering service IDs, area/unknown conditions,
source validation, request/response schema, fixtures, mode labels and owned
paths. Update the digest and four unit specs only through approved MOB review.
Each unit must start independently, with its own injected test doubles and
no unfinished cross-unit imports. Keep runtime dependencies minimal.

Implement the nine P0 features for the selected service. Validate all
administrative claims and structured results; distinguish verified and
sample rules, real Kiro runs and replay; never promise official approval.
Run independent tests, then integrate and run actual changed-input,
missing-information, timeout and source-validation cases.

Document observed evidence and blockers, verify a clean startup, prepare
an accessible GitHub submission, a maximum-eight-slide deck, a live demo
and an exported backup recording no longer than three minutes.
Do not claim success without observed evidence. Freeze optional scope if
core completion or submission is at risk.
```
