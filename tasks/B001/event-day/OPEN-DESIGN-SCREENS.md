# Open Design screen prompts

Choose one screen below and paste its complete text block into Open Design. Each block describes a logical surface; drawers and error states can share a route. The presenter should be able to go from intake to an official source with one hand on the keyboard. Use examples only as inputs or annotated design variants. Product evidence comes from the running application.

[Journey and edge-case map](USER-JOURNEYS.md) · [Visual and typography contract](../../../DESIGN.md) · [Light brand reference](../../../assets/brand/bma-ready-design-system-light.png) · [Dark brand reference](../../../assets/brand/bma-ready-design-system-dark.png)

## Frame inventory

| ID | Screen | Delivery status |
| --- | --- | --- |
| S01 | Welcome and journey selection | P0 · FR-01 |
| S02 | Describe the business | P0 · FR-01/02 |
| S03 | Clarify one material fact | P0 · FR-04 |
| S04 | Evaluate a request | P0 · FR-02/07/08 |
| S05 | Assessment overview | P0 · FR-05/06/09 |
| S06 | Preparation checklist and declarations | P0 · FR-05/06/09 |
| S07 | Source detail | P0 · FR-09 |
| S08 | Edit and reassess | P0 · FR-07 |
| S09 | Unsupported or outside pilot | P0 · FR-02/05 |
| S10 | Official handoff | P0 · FR-06/09 |
| S11 | Validation, network and dependency recovery | P0 · FR-08 |
| S12 | Judge’s developer trace | Demo support · U004-03 |
| S13 | Copyable preparation summary | P1 · FR-10 |
| S14 | Resident move within the same registry | Conditional · RM03 |
| S15 | Additional business referrals | Optional · secondary services |
| S16 | Document review intake | Stretch · separate MOB approval |
| S17 | Document findings and recheck | Stretch · separate MOB approval |
| S18 | Operator setup and health | Existing scaffold · operator |
| S19 | Browse services and official guides | Optional · catalog navigation |

## Component and handoff settings

Build reusable form fields, question fieldsets, status banners, source rows, declaration controls and a shared primary button. Start with light mode; use the existing dark tokens if requesting a second theme. Use an 8 px spacing rhythm, labels above fields, body text 16 px or larger, readable Thai line height and a focus outline visible on both canvas and card. Keep the actual component names and data bindings in frame annotations, outside the resident-facing copy. Use visual design only with event-permitted tools and project-approved assets. On competition day use the authorized Kiro environment for AI work. A design export is a layout reference and cannot supply a model response.

## S01 · Welcome and journey selection

P0 · FR-01.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S01 — Welcome and journey selection. Help someone decide whether this assistant can help before they know the government procedure name. Use the checklist-house mark at its original proportions, then the headline “จะเปิดร้านในกรุงเทพฯ ต้องเตรียมอะไรบ้าง?” and a one-line explanation of the Ratchathewi fixed-premises pilot. Put the single primary action “เริ่มตรวจความพร้อม” above the fold. A secondary link can browse S19. Offer S14 only when the separate citizen track is enabled.

On desktop keep the wordmark and scope note in a calm 760 px reading column. On mobile stack scope, CTA and privacy note; a sticky CTA must not cover keyboard-focused content. Start goes to S02. Never preselect facts on the person’s behalf. Acceptance: a first-time user can explain who the pilot supports and start by keyboard without choosing a legal category.
```

## S02 · Describe the business

P0 · FR-01/02.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S02 — Describe the business. Place “เล่าเรื่องร้านของคุณ” above a labelled multiline field. Below it put the privacy hint “ไม่ต้องกรอกเลขบัตรประชาชนหรือแนบเอกสาร” and a live character count based on trimmed Unicode code points. Allow an editable example input, clearly labelled as an example; it supplies no precomputed response. Display district only if the user chose it or supplied it; leave unknown facts unset.

Use a wide writing column and small example sidebar on desktop; put examples below the field on mobile. Provide empty, valid, whitespace-only, 2,000 and overflow states. Associate errors with the field, retain entered text, and focus the first invalid input. “ตรวจความพร้อม” starts S04 once; Back returns to S01. Success criterion: the counter and Thai tone marks remain legible at 200% zoom.
```

## S03 · Clarify one material fact

P0 · FR-04.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S03 — Clarify one material fact. Show one question from the current request under “ขอข้อมูลเพิ่มอีกนิด”. Choose a labelled area field or a fieldset for district, nationality, applicant type, filing method or premises type. For area, use decimal text input with decimal keyboard, a persistent “ตร.ม.” label and explicit “ยังไม่ทราบ”. Keep the original description available in a disclosure. Do not assume nationality from self-filing.

A compact single-column card works at both widths. “ตรวจอีกครั้ง” goes through S04. Explicit unknown overrides older text; offer conditional guidance and S10 without a repeated question. Keep a known route if the remaining uncertainty concerns declarations rather than route selection. Announce the next question and return focus to its heading. Test missing area and a contradicted earlier value.
```

## S04 · Evaluate a request

P0 · FR-02/07/08.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S04 — Evaluate a request. Design an indeterminate waiting state while the server evaluates the current draft. Use “กำลังตรวจข้อมูลที่คุณกรอก”, one restrained progress indicator and “กลับไปแก้ข้อมูล”. Keep a collapsed input summary visible. Never fabricate a completion percentage, estimated time or finished pipeline stage.

Use a 640 px centered card on desktop; reserve a stable status region on mobile so the controls do not jump. Ignore duplicate submits. Editing returns to S02 or S08 and invalidates this request; an old completion/error cannot change the newer draft. Navigate from the actual response to S03, S05, S09 or S11. Announce state once via a polite live region and use a static indicator under reduced motion.
```

## S05 · Assessment overview

P0 · FR-05/06/09.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S05 — Assessment overview. Guide an applicant from the result to the next action. Put the official procedure name or undetermined-route explanation, status and coverage limitation together above the fold. Bind serviceId, status, dataStatus and notice to validated response fields. Use distinct text and icons for unsupported, needs_information, not_ready and ready. A selected route can coexist with partial coverage. Show “ข้อมูลครอบคลุมเพียงบางส่วน” when appropriate; a readiness claim requires live inference, full verification and all applicable declarations present.

Use one summary card with primary “ดูรายการที่ต้องเตรียม” to S06 and actions for S07 sources, S08 edits and S10 handoff. Desktop may place the next action in a narrow side column; on mobile put it immediately after status. Keep conditional complete-data states as labelled design variants. Never display a default success or confidence score. Move focus to the heading on a fresh result.
```

## S06 · Preparation checklist and declarations

P0 · FR-05/06/09.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S06 — Preparation checklist and declarations. Each semantic list row shows the reviewed item label, reason, required/optional designation, source link and declaration state. Visually distinguish declared present (“มีแล้ว”), explicitly missing (“ยังไม่มี”), unconfirmed (“ยังไม่ยืนยัน”) and unresolved evidence (“รอตรวจสอบแหล่งข้อมูล”). Preserve item IDs without exposing technical terminology as applicant copy. Use separate controls for an applicant’s declaration and the evidence provenance.

On desktop align reasons beside the declarations; mobile stacks each row without horizontal scroll. Editing an applicable item runs S04; S07 opens the source and returns focus to the same row. For an empty checklist direct the person to S03 or S10 as appropriate. No upload field. Acceptance: the source and a declared item remain distinguishable in grayscale and edits never mark unsourced obligations complete.
```

## S07 · Source detail

P0 · FR-09.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S07 — Source detail. Create a source drawer for “ตรวจสอบที่มา”. Show the registry-resolved title, URL, locator, checked date and effective date when known. Give conflicting or unavailable form versions a clear limitation notice. Agency attribution may be displayed only if reviewed metadata exists. Distinguish the date read from the date a rule took effect. Avoid untrusted, guessed or model-proposed links.

On desktop open a labelled side dialog with a visible close button. On mobile use a full-width sheet with an obvious return path. “เปิดคู่มือทางการ” opens the reviewed HTTPS destination with an external-link label. Esc closes the dialog and restores focus. If the guide is unavailable provide the last reviewed citation and S10. Acceptance: the applicant can identify which passage supports an item even when no current form download is known.
```

## S08 · Edit and reassess

P0 · FR-07.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S08 — Edit and reassess. Use a review-and-edit sheet showing the current situation and structured facts, each with an explicit unknown state. Show the area field as an exact positive decimal in m², up to six fractional digits. Include 200 and 200.01 in the design acceptance notes only. Never silently round. Display a notice that a service change can alter the document list. Keep unsent edits visibly separate from the last assessment.

Desktop form plus a draft summary; single column on mobile. “ประเมินอีกครั้ง” invalidates the previous result and starts S04. “ยกเลิก” returns to the opener with its unchanged facts. After a route switch discard inapplicable declarations; keep the latest request as the only displayable result. Restore focus to the revised outcome or labelled error. Test out-of-order responses and a retry after a timed-out edit.
```

## S09 · Unsupported or outside pilot

P0 · FR-02/05.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S09 — Unsupported or outside pilot. Display a neutral scope explanation when a disqualifying pilot fact is confirmed. Give separate variants for another district, applicant/filing type, different premises or area above the 300 m² pilot ceiling. Copy: “กรณีนี้อยู่นอกขอบเขตที่ผู้ช่วยตรวจได้”. Explain that the office can still advise. Do not present a decision on legal eligibility or the unavailable service's checklist.

Use a prominent scope note and the known user fact below it; no red rejection stamp. On desktop place official options at the side; on mobile put them directly below the explanation. “แก้ไขข้อมูล” opens S08, “ดูช่องทางหน่วยงาน” opens S10. Use an underlined link and text status. Show an unknown material fact as S03 instead of classifying it as unsupported.
```

## S10 · Official handoff

P0 · FR-06/09.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S10 — Official handoff. Separate the exact guide for the selected service from the BMA OSS entry point and the in-person district counter. Use two or three cards headed “คู่มือของหน่วยงาน”, “ช่องทางออนไลน์” and “สำนักงานเขต” when sources exist. Label each destination, publisher, available contact and review date. Use a concise notice that the next site is operated by the authority. Avoid any submission-success treatment or unnecessary confirmation gate.

Use a two-column comparison on desktop and a vertical list on mobile. Link text must name the destination; keep a way back to S05 or S09. If an official page is unreachable, show an available reviewed alternative or the known citation. Do not invent contacts, fees, appointment slots or decisions. Keyboard users can open and return to the same result without re-entering the situation.
```

## S11 · Validation, network and dependency recovery

P0 · FR-08.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S11 — Validation, network and dependency recovery. Design separate states for 400 invalid_request, 503 assessment_unavailable, 504 timeout and loss of network. For 400 show the trusted Thai message and “แก้ไขข้อมูล” back to S02/S08; associate local field validation where known. For retryable failures show “ลองอีกครั้ง” and S10 official references where available. Display the user's current input. Avoid raw provider logs and stale answers.

Place the error beside the interrupted action, with concise heading, next step and preserved form. Desktop may show a collapsed details panel containing safe context; mobile puts retry below the message. Announce each failure once, restore focus to the actionable control, and leave the draft editable. Test retry followed by another edit, an unavailable network with no HTTP code, and an older error arriving after success.
```

## S12 · Judge’s developer trace

Demo support · U004-03.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S12 — Judge’s developer trace. Show a read-only operator view for one correlated request. Use a timeline for classify, retrieve, analyze, decide, generate/explain and validate, distinguishing model calls from deterministic code. Bind timestamps, duration, stage outcome, call count and reviewed rule/source IDs to real backend instrumentation. Show a skipped stage and its reason on the missing-area branch. A fixture badge is unmistakable; a failed live call remains a failure.

Desktop timeline plus source inspector, stacked on mobile. Select an event to reveal sanitized details only. No raw prompts, credentials, personal data or simulated timings. Provide a clear empty state when tracing is unavailable. “กลับไปผลล่าสุด” returns to S05 or S11. Keep this operator projection separate from the public API response. Acceptance: changing the request changes its correlation and never reuses an earlier trace.
```

## S13 · Copyable preparation summary

P1 · FR-10.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S13 — Copyable preparation summary. For a current assessment only, design a readable print/copy view with service name, preparation status, coverage, applicable items, official sources and review dates. State “สรุปเพื่อเตรียมตัวก่อนติดต่อหน่วยงาน”. Exclude raw identifying text and operator diagnostics. A document intended for the district visit must retain its limitations even after it leaves the app.

Use a 720 px reading column and clean print margins; mobile keeps the title and copy action together. Primary “คัดลอกสรุป”, secondary print/download only if implemented, Back to S05. Clipboard denial reveals selectable text. A change in S08 disables export until reassessed. Confirm copy success only after the clipboard succeeds; let assistive technology announce it without moving focus.
```

## S14 · Resident move within the same registry

Conditional · RM03.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S14 — Resident move within the same registry. Create a separate guidance flow for a resident preparing a same-registry move. Ask whether both addresses are under the same registrar, who is reporting, and householder/authorization facts only when material. Use “ไม่แน่ใจ” and one focused follow-up. Different registry or uncertain eligibility leads to official guidance. Bind any document to a reviewed RM03 guide. Keep this feature outside the café assessment contract unless MOB approves a compatible change.

Use short question cards; on mobile retain Back and Skip/Unsure. Primary “ดูแนวทางของสำนักทะเบียน” opens a reviewed handoff on S10; S01 returns home. When the track is unavailable, show a referral-only state or omit the entry. No login, government ID or compulsory document upload. Verify that a user can reach the correct authority without claiming to be the householder.
```

## S15 · Additional business referrals

Optional · secondary services.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S15 — Additional business referrals. Create a reference section for secondary questions such as signs, alcohol or building changes. Put “เรื่องอื่นที่อาจเกี่ยวข้อง” above a list entirely separate from the mandatory food-premises checklist. Each card needs a reviewed topic name, applicability note and official destination. If the team has only a research lead, omit the claim and show an enquiry option.

Use small text-led cards under one heading, two columns on desktop and list rows on mobile. “ดูแหล่งข้อมูล” opens S07 or S10; “กลับไปรายการที่ต้องเตรียม” returns to S06. Avoid urgency colors, invented obligations and inferred other permits. Support no reviewed references, unavailable source, keyboard activation and return to the triggering card. The design must not change the primary service or readiness status.
```

## S16 · Document review intake

Stretch · separate MOB approval.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S16 — Document review intake. Design an isolated intake for a supported version of one form, after P0 acceptance only. Display supported template/version and file limits supplied by the approved configuration. Use a synthetic blank design asset. Distinguish supported text-layer PDF, unsupported scan, unknown version, oversize and parse failure. Avoid IDs in filenames, raw document content in traces and promises of retention or deletion beyond the approved policy.

Use a native file picker plus accessible replacement action; drag-and-drop is optional. On desktop show instructions beside selection, on mobile stack them. “ตรวจเอกสาร” enters S17 only after validation; Back returns to the referring screen. If the feature is disabled, omit entry from the core flow. Accept when keyboard-only selection/replacement works and a file error never implies that official review took place.
```

## S17 · Document findings and recheck

Stretch · separate MOB approval.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S17 — Document findings and recheck. Design a corrections page for a supported template with findings keyed to real field IDs and reviewed evidence. Use a structured list alongside a page preview. Select a finding to focus a trusted page and bounding box. For missing geometry keep the item in the accessible list and explicitly say no location is available. Verifying a signature or inventing a field value is outside this tool.

Two panes on desktop; list first and optional preview on mobile. “แก้ข้อมูลและตรวจใหม่” starts a fresh review; replacing a file returns to S16. Old findings and highlights become stale together. Include loading, unsupported rule, failed recheck and no reviewed findings, without a green approval stamp. Support zoom and rotation without detached highlights. Each highlighted point has an equivalent text description.
```

## S18 · Operator setup and health

Existing scaffold · operator.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S18 — Operator setup and health. Reproduce the actual setup surface. Use the BMA-Ready wordmark, a single compact card and “ตรวจสอบสถานะ” bound to GET /api/health. Show idle “ยังไม่ได้ตรวจสอบ”, loading “กำลังตรวจสอบ…”, success “พื้นที่ทำงานพร้อมใช้งาน” and the existing retry message only when the response supports it. Distinguish service health from a working assessment. The database and storage readiness probes are operator diagnostics, if separately surfaced.

Center the card at a maximum width of 26 rem; keep the icon and heading on one row and status text below the button. Retain the same layout on narrow screens. Use a polite live region and disable only while this probe runs. Offer no credentials or connection strings. Stage acceptance is a separate S02→S05 journey; a green health response does not complete it.
```

## S19 · Browse services and official guides

Optional · catalog navigation.

```text
Create an editable BMA-Ready Open Design frame with desktop (1440×900) and mobile (360×800) variants. Use Kanit 400/600 for Thai U+0E00–0E7F and Inter for English and ASCII digits, including mixed text. Use the supplied BMA-Ready mark, cream #FAF6E9, ink #1F2A22 and green #1F6B3F. Keep visible keyboard focus, 44 px actions and space for Thai marks at 200% zoom. Use labelled data slots for runtime results.

S19 — Browse services and official guides. Provide a compact directory of reviewed services. Distinguish supported assessment, official-reference-only and unavailable services. Filter by service or pilot scope. Use published titles, source and checked date; when the catalogue is empty show “ไม่พบบริการที่ตรงกับตัวกรอง” and “ล้างตัวกรอง”. Do not invent service coverage to fill the layout.

Desktop uses a small filter column and a semantic result list; mobile collapses the filter panel without losing its selected state. Supported business entries can go to S02, the enabled citizen track to S14, and reference-only entries to S07/S10. Announce the changed result count and support keyboard clearing. Test a narrow Thai service name wrapping to three lines without hiding its status or link.
```
