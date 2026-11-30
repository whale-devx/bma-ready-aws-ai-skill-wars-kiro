# MBUFlow GitHub templates

Status: **manual templates for the preparation repository.** These are manual GitHub templates, not a change to MBUFlow's ticket generator or policy.

## Use the existing source of truth

- [MBUFlow skill](../.kiro/skills/mbu-flow/SKILL.md): Mob → Bolt → independent Units → verification → knowledge handoff.
- [MOB checklist](../MOB-CHECKLIST.md) and [B001 backlog](../tasks/B001/README.md): existing decisions, deadlines, 16 manual cards, ownership and closure criteria.
- [Plan](../.mbu-flow/plan.yaml) and [policy](../.mbu-flow/policy.yaml): draft contract and unit paths; automation disabled and repository allowlist empty.
- Kiro specs (`.kiro/specs/u001/` through `u004/`) remain the detailed requirements/design/task source. Issues link to the spec instead of copying it.

## Choose a form

| Form | Existing work | Gate or handoff |
| --- | --- | --- |
| 01 MOB gate | MOB-01 / MOB-02 | Review scope/repo; approve exact contract digest and shared fixtures before construction. |
| 02 Bolt / Unit task | U001-01..03, U002-01..02, U003-01..02, U004-01..02 | Independent test with approved double; hand revision and evidence to U004. |
| 03 Blocker / bug | Existing card comment first; separate issue only if needed | Escalate affected work and decision to MOB when shared scope/contract drifts. |
| 04 Integration gate | U004-03 | Accept four unit revisions and test real end-to-end behavior; report to MOB. |
| 05 Demo / submission | DEMO-01..04 | Verify card-specific artifact and submission evidence. |

Use original card titles/IDs, e.g. `[U002-01] Extract facts and choose follow-up questions from Thai input`. Search open AND closed issues before creating one; record the real issue link in the existing backlog. Card IDs are not GitHub issue numbers. Use the existing 16 cards, not an extra set of 16 generated issues or an extra issue for every unit. Do not treat the four helper ticket stubs as additional backlog. The current policy's four-ticket-per-intent limit applies to helper creation; this guide does not authorize that helper.

## Operational rules

1. MOB owns shared/protected paths, freezes the contract and approves ownership. A SHA-256 alone does not establish approval. Contract/ownership drift stops affected work until MOB decides; never edit policy to bypass it.
2. Use the owner from the existing card (MOB role, named Unit owner, or all four teammates for DEMO), target time in Bangkok (ICT/+07:00), dependencies and objective. Suggested priority P0/P1/P2 and status Backlog → Ready → In progress → Review → Done (Blocked when needed) are tracking conventions, not new repository settings. Assign only real members and use existing labels if available; these forms deliberately do not auto-assign people or labels.
3. Unit readiness requires an approved contract, non-overlapping paths and ready doubles. Link the spec/FR/test IDs and record exact command, exit code, commit and observed result. Hand off revision and limitations to U004. Keep shared fixtures and configuration fixed.
4. U004 verifies clean-start live Kiro, source grounding, changed input, missing information and dependency failures. Fixture/replay evidence must be labeled separately. Attach only redacted evidence. Update the original card with final results rather than duplicate AI/knowledge issues.
5. PRs reference the issue number. Use `Closes #123` only when all criteria are accepted and the PR targets the default branch; otherwise use an ordinary reference and close manually after acceptance. PR approval is not a substitute for a live check. Do not merge an unapproved protected-path change.

## Example: existing B001 card

For U002-01: link the existing card and U002 spec; owner from backlog; blocked by MOB-02 until released; owned paths from the approved plan; record approved contract digest and `packages/engine/tests/fixtures/rules.json` once confirmed; link FR-02/FR-04 and use `bun test ./packages/engine/tests`. Missing area should produce a follow-up, not an invented value. Fixture results are independent unit evidence, not proof of a live Kiro call. Provide the observed revision and test output to U004. All fields remain pending until verified.

## GitHub behavior / limits

GitHub reads templates on the default branch. Preview the chooser after maintainer-approved merge, and copy only permitted files to the fresh event repository in accordance with event rules. Preparation history must not be reused for the event submission. Leave the blank-issue option available so the team can paste the prewritten cards without duplication or delay. On private repositories, GitHub form required-field validation is limited; the acceptance/PR review remains necessary. GitHub issue forms are not PR forms. This PR contains no live tickets, automation, repository settings or contract approval, and is not Kiro runtime or competition evidence.

## References (accessed 2026-11-29, ICT)

- [GitHub Docs — Syntax for issue forms](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms)
- [GitHub Docs — Form schema](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema)
- [GitHub Docs — Common validation errors](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/common-validation-errors-when-creating-issue-forms)
- [GitHub Docs — Configure template chooser](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository)
- [GitHub Docs — PR template](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository)
- [GitHub Docs — Link PR to issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
- [Kiro Docs — Specs](https://kiro.dev/docs/specs/)

