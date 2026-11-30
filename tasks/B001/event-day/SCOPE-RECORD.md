# B001 scope record

Status: draft for MOB confirmation. Prepared 2026-11-30 (Bangkok, UTC+07:00). Nothing here is approved until MOB records the decision on MOB-01.

## What changed from the original scope

None reported. The operator stated on 2026-11-30 that the organizer announced no changes to the B001 brief. The written [organizer notice](ORGANIZER-NOTICE.md) says expanded requirements would be announced at the venue, so confirm this on site before closing MOB-01.

## Rules that constrain the work (from the organizer notice)

- Submission closes at 14:00. The team's internal target is 13:50.
- Fabricated outcome data is prohibited, including preassigned AI predictions and hardcoded outputs. Test doubles stay under `tests/` paths and never reach a runtime or demo path.
- Deliverables: GitHub repository, Kiro Activity Log as JSON, backup video of at most three minutes (using it costs five points), and a pitch deck with at most eight content slides.

## P0 journey (proposed, needs MOB confirmation)

Café and restaurant readiness for a fixed food premises in Ratchathewi, using the two official routes in the [contract](../../../contracts/public.md):

- `food-premises-notification` (EH0207) for an area up to and including 200 m².
- `food-premises-license` (EH0206) for an area above 200 m² through 300 m².
- Missing area asks a question and returns no service.

Acceptance inputs: [missing area](../inputs/area-unknown.json), [200 m²](../inputs/area-200.json), [200.01 m²](../inputs/area-200-01.json).

P1 (not P0): export of the checklist (FR-10).

## Owners

| Card | Owner |
|---|---|
| MOB-01, MOB-02 | @whale-devx |
| U001-01, U001-02, U001-03 | @iThanathat |
| U002-01, U002-02 | @bytesbanana |
| U003-01, U003-02 | @thanakit-pi |
| U004-01, U004-02, U004-03 | @whale-devx |
| DEMO-01 to DEMO-04 | All four, with the lead function from each card |

## Open decisions

- MOB confirms or replaces the proposed P0 journey.
- MOB records whether this repository, which also held the preparation workspace, is acceptable as the event repository. Its single root commit is dated 2026-11-30T10:05:16+07:00, after 09:45. See the MOB-01 comment for details.
