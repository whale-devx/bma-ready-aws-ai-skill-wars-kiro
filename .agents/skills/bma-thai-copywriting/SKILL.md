---
name: bma-thai-copywriting
description: "Write and review plain Thai resident-facing labels, prompts, errors, checklist explanations, source notices and accessibility text for BMA-Ready."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "81"
  owner: "U001"
  status: "reference-draft"
---

# bma-thai-copywriting

## Trigger

Write and review plain Thai resident-facing labels, prompts, errors, checklist explanations, source notices and accessibility text for BMA-Ready.

## Goal

Make the next action understandable while preserving the legal meaning and uncertainty.

## Allowed evidence

Approved glossary, PRD, frozen status enum, verified rule text and source IDs. UX references guide style only, not Thai law.

## Inputs

UI state, user intent, approved rule/source, available action and character constraints.

## Workflow

1. Identify what the user needs to know and do now. Use polite everyday Thai, short clauses and an explicit action.
2. Keep legally material actors distinct: เจ้าบ้าน, เจ้าของบ้าน, ผู้ย้าย, ผู้รับมอบหมาย. Do not treat these as synonyms. Explain formal terms only where necessary.
3. Use status copy consistent with the result: พร้อมตามข้อมูลที่ตรวจสอบ, ยังมีสิ่งที่ต้องเตรียม, ข้อมูลไม่เพียงพอ, ยังไม่รองรับบริการนี้. Never say ผ่านการอนุมัติ or รับรองผล.
4. Phrase questions neutrally, e.g. “คุณเป็นเจ้าบ้านหรือผู้ได้รับมอบหมายให้แจ้งย้ายหรือไม่?” only when the approved rule makes the distinction material. Avoid asking for identity numbers, addresses or scans.
5. Write specific errors with next action. Example: “ตรวจสอบไม่สำเร็จ กรุณาลองใหม่ ข้อมูลที่กรอกไว้ยังอยู่” only if input actually remains.
6. Review each statement against its evidence, label sample/replay modes and dates, and test with Thai readers if available.

## Outputs

Thai copy table by UI state with meaning/source reference, optional English labels and QA findings.

## Failure handling

If a legal term or obligation is ambiguous, retain the official term, mark uncertainty and refer to U003; never simplify into a different requirement.

## Acceptance checks

- [ ] No promise of official acceptance.
- [ ] Unknown answer is not translated as missing documents.
- [ ] Thai errors explain what to do, not just “Error 503”.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [DGA government website standards / implementation resources](https://standard.dga.or.th/sd-g1-tools/)
- [GOV.UK Design System question pages](https://design-system.service.gov.uk/patterns/question-pages/)
- [GOV.UK Design System check answers](https://design-system.service.gov.uk/patterns/check-answers/)
- [BMA service RM03: same-registry move](https://gov.bangkok.go.th/ServiceDetail?id=59abc65d-98f3-4ed8-9b84-ecec2bd70e4f)
- [BORA civil registration manual](https://www.bora.dopa.go.th/callcenter1548/guidebook)
