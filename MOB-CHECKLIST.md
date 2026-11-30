# B001 MOB preflight

Status: M1 update on 2026-11-30 (Bangkok). First inspected on 2026-11-26.

MOB owns pre-event preparation through 29 November 2026 Bangkok time in the [team preparation repository](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro). The candidate contract, reviewed sources and three input cases are listed below. On 30 November, MOB confirms the announced scope and records the contract decision. The team creates the submission repository on event day and makes its first commit after 09:45 Bangkok time using a fresh history.

## Adopted B001 contract

At 2026-11-30 07:09 Bangkok time (UTC+07:00), `whale-devx` approved `public-v2-rc2` as the B001 public contract. The [public contract](contracts/public.md) contains the exact bytes of the [approved candidate](contracts/candidates/public-v2-rc2.md). The [B001 plan](.mbu-flow/plan.yaml) pins SHA-256 `9028e8a752bad8c12350206fe9e78a5a1e3e8f1dfa4f4c75c968740a100b9c51`.

## Contract and evidence review, 2026-11-29 (Bangkok)

| Item | Evidence and decision |
|---|---|
| Search for v1 | Compared the expected SHA-256 against 56,643 Markdown/text files and entries in 8 project-related ZIPs under the local workspace, Downloads, Desktop and Documents. Checked the nearby workshop Git history, connected GitHub and Drive searches, mail and relevant project chats. The PRD and plan repeat the expected digest. None of the inspected sources yielded matching bytes or explicit MOB approval. Unavailable or unindexed sources remain possible. |
| Replacement | [public-v2-rc1](contracts/candidates/public-v2-rc1.md), prepared in the authorized Kiro environment. Proposed SHA-256 `20b60101fdc87120af0fe8dab0bdb8936b5075b0de65b7b049d432265ef40308`. |
| MOB decision | 2026-11-29 pre-event disposition: retain the candidate for review. The requester delegated the choice (“follow your rec”); the recommended option was to retain the draft. MOB deferred adoption at that review. |
| Rules | [Official-source review of EH0207 and EH0206](knowledge-vault/food-premises-routing.md). Coverage includes the area boundary and selected document conditions. The new-license form number remains open. |
| Input-only HTTP bodies | [Missing area](tasks/B001/inputs/area-unknown.json), [200 m²](tasks/B001/inputs/area-200.json), [200.01 m²](tasks/B001/inputs/area-200-01.json). Input envelopes were checked against the candidate types. Live endpoint behavior remains to be measured during integration. |

## Remaining MOB decisions

- [x] On event day, record the new submission repository and first commit in the [B001 handoff](tasks/B001/README.md). Recorded on 2026-11-30: root `57191f5` at 10:05:16 ICT. See the [scope record](tasks/B001/event-day/SCOPE-RECORD.md). The preparation checkout contains the v3 scaffold, specs and supporting evidence.
- [x] Adopt the B001 contract and record its exact SHA-256 in the plan. Verify with `shasum -a 256 contracts/public.md`.
- [x] Confirm Kiro skill discovery and event-permitted account and model access. Kiro CLI 3.6.2 is present and `kiro-cli whoami` exited successfully. The project has the 12 BMA skills plus MBUFlow, Git FlowKit, GitHub Markdown Studio and Intelligent Model Router under `.kiro/skills/`. Tool-free Kiro CLI calls returned scaffold source during setup. The application adapter still needs a bounded assessment smoke and an observed mode. On 2026-11-30 at 11:17 MOB confirmed the logged-in account as the event credential. A bounded synthetic smoke through the U004 adapter passed at 11:19 with Kiro CLI 3.7.1, after the parser fix in pull request #21. See the [smoke record](tasks/B001/event-day/SMOKE-AND-LOG-EXPORT.md). MOB confirmed at 11:25 that the Activity Log is exported from the Kiro IDE Command Palette (Cmd+Shift+P).
- [x] Review the two official food-premises routing thresholds, applicability, channels and the 200 m² boundary. See the dated review above for partial coverage and the unresolved form reference.
- [x] Select one P0 journey. Record the scope decision and approve the shared fixtures against the adopted contract, including service IDs, area representation, unknown handling, errors, coverage, provenance, inference modes, ports, and response examples. Keep shared configuration and contract bytes fixed during B001. Done on 2026-11-30: MOB approved the café readiness journey in the [scope record](tasks/B001/event-day/SCOPE-RECORD.md) and the four sample-data test doubles from commit `034e68b`.
- [ ] Put an approved test double at each plan path. Confirm each unit can start from its own test double with sibling implementations absent. Run the independent suite at unit acceptance. Resolve write-path and shared configuration conflicts before parallel construction. Progress on 2026-11-30: all four doubles exist and MOB approved them, and each unit suite runs on its own (`bun test ./packages/<unit>/tests`: ui 2, engine 2, knowledge 2, api 54 pass) with no cross-unit imports. The suite run at unit acceptance is still to come.
- [ ] Have the policy owner reconcile the existing v2 allowed paths with the proposed v3 package paths before generating tickets. Reconcile the draft intent ID and ticket keys with canonical project history. Update the plan with the verified repository and unit readiness. Run MBUFlow validation before generating an offline ticket preview. Progress on 2026-11-30: the plan now names the repository and marks all four units ready. MOB then set `.mbu-flow/policy.yaml` `allowed_paths` to the 20 owned paths in the plan, and `mbu.py validate` returned `valid: true` for 4 units and 4 tickets. The intent ID, ticket keys and offline ticket preview are still open.
- [ ] After independent unit checks pass, integrate through U004 and record actual contract, clean-start live E2E and submission verification evidence per PRD §§19 and 24.
