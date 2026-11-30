# U001 P0 screen designs (S01–S11)

Design exports for the BMA-Ready P0 journey. They are layout references only. They contain no model responses, and every runtime value appears as a yellow labelled slot.

Source prompts: [Open Design screen prompts](../../../tasks/B001/event-day/OPEN-DESIGN-SCREENS.md) · [User journeys](../../../tasks/B001/event-day/USER-JOURNEYS.md) · [Typography contract](../../../DESIGN.md#thai-and-english-typography)

> [!NOTE]
> This folder sits outside U001's `owned_paths` in [`.mbu-flow/plan.yaml`](../../../.mbu-flow/plan.yaml). MOB should confirm or move it.

## Screens

| File | Screen | Variants |
| --- | --- | --- |
| [S01-welcome.html](S01-welcome.html) | Welcome and journey selection | default |
| [S02-describe.html](S02-describe.html) | Describe the business | valid, whitespace-only, over 2,000 |
| [S03-clarify.html](S03-clarify.html) | Clarify one material fact | area, filing method, unknown area |
| [S04-evaluating.html](S04-evaluating.html) | Evaluate a request | waiting |
| [S05-overview.html](S05-overview.html) | Assessment overview | not_ready, needs_information, unsupported, ready (complete-data variant only) |
| [S06-checklist.html](S06-checklist.html) | Checklist and declarations | list, empty |
| [S07-source.html](S07-source.html) | Source detail | drawer, source unavailable |
| [S08-edit.html](S08-edit.html) | Edit and reassess | edit sheet |
| [S09-out-of-scope.html](S09-out-of-scope.html) | Outside pilot | district, applicant/filing, premises, area above 300 m² |
| [S10-handoff.html](S10-handoff.html) | Official handoff | three channels |
| [S11-recovery.html](S11-recovery.html) | Error recovery | 400, 503, 504, network loss |

S06 shows its desktop frame as a full scrolling page because four checklist rows do not fit in 900 px. In S01 every variant has desktop (1440×900) and mobile (360×800) frames. In the other files, the first variant has both frames and later variants are mobile only. S07 is the exception: both its variants have desktop and mobile frames. Implementation notes for each screen are at the end of its page.

## How to view

Open the files from this folder in a browser. They load fonts from `presentation/assets/fonts/`, so keep the repository layout intact.

The logo is [`assets/bma-ready-logo-light-transparent.png`](assets/bma-ready-logo-light-transparent.png). It is a copy of `assets/brand/bma-ready-logo-light.png` with the white background, the paper inside the mark and the letter counters made transparent, so the page colour shows through. The original brand file is unchanged.

## Design tokens used

Cream `#FAF6E9`, ink `#1F2A22`, green `#1F6B3F`, Kanit 400/600 for Thai (U+0E00–0E7F) and Inter for Latin text and digits, an 8 px spacing rhythm, actions at least 44 px tall, and a 3 px focus outline.

## Verification status

Checked on 2026-11-30 against contract `public-v2-rc2` (SHA-256 `9028e8a7…9c51`).

| Check | Result |
| --- | --- |
| axe-core 4.10.3, WCAG 2.0–2.2 A/AA rules, all 11 files | 0 violations |
| Layout probe: clipped desktop content, mobile horizontal overflow, unlabelled fields, missing `alt`, missing headings, targets under 24 px | 0 findings |
| Text contrast, 12 colour pairs | All at least 4.5:1. Lowest is the slot label at 4.81:1 |
| Status copy against the contract | Each of the four statuses has its own Thai label |

Not checked yet:

- 200% browser zoom and a screen-reader pass (VoiceOver). The frames are fixed-size mock-ups, so these checks belong to the built pages.
- Review of the Thai copy by a Thai reader.
- Document names and reasons in S06 are placeholders. They must come from the reviewed U003 catalog.
