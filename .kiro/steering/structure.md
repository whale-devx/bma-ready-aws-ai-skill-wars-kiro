---
inclusion: always
---

# Structure and ownership

[ภาษาไทย](structure.th.md)

Start every new request with [Prompter](../skills/prompter/SKILL.md) and wait for explicit user confirmation of the proposed prompt before routing or execution. Follow the [required workflows in AGENTS.md](../../AGENTS.md#required-workflows) for Markdown and GitHub content, branch and PR creation, and Auto model selection.

## Unit ownership

For a B001 unit assignment, open the matching delivery skill (`agent-unit-001` through `agent-unit-004` in `.kiro/skills`). Each calls [skill-routing](../skills/skill-routing/SKILL.md) with the deliverable and acceptance criterion. For a request that only asks which skill to use, start with the router directly.

- **U001** owns `packages/ui/src`, the tests for that package, and the literal web page paths in `apps/web`.
- **U002** owns `packages/engine` code and tests, and the prompts.
- **U003** owns `packages/knowledge` code, tests and data, and `knowledge-vault`.
- **U004** owns `packages/api` code and tests, the Next API handler, and the integration tests.

## MOB ownership
MOB owns these files. Units must not edit them directly and should request changes instead.
- Manifests (`package.json` files)
- Contracts
- `bun.lock`
- Shared tokens

## Documentation
Docs are drafts until contract recovery is complete. Do not treat them as authoritative before then.
