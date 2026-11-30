# ข้อเสนอสำหรับ MOB: AI Document Review & Correction Assistant

[English](document-review-proposal.md)

สถานะ: ข้อเสนอจากการสนทนาก่อนแข่งขัน ไม่ใช่ Kiro-authored spec, implementation หรือหลักฐานการทดสอบ ห้ามนำไปนับเป็นผลงานแข่งขันโดยตรง ให้ทีมทบทวนและจัดทำ spec ใหม่ใน Kiro ตามกติกา ก่อนอนุมัติหรือพัฒนา

## Outcome
ผู้ประกอบการร้านอาหาร/กาแฟในกรุงเทพฯ ตรวจเอกสารก่อนยื่น เห็นช่องที่ขาดหรือไม่สอดคล้องกับหลักฐาน พร้อมคำแนะนำภาษาไทยและแหล่งอ้างอิง และแก้ไขแล้วตรวจซ้ำได้ ไม่รับรองการอนุมัติราชการ

## Scope proposal
PRD §5.1 ระบุ OCR และ document upload นอก scope ปัจจุบัน จึงเสนอเป็น P1 stretch หลัง P0 ผ่าน live Kiro E2E เท่านั้น หรือ roadmap หาก MOB ไม่อนุมัติ ห้ามเปลี่ยน frozen contract หรือ unit ownership โดยพลการ เริ่มแบบฟอร์มเดียวที่ U003 ยืนยันเลขแบบฟอร์ม เวอร์ชัน แหล่งทางการ และตำแหน่งช่องได้จริง; MOB checklist ยังระบุเลขแบบฟอร์ม new-license ที่ไม่ยุติ ห้ามเดา หากยังยืนยันรุ่นแบบฟอร์มไม่ได้ ให้ทดสอบตัวแสดงตำแหน่งด้วยอินพุตสมมติที่ติดป้ายเฉพาะการทดสอบ และเลื่อนการสาธิตการตรวจเอกสารราชการจนตรวจแหล่งที่มาได้

## Proposed orchestration
1. Upload PDF text-layer/AcroForm or controlled sample; extract text and field geometry with non-AI parser (evaluate PDF.js). MVP excludes arbitrary scans and handwriting. OCR only if event policy expressly permits the chosen tool; no external AI OCR.
2. Kiro classify document and extract contextual facts from bounded structured fields. Unknown template/area -> clarify or unsupported.
3. Retrieve approved version-specific rules from Knowledge Vault. The existing EH0207/EH0206 area boundary is evaluated by deterministic engine with reviewed applicability.
4. Kiro analyze missing/conflicting fields and produce Thai correction suggestions grounded in retrieved rules; don't invent values.
5. Validate schema, field IDs, rule/source IDs, coverage and revision. Reject unknown findings; surface uncertainty. Never infer signature authenticity.
6. Resolve field IDs to trusted page geometry and draw SVG overlay (not AI-generated coordinates). Click finding to focus field; accessible list and text labels accompany colors.
7. User corrects fields or replaces file and reruns; invalidate stale results and late responses. Preserve original document; no automatic submission.

Illustrative proposed finding (not a public contract):
```json
{"field_id":"business_area","issue":"missing_value","severity":"needs_review","suggestion":"กรอกพื้นที่จริงเป็นตารางเมตร","source_id":"REPLACE_WITH_REVIEWED_RULE_SOURCE"}
```
Geometry belongs to parser/template map, not inference; page index convention and normalized bounds must be agreed by MOB. Unknown coordinates yield list-only finding; never draw a guessed box. Test zoom, rotation and page alignment. Use selectable findings and a clear legend.

## Intelligent Model Router
The local Kiro skill symlink resolves to a readable SKILL.md. Runtime discovery is still pending. Already listed in skills-lock.json at upstream commit 7d9bd925cec013c17f5bda05305341de0db15d5f; .kiro/skills/intelligent-model-router appears as a symlink in GitHub listing, but direct SKILL.md fetch returned 404. Verify local resolution and Kiro discovery rather than reinstall blindly.
- Upstream: https://github.com/whale-devx/intelligent-model-router-skills
- Skill: https://github.com/whale-devx/intelligent-model-router-skills/blob/main/skills/intelligent-model-router/SKILL.md
- License: https://github.com/whale-devx/intelligent-model-router-skills/blob/main/LICENSE (Apache-2.0; preserve license/notices and mark modifications if vendoring; no vendoring in this proposal).
- Upstream README describes alpha offline recommendation; no native execution adapter or automatic account discovery. Do not conflate selection with inference.
- Use only advisory selection among verified event-permitted Kiro models, using task-specific Thai extraction/grounding evaluations and measured latency if available. No private document or credentials sent to router/leaderboards. If evidence insufficient, abstain and retain the authorized Kiro default subject to team approval; no non-Kiro fallback, local model servers or external model APIs.
- U004 owns the headless Kiro CLI adapter and timeout. U003 validates rule and source references before rendering. A routing plan is not a live trace. Do not add per-request routing latency if one approved model suffices.

## Suggested unit responsibilities (pending MOB)
| Unit | Proposed work |
|---|---|
| U001 | PDF preview, accessible annotations, correction/recheck UX |
| U002 | classify/analyze/generate with Kiro and bounded structured output |
| U003 | reviewed template version, fields and rule/source mapping |
| U004 | extraction/integration, timeout, schema checks, privacy and trace |

MOB approves dependencies, fixtures, write paths and contract version first. Reuse current bma-service-router, bma-readiness, bma-source-verification, bma-contract-validation, bma-kiro-integration and bma-prompt-evaluation. Candidate new domain skill bma-document-review only after approval; trigger on a supported form, accept reviewed template/fields/rules only, return validated findings or explicit unknowns.

## Acceptance and demo
- [ ] Core P0 passes before stretch work; actual Kiro inference observed.
- [ ] One versioned template and synthetic fixture; blank area highlights correct field with grounded suggestion.
- [ ] Correct area and rerun: stale finding disappears; 200 vs 200.01 m² changes the relevant route when in scope.
- [ ] Unsupported template, missing evidence, ambiguous data or unavailable geometry gives safe clarification/list-only outcome.
- [ ] Kiro timeout/malformed response/unknown rule ID fails safely; input retained, retry available.
- [ ] Trace shows actual stage status, duration, sanitized IDs and execution mode (live vs replay), not prompts or document content.
- [ ] No raw document or personal identifiers in logs, GitHub, telemetry or pitch; demo uses synthetic data. Limit file size/page count, reject unsupported files, avoid persistent retention and explain processing before upload.
- [ ] Judge changes input and sees real updated result; no claims of legal verification, approval, measured time savings or accuracy without evidence.

## Timebox
After P0 acceptance, propose a maximum 30-minute spike for known-template extraction and one overlay. If it fails, stop and preserve P0. A full upload/OCR pipeline is future work, not required for the four-hour submission.

## Kiro handoff
In authorized Kiro environment, review START-HERE, PRD, MOB-CHECKLIST, candidate contract, current source vault and local skill discovery. Ask MOB whether to approve P1. If approved, author Kiro spec and acceptance cases, record exact template provenance, verify one genuine Kiro response on a synthetic example, then implement only assigned paths. Do not copy this discussion as competition-authored AI work. Preparation repo is not the event submission repository; follow event-day fresh-history rules.
