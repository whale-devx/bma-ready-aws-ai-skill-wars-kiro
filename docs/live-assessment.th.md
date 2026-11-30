# Assessment แบบ live ด้วย Kiro CLI

[English](live-assessment.md)

คู่มือนี้อธิบายวิธีรัน endpoint assessment ของ BMA-Ready กับ Kiro CLI จริง และแสดงตัวอย่าง request กับ response ตัวอย่างทั้งหมดมาจากการรันจริงเมื่อ 2026-11-30 กับ `POST /api/assess` โดยย่อ array ที่ยาวและระบุไว้ในตัวอย่าง

Endpoint นี้ไม่คืนผลที่เก็บไว้หรือผลตัวอย่าง ถ้า Kiro ไม่ได้เปิดใช้หรือทำงานล้มเหลว จะคืน error

## สิ่งที่ต้องมี

- ติดตั้ง Bun และ dependency ของ workspace แล้ว (`bun install`)
- มี `kiro-cli` ใน `PATH` และ login แล้ว ตรวจด้วย `kiro-cli whoami`
- ตัวแปรของฐานข้อมูลและ storage ใช้เฉพาะ `/api/health/database` และ `/api/health/storage` ส่วน assessment ไม่ใช้

## เปิด live mode

ค่าเริ่มต้นคือปิด ถ้าไม่ตั้ง `BMA_LIVE_ASSESS=1` ทุก request ที่ส่งไป `/api/assess` จะได้ `503 assessment_unavailable`

| ตัวแปร | ค่า | ผล |
| --- | --- | --- |
| `BMA_LIVE_ASSESS` | `1` | เรียก Kiro CLI จริงทุก request จำเป็นต้องตั้ง |
| `BMA_DEVELOPER_MODE` | `1` | ไม่บังคับ เพิ่ม header `x-request-id` และ trace แต่ละขั้นที่ `/api/dev/trace/:requestId` |
| `BMA_KIRO_TIMEOUT_MS` | `1000` ถึง `120000` | ไม่บังคับ เวลาสูงสุดต่อการเรียก Kiro หนึ่งครั้ง ค่าเริ่มต้น `45000` |

เริ่ม server จาก `apps/web`:

```bash
cd apps/web
BMA_LIVE_ASSESS=1 BMA_DEVELOPER_MODE=1 bun run dev --port 3201 --hostname 127.0.0.1
```

ผลที่ควรได้: log แสดง `Ready` และ `curl http://127.0.0.1:3201/api/health` คืน `{"status":"ok"}`

ในแต่ละ request server จะเริ่ม `kiro-cli chat --v3 --no-interactive --output-format stream-json --trust-tools=` สองครั้ง ครั้งแรกจัดประเภทสถานการณ์ ครั้งที่สองอธิบาย checklist รวมแล้วใช้เวลาประมาณ 25 ถึง 30 วินาที server ไม่ retry เมื่อการเรียกล้มเหลว

## ส่ง request

body รับเฉพาะ `situation` (จำเป็น), `answers` และ `declaredItems` key อื่นจะได้ `400`

```bash
curl -s -H 'content-type: application/json' \
  -d '{
    "situation": "อยากเปิดร้านกาแฟเล็กๆ ในเขตราชเทวี เป็นคนไทย ยื่นเอง พื้นที่ร้านประมาณ 80 ตารางเมตร",
    "answers": {
      "district": "ratchathewi",
      "nationality": "thai",
      "applicant_type": "natural_person",
      "filing": "self",
      "premises_type": "fixed_food_premises",
      "area_sqm": "80"
    }
  }' \
  http://127.0.0.1:3201/api/assess
```

key ที่ `answers` รับ: `district`, `nationality`, `applicant_type`, `filing`, `premises_type`, `area_sqm` และ `item.<id>` ที่มีค่า `missing`

## ตัวอย่าง response ที่สำเร็จ

สถานะ `200` และ header `cache-control: no-store` response จริงมี checklist 10 รายการและ source 10 แหล่ง ตัวอย่างนี้เก็บไว้อย่างละสองรายการแรก

```json
{
  "serviceId": "food-premises-notification",
  "status": "needs_information",
  "questions": [],
  "checklist": [
    {
      "id": "thai-id-card",
      "label": "บัตรประจำตัวประชาชนของผู้ยื่นคำขอ (คนไทย)",
      "reason": "ผู้ยื่นคำขอเป็นคนไทย จึงต้องใช้บัตรประจำตัวประชาชนเพื่อยืนยันตัวตนของผู้ยื่นคำขอ",
      "required": true,
      "sourceIds": ["gb-eh0207-doc-01"],
      "state": "unconfirmed"
    },
    {
      "id": "application-form",
      "label": "แบบคำขอของบริการนี้ (ยืนยันเลขแบบฟอร์มล่าสุดกับสำนักงานเขตก่อนยื่น)",
      "reason": "ต้องใช้แบบคำขอของบริการนี้ในการยื่นเรื่อง และควรยืนยันเลขแบบฟอร์มล่าสุดกับสำนักงานเขตก่อนยื่น",
      "required": true,
      "sourceIds": ["gb-eh0207-doc-03"],
      "state": "unconfirmed"
    }
  ],
  "sources": [
    {
      "id": "gb-eh0207-doc-01",
      "title": "การขอรับหนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร",
      "url": "https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf",
      "locator": "รายการเอกสารหลักฐานประกอบการยื่นคำขอ ลำดับที่ 1",
      "checkedOn": "2026-11-30",
      "effectiveDate": null
    },
    {
      "id": "gb-eh0207-doc-03",
      "title": "การขอรับหนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหารหรือสถานที่สะสมอาหาร",
      "url": "https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf",
      "locator": "รายการเอกสารหลักฐานประกอบการยื่นคำขอ ลำดับที่ 3",
      "checkedOn": "2026-11-30",
      "effectiveDate": null
    }
  ],
  "dataStatus": "partial",
  "mode": "live",
  "notice": "ข้อมูลหรือหลักฐานบางส่วนยังไม่ครบถ้วน ระบบจึงยังไม่สรุปว่าพร้อมยื่นเรื่อง รายการด้านล่างเป็นเพียงแนวทางจากข้อมูลที่ตรวจสอบแล้ว กรุณาติดต่อสำนักงานเขตเพื่อยืนยันก่อนยื่นเรื่อง"
}
```

วิธีอ่านผล:

- `status` ถูกกำหนดโดยโค้ดจากกฎที่ผ่านการ review แล้ว ไม่ได้มาจาก model Kiro เขียนเฉพาะ `reason` ของแต่ละรายการ
- `dataStatus: "partial"` หมายความว่า registry ที่ review แล้วยังไม่ครบสำหรับบริการนี้ จึงได้ `needs_information`
- `mode` จาก endpoint นี้เป็น `live` เสมอ
- `sourceIds` ทุกค่าชี้ไปที่รายการใน `sources`

## Response เมื่อเกิด error

ทุก error ใช้รูปแบบเดียวกัน ข้อความเป็นภาษาไทยเพราะแสดงให้ผู้ใช้เห็น

| สถานะ | `error.code` | `retryable` | เกิดเมื่อ |
| --- | --- | --- | --- |
| `400` | `invalid_request` | `false` | JSON ผิด, มี key ที่ไม่รู้จัก, content type ผิด หรือค่าอยู่นอกชุดที่อนุญาต |
| `503` | `assessment_unavailable` | `true` | ไม่ได้เปิด live mode, ไม่พบ Kiro หรือ Kiro ล้มเหลว หรือผลไม่ผ่านการตรวจ |
| `504` | `timeout` | `true` | Kiro ทำงานไม่เสร็จภายใน `BMA_KIRO_TIMEOUT_MS` |

request ไม่ถูกต้อง (`{"foo":1}`):

```json
{
  "error": {
    "code": "invalid_request",
    "message": "ข้อมูลที่ส่งไม่ถูกต้อง กรุณาตรวจสอบแล้วลองอีกครั้ง",
    "retryable": false
  }
}
```

ไม่ได้เปิด live mode (ไม่ตั้ง `BMA_LIVE_ASSESS`) ได้ `503`:

```json
{
  "error": {
    "code": "assessment_unavailable",
    "message": "ระบบประเมินใช้งานไม่ได้ชั่วคราว กรุณาลองอีกครั้ง",
    "retryable": true
  }
}
```

กรณี timeout ได้ `504` พร้อม `code: "timeout"` และข้อความ `ใช้เวลานานเกินไป กรุณาลองอีกครั้ง` ผมยังทดสอบกรณี Kiro ล้มเหลวและ timeout โดยเรียก `createLiveAssess` กับ executable `kiro-cli` ที่ไม่มีอยู่ และกับเวลาสูงสุด 1 วินาที ได้ `assessment_unavailable` และ `timeout` ตามลำดับ โดยไม่มีข้อมูลผลลัพธ์ปนมา

## ตรวจว่า Kiro ทำงานจริง

เมื่อตั้ง `BMA_DEVELOPER_MODE=1` response จะมี header `x-request-id` ใช้ค่านั้นอ่าน trace:

```bash
curl -s http://127.0.0.1:3201/api/dev/trace/<x-request-id>
```

trace แสดงหกขั้น ได้แก่ `classify`, `retrieve`, `analyze`, `decide`, `generate`, `validate` ในการรันตัวอย่าง `classify` ใช้ประมาณ 11.6 วินาที และ `generate` ประมาณ 15 วินาที สองขั้นนี้คือการเรียก Kiro trace เก็บเฉพาะ ID ของกฎและแหล่งข้อมูล ไม่มีข้อความของผู้ใช้หรือผลจาก model

ข้อมูล trace มีไว้สำหรับนักพัฒนา อย่าตั้ง `BMA_DEVELOPER_MODE` บน deployment สาธารณะ

## ไฟล์ที่เกี่ยวข้อง

- การเรียก Kiro: `packages/api/src/kiro/invoke.ts`
- การประกอบ live mode: `packages/api/src/compose.ts`
- route และตาราง error: `packages/api/src/assess/route.ts`, `packages/api/src/assess/errors.ts`
