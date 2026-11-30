---
inclusion: always
---

# Tech stack

## Runtime and server
- One Next.js 16 server runs on Bun 1.4.5. Elysia provides the API through a Next API handler. U004 runs headless Kiro CLI as a child process of that server for B001 assessment inference. [Runtime decision](../../DESIGN.md#assessment-ai-runtime)
- Bun workspaces manage the monorepo. TypeScript runs in strict mode.

## Frontend
- React 19 with HeroUI v3 and Tailwind CSS 4.
- Lucide icons always appear with a text label.

## Data fetching
- TanStack Query v5 with native `fetch`.
- Assessment requests are never retried automatically. Set `retry: false` for them.

## Contracts and content
- The assessment contract awaits recovery and MOB review. Do not change them without a MOB-approved change.
- Neon PostgreSQL stores source provenance. U004 owns the Drizzle schema and migrations under `packages/api`.
- Knowledge data is reviewed JSON. Do not add unreviewed JSON to the knowledge package.

## Tooling and process
- Use Kiro for project AI work.
- Keep runtime dependencies minimal. Prefer platform and Bun built-ins, and justify each new runtime dependency.

## Verification
- Build: Next build.
- Typecheck: `tsc --noEmit` at the root and in `apps/web`.
- Package tests: `bun test`.
- End-to-end tests: Playwright, served on `http://127.0.0.1:3199`.
- Lint and format: Biome.
