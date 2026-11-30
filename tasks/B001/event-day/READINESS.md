# Competition readiness · 30 November 2026, Bangkok

**Decision before opening: the team can start from this preparation kit. The live assessment and submission are still pending.** At inspection the current Git remote was the private preparation repository, created 29 November at 22:55 ICT. Its existing commits belong to preparation. Under the supplied notice, pre-built code, specifications and static reference data may be copied to a new event-day repository. A new repo name alone does not satisfy the timing and outcome-data rules. [Organizer notice](ORGANIZER-NOTICE.md)

## Checks performed before 09:45

| Check | Observed in the preparation checkout | Competition implication |
| --- | --- | --- |
| Runtime and dependencies | Bun 1.4.5, Kiro CLI 3.7.1; `bun install --frozen-lockfile` succeeded. | Event credential, permitted model and actual organizer log export still need a smoke test on the team laptop. |
| Scaffold checks | `bun run lint`, `bun run typecheck`, `bun run build` passed; `bun run test:unit` passed **2 health/API tests**; `PLAYWRIGHT_CHANNEL=chrome bun run test:e2e` passed **1 browser health test**. | Keep the scaffold for startup. Four independent unit suites and end-to-end assessment acceptance are separate work. |
| Production HTTP | Fresh local production server: `GET /api/health` returned **200**. `POST /api/assess` returned **405** on each of the missing, 200 and 200.01 m² input files. Current Next handler exports GET. | U004 must implement the POST adapter and integrate U001–U003. No stage-ready assessment or live trace exists from this run. |
| Typography | Chrome reported custom **Kanit** (7 glyphs) and **Inter** (20 glyphs) for the same rendered mixed-script string. | Confirm legibility, keyboard operation and HDMI projection on the stage machine. |
| Shared baseline | `mbu.py validate` stopped on missing `contracts/public.md`. Candidate SHA-256 is `20b60101fdc87120af0fe8dab0bdb8936b5075b0de65b7b049d432265ef40308`. Plan target is a placeholder; all four planned test doubles still require MOB release. | MOB-02 records the actual approved bytes, approver/time, owner paths and ready fixtures. A matching digest alone is not approval. |
| Tickets | 16 source cards and four applicable native templates. The preparation policy disables autonomous writes and has an empty repository allowlist. MOB-01/02 owner is @whale-devx, unit owners are named and all four share demo work. | Use [first start](FIRST-START.md) and its prefilled [issue packet](ISSUE-PACKET.md) in the actual event repository. Verify actual GitHub URLs and assignees. |
| Submission files | Prepared [PDF](../../../presentation/BMA-Ready.pdf) has nine pages: cover, seven content pages, thank-you. Editable [PPTX](../../../presentation/BMA-Ready.pptx) and [speaker notes](../../../presentation/STORYBOARD.md) exist. No event Activity Log JSON or backup demo video was identified amongst the project submission artifacts. | Update the deck to match what actually ran. Capture the demo, measure ≤3 minutes and check playback. Export real event log JSON. Test recipient access and retain the submission receipt by 14:00. |

The workspace also contains a [proposed RC2](../../../contracts/candidates/public-v2-rc2.md), SHA-256 `9028e8a752bad8c12350206fe9e78a5a1e3e8f1dfa4f4c75c968740a100b9c51`. It adds route-independent declaration-ID validation and explicit provider-failure cases. MOB-02 must record which exact candidate, if any, is adopted and synchronize its fixtures and plan. Both files are candidates.

## Does preparation breach the supplied rules?

**No breach was identified in the preparation work inspected.** The event submission repository was not the target of these checks or this push. The three rehearsal JSONs contain inputs, with an empty declarations list; the health screen calls a real endpoint. The pitch diagram at 200 and 200.01 m² illustrates an officially sourced rule. The proposed design frames and acceptance tables describe behavior to implement. Keep them labelled in the presentation. Do not connect any slide, stored text, test double, fixture response or replay to the live AI result. There is no competition-wide certification in a check of this checkout. The organizer's on-site brief and actual event history govern eligibility.

## Fresh Git handoff for MOB-01

1. On **30 Nov**, receive the brief and check Bangkok time. Use **09:46 ICT or later** for the first commit. Create the new GitHub repository empty, with no generated README, license or gitignore. Verify its owner/name is the event destination and the remote has no refs before the first push. Do not copy a clone, fork or Git history.
2. In a fresh directory initialize new history. Copy only reviewed files: the permitted scaffold and its dependencies/manifests/lockfile, required fonts and licenses, approved design/spec work, templates and cards, and reviewed static source material. Review test fixtures and research-only documents against the event instructions before inclusion. Exclude `.git`, nested checkouts, `.env.local`, credential stores, caches, raw logs and precomputed AI results. Inspect staged paths and contents before committing.
3. Make and push the new root commit with normal timestamps, record the remote URL, root SHA and time, and confirm judges will have access. The branch/list checks below are for the **event checkout**. The preparation repo intentionally has older history.
4. On reruns, inspect the already-created event repository and its root. If an early/unrelated commit is present, preserve the evidence and ask the organizer/MOB for disposition. Do not rewrite timestamps or history as a remedy.

Run in a fresh clone of the event repository with its branches and tags fetched:

```sh
git remote get-url origin
gh repo view --json nameWithOwner,createdAt,defaultBranchRef,visibility
git ls-remote --heads --tags origin
git rev-list --all --max-parents=0
git log --all --reverse --format='%H %aI %cI %s'
```

Compare the GitHub creation timestamp in **Bangkok time** with 30 Nov 2026. Confirm a single parentless root and that **every reachable commit** has author and committer timestamps strictly after `2026-11-30T09:45:00+07:00` (02:45:00 UTC). Check the remote default branch actually reaches that root. Preserve this evidence with MOB-01.

## On-site order of work

| Bangkok target | Lead | Observable gate |
| --- | --- | --- |
| 09:00–09:30 | All | Register for wristbands; check laptop, charging, HDMI, Wi-Fi, offline fonts and bring water/food. |
| 09:45–10:00 | MOB / DEMO-03 | Receive new brief and event credentials. Start the event session and verify the organizer's Activity Log export method. Create eligible repository/root and issue receipts. |
| By 10:25 | @whale-devx / MOB, with U003 | Select one P0, approve exact contract, owned paths and fixtures. Confirm reviewed route evidence, limits and a bounded backend Kiro smoke. Resolve access or publication blockers. |
| By 11:40 | Four Unit owners | Run independent acceptance against frozen doubles. Record revision, command, exit status, time and limitations. Send four handoffs to U004. |
| By 12:25 | @whale-devx / U004 | Rebuild and run missing → 200 → 200.01 via actual Kiro. Check changes to source IDs, partial coverage, skipped stages, timeout, 503 and stale results. Retain redacted traces. |
| By 13:30 / 13:40 | All | Rehearse the full ten-minute slot and seven-minute narrative; lock deck, record and play the ≤3-minute backup, export actual JSON, inspect for secrets according to the organizer's instructions. |
| By 13:50 / 14:00 | All / DEMO-04 | Test all four artifacts as a recipient, submit by 14:00 and capture the receipt. Be ready for random order from 14:45. |

## Evidence the judges can inspect

| Points | Demonstration | Evidence still required |
| ---: | --- | --- |
| 30 | Run the complete user journey and a changed input on the stage laptop throughout the slot. | Timed ten-minute rehearsal and actual end-to-end HTTP/browser run. |
| 25 | Explain which facts Kiro classified, which reviewed rules were retrieved, which advice Kiro generated and how code validated it. | Correlated real trace for the two routes, a clarification and a failure. |
| 20 | Show why variable Thai descriptions and incomplete facts matter before a Bangkok café owner visits the district. | Source-backed comparison and a clearly labelled hypothesis for anything unmeasured. |
| 15 | Present the user, official handoff and a pilot measuring missed items or repeat visits; scale by reviewing another service/district. | Seven-minute timing, feasible owner/partner hypothesis and Q&A rehearsal. |
| 10 | Let a judge change the area and inspect a source using Thai UI, keyboard and readable mixed-script type. | Screen/projector, narrow-width, focus, recovery and task-completion observations. |
