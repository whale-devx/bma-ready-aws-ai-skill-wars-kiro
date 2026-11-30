# U003 source register for EH0207 and EH0206, 30 November 2026

**Status: draft.** U003 read every source below on 30 November 2026 (Bangkok). No human reviewer is recorded, so every record in [`registry.json`](../packages/knowledge/data/registry.json) stays `draft` and both routes return `dataStatus: "partial"`. The app cannot return `ready` with this data.

This note explains the registry revision `u003-registry-2026-11-30-r1` (SHA-256 `70e7d4c3bfc3760ae459f34c693202bbca001933fe133fde608c439f2fb82378`). It applies the [public contract](../contracts/public.md) `public-v2-rc2`. The JSON is the source of truth for IDs; this note records how they were derived.

## Scope

A new fixed-location café or restaurant in Ratchathewi, filed in person by a Thai natural person, with an area above 0 and at most 300 m². Fees are not recorded.

## Sources read

| Source | Issuer | Locator used | Effective date | How it was read |
| --- | --- | --- | --- | --- |
| [GOV.BKK notification service (EH0207)](https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf) | BMA, GOV.BKK citizen manual | Conditions, service channels, document list items 1–14 | Unknown (`null`) | Fetched as HTML |
| [GOV.BKK new licence service (EH0206)](https://gov.bangkok.go.th/ServiceDetail?id=8e02a846-0fb9-438a-a35a-60c458937e2b) | BMA, GOV.BKK citizen manual | Conditions, service channels, document list items 1–17 | Unknown (`null`) | Fetched as HTML |
| [Licence process flowchart](https://foodsanitation.bangkok.go.th/assets/uploads/guidelines/document/20221219_52218.pdf) | Food Sanitation Division, Health Department, BMA | PDF page 1, step 3, forms column | Unknown (`null`); document dated 15 Dec 2022 | Page 1 rendered and read visually |
| [Ordinance amendment No. 2, B.E. 2569](https://foodsanitation.bangkok.go.th/assets/uploads/document/document/20260410_27078.pdf) | Royal Gazette, copy hosted by the Food Sanitation Division | Vol. 143, special part 85 ง, p. 74 (PDF p. 1), clauses 2–3 | 31 Mar 2026 (clause 2: the day after publication on 30 Mar 2026) | Page 1 rendered and read visually |

Each registry source ID is one locator in one of these documents, for example `gb-eh0207-doc-10` is EH0207 document item 10. The registry has 37 source IDs, 17 items and 36 rules.

## Route thresholds

| Threshold | Value | Basis | Status |
| --- | --- | --- | --- |
| `threshold-notification-max-area` | 200 m² inclusive selects EH0207; above 200 m² selects EH0206 | Conditions on both GOV.BKK pages | Candidate until a reviewer is recorded |
| `threshold-pilot-max-area` | 300 m² inclusive | Pilot scope in the contract | Not an official threshold |

Areas are compared as integer millionths of a square metre, so 200.000001 m² selects EH0206.

## Document items

Numbers are the item positions in each GOV.BKK document list.

| Item ID | EH0207 | EH0206 | Applies to the pilot case |
| --- | --- | --- | --- |
| `thai-id-card` | 1 | 1 | Yes, when the applicant is Thai |
| `application-form` | 3 | 4 | Yes. The form number is withheld (see below) |
| `name-change-certificate` | 4 | 5 | Unknown. Only if the applicant changed name or married; no contract question covers this, so it is optional and `unresolved` |
| `house-registration-applicant` | 5 | 6 | Yes |
| `house-registration-premises` | 6 | 7 | Yes |
| `food-hygiene-training` | 8 | 11 | Yes |
| `premises-right-evidence` | 10 | 13 | Yes. Any listed evidence type, such as owner consent, title deed, purchase or lease. A lease is not mandatory |
| `medical-certificate` | 12 | 15 | Yes |
| `location-sketch-map` | 13 | 16 | Yes |
| `premises-plan-or-photos` | 14 | 17 | Yes |
| `land-use-notice` | — | 9 | Yes, licence route only |
| `juristic-person-certificate` | 2 | 2 | No, juristic persons only |
| `foreign-passport-work-permit` | 1 | 3 | No, foreign applicants only |
| `vehicle-registration-book` | 7 | 8 | No, food trucks only |
| `vehicle-owner-consent` | 11 | 14 | No, food trucks only |
| `power-of-attorney` | 9 | 12 | No, delegated filing only |
| `building-control-permit` | — | 10 | No, premises above 300 m² only, which is outside the pilot |

U003 interpretations to review:

- EH0206 item 2 lists the juristic-person certificate without "กรณีนิติบุคคล". The registry still applies it only to juristic persons, as EH0207 item 2 does.
- EH0207 item 1 offers a passport and work permit for foreign applicants. The registry splits this into two items with the same source.
- An unknown fact never excludes an item. For example, if filing is unknown, power of attorney is returned as applicable with an unknown condition.

## Form references

Both application form references are `pending_confirmation` with `resolvedValue: null`. No item label or rule statement contains a form number.

| Reference | Observed values | Why it is pending |
| --- | --- | --- |
| `form-eh0206-application` | EH0206 item 4: สอ. 2. Flowchart step 3: สอ.1 | The sources disagree. Amendment clause 3 leaves licence forms to a Governor's announcement, which was not located |
| `form-eh0207-application` | EH0207 item 3: สอ.1 | No conflict observed. Amendment clause 3 moves notification forms to the ordinance annex, which U003 has not read |

## Open questions

1. Which licence application form does the Governor currently prescribe under amendment clause 3?
2. Does the notification annex rename form สอ.1? The [staged research](../tasks/B001/review-staging/knowledge-2026-11-29/README.md) reports รสอ.1; U003 has not checked it.
3. Neither GOV.BKK page states an effective date. Confirm with the issuer before marking any record reviewed.
4. Who reviews these records? A record becomes `reviewed` only when `reviews` in the JSON holds an actual reviewer name and date.

## Interface for U004

Import from `packages/knowledge/src/index.ts`.

| Export | Purpose |
| --- | --- |
| `knowledgeStore.loadCatalog()` | Global catalog and `revision`. Returns `{ ok: false }` on any load or schema failure (map to 503) |
| `knowledgeStore.loadRules(serviceId, facts)` | Route-scoped `RuleSet` plus `revision`, `pendingFormReferences` and `handoff` channels |
| `unknownItemIds(catalog, ids)` | Declared IDs missing from the catalog (map to 400) |
| `decidePilot(facts)` and `selectRoute(areaMicro)` | Route and scope decision with reason codes |
| `decideStatus({ eligibility, rules, request, mode })` | Status, reasons and expected item states |
| `validateAssessment(raw, ctx)` | Synchronous vetting of the model value; `{ ok: false }` maps to 503 |
| `createKnowledgeStore(loader)` | Store over another registry, for tests |

`validateAssessment` checks readiness as if the mode were `live`, because the contract's `ValidationContext` has no mode. The caller must not show `ready` in `fixture` mode.

## Verification

Run `bun test ./packages/knowledge/tests` from the project root. The `ready` cases use a synthetic reviewed registry built in `tests/helpers.ts`; it is never bundled or served.
