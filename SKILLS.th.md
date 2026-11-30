# เลือก skill ตามงานใน BMA-Ready

[English](SKILLS.md)

เมื่อผู้ใช้ยืนยันพรอมต์จาก [Prompter](.kiro/skills/prompter/SKILL.md) แล้ว ให้เรียก [/skill-routing](.kiro/skills/skill-routing/SKILL.md) พร้อมพรอมต์ที่ยืนยันแล้ว หรือเริ่มจาก Unit ในตารางด้านล่าง ทั้งสี่ Unit ใช้ router นี้เมื่อเริ่มงานและเมื่อเปลี่ยนสิ่งที่จะส่งมอบ ดู [รายชื่อทุกแหล่ง รวม Open Design](.agents/skills/skill-routing/references/catalog.th.md) และ [ทะเบียนเครื่องมือจากแชต Install Open Design](.agents/skills/skill-routing/references/tools.th.md)

เริ่มจาก **สิ่งที่ต้องส่งมอบ** ถ้ารับผิดชอบงานทั้งชิ้น ให้เรียก delivery skill ของ Unit ใน Kiro แล้วบอกผลลัพธ์ที่อยากเห็น ถ้าโจทย์เจาะจง เช่น แก้ข้อความปุ่มภาษาไทย ก็เลือก skill เฉพาะทางได้ทันที

| สิ่งที่ต้องการทำ | เริ่มที่ | ค่อยใช้เพิ่มเมื่อ… |
| --- | --- | --- |
| ทำให้คนกรอกแบบฟอร์มและแก้คำตอบได้บนมือถือ | [agent-unit-001](.kiro/skills/agent-unit-001/SKILL.md) | ออกแบบลำดับหน้าด้วย `bma-civic-ux` · ปรับข้อความด้วย `bma-thai-copywriting` · ตรวจการใช้คีย์บอร์ดด้วย `accessibility-engineering` |
| ให้ระบบถามต่อเมื่อข้อมูลยังไม่พอประเมิน | [agent-unit-002](.kiro/skills/agent-unit-002/SKILL.md) | เลือกบริการด้วย `bma-service-router` · ตัดสินสถานะด้วย `bma-readiness` · ตรวจผลกับเคสตัวอย่างด้วย `bma-prompt-evaluation` |
| หาว่าคู่มือทางการรองรับเงื่อนไขใดของร้านกาแฟ | [agent-unit-003](.kiro/skills/agent-unit-003/SKILL.md) | ตรวจแหล่งด้วย `bma-source-verification` · แยกเงื่อนไขด้วย `bma-rule-extraction` · ตรวจความครบถ้วนด้วย `bma-data-quality` |
| เชื่อม API ให้เว็บได้รับผลประเมินจาก Kiro | [agent-unit-004](.kiro/skills/agent-unit-004/SKILL.md) | ตรวจรูปแบบข้อมูลด้วย `bma-contract-validation` · จัดการ timeout ด้วย `bma-kiro-integration` · ตรวจหลักฐานก่อนเดโมด้วย `bma-demo-readiness` |

**ตัวอย่างที่ใช้ได้ตอนนี้** พิมพ์ใน Kiro ว่า `/agent-unit-003 ตรวจว่าหลักฐานสำหรับกรณีร้านกาแฟครบไหม ระบุแหล่งที่ยังขาดและ skill ที่เลือกใช้` ถ้างานติดเรื่อง contract, fixture หรือเจ้าของไฟล์ ให้เปิด [MOB checklist](MOB-CHECKLIST.md) แล้วใช้ `mbu-flow` ช่วยตัดสินขอบเขต

## เมื่อหลาย skill ดูเหมือนใช้ได้

| เจอเหตุการณ์นี้ | วิธีเลือก |
| --- | --- |
| ยังไม่รู้ว่าต้องใช้ Unit ไหน | บอกผลลัพธ์ปลายทาง เช่น หน้าจอ คำตัดสิน หลักฐาน หรือ API ถ้างานคร่อมหลาย Unit และต้องตกลงข้อต่อ ให้เริ่มที่ `mbu-flow` |
| กำลังเลือก “บริการ” หรือ “โมเดล” | กรณีของประชาชนใช้ `bma-service-router` ส่วนการเลือกโมเดลใช้ `intelligent-model-router` เฉพาะเมื่อมีตัวเลือกที่ได้รับอนุญาตใน Kiro |
| พบว่าผลประเมินผิด | ถ้าแหล่งข้อมูลหรือกฎผิด ให้ U003 ตรวจหลักฐาน ถ้าให้กฎที่ถูกต้องแล้ว engine ยังตอบผิด ให้ U002 ทำเคสทดสอบ ถ้า API ส่งค่าถูกแต่จอแสดงค่ารอบเก่า ให้ U001 ทดสอบการแก้คำตอบติดกัน |
| กำลังทดสอบเว็บ | ใช้ `webapp-testing` ทดสอบ flow ที่รันอยู่ ใช้ `playwright-generate-test` เมื่อต้องการไฟล์เทสต์ที่รันซ้ำได้ หรือ `browser-testing-with-devtools` เมื่อต้องตรวจ DOM, network หรือ console |
| กำลังทำเดโม | ใช้ `pitch-deck` เมื่อต้องเรียงเรื่องให้กรรมการเข้าใจ ใช้ `frontend-slides` เมื่อต้องทำสไลด์เว็บ และใช้ `bma-demo-readiness` เมื่อต้องพิสูจน์ว่าเส้นทางเดโมรันได้จริง |
| กำลังทำ motion หรือ 3D | เปิดหมวดท้ายคู่มือเมื่อมีงานภาพที่ระบุชัด เช่น ผูกภาพกับการเลื่อนหน้า หรือแก้โมเดลโหลดช้า งานหลักของแบบฟอร์มและการประเมินเริ่มจาก Unit ตามตารางแรก |

## ดัชนีตามงาน

ณ วันที่ 30 พฤศจิกายน 2026 ตรวจพบไฟล์ `SKILL.md` ใน Kiro workspace ครบทั้ง 95 ชื่อใน [skills-lock.json](skills-lock.json) และ delivery skill อีก 4 ตัวในตารางด้านบน และ router 1 ตัว รวม 100 ชื่อ ดัชนีด้านล่างให้เหตุผลเลือกใช้ทีละตัว ชื่อที่แสดงมาจาก metadata ของ skill และลิงก์ไปยังโฟลเดอร์ที่ติดตั้งจริง ผลตรวจนี้ครอบคลุมไฟล์และลิงก์ ส่วนความพร้อมของเครื่องมือเสริมให้ตรวจตอนใช้ skill นั้น

งานฐานข้อมูลหรือ bucket ของ U004 ยังเรียก `neon-postgres` หรือ `neon-object-storage` ที่ติดตั้งระดับผู้ใช้ได้ ยอด 100 นับเฉพาะ workspace นี้

<details>
<summary>วางแผน แบ่งงาน และส่งมอบ (9 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ร่างพรอมต์จากคำขอใหม่ทุกครั้ง เพื่อให้ผู้ใช้ยืนยันก่อนเริ่มงาน | [prompter](.kiro/skills/prompter/SKILL.md) |
| ใช้ก่อนเริ่มสร้างหน้าเว็บ MVP หรือฟีเจอร์ใหญ่ เพื่อตรวจความเสี่ยงด้านความต้องการ การวางตำแหน่ง รายได้ ความไว้วางใจ และการนำไปใช้ | [before-you-build](.kiro/skills/before-you-build/SKILL.md) |
| ใช้เมื่อต้องการให้ซักถามแผนหรือดีไซน์อย่างเข้มข้นจนชัด พร้อมสร้าง ADR และอภิธานศัพท์ไปพร้อมกัน | [grill-with-docs](.kiro/skills/grill-with-docs/SKILL.md) |
| ใช้วางแผนส่งมอบซอฟต์แวร์จากไอเดีย PRD ฟีเจอร์ หรือบั๊ก เป็นยูนิตงานขนานแบบ contract-first พร้อมตั๋ว GitHub และแผนตรวจสอบ ไม่รองรับ Jira หรือดีพลอยอัตโนมัติ | [mbu-flow](.kiro/skills/mbu-flow/SKILL.md) |
| รับงานของ Unit แล้วต้องกำหนดไฟล์ที่แก้ได้ ใช้ fixture ทดสอบแยก และส่งผลให้ฝ่าย integration | [bma-unit-delivery](.kiro/skills/bma-unit-delivery/SKILL.md) |
| ใช้เมื่อแก้ไขหลายไฟล์หรืองานใหญ่เกินจะทำรอบเดียว ให้แบ่งเป็นชิ้นเล็กที่ตรวจสอบได้ทีละขั้น หรือปล่อยหลัง feature flag | [incremental-implementation](.kiro/skills/addy-incremental-implementation/SKILL.md) |
| ใช้สรุปบทสนทนาปัจจุบันเป็นเอกสารส่งต่อ เพื่อให้เอเจนต์หรือเพื่อนร่วมทีมคนถัดไปทำงานต่อได้ | [handoff](.kiro/skills/handoff/SKILL.md) |
| ใช้เตรียมและตรวจการสาธิตสด พิทช์ การส่งงาน และวิดีโอสำรองของ BMA-Ready โดยอิงหลักฐานจริงและเกณฑ์ของกรรมการ | [bma-demo-readiness](.kiro/skills/bma-demo-readiness/SKILL.md) |
| ใช้ก่อนขึ้นระบบจริง ต้องการเช็กลิสต์ก่อนเปิดตัว ตั้งการเฝ้าระวัง วางแผนทยอยปล่อย และแผนย้อนกลับ | [shipping-and-launch](.kiro/skills/addy-shipping-and-launch/SKILL.md) |

</details>

<details>
<summary>ทำหน้าจอและตรวจ UX · U001 (9 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้ออกแบบ พัฒนา และรีวิวหน้าจอบริการประชาชนภาษาไทย ฟอร์มตอบสนองทุกขนาด สถานะขอข้อมูลเพิ่ม และเช็กลิสต์ที่เข้าถึงได้ | [bma-civic-ux](.kiro/skills/bma-civic-ux/SKILL.md) |
| ใช้เขียนและตรวจข้อความภาษาไทยที่ประชาชนอ่านง่าย เช่น ป้ายกำกับ ข้อความผิดพลาด คำอธิบายเช็กลิสต์ แจ้งแหล่งที่มา และข้อความเข้าถึงได้ | [bma-thai-copywriting](.kiro/skills/bma-thai-copywriting/SKILL.md) |
| ใช้สร้างหรือแก้ UI ระดับใช้งานจริงที่เข้าถึงได้ ตอบสนองทุกขนาด จัดการ state และคอมโพเนนต์ ให้ดูไม่เหมือนงาน AI ทั่วไป | [frontend-ui-engineering](.kiro/skills/addy-frontend-ui-engineering/SKILL.md) |
| ใช้ตรวจหน้าหรือคอมโพเนนต์ที่มีอยู่ตาม WCAG 2.2 AA ด้วย axe-core หรือ pa11y แล้วแก้ปัญหา screen reader และคอนทราสต์ก่อนปล่อย | [accessibility-engineering](.kiro/skills/addy-accessibility-engineering/SKILL.md) |
| ใช้ออกแบบ วิจารณ์ ขัดเกลา หรือปรับปรุงหน้าตา frontend ทั้งลำดับชั้น เลย์เอาต์ ตัวอักษร สี การเคลื่อนไหว ข้อความ UX และจัดทำเอกสาร design system | [impeccable](.kiro/skills/impeccable/SKILL.md) |
| ใช้ค้นข้อมูลสไตล์ พาเลตต์ ฟอนต์ และแนวทาง UX ในเครื่อง เพื่อออกแบบหรือแก้ UI เว็บ มือถือ เดสก์ท็อป ตามสแต็กที่ใช้ | [ui-ux-pro-max](.kiro/skills/ui-ux-pro-max/SKILL.md) |
| ใช้รีวิวโค้ด UI ตามแนวทาง Web Interface Guidelines เมื่อขอให้ตรวจ UX การเข้าถึง หรือเทียบแนวปฏิบัติที่ดี | [web-design-guidelines](.kiro/skills/web-design-guidelines/SKILL.md) |
| ใช้สร้าง UI โหมดมืดแบบกระจกฝ้า การ์ดโปร่งแสง ขอบไล่สีและเรืองแสง โดยยังอ่านง่าย ต่างจาก skeuomorphic-ui ที่เป็นพื้นผิวนูนจมเหมือนของจริง | [glass-dark-ui](.kiro/skills/glass-dark-ui/SKILL.md) |
| ใช้สร้างพื้นผิว UI แบบวัตถุจริง นูน จม พลาสติกหรือโลหะ ด้วยเงาซ้อนชั้น ขอบสะท้อนแสง และลายละเอียด ต่างจาก glass-dark-ui ที่เน้นความโปร่งใส | [skeuomorphic-ui](.kiro/skills/skeuomorphic-ui/SKILL.md) |

</details>

<details>
<summary>ทำระบบประเมินและทดสอบพรอมป์ · U002 (7 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้จัดคำขอบริการภาครัฐภาษาไทยให้ตรงรหัสบริการและเขตพื้นที่ ถามชี้แจงเมื่อคลุมเครือหรือหลายบริการ และปฏิเสธคำขอที่ไม่รองรับ | [bma-service-router](.kiro/skills/bma-service-router/SKILL.md) |
| ใช้ประเมินความพร้อมของประชาชนต่อบริการที่รองรับจากหลักฐานที่ให้มา สกัดข้อเท็จจริง ถามเพิ่ม และสร้างเช็กลิสต์ที่ระมัดระวังพร้อมอธิบายสิ่งที่ขาด | [bma-readiness](.kiro/skills/bma-readiness/SKILL.md) |
| ใช้ประเมินพรอมต์ Kiro และผลลัพธ์ readiness ด้วยฟิกซ์เจอร์ การยืนยันแบบแน่นอน เคส regression กับ Kiro จริง และการตรวจการอ้างอิงแหล่งข้อมูล | [bma-prompt-evaluation](.kiro/skills/bma-prompt-evaluation/SKILL.md) |
| ใช้ปรับปรุงหรือออกแบบพรอมต์ เทมเพลต few-shot chain-of-thought และแก้ปัญหาพรอมต์สำหรับแอปที่ใช้ LLM ในงานจริง | [prompt-engineering-patterns](.kiro/skills/prompt-engineering-patterns/SKILL.md) |
| มีชุด Promptfoo ที่กำหนดไว้แล้วและต้องการรันเคสซ้ำ โดยใช้ fixture หรือเป้าหมาย Kiro ที่ทีมอนุญาต | [promptfoo-evals](.kiro/skills/promptfoo-evals/SKILL.md) |
| ขอคำแนะนำเมื่อมีโมเดลใน Kiro ที่ได้รับอนุญาตหลายตัวและต้องเลือกให้เหมาะกับงาน ผู้ใช้หรือทีมเป็นผู้เลือกใช้ผล | [intelligent-model-router](.kiro/skills/intelligent-model-router/SKILL.md) |
| ใช้ออกแบบสถาปัตยกรรมเอเจนต์ AI จากการค้นหาความต้องการ หรือตรวจหาข้อบกพร่องของเอเจนต์ที่มีอยู่ เฉพาะด้านสถาปัตยกรรม ไม่ลงมือเขียนโค้ด | [agent-architecture](.kiro/skills/agent-architecture/SKILL.md) |

</details>

<details>
<summary>ตรวจหลักฐานและสร้างกฎ · U003 (4 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้ค้นและตรวจข้อกำหนดบริการภาครัฐจากแหล่งทางการ พร้อมวันที่แหล่งข้อมูล ความขัดแย้ง และที่มา โดยบันทึกหลักฐานไม่สรุปข้อกฎหมาย | [bma-source-verification](.kiro/skills/bma-source-verification/SKILL.md) |
| ใช้แปลงคู่มือบริการทางการที่ผ่านการทบทวนแล้วเป็นกฎเงื่อนไขย่อย ระบุผู้กระทำ ขอบเขตการใช้ และที่มา สำหรับสารบบบริการ ไม่สรุปข้อกฎหมาย | [bma-rule-extraction](.kiro/skills/bma-rule-extraction/SKILL.md) |
| ใช้ตรวจคุณภาพข้อมูลบริการและกฎ ทั้งสคีมา รหัส ที่มา ขอบเขต ความขัดแย้ง ความครอบคลุม ค่าที่ขาด ความเป็นส่วนตัว และความพร้อมปล่อย | [bma-data-quality](.kiro/skills/bma-data-quality/SKILL.md) |
| ใช้ตรวจข้อเท็จจริงรายข้อกล่าวอ้าง เทียบหลายแหล่งอิสระ ให้ระดับความเชื่อมั่น และทำรายงานพร้อมอ้างอิง ต่างจาก bma-source-verification ที่เน้นข้อกำหนดบริการภาครัฐ | [fact-checker](.kiro/skills/fact-checker/SKILL.md) |

</details>

<details>
<summary>ทำ API เชื่อมระบบ และออกแบบสถาปัตยกรรม · U004 หรือ MOB (12 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้ตรวจสัญญา HTTP และโมดูลของ BMA-Ready ค่าแฮช SHA-256 ร่วม สคีมาการตอบกลับ การใช้กฎ และความเข้ากันของอินเทอร์เฟซข้ามยูนิต | [bma-contract-validation](.kiro/skills/bma-contract-validation/SKILL.md) |
| ใช้เชื่อม Kiro CLI ที่ล็อกอินแล้วฝั่งแบ็กเอนด์ เรียกแบบ headless จำกัดสิทธิ์ แปลงผล ตรวจสอบ และกู้คืนเมื่อล้มเหลวพร้อมแจ้งผู้ใช้ | [bma-kiro-integration](.kiro/skills/bma-kiro-integration/SKILL.md) |
| ใช้ออกแบบ API ขอบเขตโมดูล และสัญญาชนิดข้อมูลระหว่างฟรอนต์เอนด์กับแบ็กเอนด์ให้เสถียร ครอบคลุม REST และ GraphQL | [api-and-interface-design](.kiro/skills/addy-api-and-interface-design/SKILL.md) |
| ใช้ออกแบบหรือรีวิวข้อกำหนด REST และ GraphQL และตั้งมาตรฐานการออกแบบ API ที่ใช้ง่ายและดูแลต่อได้ | [api-design-principles](.kiro/skills/api-design-principles/SKILL.md) |
| ใช้สร้างเซิร์ฟเวอร์ Node.js ด้วย Express หรือ Fastify ทั้ง middleware การจัดการข้อผิดพลาด การยืนยันตัวตน และการเชื่อมฐานข้อมูล | [nodejs-backend-patterns](.kiro/skills/nodejs-backend-patterns/SKILL.md) |
| ใช้สร้างแอปพลิเคชันครบชุดจากข้อกำหนด OpenAPI ที่มีอยู่ | [openapi-to-application-code](.kiro/skills/openapi-to-application-code/SKILL.md) |
| ใช้นำ Clean, Hexagonal และ DDD มาใช้ในไมโครเซอร์วิสใหม่ แยก bounded context จากโมโนลิธ หรือแก้ dependency วนระหว่างเลเยอร์ | [architecture-patterns](.kiro/skills/architecture-patterns/SKILL.md) |
| ใช้เลือกและทบทวนสถาปัตยกรรมระดับระบบ เทียบ modular monolith กับ service ออกแบบความสอดคล้องแบบกระจาย และรีวิวสถาปัตยกรรมที่สำคัญ | [software-architecture](.kiro/skills/software-architecture/SKILL.md) |
| ใช้สแกนโค้ดเพื่อหาจุดปรับโครงสร้างให้ลึกขึ้น สรุปเป็นรายงาน HTML แล้วซักถามเจาะลึกข้อที่เลือก | [improve-codebase-architecture](.kiro/skills/improve-codebase-architecture/SKILL.md) |
| ใช้ตรวจและเสริมความปลอดภัยโค้ด ข้อมูลนำเข้า การยืนยันตัวตน เซสชัน ข้อมูลส่วนบุคคล OWASP และช่องโหว่ของ dependency | [security-and-hardening](.kiro/skills/addy-security-and-hardening/SKILL.md) |
| ใช้เพิ่ม log, metrics, tracing และ alert เมื่อต้องการหลักฐานว่าระบบจริงทำงานถูก หรือหาสาเหตุปัญหาที่เกิดแล้วไม่ได้ | [observability-and-instrumentation](.kiro/skills/addy-observability-and-instrumentation/SKILL.md) |
| ใช้เมื่อสงสัยว่าช้าลงหรือต้องปรับ Core Web Vitals เวลาโหลด N+1 query และคอขวดจากการ profile ทั้งฟรอนต์เอนด์และแบ็กเอนด์ | [performance-optimization](.kiro/skills/addy-performance-optimization/SKILL.md) |

</details>

<details>
<summary>ทดสอบ หาสาเหตุ และตรวจโค้ด · ทุก Unit ตามงาน (10 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้ก่อนเขียนโค้ดจริงของฟีเจอร์หรือการแก้บั๊ก โดยเขียนเทสต์ก่อนตามวงจร TDD | [test-driven-development](.kiro/skills/test-driven-development/SKILL.md) |
| ใช้เมื่อพบบั๊ก เทสต์ล้ม หรือพฤติกรรมผิดคาด ให้หาสาเหตุอย่างเป็นระบบก่อนเสนอวิธีแก้ | [systematic-debugging](.kiro/skills/systematic-debugging/SKILL.md) |
| ใช้เมื่อบั๊กยากหรือประสิทธิภาพถดถอย ต้องวนลูปวินิจฉัยเมื่อมีคำสั่ง debug หรือรายงานว่าพัง ล้ม ช้า | [diagnosing-bugs](.kiro/skills/diagnose/SKILL.md) |
| ทดสอบ user flow บนเว็บที่รันในเครื่องด้วย Playwright เช่น กรอกแบบฟอร์ม กดปุ่ม และตรวจผล | [webapp-testing](.kiro/skills/webapp-testing/SKILL.md) |
| ใช้แนวทาง Playwright MCP สำหรับตรวจหน้าเว็บ เมื่อมี MCP พร้อมใน Kiro | [webapp-testing-copilot](.kiro/skills/webapp-testing-copilot/SKILL.md) |
| ใช้ตรวจในเบราว์เซอร์จริงผ่าน Chrome DevTools MCP ที่ตั้งค่าไว้แล้ว ดู DOM ข้อผิดพลาดคอนโซล เครือข่าย และประสิทธิภาพ | [browser-testing-with-devtools](.kiro/skills/addy-browser-testing-with-devtools/SKILL.md) |
| ใช้สร้างเทสต์ Playwright จากสถานการณ์ที่กำหนด ผ่าน Playwright MCP | [playwright-generate-test](.kiro/skills/playwright-generate-test/SKILL.md) |
| ใช้รีวิวโค้ดหลายมิติก่อนรวมเข้าสาขาหลัก ทั้ง diff, PR และโค้ดที่เอเจนต์หรือคนเขียน | [code-review-and-quality](.kiro/skills/addy-code-review-and-quality/SKILL.md) |
| ใช้ลดความซับซ้อนของโค้ดที่ทำงานถูกอยู่แล้วให้อ่านง่ายขึ้น เช่น ลดการซ้อนชั้น โดยไม่เปลี่ยนพฤติกรรม | [code-simplification](.kiro/skills/addy-code-simplification/SKILL.md) |
| ใช้ก่อนบอกว่างานเสร็จ แก้แล้ว หรือผ่าน ก่อน commit หรือเปิด PR ต้องรันคำสั่งตรวจและยืนยันผลก่อน | [verification-before-completion](.kiro/skills/verification-before-completion/SKILL.md) |

</details>

<details>
<summary>ทำ Git เอกสาร และดูแล skill ของทีม (8 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้วางแผนและตรวจชื่อสาขา Conventional Commits คำอธิบาย PR ข้อความ squash เวอร์ชัน changelog และเทมเพลตเวิร์กโฟลว์ โดยไม่เผยแพร่เองเว้นแต่อนุญาต | [git-flowkit](.kiro/skills/git-flowkit/SKILL.md) |
| ใช้จัดงาน git ทั้ง commit สาขา PR การแยกงานรกเป็น commit เล็ก และเลือกเวอร์ชัน แท็ก หรือเขียน changelog | [git-workflow-and-versioning](.kiro/skills/addy-git-workflow-and-versioning/SKILL.md) |
| ใช้เขียน ปรับปรุง และตรวจ Markdown บน GitHub ทั้งเอกสาร คู่มือ runbook ตาราง Mermaid และภาพประกอบ ให้อ่านง่ายและตรงหลักฐาน | [github-markdown-studio](.kiro/skills/github-markdown-studio/SKILL.md) |
| ใช้บันทึก ADR และเอกสารเมื่อเปลี่ยน API หรือส่งฟีเจอร์ รวมทั้งตรวจว่าเอกสารเก่าไม่ตรงกับโค้ดและตั้งการตรวจกันเอกสารล้าสมัย | [documentation-and-adrs](.kiro/skills/addy-documentation-and-adrs/SKILL.md) |
| ใช้ตั้งและดูแลบันทึกการตัดสินใจทั้งโปรเจกต์ เช่น ADR, PRD, constitution, งานวิจัย และแผนภาพ Mermaid ให้แต่ละเรื่องมีที่เก็บเดียวและดัชนีไม่คลาดเคลื่อน | [living-docs](.kiro/skills/living-docs/SKILL.md) |
| ใช้อ่านโค้ดในเครื่องเพื่อทำเอกสารสถาปัตยกรรมที่ตรวจสอบได้ หรือวางแผนปรับปรุง ย้าย และอัปเกรดระบบเป็นระยะ | [doc-and-modernize](.kiro/skills/doc-and-modernize/SKILL.md) |
| ใช้เขียนหรือแก้เอกสารที่เอเจนต์อ่าน เช่น skill, AGENTS.md หรือ CLAUDE.md | [writing-for-agents](.kiro/skills/writing-for-agents/SKILL.md) |
| ใช้สร้าง แก้ไข วัดผล และปรับคำอธิบายของ skill ด้วยการรัน eval และเทียบประสิทธิภาพ | [anthropic-skill-creator](.kiro/skills/skill-creator/SKILL.md) |

</details>

<details>
<summary>เตรียม pitch สไลด์ และวิดีโอ (6 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้เขียนหรือรีวิวเนื้อหาสไลด์พิทช์สตาร์ทอัพสไตล์ YC ว่าแต่ละสไลด์ควรมีอะไร และเล่าเรื่องต่อนักลงทุนอย่างไร | [pitch-deck](.kiro/skills/yc-pitch-deck/SKILL.md) |
| ใช้สร้างสไลด์เว็บที่สื่อสารชัด เริ่มจากสรุปสาร ก่อนออกแบบ รองรับเรื่องเล่าด้วยข้อมูล หรือแปลง PPT เป็นเว็บ | [presentation-builder](.kiro/skills/presentation-builder/SKILL.md) |
| ใช้สร้างสไลด์ HTML/CSS/JS ไฟล์เดียว พร้อมอนิเมชัน การนำทางด้วยแป้นพิมพ์หรือสัมผัส และแสดงหัวข้อย่อยทีละข้อ | [presentation](.kiro/skills/presentation/SKILL.md) |
| ใช้สร้างสไลด์ HTML ที่มีอนิเมชันจากศูนย์หรือแปลงจาก PowerPoint โดยช่วยผู้ไม่ใช่ดีไซเนอร์เลือกสไตล์จากตัวอย่างภาพ | [frontend-slides](.kiro/skills/frontend-slides/SKILL.md) |
| ใช้สร้างสไลด์ HTML ไฟล์เดียวใช้ออฟไลน์ได้ มีตัวเลขนับ กราฟเคลื่อนไหว ตัวควบคุมโต้ตอบ โน้ตผู้พูด หน้าต่างผู้นำเสนอ และส่งออก PDF | [dynamic-decks](.kiro/skills/dynamic-decks/SKILL.md) |
| ใช้ทำ แก้ ทำอนิเมชัน และเรนเดอร์วิดีโอจาก HTML เช่น วิดีโออธิบาย คำบรรยาย กราฟ และคลิปแนวตั้ง | [hyperframes](.kiro/skills/hyperframes/SKILL.md) |

</details>

<details>
<summary>ทำหน้าเล่าเรื่องและ motion เมื่ออยู่ในขอบเขตงาน (16 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้สร้างเว็บการตลาด พอร์ตโฟลิโอ หรือแลนดิงเพจระดับพรีเมียมที่เน้นการเคลื่อนไหว ด้วย GSAP การเลื่อนนุ่ม และ Three.js ตามต้องการ | [build-awwwards-quality-sites](.kiro/skills/build-awwwards-quality-sites/SKILL.md) |
| ใช้ออกแบบอนิเมชัน ทรานซิชัน และ micro-interaction ตามหลักจังหวะ easing และการเรียงลำดับ ใช้ได้กับเครื่องมืออนิเมชันใดก็ได้ | [motion-design](.kiro/skills/motion-design/SKILL.md) |
| ใช้หลังมีอัตลักษณ์ภาพและพรอมต์สร้างเว็บแล้ว เพื่อสร้างโปรเจกต์ Vite กับ GSAP และ Lenis พร้อมอนิเมชันทุกส่วนของหน้า | [motion-web-design](.kiro/skills/motion-web-design/SKILL.md) |
| ใช้เขียนอนิเมชัน CSS ที่ลื่น เช่น hover, View Transitions, scroll-driven, reduced motion และ skeleton loader เพื่อให้รู้สึกเร็วขึ้น | [animations](.kiro/skills/animations/SKILL.md) |
| ใช้สร้างหน้าเลื่อนแบบภาพยนตร์ด้วย Lenis และ ScrollTrigger เช่น การ์ดซ้อน พารัลแลกซ์ ตัวอักษรเคลื่อนไหว และ preloader | [cinematic-scroll-storytelling](.kiro/skills/cinematic-scroll-storytelling/SKILL.md) |
| ใช้แปลงบทความหรือเรื่องเล่ายาวเป็นหน้าเลื่อนแบบภาพยนตร์ด้วยวิดีโอ Three.js หรือ HTML/SVG ต่างจาก build-threejs-scroll-worlds ที่เน้นโลก 3D ต่อเนื่อง | [scroll-world-storytelling](.kiro/skills/scroll-world-storytelling/SKILL.md) |
| ใช้เมื่อต้องการ API หลักของ GSAP เช่น to, from, fromTo, easing, stagger และ matchMedia สำหรับ reduced motion | [gsap-core](.kiro/skills/gsap-core/SKILL.md) |
| ใช้จัดลำดับและเรียงอนิเมชัน GSAP ด้วย timeline ตำแหน่ง การซ้อน และการควบคุมการเล่น | [gsap-timeline](.kiro/skills/gsap-timeline/SKILL.md) |
| ใช้เมื่อต้องใช้ปลั๊กอิน GSAP เช่น Flip, Draggable, SplitText, ScrollSmoother, SVG หรือการลงทะเบียนปลั๊กอิน | [gsap-plugins](.kiro/skills/gsap-plugins/SKILL.md) |
| ใช้ทำอนิเมชันตามการเลื่อนด้วย ScrollTrigger เช่น พารัลแลกซ์ pin scrub และส่วนที่ตรึงหน้าจอ | [gsap-scrolltrigger](.kiro/skills/gsap-scrolltrigger/SKILL.md) |
| ใช้สร้างเรื่องเล่าสินค้าแบบตรึงหน้าจอด้วย ScrollTrigger เปิดเผย UI ทีละขั้น และเปลี่ยนส่วนอย่างลื่นไหล | [gsap-scrolltrigger-storytelling](.kiro/skills/gsap-scrolltrigger-storytelling/SKILL.md) |
| ใช้ทำภาพเปลี่ยนรูปที่เดินหน้าถอยหลังตามการเลื่อน ด้วยวิดีโอ ลำดับภาพ canvas หรือ SVG เช่น ประกอบสินค้า หมุนวัตถุ | [scroll-scrubbed-visual-sequence](.kiro/skills/scroll-scrubbed-visual-sequence/SKILL.md) |
| ใช้ทำข้อความที่ปรากฏทีละคำตามการเลื่อน คงลิงก์และการอ่านเมื่อลดการเคลื่อนไหว ต่างจาก masked-reveal ที่เริ่มเมื่อเข้าจอ | [scroll-scrubbed-word-reveal](.kiro/skills/scroll-scrubbed-word-reveal/SKILL.md) |
| ใช้ทำหัวข้อหรือข้อความที่เผยทีละคำผ่านหน้ากาก overflow ด้วย GSAP ScrollTrigger เมื่อเข้าสู่วิวพอร์ต | [masked-reveal](.kiro/skills/masked-reveal/SKILL.md) |
| ใช้ทำข้อความที่แต่ละคำจางเข้าและลอยขึ้นเบา ๆ ด้วย IntersectionObserver สำหรับหัวข้อและข้อความสั้น ไม่พึ่ง GSAP | [staggered-word-reveal](.kiro/skills/staggered-word-reveal/SKILL.md) |
| ใช้ทำเบลอไล่ระดับที่ขอบบนหรือล่างของหน้าจอด้วย CSS backdrop-filter หลายชั้นและมาสก์ | [progressive-blur](.kiro/skills/progressive-blur/SKILL.md) |

</details>

<details>
<summary>ทำฉาก 3D เมื่อได้รับงานด้านนี้ (14 skills)</summary>

| ใช้เมื่อ | Skill |
| --- | --- |
| ใช้สร้างโลก 3D ต่อเนื่องที่กล้อง แสง และวัตถุเปลี่ยนไปตามการเลื่อนเป็นบท เช่น พอร์ตโฟลิโอหรือเรื่องเล่าเชิงพื้นที่ | [build-threejs-scroll-worlds](.kiro/skills/build-threejs-scroll-worlds/SKILL.md) |
| ใช้ตั้งฉาก Three.js พื้นฐาน กล้อง renderer ลูปอนิเมชัน การปรับขนาด และการจัดวางวัตถุ | [threejs-fundamentals](.kiro/skills/threejs-fundamentals/SKILL.md) |
| ใช้สร้างและปรับรูปทรง Three.js เช่น ข้อความ 3D vertex แบบกำหนดเอง instancing และจุดหรือเส้นจำนวนมาก | [threejs-geometry](.kiro/skills/threejs-geometry/SKILL.md) |
| ใช้เลือกและปรับวัสดุ Three.js เช่น PBR toon unlit การผสม และการตอบสนองต่อสภาพแวดล้อม | [threejs-materials](.kiro/skills/threejs-materials/SKILL.md) |
| ใช้จัดการเท็กซ์เจอร์ Three.js เช่น โหลดภาพ color space UV cubemap render target และลดหน่วยความจำ | [threejs-textures](.kiro/skills/threejs-textures/SKILL.md) |
| ใช้เพิ่มหรือปรับแสงและเงาใน Three.js แก้ shadow acne และตั้งแสงสภาพแวดล้อม HDR | [threejs-lighting](.kiro/skills/threejs-lighting/SKILL.md) |
| ใช้โหลดโมเดล เท็กซ์เจอร์ และ HDR ใน Three.js เช่น glTF พร้อมการบีบอัด ความคืบหน้า แคช และการคืนหน่วยความจำ | [threejs-loaders](.kiro/skills/threejs-loaders/SKILL.md) |
| ใช้ลดขนาดและตรวจโมเดล glTF ด้วย gltf-transform ก่อนโหลด รวมการบีบอัดเท็กซ์เจอร์และตั้งตัวโหลดให้ตรงกับผลลัพธ์ | [threejs-asset-pipeline](.kiro/skills/threejs-asset-pipeline/SKILL.md) |
| ใช้ทำให้วัตถุ 3D โต้ตอบได้ ด้วย raycasting ตัวควบคุมกล้อง การลาก การโฮเวอร์ และการเลือก | [threejs-interaction](.kiro/skills/threejs-interaction/SKILL.md) |
| ใช้ทำอนิเมชัน Three.js แบบ keyframe โครงกระดูก morph target เล่น glTF clip และผสมคลิป | [threejs-animation](.kiro/skills/threejs-animation/SKILL.md) |
| ใช้เขียน GLSL หรือ TSL เช่น วัสดุแบบกำหนดเอง เอฟเฟกต์ และการขยับ vertex ใน shader | [threejs-shaders](.kiro/skills/threejs-shaders/SKILL.md) |
| ใช้เพิ่มเอฟเฟกต์หลังเรนเดอร์ใน Three.js เช่น bloom depth of field ปรับสี และเอฟเฟกต์เต็มจอ | [threejs-postprocessing](.kiro/skills/threejs-postprocessing/SKILL.md) |
| ใช้วัดและเร่งฉาก Three.js ที่กระตุกหรือกินหน่วยความจำ ลด draw call ด้วย instancing LOD และปรับเงา | [threejs-performance](.kiro/skills/threejs-performance/SKILL.md) |
| ใช้สร้างฉาก Three.js ใน React ด้วย React Three Fiber และ drei ครอบคลุม JSX ฮุก เหตุการณ์ชี้ และประสิทธิภาพ | [threejs-react-three-fiber](.kiro/skills/threejs-react-three-fiber/SKILL.md) |

</details>
