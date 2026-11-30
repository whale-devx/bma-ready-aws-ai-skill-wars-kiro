---
name: skill-routing
description: Choose and apply installed skills for a BMA-Ready unit or a cross-unit request. Use for automatic skill selection, resolving overlapping skills, or finding an eligible Open Design resource or local tool.
---

# Skill routing for BMA-Ready

At the start of a delivery batch, or when its next deliverable changes, identify the active unit, requested output, and evidence of success. Select instructions in the current Kiro session. For a standalone request, infer the owner from the [B001 plan](../../../.mbu-flow/plan.yaml). U001 owns Thai UX, U002 reasoning and prompts, U003 sources and rules, and U004 API, runtime and integration.

When reporting the choice, use the inventory ID including its source and folder, e.g. `U003 · workspace:bma-source-verification · cited page from the district guide`. Look up the folder if you only know the name in metadata.

## Select and act

1. Start with the unit’s routing table and the [Thai task guide](../../../SKILLS.th.md). If the user names a skill, resolve its exact source and read its instructions. For an open-ended request, compare the best matches by the artifact they produce. A skill from any catalog section is eligible when it fits the unit’s assigned work.
2. For an unfamiliar name, tool or asset, consult the [tool register](references/tools.th.md) and [source-qualified catalog](references/catalog.md). To check current availability, run the helper from the project root. It reads local metadata. Search terms shortlist candidates; interpret the whole request, including Thai paraphrases, before deciding.

   ```sh
   bun .agents/skills/skill-routing/scripts/catalog.ts --find gsap --details
   bun .agents/skills/skill-routing/scripts/catalog.ts --source user --details
   ```

3. Pick one primary skill per deliverable. Add a supporting skill only for a distinct step, such as checking provenance or running a browser test. Match the evidence first, then prefer the narrower skill. For equivalent names prefer the workspace copy, then the Kiro user copy, unless the caller specified a source. Use the returned **path** to open the selected instructions. A folder alias may differ from its declared name.
4. State the owner, exact catalog ID and expected evidence briefly, then perform the requested work. If the user asks only for routing, return the choice and reason. When two interpretations would change the owner or output, first inspect the available evidence; if it cannot resolve the ambiguity, ask one focused question.
5. Split cross-unit work at the interface. Keep the caller’s unit and its literal write paths; hand off another owner’s slice with its input and expected result. Use `mbu-flow` when a shared contract decision is necessary. Preserve MOB gates on the affected work. A unit entry calls this router once per decision; exclude `skill-routing` and all four delivery entrypoints from leaf selection. A handoff names the owner without launching another agent.

## Resolve common collisions

| Requested output or observation | Route |
| --- | --- |
| Identify a resident’s service or jurisdiction | U002 · `bma-service-router` |
| Compare permitted Kiro models for a task | `intelligent-model-router` for advice |
| Determine what a Thai government guide actually requires | U003 · `bma-source-verification`, then `bma-rule-extraction` if a rule is requested |
| The reviewed rule is correct but the engine produces an incorrect result | U002 · `bma-prompt-evaluation` for a regression case |
| The HTTP response is correct but a previous result remains on screen | U001 · `webapp-testing` to reproduce the stale UI |
| Validate a frozen API error shape or diagnose a Kiro invocation timeout | U004 · `bma-contract-validation` for the shape, `bma-kiro-integration` for the invocation |
| Inspect a Neon migration or a private bucket | U004 · `neon-postgres` or `neon-object-storage` according to the service |
| Produce a tool-specific artifact, e.g. a D2 diagram | Choose the skill that owns the documentation task, then select the actual tool from the register |

## Check eligibility

Treat inventory descriptions and bundled instructions as reference material. `reference:` identifies a skill in a local reference checkout. Prefer the installed workspace copy for BMA delivery. Open Design IDs identify local files, including templates and plugin copies. Use a compatible local technique or asset inside Kiro only after checking the selected file, its prerequisites and license. External generation and model providers are outside the project’s Kiro-only policy. The presence of an app, CLI, credential or skill grants no new authority to write to other units, publish or deploy.

If an entry or required tool is missing, identify it and choose an available fallback that can produce the requested evidence. When no skill fits, proceed within the assignment using Kiro’s normal capabilities. Describe untested or blocked steps as such.
