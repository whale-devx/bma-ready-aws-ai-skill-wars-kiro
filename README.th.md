# BMA-Ready

[English](README.md)

สำหรับวันแข่ง 30 พฤศจิกายน เปิด [prompt เริ่มงานใน Kiro](tasks/B001/event-day/FIRST-START.th.md), [ชุด issue ที่กรอกไว้แล้ว](tasks/B001/event-day/ISSUE-PACKET.md) และ [ผลตรวจความพร้อม](tasks/B001/event-day/READINESS.md)

Repo นี้ใช้เตรียม BMA-Ready ก่อนแข่งวันที่ 30 พฤศจิกายน 2569 มีโค้ดตั้งต้นที่รัน health check ได้ แผนงาน หลักฐานกฎ และชุดนำเสนอ วันแข่งให้สร้าง repo ส่งผลงานใหม่ คัดลอกเฉพาะไฟล์ และทำ commit แรกหลัง 09:45 น. ตามเวลาไทย

## งานของทีม

ทีมเลือก **Kiro CLI แบบ headless** เป็น AI runtime ฝั่ง backend ของ `POST /api/assess` สำหรับ B001 โดย U004 ดูแลการเรียก CLI และ credential ของงาน การทดสอบผ่านแอปด้วยบัญชีวันแข่งยังรอผล [มติและรายละเอียด runtime](DESIGN.md#assessment-ai-runtime)

| งาน | ผู้รับผิดชอบ |
|---|---|
| [MOB เตรียมก่อน 30 พ.ย.](MOB-CHECKLIST.md) | MOB เตรียมร่าง contract หลักฐานกฎและอินพุตทดสอบ ก่อนยืนยันขอบเขตหลังเปิดโจทย์ |
| [U001 · Frontend](tasks/B001/issues/U001.th.md) | [Thanathat Surakhup](https://github.com/iThanathat) |
| [U002 · AI engine](tasks/B001/issues/U002.th.md) | [Saharat Paynok](https://github.com/bytesbanana) |
| [U003 · Knowledge](tasks/B001/issues/U003.th.md) | [thanakit-pi](https://github.com/thanakit-pi) |
| [U004 · API](tasks/B001/issues/U004.th.md) | [whale-devx](https://github.com/whale-devx) |
| เดโมและส่งผลงาน | สมาชิกทั้ง 4 คน (All) |

[แผน B001 และร่าง GitHub Issues ทั้ง 16 เรื่อง](tasks/B001/README.th.md) · [แผนวิจัยและเกณฑ์เดโม](RESEARCH-AND-PLAN.th.md) · [Pitch deck](presentation/BMA-Ready.pdf)

## Requirements

- Bun 1.4.5, available on PATH.
- Node 22, available on PATH. Development tooling requires it.

## Quick start

```sh
bun install --frozen-lockfile
bun run dev --hostname 127.0.0.1 --port 3100
```

Open [the local workspace](http://127.0.0.1:3100). The health endpoint is `GET /api/health`. Its OpenAPI document is available at `/api/openapi/json`.

## Neon services

This workspace uses Neon Postgres for the source registry and a private `uploads` bucket for object storage. The project and branch are recorded in `.neon`; the bucket policy is in [neon.ts](neon.ts).

1. From the workspace root, use `neon env pull` to load credentials for the linked branch. Bun reads the root `.env.local` (or `.env`) for the Next.js server and Drizzle commands. See [.env.example](.env.example) for the service variable names.
2. Use `bun run db:generate` after editing [the schema](packages/api/src/db/schema.ts), inspect the generated SQL in `packages/api/drizzle`, then use `bun run db:migrate` to apply it. The application uses the pooled URL. Drizzle Kit uses the direct URL when available. Use `bun run db:check` to check migration metadata.
3. Start the app. Visit [database readiness](http://127.0.0.1:3100/api/health/database) and [storage readiness](http://127.0.0.1:3100/api/health/storage). These server-side probes check the migrated columns and private bucket, returning HTTP 200 on success or 503 when unavailable.
4. Run `bun run storage:smoke` for a private object write, read-back and cleanup using a fresh synthetic key.

## Checks

```sh
bun run typecheck
bun run lint
bun test
bun run build
```

End-to-end tests, using system Chrome:

```sh
PLAYWRIGHT_CHANNEL=chrome bun run test:e2e
```

Or, with Playwright's Chromium:

```sh
bun x playwright install chromium
bun run test:e2e
```

## Documentation

- [Workspace guide](START-HERE.md)
- [Knowledge vault](knowledge-vault/INDEX.md)

## Current status

The product assessment, verified rules and live Kiro adapter await MOB recovery of `contracts/public.md`. Health checks prove the scaffold only.
