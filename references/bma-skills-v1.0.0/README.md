# BMA-Ready Skills v1 — research reference

Exactly 12 custom BMA skills, catalog 80–91. This reference edition is for the team to review/re-author with Kiro, not evidence of compliance with the event's Kiro-only AI policy. It is not a byte-identical copy of the earlier Deep Research ZIP. No target application repository was edited. The prior AI-DLC archive was inspected for the proposed contract; the current repository's approved version takes precedence.

## Install / review

1. Extract into a temporary directory, not directly over existing skills.
2. Compare each draft to existing `.kiro/skills/` in your repository, especially `bma-readiness` and `bma-unit-delivery` if they already exist. Preserve human edits; do not overwrite automatically.
3. Ask Kiro to inspect the actual PRD, unit specs and approved contract, review sources, and finalize each skill in its matching `.kiro/skills/<name>/SKILL.md` folder. The team approves shared changes before parallel work.
4. In Kiro IDE or CLI, check discovery and invoke relevant skills by slash command, for example `/bma-readiness`. For custom agents, review the documented `skill://` resource configuration if needed.
5. Run the included structural validator (`python3 validate.py`) and actual unit tests from the target repository. Python is optional verification tooling, not a runtime application dependency. Use Node's built-in test runner for the app. Verify real Kiro inference on the demo machine separately.

## Catalog

| ID | Skill | Owner |
|---|---|---|
| 80 | `bma-civic-ux` | U001 |
| 81 | `bma-thai-copywriting` | U001 |
| 82 | `bma-readiness` | U002 |
| 83 | `bma-service-router` | U002 |
| 84 | `bma-prompt-evaluation` | U002 |
| 85 | `bma-source-verification` | U003 |
| 86 | `bma-rule-extraction` | U003 |
| 87 | `bma-data-quality` | U003 |
| 88 | `bma-contract-validation` | U004 |
| 89 | `bma-kiro-integration` | U004 |
| 90 | `bma-unit-delivery` | Shared |
| 91 | `bma-demo-readiness` | Shared |

## Kiro authoring prompt

Read SOURCES.md, MANIFEST.json and the twelve reference drafts. Use them as research input only. Verify first-party sources and the actual approved PRD, Kiro specs, MBUFlow ownership and frozen contract. Finalize twelve skills with the original names and owners. Keep descriptions distinct, instructions actionable, no additional application dependencies, no other AI providers and no automatic shared file edits. Create synthetic eval cases and test skill discovery and relevant behavior; report actual commands and observed results. Keep source verification separate from readiness; never convert sample data to verified merely because it has a URL. Stop on contract conflicts. Do not claim installation, inference or tests passed without evidence.

## Status

Structural validation and archive integrity only. Kiro import, actual app implementation, official rule review and live inference are not verified here. No government approval or claimed impact. All sample cases are fictional/non-contractual.
