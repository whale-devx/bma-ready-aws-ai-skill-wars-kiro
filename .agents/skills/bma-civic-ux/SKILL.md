---
name: bma-civic-ux
description: "Design and review accessible Thai-first civic-service screens, responsive forms, clarification and checklist states; use for UI design, implementation and UX review."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "80"
  owner: "U001"
  status: "reference-draft"
---

# bma-civic-ux

## Trigger

Design and review accessible Thai-first civic-service screens, responsive forms, clarification and checklist states; use for UI design, implementation and UX review.

## Goal

Build an understandable preparation journey, not a government portal clone.

## Allowed evidence

Approved brand assets and tokens, PRD, frozen API contract, local UI fixture, and applicable accessibility guidance. Never infer service requirements from a mockup.

## Inputs

Current screen, target viewport, contract response/error states and approved design references.

## Workflow

1. Inspect the existing visual identity and UI ownership. Map input, loading, clarification, result, unsupported and recovery states before styling.
2. Use semantic HTML, explicit labels, meaningful headings, keyboard controls and accessible focus. Use `lang="th"`, readable Thai line height, logical DOM order and text plus icons for status.
3. Ask one material question at a time with a clear unsure option when supported. Preserve previous answers; let residents edit and rerun without stale results.
4. Show ready/not ready/unknown distinctions, relevant source links, data status and mode. Never use a fabricated percentage or imply approval. Distinguish retryable network failure from invalid input.
5. Check WCAG 2.2 AA applicable criteria: contrast, reflow, focus, target size, labels and status announcements. Prefer larger touch targets and reduced motion. Verify both approved themes; keep core journey usable without animation.
6. Develop against injected fetch or the UI fixture; test at 360px, desktop, keyboard-only, reduced motion, timeout and changed input. Keep third-party packages out unless Mob approves.

## Outputs

UI implementation or annotated review, severity-ranked issues, exact checks and observed results.

## Failure handling

If a contract field is missing or branding conflicts with accessibility, report the issue and propose a reviewed correction. Do not change frozen interfaces or hide warnings.

## Acceptance checks

- [ ] Thai question with unknown option can be answered by keyboard.
- [ ] At 360px, content does not overflow and next action remains visible.
- [ ] Timeout preserves the input; sample and fixture notices are readable.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [DGA government website standards / implementation resources](https://standard.dga.or.th/sd-g1-tools/)
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [GOV.UK Design System question pages](https://design-system.service.gov.uk/patterns/question-pages/)
- [GOV.UK Design System check answers](https://design-system.service.gov.uk/patterns/check-answers/)
