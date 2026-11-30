# U002 AI engine design

Draft pending the shared contract and fixture review.

Use U004's invocation port for the selected headless Kiro CLI runtime. Request `classify` for Thai fact extraction and `explain` when reviewed service rules are available. Return a clarification for missing area before service-specific retrieval. Use an injected fake invocation and reviewed rules fixture in unit tests. [Runtime decision](../../../DESIGN.md#assessment-ai-runtime)

Exclusive paths: `packages/engine/src/`, `packages/engine/tests/`, `packages/engine/prompts/`.

Proposed test double: `packages/engine/tests/fixtures/rules.json`.

Planned cross-unit construction dependencies: none. Shared inputs must be available at B001 kickoff.
