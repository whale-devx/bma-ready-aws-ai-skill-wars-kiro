# เครื่องมือและแหล่งอ้างอิงจากแชต Install Open Design

[English](tools.md)

ตรวจบนเครื่องวันที่ 26 พฤศจิกายน 2026 ตามรายการใน แชตต้นทาง (`codex://threads/01a21698-267e-7f70-8cae-9698a6bbf6f4`) ตารางระบุว่าพบไฟล์หรือ CLI ใด และบริการในเครื่องใดตอบ HTTP ในรอบตรวจนี้ คอลัมน์ license เป็นค่า SPDX ที่ GitHub รายงานสำหรับ repository หลัก ส่วน asset, plugin และ binary ที่นำไปแจกจ่ายให้ตรวจ LICENSE ของชิ้นนั้นอีกครั้ง

ให้ Unit เลือก skill จากผลลัพธ์ที่ต้องส่งก่อน แล้วเลือกเครื่องมือจากตารางนี้ตามหลักฐานที่ต้องการ เช่น U004 ใช้ `bma-contract-validation` กับ Spectral เพื่อตรวจ spec หรือใช้ Bruno เมื่อต้องส่งคำขอจริง

| โครงการ | ผู้ใช้หลัก | ใช้เมื่อ | หลักฐานบนเครื่อง | License ต้นทาง | ตัวอย่าง skill คู่กัน |
| --- | --- | --- | --- | --- | --- |
| [Open Design](https://github.com/nexu-io/open-design) | U001 / เดโม | ใช้ตัวอย่างเลย์เอาต์ ทรัพยากร และ template ที่ตรวจแล้วใน Kiro | พบ `/Applications/Open Design.app` | Apache-2.0 | `frontend-ui-engineering` |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | MOB | อ่านหรือทบทวนข้อเสนอการเปลี่ยนสเปก ให้ MBUFlow เป็นเจ้าของขอบเขต B001 | พบ CLI `openspec` | MIT | `mbu-flow` |
| [Open Props](https://github.com/argyleink/open-props) | U001 | ใช้ CSS token ที่ทีมยอมรับกับชิ้นงาน UI | พบ `assets/vendor/open-props/open-props.min.css` | MIT | `bma-civic-ux` |
| [OpenAPI Specification](https://github.com/OAI/OpenAPI-Specification) | U004 / MOB | อ้างอิงรูปแบบเอกสารสัญญา API | มาตรฐานอ้างอิง | Apache-2.0 | `bma-contract-validation` |
| [Redocly CLI](https://github.com/Redocly/redocly-cli) | U004 | ตรวจไฟล์ OpenAPI เมื่อมีสเปกที่ต้องตรวจ | พบ CLI `redocly` | MIT | `api-and-interface-design` |
| [Penpot](https://github.com/penpot/penpot) | U001 | ทบทวนแบบและองค์ประกอบหน้าจอร่วมกับทีม | HTTP 200 · http://localhost:9001 | MPL-2.0 | `bma-civic-ux` |
| [Lucide](https://github.com/lucide-icons/lucide) | U001 | วางไอคอนพร้อมป้ายภาษาไทยใน UI | พบ `frontend-toolkit/node_modules/lucide-static/package.json` | ดู LICENSE ต้นทาง | `frontend-ui-engineering` |
| [Google DESIGN.md](https://github.com/google-labs-code/design.md) | U001 / MOB | ตรวจและแลกเปลี่ยนข้อกำหนดการออกแบบ | พบ CLI `designmd` | Apache-2.0 | `bma-civic-ux` |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | U001 | หา reference ของแนวทางออกแบบ แล้วปรับให้เข้ากับบริการประชาชน | พบ `references/awesome-design-md/README.md` | MIT | `impeccable` |
| [Mermaid](https://github.com/mermaid-js/mermaid) | ทุก Unit | ทำไดอะแกรมตามข้อความในเอกสารส่งมอบ | พบ CLI `mmdc` | MIT | `github-markdown-studio` |
| [D2](https://github.com/d2lang/d2) | ทุก Unit | เรนเดอร์แผนภาพสถาปัตยกรรมจากไฟล์ D2 | พบ CLI `d2` | MPL-2.0 | `github-markdown-studio` |
| [draw.io](https://github.com/jgraph/drawio) | ทุก Unit | แก้ไดอะแกรมด้วยตนเองและส่งต่อไฟล์ต้นฉบับ | พบ `/Applications/draw.io.app` | Apache-2.0 | `documentation-and-adrs` |
| [Prism](https://github.com/stoplightio/prism) | U001 / U004 | จำลอง HTTP จาก OpenAPI ที่ตกลงแล้วสำหรับทดสอบแยก | พบ CLI `prism` | Apache-2.0 | `bma-contract-validation` |
| [Spectral](https://github.com/stoplightio/spectral) | U004 | ตรวจ API ด้วย ruleset ของทีม | พบ CLI `spectral` | Apache-2.0 | `bma-contract-validation` |
| [Bruno](https://github.com/usebruno/bruno) | U004 | ทดสอบคำขอและคำตอบจาก API จริงหรือ mock | พบ `/Applications/Bruno.app` | MIT | `bma-contract-validation` |
| [Mock Service Worker](https://github.com/mswjs/msw) | U001 | ควบคุมผล HTTP ใน browser test ด้วย fixture | พบ `frontend-toolkit/node_modules/msw/package.json` | MIT | `webapp-testing` |
| [Ajv](https://github.com/ajv-validator/ajv) | U002 / U003 / U004 | ตรวจ JSON กับ schema ใน fixture หรือการทดสอบสัญญา | พบ CLI `ajv` | MIT | `bma-contract-validation` |
| [OpenRefine](https://github.com/OpenRefine/OpenRefine) | U003 | กระทบยอดชื่อและค่าซ้ำในตารางข้อมูลก่อนตรวจหลักฐาน | HTTP 200 · http://localhost:3333 | BSD-3-Clause | `bma-data-quality` |
| [CKAN](https://github.com/ckan/ckan) | U003 | สำรวจ metadata ชุดข้อมูลในแค็ตตาล็อก | HTTP 200 · https://localhost:8443 | ดู LICENSE ต้นทาง | `bma-source-verification` |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | ทุก Unit | สแกน secret ที่อาจหลุดในไฟล์ส่งมอบ | พบ CLI `gitleaks` | MIT | `security-and-hardening` |
| [SOPS](https://github.com/getsops/sops) | U004 / MOB | จัดการไฟล์ config ที่ต้องเข้ารหัสตามขอบเขตที่อนุญาต | พบ CLI `sops` | MPL-2.0 | `security-and-hardening` |
| [OpenTelemetry](https://github.com/open-telemetry/opentelemetry-js) | U004 | วัด trace หรือระยะเวลาของ API โดยตัดข้อมูลส่วนบุคคลออก | พบ `frontend-toolkit/node_modules/@opentelemetry/api/package.json` | Apache-2.0 | `observability-and-instrumentation` |
| [Cisco Skill Scanner](https://github.com/cisco-ai-defense/skill-scanner) | MOB / ผู้ดูแล skill | ตรวจ instruction และสคริปต์ของ skill ภายนอกก่อนนำมาใช้ | พบ CLI `skill-scanner` | ดู LICENSE ต้นทาง | `anthropic-skill-creator` |
| [Marp](https://github.com/marp-team/marp-cli) | เดโม | เรนเดอร์ deck จาก Markdown เป็นไฟล์นำเสนอ | พบ CLI `marp` | MIT | `presentation-builder` |
| [Slidev](https://github.com/slidevjs/slidev) | เดโม | ทำสไลด์เว็บที่ต้องใช้ component หรือ interaction | พบ CLI `slidev` | MIT | `frontend-slides` |
| [OBS Studio](https://github.com/obsproject/obs-studio) | เดโม | บันทึกหน้าจอและเสียงสำหรับวิดีโอสำรอง | พบ `/Applications/OBS.app` | GPL-2.0 | `bma-demo-readiness` |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | เดโม | ตัด ต่อ และตรวจไฟล์วิดีโอพร้อมส่ง | พบ CLI `ffmpeg` | ดู LICENSE ต้นทาง | `hyperframes` |
| [W&B OpenUI](https://github.com/wandb/openui) | นอกเส้นทาง inference | ตรวจทรัพยากรที่มีในเครื่อง เส้นทาง AI ของโปรเจกต์ใช้ Kiro เท่านั้น | HTTP 200 · http://localhost:7878 | Apache-2.0 | ใช้ Kiro ตามงานของ Unit |
| [Open WebUI](https://github.com/open-webui/open-webui) | นอกเส้นทาง inference | แยกบริการแชตบนเครื่องนี้ออกจากระบบประเมินของ BMA-Ready | HTTP 200 · http://localhost:3000 | ดู LICENSE ต้นทาง | ใช้ Kiro ตามงานของ Unit |

## แหล่งข้อมูลราชการสำหรับ U003

[BMA Open Data, BMA Government Services, Info.go.th และ BORA Guidebook](../../../../references/bma-government-sources.md) เป็นแหล่งสำหรับค้นหลักฐาน ใช้ `bma-source-verification` ตรวจหน่วยงาน ขอบเขตกฎ วันที่ และหน้าหรือข้อที่อ้างทุกครั้ง การมี URL ในทะเบียนยังไม่ยืนยันเงื่อนไขทางกฎหมาย

## ชุด skill และแหล่งที่มา

[คู่มือเลือกตามงาน](../../../../SKILLS.th.md) รวบรวม 94 ชื่อใน [lockfile](../../../../skills-lock.json) ส่วน [สคริปต์ติดตั้งเดิม](../../../../.kiro/install-skills.sh) ระบุ upstream ของชุดที่คัดลอกเข้ามา ใช้สองไฟล์นี้เพื่อตรวจที่มากับโฟลเดอร์จริง ส่วน [แค็ตตาล็อก](catalog.th.md) รวม skill ระดับผู้ใช้และรายการที่บันเดิลในแอปด้วย

ต้นทางที่ระบุในบันทึกการติดตั้งและ lockfile มี 28 repository เชื่อมกับ 81 skill ใน workspace ตารางใช้ชื่อที่ประกาศใน metadata ของไฟล์ที่พบ

| Repository ต้นทาง | Skill ใน Kiro workspace |
| --- | --- |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `api-and-interface-design`, `incremental-implementation`, `code-simplification`, `code-review-and-quality`, `frontend-ui-engineering`, `accessibility-engineering`, `security-and-hardening`, `documentation-and-adrs`, `git-workflow-and-versioning`, `observability-and-instrumentation`, `shipping-and-launch`, `performance-optimization`, `browser-testing-with-devtools` |
| [anthropics/skills](https://github.com/anthropics/skills) | `webapp-testing`, `anthropic-skill-creator` |
| [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) | `threejs-fundamentals`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-animation`, `threejs-performance`, `threejs-loaders`, `threejs-textures`, `threejs-interaction`, `threejs-shaders`, `threejs-postprocessing`, `threejs-asset-pipeline`, `threejs-react-three-fiber` |
| [ejklock/living-docs-skill](https://github.com/ejklock/living-docs-skill) | `living-docs` |
| [github/awesome-copilot](https://github.com/github/awesome-copilot) | `agent-architecture`, `openapi-to-application-code`, `doc-and-modernize`, `playwright-generate-test`, `webapp-testing-copilot` |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins` |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `hyperframes` |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | `motion-design` |
| [magnus919/agent-skills](https://github.com/magnus919/agent-skills) | `software-architecture` |
| [mattpocock/skills](https://github.com/mattpocock/skills) | `grill-with-docs`, `improve-codebase-architecture`, `diagnosing-bugs`, `handoff`, `writing-for-agents` |
| [MengTo/Skills](https://github.com/MengTo/Skills) | `cinematic-scroll-storytelling`, `build-threejs-scroll-worlds`, `scroll-world-storytelling`, `scroll-scrubbed-visual-sequence`, `gsap-scrolltrigger-storytelling`, `scroll-scrubbed-word-reveal`, `staggered-word-reveal`, `masked-reveal`, `progressive-blur`, `glass-dark-ui`, `skeuomorphic-ui`, `build-awwwards-quality-sites` |
| [moonlight-lupin/agent-skills](https://github.com/moonlight-lupin/agent-skills) | `fact-checker` |
| [motionharvest/agent-skills](https://github.com/motionharvest/agent-skills) | `motion-web-design` |
| [mthines/agent-skills](https://github.com/mthines/agent-skills) | `animations` |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `ui-ux-pro-max` |
| [obra/superpowers](https://github.com/obra/superpowers) | `test-driven-development`, `systematic-debugging`, `verification-before-completion` |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `impeccable` |
| [pjhprojects/dynamic-decks-skill](https://github.com/pjhprojects/dynamic-decks-skill) | `dynamic-decks` |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | `promptfoo-evals` |
| [sgatwork/YC-Pitch-Deck](https://github.com/sgatwork/YC-Pitch-Deck) | `pitch-deck` |
| [thedesignproject/agent-skills](https://github.com/thedesignproject/agent-skills) | `presentation` |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `web-design-guidelines` |
| [whale-devx/git-flowkit-skills](https://github.com/whale-devx/git-flowkit-skills) | `git-flowkit` |
| [whale-devx/github-markdown-studio-skills](https://github.com/whale-devx/github-markdown-studio-skills) | `github-markdown-studio` |
| [whale-devx/intelligent-model-router-skills](https://github.com/whale-devx/intelligent-model-router-skills) | `intelligent-model-router` |
| [whale-devx/mbu-flow-skills](https://github.com/whale-devx/mbu-flow-skills) | `mbu-flow` |
| [wshobson/agents](https://github.com/wshobson/agents) | `api-design-principles`, `architecture-patterns`, `nodejs-backend-patterns`, `prompt-engineering-patterns`, `before-you-build` |
| [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | `frontend-slides` |

อีก 12 ตัวมีต้นทางใน [ชุด BMA v1.0.0](../../../../references/bma-skills-v1.0.0/) ส่วน [presentation-builder](../../../../.kiro/skills/presentation-builder/SKILL.md) มีเพียงพาธในเครื่องใน lockfile จึงยังยืนยัน upstream และ license จากข้อมูลโปรเจกต์ไม่ได้ อีก 5 ตัวคือ delivery skill ของสี่ Unit และ skill-routing ที่ดูแลใน workspace นี้
