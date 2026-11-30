# BMA-Ready


For the 30 November kickoff, open the [first-start Kiro prompt](tasks/B001/event-day/FIRST-START.md), [prefilled issue packet](tasks/B001/event-day/ISSUE-PACKET.md) and [event readiness checks](tasks/B001/event-day/READINESS.md).

This repo is used to prepare BMA-Ready before the competition on 30 November 2026. It contains starter code that can run a health check, the work plan, rule evidence, and the presentation materials. On competition day, create a new submission repo, copy over only the files, and make the first commit after 09:45 Thai time.

## Team tasks

B001 uses **headless Kiro CLI** as the backend AI runtime for `POST /api/assess`. U004 owns the CLI integration and the event credentials. Testing the app with the competition-day account is still pending. [Runtime decision](DESIGN.md#assessment-ai-runtime)

| Task | Owner |
|---|---|
| [MOB preparation before 30 Nov](MOB-CHECKLIST.md) | MOB prepares the draft contract, rule evidence, and test inputs, before confirming the scope after the problem statement is released |
| [U001 · Frontend](tasks/B001/issues/U001.md) | [Thanathat Surakhup](https://github.com/iThanathat) |
| [U002 · AI engine](tasks/B001/issues/U002.md) | [Saharat Paynok](https://github.com/bytesbanana) |
| [U003 · Knowledge](tasks/B001/issues/U003.md) | [thanakit-pi](https://github.com/thanakit-pi) |
| [U004 · API](tasks/B001/issues/U004.md) | [whale-devx](https://github.com/whale-devx) |
| Demo and submission | All four team members |

[B001 plan and draft of all 16 GitHub Issues](tasks/B001/README.md) · [Research plan and demo criteria](RESEARCH-AND-PLAN.md) · [Pitch deck](presentation/BMA-Ready.pdf)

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

## Live assessment
`POST /api/assess` fails closed with 503 until the demo machine opts in. Set `BMA_LIVE_ASSESS=1` to compose the engine, the reviewed knowledge registry and headless Kiro CLI. This needs `kiro-cli` on `PATH` with the event credential in `KIRO_API_KEY`.

```sh
BMA_LIVE_ASSESS=1 BMA_DEVELOPER_MODE=1 bun run dev --hostname 127.0.0.1 --port 3100
```

Each Kiro call has a 45-second deadline by default. Set `BMA_KIRO_TIMEOUT_MS` (1000 to 120000) to change it. Unit tests use a synthetic model and never call Kiro. Only a run with this switch on counts as live Kiro evidence.
## Developer Mode trace
Developer Mode is for the presenter on the demo machine. It is off by default. When off, `POST /api/assess` sends no `x-request-id` header and `GET /api/dev/trace/:requestId` returns 404.

```sh
BMA_DEVELOPER_MODE=1 bun run dev --hostname 127.0.0.1 --port 3100
```

With it on, each `POST /api/assess` response carries an `x-request-id` header. Read the redacted trace with `GET /api/dev/trace/<that id>`. The trace holds step status, duration, counts, rule or source IDs, a short reason code for a skipped or failed step, and the number of Kiro calls counted at the adapter. It never holds resident text, prompts or model output. The public response body does not change. Traces are kept in memory (last 100) and are lost on restart.

The trace records Classify, Retrieve, Analyze, Decide, Generate and Validate. A skipped or failed step carries a short reason code, for example `no_route_needs_information`, `rules_unavailable` or `explain_timeout`. Kiro calls are counted at the adapter.

To rehearse a rule registry failure on the demo machine, also set `BMA_FAULT_REGISTRY=1`. It is honoured only together with `BMA_DEVELOPER_MODE=1`, and every assessment that reaches the registry then returns 503 `assessment_unavailable`.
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
