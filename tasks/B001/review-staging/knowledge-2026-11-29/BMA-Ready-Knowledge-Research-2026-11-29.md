# BMA-Ready — knowledge research and evidence handoff

**Research date:** 29 November 2026 (B.E. 2569)  
**Repository inspected:** `whale-devx/bma-ready-aws-ai-skill-wars-kiro`  
**Snapshot:** `40b44d78d8b78e5e6377c8756a9798592159e6dd`  
**Status:** Research draft, pending team/human review. Not legal advice, not an official government checklist, not a production knowledge release. No repository changes, application execution or Kiro calls were performed.

## 1. Decision summary

Keep two distinct evidence tracks: **rules that determine a resident’s application path**, and **statistics that explain the business context**. NSO/OSMEP statistics do not determine permits, and business-stock counts do not measure people intending to open a business.

The most important new finding is a **2026 form-version change**. The Gazette amendment published 30 March 2026 takes effect the following day. It replaces the provision governing forms; the notification annex is labelled **รสอ.1**. The existing repository note uses **สอ.1**. Licence-form references also remain unresolved. Do not release the old references as a current, fully reviewed checklist. [BMA-ORD-2026; REPO-ROUTING]

## 2. Fit with the repository

The inspected routing note narrows the pilot to a new fixed-location restaurant/cafe in Ratchathewi, a Thai individual filing personally, with a positive area up to 300 m². Its coverage is explicitly partial and fee calculation is excluded. U003 owns rule provenance and boundary handling. The README still describes the verified rules, assessment and live Kiro adapter as unfinished. This is documentary evidence of project status, not a fresh runtime test. [REPO-ROUTING; REPO-U003; REPO-README]

The 300 m² limit is **a prototype scope decision**, not a legal maximum for opening a food business. Similarly, supporting only Ratchathewi must not be presented as a legal restriction on other Bangkok districts.

## 3. Regulatory knowledge to prioritize

| Knowledge | Evidence and interpretation | Safe prototype treatment |
|---|---|---|
| Area ≤200 m² | GOV.BKK describes the notification-certificate route. | Route only after activity and location are confirmed. |
| Area >200 m² | GOV.BKK describes the new-licence route. | Within this pilot, support up to 300 m²; refer larger cases. |
| Service destination | District Environment and Sanitation Section where premises are located, or BMA OSS. | Do not route merely by the owner’s home address. |
| Premises-use evidence | Ownership, consent, purchase or lease evidence are examples. | Do not universally require a rental contract. |
| Document presentation | The 2026 notification form separates originals to present from copies to attach. | Model evidence mode separately from document identity. |
| Form versions | 2026 annex and older service/process references differ. | Show a version warning and official handoff until reviewed. |

Sources: [BMA-NOTIFY; BMA-LICENCE; BMA-ORD-2026]. The GOV.BKK detail pages were available through indexed official excerpts; direct page fetches failed. Their effective dates were not established.

### The form-version issue

The 2026 ordinance, PDF page 1, replaces clause 40. Notification procedures use the annexed forms; licence procedures use forms prescribed by the Governor. PDF pages 2–3 show the notification application **รสอ.1** and its supporting-evidence section. [BMA-ORD-2026]

For the licence route, the indexed GOV.BKK document item 4 says **สอ.2**, whereas the 15 December 2022 process chart, page 1 step 3, says **สอ.1**. The current Governor-prescribed licence form was not located. The 2026 amendment alone does not identify it. [BMA-LICENCE; BMA-FLOW-2022]

Recommended release rule: retain these as separate versioned claims; do not silently select a form code or infer that notification and licence applications share the same form. Get the current district/OSS process reconciled before exposing a “download current form” action.

### Candidate document categories, not a complete checklist

For the fixed-premises, individual, self-filing case, the source material supports examining identity/household evidence, premises address, premises-use rights, food-sanitation training, medical certificates, location map and premises layout/photos. Applicability matters: legal-entity, representative and food-truck records are conditional, not universal. The licence manual additionally lists land-use documentation; its building-permission document item is expressly conditional on area above 300 m². That does not establish exemption from every other building or land-use rule below that area. [BMA-NOTIFY; BMA-LICENCE; BMA-ORD-2026]

Do not decide document authenticity or official acceptance from a user ticking a box. Distinguish **user-declared possession**, **file supplied**, **content reviewed**, and **official acceptance**.

### Time and fees

The indexed GOV.BKK pages state **7 working days** for notification and **30 working days** for the licence service, starting after officials verify complete documents. These are published process descriptions, not measured customer waiting times or guaranteed approval dates. Statutory day-count wording and the service-page labels need reconciliation before implementing a deadline calculator. [BMA-NOTIFY; BMA-LICENCE]

Keep fees uncalculated in this pilot, as the repository already proposes. Do not insert a uniform fee or estimate travel savings without verified evidence. [REPO-ROUTING]

### Additional freshness check still open

The official guidance index’s search results list area-calculation guidance dated **9 September 2026** and permission-consideration guidance dated **24 September 2026**. Cached page retrieval omitted those entries; their underlying documents were not retrieved. These are leads, not reviewed rules. In particular, do not assume that “area” means only the customer seating area. [BMA-GUIDANCE-INDEX]

## 4. Market evidence from the supplied sources

### NSO: historical Bangkok baseline

The supplied NSO link belongs to the **2022 Business and Industrial Census — Trade and Services, Bangkok**. Its exact page 10 could not be fetched; other pages of the same book were read.

| Metric | Value | What it can support |
|---|---:|---|
| Trade/service establishments, Bangkok | 256,484 | Historical scale of the business population |
| Food/beverage service establishments | 51,012 | Historical relevance of a food-business use case |
| Establishments with 1–5 persons engaged | 211,058, or 82.3% calculated | A hypothesis that small-owner workflows deserve attention |
| Individually owned legal form | 69.9% | Rationale for testing an individual-applicant journey |
| Single-office organization | 92.8% | Rationale for a one-premises pilot |

Sources: viewer page 62 / printed page 34 / Table ค [NSO-2022-TABLE-C]; viewer page 11 [NSO-2022-STRUCTURE]. Percentage calculation: 211,058 ÷ 256,484 × 100, rounded to one decimal. “1–5 persons engaged” is not a substituted legal definition of MSME.

These are **historical stock/structure figures**, not current applicants, current licences, annual openings, unique aspiring owners, pilot-addressable users or adoption. Do not divide “businesses younger than five years” by five to claim annual openings: that surviving stock omits closures and mixes cohorts.

Suggested pitch wording, written for residents/judges:

> สำมะโนธุรกิจและอุตสาหกรรม พ.ศ. 2565 พบสถานประกอบการบริการอาหารและเครื่องดื่มในกรุงเทพฯ 51,012 แห่ง เราเริ่มจากช่วยผู้ประกอบการร้านอาหารและร้านกาแฟตรวจเส้นทางและเตรียมหลักฐานก่อนยื่นคำขอ ตัวเลขนี้สะท้อนฐานธุรกิจเดิม ไม่ใช่จำนวนผู้ต้องการเปิดร้านใหม่ในแต่ละปี

### OSMEP: national context and a future filtered extract

The dashboard displays **3,283,650 SMEs for 2025 (B.E. 2568)** and **85,133 new SME juristic-person establishments for that year**, both at national level. The second number is a registration-flow measure for juristic persons, not all shops and not Bangkok alone. [OSMEP-DASHBOARD]

The open-data catalogue lists downloadable 2024 resources, annual updates, province-level geography and TSIC classification. Metadata was updated 15 May 2025. The catalogue labels its licence “Creative Commons Attributions”; the version was not established. Resource contents were not downloaded or aggregated. [OSMEP-OPEN-CATALOG]

Recommended extraction contract for a later evidence update: retain data year, Bangkok geography, business activity/TSIC, enterprise size, registration type and unit. Confirm fields in the actual resource before writing extraction code. Never add the OSMEP enterprise total to the NSO establishment total: units and coverage differ and can overlap.

### Demand that remains unknown

No verified count of **people intending to open a Bangkok shop**, **new food-premises applications per year in Ratchathewi**, or **applications returned for missing evidence** was obtained. Do not publish a fabricated TAM or reuse total SMEs as annual demand.

A useful data request would ask the district/BMA for anonymized monthly counts by service, new/renewal status, district, complete/incomplete first submission and main missing-document reason. Measure intent separately through interviews or a survey. Label all funnel/conversion/adoption assumptions as estimates.

## 5. Position against the existing service

GOV.BKK already publishes service information, advertises a Gov AI assistant, and links to BMA OSS for online applications and status tracking. The portal was inspected; no end-to-end application or Gov AI quality test was performed. [BMA-PORTAL]

Recommended positioning is **pre-submission preparation and evidence reconciliation**, not “Bangkok’s first AI assistant” or a replacement for BMA OSS. The testable improvement is that changing a relevant fact changes the route, checklist or clarification, while uncertain source versions remain visible.

For unresolved pilot questions, the district’s official directory lists **0 2354 4214** for its Environment and Sanitation Section. No phone call or response was obtained. Treat this as a referral channel, not a confirmed project partnership. [RATCHATHEWI-CONTACT]

## 6. Knowledge layout and Kiro handoff

Keep four collections separate:

- **Regulatory rules:** service applicability, area conditions, evidence categories, form versions and conflicts.
- **Service directory:** responsible office, jurisdiction and official submission/contact channels.
- **Market evidence:** statistics for research and pitching; excluded from permit decisions.
- **Evaluation cases:** synthetic inputs and expected behavior, clearly not live AI results.

Each claim should store a source ID and locator, geographic/service scope, applicability, publication date, effective date when known, retrieval date, human reviewer, review status, coverage and conflict/fallback state. A retrieval date is not an effective date. Unknown is not equivalent to “not required.”

Use the existing project design: **Kiro extracts intent/facts → deterministic scope and area checks → retrieve reviewed claims → validate coverage/conflicts → Kiro explains using evidence IDs → user reviews → official handoff**. This is a recommendation, not an implemented or tested integration. A two-service prototype does not need a vector database to demonstrate retrieval.

Example input:

> จะเปิดร้านกาแฟในเขตราชเทวี พื้นที่ 200 ตารางเมตร เป็นบุคคลธรรมดาสัญชาติไทย ยื่นเอง เจ้าของอาคารทำหนังสือยินยอมให้ใช้พื้นที่ แต่ไม่มีสัญญาเช่า

Expected behavior: propose notification based on the stated facts, recognize consent as a possible premises-rights category, identify missing facts/documents, and display a partial-coverage warning. Do not conclude that the consent document is legally sufficient without checking it. Change only area to 200.01 and the route should change to the licence path. [BMA-NOTIFY; BMA-LICENCE; REPO-U003]

Suggested Thai uncertainty message:

> ผลนี้เป็นการตรวจเบื้องต้นตามข้อมูลที่คุณกรอก ยังไม่ใช่การอนุมัติหรือการยืนยันว่าพร้อมยื่นครบทุกข้อ แบบฟอร์มบางรายการอยู่ระหว่างตรวจสอบกับแหล่งข้อมูลฉบับใหม่ โปรดตรวจสอบกับสำนักงานเขตหรือ BMA OSS ก่อนยื่นจริง

## 7. Proposed checks — not executed

The accompanying JSON contains 10 proposed acceptance checks: 200/200.01 boundaries; missing area/district; invalid area; out-of-pilot cases; alternative premises-use evidence; form conflict; dependency failure; and incomplete/stale critical evidence. None has been run against the application in this research session.

For a pilot, measure time to produce the correct route and identify missing evidence; measure first-submission completeness only when actual district outcome data becomes available. Report test sample size and failures. Targets are not achieved results.

## 8. Suggested repository placement — no writes performed

Add this draft to `knowledge-vault/` for review. Convert approved, scoped claims into `packages/knowledge/data/` only after MOB/U003 reconcile the current contract. Place approved test cases under `packages/knowledge/tests/`. Update the existing form-conflict note rather than creating a second competing truth.

The JSON in this pack is a **research ledger**, not a drop-in application schema. Its `production_import_allowed` flag is false. No claim is human-approved merely because it appears here.

## 9. Verification and limits

Read: repository README, routing note, research plan excerpt, U003 work item and requirements; OSMEP dashboard and catalogue; accessible NSO pages; BMA portal, indexed service detail excerpts, official contacts and guidance index. Visually inspected: 2026 ordinance PDF pages 1–3 and 2022 licence-process PDF page 1.

Not done: repository writes, application execution, Kiro invocation, applicant document review, current licence-form confirmation, live district/OSS verification, Bangkok-filtered SME aggregation, or user outcome measurement. Some search-index results were newer than the cached pages returned by direct retrieval; this discrepancy is preserved rather than silently treated as fresh full-page evidence.

## Source register

### REPO-README

Repository README — Project team  
https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/blob/40b44d78d8b78e5e6377c8756a9798592159e6dd/README.md  
Access: `authenticated_github_connector`; retrieved 2026-11-29.

### REPO-ROUTING

Food-premises routing research note — Project team  
https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/blob/40b44d78d8b78e5e6377c8756a9798592159e6dd/knowledge-vault/food-premises-routing.th.md  
Access: `authenticated_github_connector`; retrieved 2026-11-29.

### REPO-U003

U003 knowledge work item — Project team  
https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/blob/40b44d78d8b78e5e6377c8756a9798592159e6dd/tasks/B001/issues/U003.md  
Access: `authenticated_github_connector`; retrieved 2026-11-29.

### BMA-NOTIFY

การขอรับหนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร — Bangkok Metropolitan Administration  
https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf  
Access: `official_search_index_excerpts_direct_fetch_failed`; retrieved 2026-11-29. Locator: Eligibility; required documents; process steps.

### BMA-LICENCE

การขอรับใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร (รายใหม่) — Bangkok Metropolitan Administration  
https://gov.bangkok.go.th/ServiceDetail?id=8e02a846-0fb9-438a-a35a-60c458937e2b  
Access: `official_search_index_excerpts_direct_fetch_failed`; retrieved 2026-11-29. Locator: Eligibility; document items 4, 9, 10, 13; process steps.

### BMA-ORD-2026

ข้อบัญญัติกรุงเทพมหานคร เรื่อง สถานที่จำหน่ายอาหารและสถานที่สะสมอาหาร (ฉบับที่ 2) พ.ศ. 2569 — Royal Gazette; official copy hosted by BMA Food Sanitation Division  
https://foodsanitation.bangkok.go.th/assets/uploads/document/document/20260410_27078.pdf  
Access: `pdf_screenshots_visually_reviewed`; retrieved 2026-11-29. Locator: PDF pages 1–3 (1-based); Gazette volume 143, special part 85 ง, printed page 74. Published: 2026-03-30.

### BMA-FLOW-2022

กระบวนงานการอนุญาตจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร (รายใหม่) กรณีใบอนุญาต — BMA Food Sanitation Division  
https://foodsanitation.bangkok.go.th/assets/uploads/guidelines/document/20221219_52218.pdf  
Access: `pdf_text_and_page_1_screenshot`; retrieved 2026-11-29. Locator: PDF page 1, step 3. Published: 2022-12-15.

### BMA-GUIDANCE-INDEX

Food-premises guidance directory — BMA Food Sanitation Division  
https://foodsanitation.bangkok.go.th/content/index/guidelines/5  
Access: `official_search_index_and_cached_html_disagree`; retrieved 2026-11-29. Locator: Indexed entries dated 2026-09-09 and 2026-09-24. Limitation: Cached open results omit the newer entries; underlying September documents were not retrieved.

### OSMEP-DASHBOARD

SME Big Data Dashboard — Office of Small and Medium Enterprises Promotion (OSMEP)  
https://smebigdata.sme.go.th/msme/  
Access: `html_text`; retrieved 2026-11-29. Locator: Headline SME counts for B.E. 2568. Limitation: Read national headline values only. No Bangkok-filtered extract obtained.

### NSO-2022-TABLE-C

สำมะโนธุรกิจและอุตสาหกรรม พ.ศ.2565 ธุรกิจทางการค้าและธุรกิจทางการบริการ กรุงเทพมหานคร — National Statistical Office Thailand  
https://www.nso.go.th/public/e-book/Census_Survey/Bangkok_Province/62/  
Access: `html_ebook_text`; retrieved 2026-11-29. Locator: Viewer page 62; printed page 34; Table ค. Limitation: Historical establishment stock; not new applications or startup intentions.

### NSO-2022-STRUCTURE

NSO 2022 Bangkok census: legal and economic organization — National Statistical Office Thailand  
https://www.nso.go.th/public/e-book/Census_Survey/Bangkok_Province/11/  
Access: `html_ebook_text`; retrieved 2026-11-29. Locator: Viewer page 11.

### OSMEP-OPEN-CATALOG

จำนวนวิสาหกิจขนาดกลางและขนาดย่อม — OSMEP, catalogued by DGA  
https://data.go.th/dataset/number-of-sme  
Access: `html_text`; retrieved 2026-11-29. Locator: Metadata and resource listing. Limitation: CSV/XLSX resource content not downloaded or aggregated. Dataset-specific license version not established.

### BMA-PORTAL

GOV.BKK public service portal — Bangkok Metropolitan Administration  
https://gov.bangkok.go.th/  
Access: `html_text`; retrieved 2026-11-29. Locator: Agencies and systems; public service channels. Limitation: Portal advertises Gov AI and BMA OSS; no live task completion or AI quality evaluation performed.

### RATCHATHEWI-CONTACT

Ratchathewi district management/contact directory — Ratchathewi District Office, Bangkok Metropolitan Administration  
https://webportal.bangkok.go.th/ratchathewi/page/sub/31471/%25E0%25B8%2584%25E0%25B8%2593%25E0%25B8%25B0%25E0%25B8%259C%25E0%25B8%25B9%25E0%25B9%2589%25E0%25B8%259A%25E0%25B8%25A3%25E0%25B8%25B4%25E0%25B8%25AB%25E0%25B8%25B2%25E0%25B8%25A3%25E0%25B8%25AB%25E0%25B8%2599%25E0%25B9%2588%25E0%25B8%25A7%25E0%25B8%25A2%25E0%25B8%2587%25E0%25B8%25B2%25E0%25B8%2599  
Access: `official_search_index_excerpt`; retrieved 2026-11-29. Locator: Environment and Sanitation Section: 0 2354 4214. Limitation: Telephone number observed in official directory; no call placed.

### NSO-USER-PAGE

User-supplied NSO ebook page — National Statistical Office Thailand  
https://www.nso.go.th/public/e-book/Census_Survey/Bangkok_Province/10/  
Access: `fetch_failed`; retrieved 2026-11-29. Locator: Viewer page 10. Limitation: Specific supplied page could not be fetched. Other pages from the same ebook were read.

### BMA-COMMERCIAL

การจดทะเบียนพาณิชย์จัดตั้งใหม่ — Bangkok Metropolitan Administration  
https://gov.bangkok.go.th/ServiceDetail?id=c9bbe0e6-b008-487d-9bea-061652f09fcc  
Access: `official_search_index_excerpt`; retrieved 2026-11-29. Locator: Service name and description. Limitation: Discovery only; not reviewed as an applicable requirement for the pilot. Do not impose on every business.

