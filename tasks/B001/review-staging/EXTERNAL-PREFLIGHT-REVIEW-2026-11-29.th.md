# B001 — External preflight review and research delta

[English](EXTERNAL-PREFLIGHT-REVIEW-2026-11-29.md)

วันที่ตรวจ: 29 พฤศจิกายน 2569 (กรุงเทพฯ)\
ฐานที่ตรวจผ่าน GitHub connector: [22bb68b90043599af8991db77f5965c09d55ce62](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/commit/22bb68b90043599af8991db77f5965c09d55ce62)

**สถานะ: EXTERNAL REVIEW / PENDING HUMAN AND KIRO REVIEW / NOT FOR SUBMISSION.** เอกสารนี้สร้างด้วย ChatGPT/Web research ตามคำขอเพื่อประกอบการตรวจของมนุษย์ ไม่ได้สร้างด้วย Kiro; `production_import_allowed: false`. ไม่ใช่ approved knowledge, public contract, implementation, ผลทดสอบผลิตภัณฑ์ หรือ Kiro activity evidence. เก็บเป็น research snapshot ใน repo เตรียมงาน ข้อค้นพบที่ทีมจะใช้ในผลงานแข่งขันต้องตรวจในสภาพแวดล้อม Kiro ของทีมและเทียบกับกติกาวันงานก่อน ไม่เปลี่ยนขอบเขตงานเดิม [AGENTS.th.md](../../../AGENTS.th.md), [MOB-CHECKLIST.md](../../../MOB-CHECKLIST.md), [B001 backlog](../README.th.md).

**บันทึกทีม 30 พ.ย.** เลือก headless Kiro CLI เป็น runtime ฝั่ง backend โดย U004 ดูแล adapter รุ่นที่ตรวจบนเครื่องเตรียมงานคือ 3.7.1 ส่วนตัวเลขเวอร์ชันและสถานะ PR ในบันทึกด้านล่างเป็น snapshot ของการวิจัยเดิม ยังรอ smoke test ด้วย credential ของงาน

## 1. Delta ที่สังเกตได้จาก GitHub

- main เปลี่ยนจาก b9c9a88 เป็น 22bb68b. Tree recursive ที่ตรวจไม่ถูก truncate.
- มี `.env.example` และ `.gitignore` แล้ว; ไม่สร้างซ้ำ. ตรวจเฉพาะชื่อตัวแปรตัวอย่าง: DATABASE_URL, DATABASE_URL_UNPOOLED, AWS_ENDPOINT_URL_S3, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY. ยังไม่มี KIRO_API_KEY ในตัวอย่าง. ไม่อ่าน .env.local หรือ credentials. .gitignore ยกเว้น .env.example และกัน .env/.env.* กับ .neon อยู่แล้ว. การไม่พบ .neon ใน Git เป็นพฤติกรรมที่สอดคล้องกับ ignore; ไม่ใช่เหตุให้ commit metadata/secret. README ต้องบอกวิธีเชื่อม Neon บนเครื่องใหม่ถ้าจำเป็น.
- คำนวณ SHA-256 จาก base64 ของ GitHub file response หลัง decode เป็นไบต์จริงของ `contracts/candidates/public-v2-rc1.md` (11,022 bytes): `20b60101fdc87120af0fe8dab0bdb8936b5075b0de65b7b049d432265ef40308`. ตรงกับค่าที่บันทึกใน MOB-CHECKLIST. **Integrity verified; approval still pending.** ไม่พบ `contracts/public.md`; ไม่พบ v1 matching bytes ในการตรวจนี้. v1 expected digest ตาม MOB คือ `94ab727cdc9526afc1746cd795d99f2b4e188eeeda0bbc65fe677ff7fd7a85f1`. ไม่แต่งประวัติการอนุมัติ.
- มีสไลด์ PDF, PPTX, HTML และ UI audit; ยังไม่ได้เปิด binary exports เพื่อนับหน้า/สไลด์หรือดูผลจริง. ไม่พบวิดีโอสำรองใน tree ที่ตรวจ.
- มี [Draft PR 1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/pull/1) สำหรับ knowledge-vault research เดิม (16 sources, 18 claims, 7 blockers, 10 proposed checks ตามคำอธิบาย PR); ยังไม่ merge. อ่าน ledger และรายงานใน diff แล้ว. ไม่สร้าง ledger ซ้ำ ไม่แก้ไฟล์ใน [PR 1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/pull/1). การตรวจรอบนี้เป็น delta อิสระ.
- packages/contracts, packages/engine, packages/knowledge มี manifest แต่ยังไม่มี implementation ที่เห็นจาก tree; API และ UI มี scaffold; test suite ที่เห็นเป็น health/workspace. ไม่มีหลักฐาน assess E2E หรือ runtime Kiro จากการตรวจนี้.
- ไม่ได้รัน app, Kiro, unit tests, builds, migrations, network/HDMI หรือ user research.

## 2. Regulatory evidence delta — สำหรับ U003 ตรวจใน Kiro ก่อนรับเข้า

ขอบเขตที่ทีมเสนอเดิม: ร้านอาหาร/กาแฟประจำที่รายใหม่ ราชเทวี บุคคลธรรมดาสัญชาติไทยยื่นเอง พื้นที่มากกว่า 0 ถึง 300 ตร.ม.; 300 เป็นเพดานต้นแบบ ไม่ใช่เพดานกฎหมาย. กฎพื้นที่ 200 inclusive ยังได้รับการสนับสนุนจาก [S1/S2] ด้านล่าง; GOV.BKK direct fetch ไม่สำเร็จในรอบนี้ แต่ indexed official text มีเงื่อนไขทั้งสองเส้นทาง. หากขนาดพื้นที่ไม่ชัด ให้ถาม/ส่งต่อ ไม่คาดเดา. ห้ามปัดก่อน routing.

| ประเด็น | หลักฐานและตำแหน่ง | สิ่งที่ยังต้องปิด |
|---|---|---|
| รุ่นแบบแจ้ง | S3, PDF หน้า 1–3 (นับจาก 1) ตรวจภาพ screenshot สำเร็จ: ประกาศราชกิจจานุเบกษา 30 มี.ค. 2569, มีผล 31 มี.ค.; ข้อ 3 แทนข้อ 40; ภาคผนวกใช้ รสอ.1 | ยืนยันวิธีใช้จริงใน OSS/เขต. อย่าแสดง สอ.1 เดิมเป็นแบบปัจจุบัน |
| รุ่นใบอนุญาต | S3 ข้อ 40 แยกใบอนุญาตให้ใช้แบบที่ผู้ว่าฯ ประกาศกำหนด; S2 เอกสารรายการ 4 อ้าง สอ.2; S5 ระบุ สอ.1 ในขั้นรับคำขอและเอกสารลำดับ 3 | หาแบบตามประกาศผู้ว่าฯ ฉบับปัจจุบัน; ยังไม่ยืนยันเลขแบบ |
| หลักฐานอาคาร | S2 รายการ 10 ระบุเอกสารนี้เมื่อเกิน 300 ตร.ม.; S5 รายการ 7 ไม่ระบุเพดานเช่นนั้น; S4 รายการ 7 เช่นกัน | คู่มือเขตอ้างกฎหมายรุ่นเก่าบางฉบับ; ห้ามสรุปจากการไม่ปรากฏในแบบแจ้งว่าไม่ต้องปฏิบัติตามกฎหมายอาคาร |
| เอกสารและเงื่อนไข | S3 หน้า 3 แยกหลักฐานแสดงฉบับจริงและสำเนาที่แนบ; S4/S5 ให้รายละเอียดสิทธิใช้สถานที่, แผนที่, การอบรม, เอกสารสุขภาพ, แผนผัง | แยก applicable / evidence mode / conditional / conflict. ไม่มีการเก็บเลขบัตรหรือใบรับรองแพทย์จริงใน demo; ใช้การระบุว่ามีเอกสารเท่านั้น |
| ค่าธรรมเนียม | S5 หัวข้อค่าธรรมเนียมใช้ 2,000 บาทสำหรับพื้นที่ไม่เกิน 300; S2 ระบุ 2,800 บาท. S4 ก็อ้างอัตราเดิม | คง out of scope; ตรวจข้อบัญญัติค่าธรรมเนียมและฉบับแก้ไขก่อนเพิ่ม calculator; ไม่เสนอราคาในต้นแบบ |
| ความครบเอกสาร | S3 ข้อ 4 แก้ข้อ 43 วรรคสามเกี่ยวกับบันทึกข้อบกพร่อง/หลักฐานเพิ่มและกำหนดเวลา; S4/S5 หมายเหตุการเริ่มนับเวลาหลังตรวจเอกสารครบ | เป็นหลักฐานว่ามีขั้นแก้ไขเอกสารในกระบวนการ ไม่ใช่สถิติว่ากี่คนเอกสารไม่ครบ |
| แนวทาง ก.ย. 2569 | S6 search index พบหัวข้อการพิจารณาอนุญาต 24 ก.ย. และวิธีคิดขนาดพื้นที่ 9 ก.ย.; direct opened list รุ่น cache ไม่แสดงสองหัวข้อนี้ | ยังไม่ได้อ่านฉบับเต็ม; U003 ขอเอกสารจริงและบันทึกวิธีคิดพื้นที่ก่อนรองรับเคสหลายชั้น/พื้นที่รวม |
| ช่องทางยื่น | S1/S2 ระบุฝ่ายสิ่งแวดล้อมและสุขาภิบาล ณ เขตที่ร้านตั้งหรือ BMA OSS; S4/S5 คู่มือเขตระบุ 02-354-4214 | ตรวจเบอร์/ลิงก์ปัจจุบันจากเขต ไม่อ้างว่าได้โทรยืนยัน |

S4/S5 PDF อ่าน text extraction ได้ แต่ screenshot cache miss ในรอบนี้ จึงต้องเปิดเอกสารจริงอีกครั้งก่อนนำไปใช้. ไม่เลือกว่าคู่มือใดชนะจาก URL หรือปีเพียงอย่างเดียว. คง partial / needs_information; ถามเขตเฉพาะข้อที่ขัดแย้งและแสดง handoff ทางการ. ไม่ import ตารางนี้เป็น runtime. U003 ควรบันทึก source ID, title, publisher, URL, locator, publication/effective/retrieved date (null หากไม่ทราบ), reviewer, scope, applicability, evidence mode, coverage และ conflict disposition ของแต่ละ claim ตาม contract ที่อนุมัติแล้ว.

## 3. Evidence สำหรับ problem fit / business — ไม่ใช่ TAM ที่ยืนยัน

| ตัวเลขที่แหล่งทางการรายงาน | ช่วง/ประชากร | ใช้ได้แค่ไหน |
|---|---|---|
| 97,387 คำขอ; 83,701 อยู่ในกรอบเวลา (85.95%) | S7, 1 ต.ค. 2568–30 ก.ย. 2569; รายงาน 1 ต.ค. 2569; KR 7373 | ภาระงานของบริการรวม กทม. ไม่ใช่จำนวนผู้เปิดร้านหรือเอกสารไม่ครบ และ 13,686 ส่วนต่างไม่พิสูจน์สาเหตุ |
| 114 สถานที่ที่สำรวจ: 32 ร้านอาหารมีใบอนุญาต, 81 ร้านมีหนังสือรับรองการแจ้ง, 1 ตลาดมีใบอนุญาต | S8, 30 ก.ย. 2569; สำรวจเพื่อมาตรการควบคุมหนูในราชเทวี | ตัวอย่างบริบทเขตนำร่อง; 113 ร้านอาหารในสำรวจ ไม่ใช่สำมะโนร้านทั้งหมดหรือจำนวนรายใหม่ |
| 3,343 นิติบุคคลธุรกิจภัตตาคาร/ร้านอาหารจัดตั้งใหม่ (+543, +19.39% YoY) | S9, ม.ค.–ก.ย. 2569 ทั่วประเทศ ตาม DBD | สัญญาณกิจกรรมธุรกิจรายใหม่ ไม่ใช่รายใหม่เฉพาะกรุงเทพฯ; ไม่รวม/แทนบุคคลธรรมดาทั้งหมด |
| 25,731 นิติบุคคลจัดตั้งใหม่กรุงเทพฯ ในปี 2568 | S10, ภาคผนวก 3 (ข้อมูลจาก indexed PDF table; ยังไม่ได้ใช้เป็น claim ที่ตรวจภาพแล้ว) | cross-sector context เท่านั้น; ต้องเปิดตารางจริงก่อนใช้; ไม่คูณสัดส่วนร้านอาหารจากแหล่งคนละประชากร |

หลักฐาน NSO/OSMEP และข้อบัญญัติฉบับใหม่มีใน [PR 1](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/pull/1) แล้ว. ไม่ซ้ำชุดเดิม. สิ่งที่ยังหาไม่ได้ในรอบนี้: จำนวน EH0206/EH0207 รายใหม่รายปีแยกเขต/ประเภทผู้ยื่น, สัดส่วนยื่นผิด/เอกสารไม่ครบ, จำนวนครั้งที่ต้องกลับมา, เวลาและค่าใช้จ่ายก่อนยื่น. ให้ขอข้อมูลรวมไม่ระบุตัวบุคคลจากสำนักงานเขต/เจ้าของ BMA OSS (ระบุปีงบ, first applications แยก renewal/amendment, channel, numerator/denominator). DBD CSV รายจังหวัด S11 ใช้ตรวจบริบทนิติบุคคลเท่านั้น. ไม่อ้าง adoption, cost savings หรือ partnership ที่ยังไม่วัด.

**การวัดผลนำร่องที่เสนอ (ยังไม่ได้ทดลอง):** เปรียบเทียบงานเดียวกันด้วยคู่มือ GOV.BKK/BMA OSS กับ flow ของ BMA-Ready; ใช้เคสสมมติในขอบเขตเดียวกัน, ตรวจ route และรายการที่อ้างได้โดยผู้ทบทวน. วัด (ก) สัดส่วนเลือก route ถูก (ข) เวลาจนระบุ route และเอกสารที่ยังขาด (ค) จำนวนข้อผิดพลาด/การย้อนกลับ (ง) จำนวนคำถามที่จำเป็นและความเข้าใจข้อจำกัด. บันทึก n, protocol, denominator, median, range, failures; ให้คนจริงทดสอบ/ยินยอมก่อนอ้าง impact. เป้าหมาย pilot ไม่ใช่ผลลัพธ์ที่สังเกตแล้ว. หากไม่มีผู้ใช้จริง ให้รายงานผล acceptance บนเครื่องเดโมเท่านั้น ไม่เรียก customer validation.

**Operating model ที่เสนอ:** ผู้ใช้คือเจ้าของร้านรายใหม่; ผู้ดำเนินการที่เป็นไปได้คือทีมบริการประชาชน/ผู้ดูแลความรู้ของเขต (ยังไม่มีข้อตกลง); BMA-Ready อยู่ก่อนการยื่น ไม่แทนการพิจารณา. ต้นทุน = ค่าประมวลผล Kiro/credits ที่ใช้จริงต่อ assessment + hosting + data/storage ที่ใช้จริง + เวลาคนทบทวนกฎ. บันทึกจำนวน live requests, calls/request, elapsed, เครดิตก่อน/หลังและ failure ในสภาพทดลอง; หากไม่ทราบราคา/entitlement ให้ TBD. ไม่ใส่จำนวนเงินบาทที่สมมติเป็นข้อเท็จจริง.

## 4. Gap register — ใช้ backlog B001 เดิม ไม่เปิด ticket ซ้ำ

| Owner / issue | งานค้างที่ตรวจพบ | Gate / หลักฐานที่ต้องมี |
|---|---|---|
| MOB-01 | repo ส่งจริง, scope, กติกา, presenter/submitter ยังไม่บันทึก | ผู้จัดยืนยัน; repo ใหม่/first commit หลังเวลาที่อนุญาตตาม README |
| MOB-02 | candidate hash ตรงแล้ว แต่ formal adoption, public.md, shared types และ approved fixtures ยังขาด | record approver, version, timestamp, exact digest; ตรึง schema ก่อน parallel build |
| MOB-02 | plan.yaml repository placeholder/contract public-v1; policy allowed_paths v2; four units draft | reconcile actual submission repo, paths, digest, intent/tickets; keep autonomy disabled; manual 16 issues เป็น backlog; ไม่เพิ่ม quota หรือเปิด automation เพื่อแก้ drift |
| MOB/U001 | packages/ui/tests/fixtures/assess-http.json ไม่พบ | fixture ผ่าน approved contract และแสดง clarification/success/error; label fixture |
| MOB/U002 | packages/engine/tests/fixtures/rules.json ไม่พบ | fixture covers boundary, missing area, unsupported, evidence |
| MOB/U003 | packages/knowledge/tests/fixtures/assessment.json ไม่พบ | fixture covers partial, source conflict, applicability |
| MOB/U004 | packages/api/tests/fixtures/collaborators.ts ไม่พบ | fixture covers success, invalid response, timeout; ไม่มี live claim |
| U001-01/02/03 | WorkspaceStatus เท่านั้น; ยังขาด Thai input, follow-up, editable declarations, source links, retry, stale response protection | mobile/keyboard flow; input preserved; partial/conflict safe display |
| U002-01/02 | engine manifest เท่านั้น | Kiro extracts explicit facts/asks material unknowns; grounded generation constrained to retrieved rules; validate output, never let model decide mode |
| U003-01/02 | Markdown partial; registry executable ยังไม่พบ | versioned rules and provenance reviewed by humans; exact decimal boundary and scope; conflict cannot become ready |
| U004-01/02 | health endpoints, no POST /api/assess | live Kiro behind backend, timeout/cancellation, request+response validation; safe 400/503/504 per approved baseline |
| U004-03 | no observed clean-start live E2E; current test paths health/workspace only | changed input, clarification, provider failure/retry; capture real evidence |
| DEMO-01 | files exist; slide count/time and actual product screenshot not verified | exported PDF/PPTX <=8 slides (ตามข้อกำหนดทีม, ยืนยันกับผู้จัด); replace concept only after observed run |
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
| S3 | [Gazette BMA ordinance (No. 2) 2569](https://foodsanitation.bangkok.go.th/assets/uploads/document/document/20260410_27078.pdf) | vol 143 special 85 ง, printed p74, 30 Mar 2026; PDF pp1–3 visually verified; effective next day |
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
