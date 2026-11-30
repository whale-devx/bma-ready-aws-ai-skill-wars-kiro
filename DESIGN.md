# BMA-Ready v3 workspace design

The local scaffold serves a Thai status page and a same-origin health check. The assessment contract and source-backed journeys are pending MOB review.

## Related documents
- [PRD.md](PRD.md)
- [START-HERE.md](START-HERE.md)
- [MOB-CHECKLIST.md](MOB-CHECKLIST.md)
- [Applicant journeys, operator paths and edge cases](tasks/B001/event-day/USER-JOURNEYS.md)
- [Screen inventory and individual Open Design prompts](tasks/B001/event-day/OPEN-DESIGN-SCREENS.md)

## Workspace
The repository is a Bun workspace with strict TypeScript.

| Path | Purpose |
| --- | --- |
| `apps/web` | Next 16 application using React 19 and Tailwind 4 |
| `packages/ui` | Shared UI package (`@bma/ui`) |
| `packages/api` | API package (`@bma/api`), served through a Next API handler |
| `packages/engine` | Engine package |
| `packages/knowledge` | Knowledge package |
| `knowledge-vault` | Knowledge vault content |
| `packages/contracts` | Reserved for MOB-reviewed shared types and fixtures |
| `tests/integration` | Playwright browser smoke against the production server |

## Runtime shape
A single Next server runs on Bun. The API connects to Neon PostgreSQL through Drizzle ORM and Postgres.js. Its first migration creates the source registry described in PRD §10.1. The database probe checks the migrated table. A second server-side probe checks the private Neon Object Storage bucket over its S3-compatible endpoint. The web app transpiles `@bma/ui` and `@bma/api` from the workspace.

## Assessment AI runtime

**Team decision, 30 November 2026.** B001 will use **headless Kiro CLI** for AI inference behind `POST /api/assess`. Kiro CLI 3.7.1 was observed on the preparation machine. U004 still needs to demonstrate the application adapter with the event credential and an event-permitted model.

U002 requests `classify` through an injected invocation port to extract facts from Thai input. If the area is missing, the workflow returns a clarification. Once the route is known, U003 supplies reviewed rules and sources. U002 requests `explain` against that rule set, and U003 validates the result before U004 returns it. Code owns the area threshold and readiness status.

U004 runs the CLI as a bounded child process. Pass the prompt through stdin, use fixed arguments and a tool-free runtime profile, and parse the final assistant response from `--output-format stream-json` events before validating its schema. Keep the event credential on the server, isolate it from the preparation login, and terminate the subprocess at the request deadline. Count actual invocations in the redacted backend trace. The organizer's Kiro Activity Log JSON is a separate submission artifact. [Kiro headless reference](https://kiro.dev/docs/cli/headless/) · [U004 acceptance criteria](tasks/B001/issues/cards/U004-01.md)

## Thai and English typography

Use Kanit for Thai characters (U+0E00–U+0E7F, including Thai digits and combining marks). Use Inter for English, ASCII digits and shared Latin punctuation. In `พื้นที่ 200.01 m² · BMA OSS`, the Thai word uses Kanit and the number, unit and portal name use Inter. Apply this per glyph, including mixed text in one input, button or heading. Keep `lang="th"` on the Thai page and use `lang="en"` for English passages so assistive technology pronounces them correctly.

The web app bundles the existing licensed fonts locally via [global CSS](apps/web/src/app/globals.css). The Kanit faces are restricted to the Thai Unicode block and take precedence over Inter in the stack. Use regular 400 for body and semibold 600 for headings and controls. Give Thai body copy at least 1.6 line height, permit multiline labels, and test both scripts at 360 px and 200% zoom. In Open Design, split mixed-script text into styled runs when a frame cannot apply a Unicode font range. [Kanit license](presentation/assets/fonts/Kanit-OFL.txt) · [Inter license](presentation/assets/fonts/Inter-OFL.txt)

## Tooling
Biome handles lint and format, `tsc` handles typechecking, `bun test` runs unit and integration tests, and Playwright runs end-to-end tests against `http://127.0.0.1:3199`.

## Ownership
See `.kiro/steering/structure.md` for unit and MOB ownership.
