# B001 MOB preflight

Status: draft. Workspace inspected on 2026-11-26 (Bangkok).

MOB owns pre-event preparation through 29 November 2026 Bangkok time in the [team preparation repository](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro). The candidate contract, reviewed sources and three input cases are listed below. On 30 November, MOB confirms the announced scope and records the contract decision. The team creates the submission repository on event day and makes its first commit after 09:45 Bangkok time using a fresh history.

## Adopted B001 contract

At 2026-11-30 07:09 Bangkok time (UTC+07:00), `whaly-devx` approved `public-v2-rc2` as the B001 public contract. The [public contract](contracts/public.md) contains the exact bytes of the [approved candidate](contracts/candidates/public-v2-rc2.md). The [B001 plan](.mbu-flow/plan.yaml) pins SHA-256 `9028e8a752bad8c12350206fe9e78a5a1e3e8f1dfa4f4c75c968740a100b9c51`.

## Contract and evidence review, 2026-11-29 (Bangkok)

| Item | Evidence and decision |
|---|---|
| Search for v1 | Compared the expected SHA-256 against 56,643 Markdown/text files and entries in 8 project-related ZIPs under the local workspace, Downloads, Desktop and Documents. Checked the nearby workshop Git history, connected GitHub and Drive searches, mail and relevant project chats. The PRD and plan repeat the expected digest. None of the inspected sources yielded matching bytes or explicit MOB approval. Unavailable or unindexed sources remain possible. |
| Replacement | [public-v2-rc1](contracts/candidates/public-v2-rc1.md), prepared in the authorized Kiro environment. Proposed SHA-256 `20b60101fdc87120af0fe8dab0bdb8936b5075b0de65b7b049d432265ef40308`. |
| MOB decision | 2026-11-29 pre-event disposition: retain the candidate for review. The requester delegated the choice (“follow your rec”); the recommended option was to retain the draft. MOB deferred adoption at that review. |
| Rules | [Official-source review of EH0207 and EH0206](knowledge-vault/food-premises-routing.th.md). Coverage includes the area boundary and selected document conditions. The new-license form number remains open. |
| Input-only HTTP bodies | [Missing area](tasks/B001/inputs/area-unknown.json), [200 m²](tasks/B001/inputs/area-200.json), [200.01 m²](tasks/B001/inputs/area-200-01.json). Input envelopes were checked against the candidate types. Live endpoint behavior remains to be measured during integration. |

## Remaining MOB decisions

- [ ] On event day, record the new submission repository and first commit in the [B001 handoff](tasks/B001/README.md). The preparation checkout contains the v3 scaffold, specs and supporting evidence.
- [x] Adopt the B001 contract and record its exact SHA-256 in the plan. Verify with `shasum -a 256 contracts/public.md`.
- [ ] Confirm Kiro skill discovery and event-permitted account and model access. Kiro CLI 3.6.2 is present and `kiro-cli whoami` exited successfully. The project has the 12 BMA skills plus MBUFlow, Git FlowKit, GitHub Markdown Studio and Intelligent Model Router under `.kiro/skills/`. Tool-free Kiro CLI calls returned scaffold source during setup. The application adapter still needs a bounded assessment smoke and an observed mode.
- [x] Review the two official food-premises routing thresholds, applicability, channels and the 200 m² boundary. See the dated review above for partial coverage and the unresolved form reference.
- [ ] Select one P0 journey. Record the scope decision and approve the shared fixtures against the adopted contract, including service IDs, area representation, unknown handling, errors, coverage, provenance, inference modes, ports, and response examples. Keep shared configuration and contract bytes fixed during B001.
- [ ] Put an approved test double at each plan path. Confirm each unit can start from its own test double with sibling implementations absent. Run the independent suite at unit acceptance. Resolve write-path and shared configuration conflicts before parallel construction.
- [ ] Have the policy owner reconcile the existing v2 allowed paths with the proposed v3 package paths before generating tickets. Reconcile the draft intent ID and ticket keys with canonical project history. Update the plan with the verified repository and unit readiness. Run MBUFlow validation before generating an offline ticket preview.
- [ ] After independent unit checks pass, integrate through U004 and record actual contract, clean-start live E2E and submission verification evidence per PRD §§19 and 24.
