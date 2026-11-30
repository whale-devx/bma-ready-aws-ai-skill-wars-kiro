# U004 API and integration design

Draft pending the shared contract and fixture review.

U004 owns the headless Kiro CLI subprocess adapter for U002's invocation port. Compose it behind the same-origin assessment endpoint during integration. Unit tests use an injected transport and clock. Event smoke uses the server-side event credential, a bounded deadline and a validated CLI response. [Runtime decision](../../../DESIGN.md#assessment-ai-runtime)

Exclusive paths: `packages/api/src/`, `packages/api/tests/`, `apps/web/src/app/api/`, `tests/integration/`, `README.md`.

Proposed test double: `packages/api/tests/fixtures/collaborators.ts`.

Planned cross-unit construction dependencies: none. Shared inputs must be available at B001 kickoff.
