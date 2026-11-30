# Live assessment with Kiro CLI

[ภาษาไทย](live-assessment.th.md)

This guide shows how to run the BMA-Ready assessment endpoint against the real Kiro CLI, and what a live request and response look like. All samples come from a real run on 2026-11-30 against `POST /api/assess`. Long arrays are shortened and marked.

The endpoint never returns stored or sample results. If Kiro is not enabled or fails, it returns an error.

## Prerequisites

- Bun and the workspace dependencies installed (`bun install`).
- `kiro-cli` on your `PATH` and logged in. Check with `kiro-cli whoami`.
- Database and storage variables are only needed for `/api/health/database` and `/api/health/storage`. The assessment does not use them.

## Turn on live mode

Live mode is off by default. Without `BMA_LIVE_ASSESS=1`, `/api/assess` answers `503 assessment_unavailable` for every request.

| Variable | Value | Effect |
| --- | --- | --- |
| `BMA_LIVE_ASSESS` | `1` | Runs the real Kiro CLI for each request. Required. |
| `BMA_DEVELOPER_MODE` | `1` | Optional. Adds an `x-request-id` header and a step trace at `/api/dev/trace/:requestId`. |
| `BMA_KIRO_TIMEOUT_MS` | `1000` to `120000` | Optional. Deadline for each Kiro call. Default `45000`. |

Start the server from `apps/web`:

```bash
cd apps/web
BMA_LIVE_ASSESS=1 BMA_DEVELOPER_MODE=1 bun run dev --port 3201 --hostname 127.0.0.1
```

Expected result: the log shows `Ready`, and `curl http://127.0.0.1:3201/api/health` returns `{"status":"ok"}`.

For each request the server starts `kiro-cli chat --v3 --no-interactive --output-format stream-json --trust-tools=` twice: once to classify the situation and once to explain the checklist. Expect 25 to 30 seconds in total. The server never retries a failed call.

## Send a request

The body accepts only `situation` (required), `answers` and `declaredItems`. Any other key returns `400`.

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

Accepted `answers` keys: `district`, `nationality`, `applicant_type`, `filing`, `premises_type`, `area_sqm`, and `item.<id>` with the value `missing`.

## Example success response

Status `200`, header `cache-control: no-store`. The real response had 10 checklist items and 10 sources. This sample keeps the first two of each.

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

How to read it:

- `status` is decided by code from the reviewed rules, not by the model. Kiro only writes each item's `reason`.
- `dataStatus: "partial"` means the reviewed registry is not complete for this service. `needs_information` follows from that.
- `mode` is always `live` from this endpoint.
- Every `sourceIds` entry points to an item in `sources`.

## Error responses

All errors use one shape. Messages are shown to residents in Thai.

| Status | `error.code` | `retryable` | When |
| --- | --- | --- | --- |
| `400` | `invalid_request` | `false` | Bad JSON, unknown key, wrong content type, or value outside the allowed set. |
| `503` | `assessment_unavailable` | `true` | Live mode is off, Kiro is missing or failed, or the result did not pass validation. |
| `504` | `timeout` | `true` | Kiro did not finish before `BMA_KIRO_TIMEOUT_MS`. |

Invalid request (`{"foo":1}`):

```json
{
  "error": {
    "code": "invalid_request",
    "message": "ข้อมูลที่ส่งไม่ถูกต้อง กรุณาตรวจสอบแล้วลองอีกครั้ง",
    "retryable": false
  }
}
```

Live mode off (no `BMA_LIVE_ASSESS`), `503`:

```json
{
  "error": {
    "code": "assessment_unavailable",
    "message": "ระบบประเมินใช้งานไม่ได้ชั่วคราว กรุณาลองอีกครั้ง",
    "retryable": true
  }
}
```

A timeout returns `504` with `code: "timeout"` and the message `ใช้เวลานานเกินไป กรุณาลองอีกครั้ง`. The `503` and timeout outcomes were also reproduced by calling `createLiveAssess` with a missing `kiro-cli` executable and with a 1-second deadline. They returned `assessment_unavailable` and `timeout`, and no result data.

## Check that Kiro really ran

With `BMA_DEVELOPER_MODE=1`, the response carries an `x-request-id` header. Read the trace with it:

```bash
curl -s http://127.0.0.1:3201/api/dev/trace/<x-request-id>
```

The trace lists six steps: `classify`, `retrieve`, `analyze`, `decide`, `generate`, `validate`. In the sample run, `classify` took about 11.6 s and `generate` took about 15 s. These are the two Kiro calls. The trace holds rule and source IDs only, never resident text or model output.

Trace data is for developers. Leave `BMA_DEVELOPER_MODE` unset on any public deployment.

## Related

- Kiro invocation: `packages/api/src/kiro/invoke.ts`
- Live composition: `packages/api/src/compose.ts`
- Route and error table: `packages/api/src/assess/route.ts`, `packages/api/src/assess/errors.ts`
