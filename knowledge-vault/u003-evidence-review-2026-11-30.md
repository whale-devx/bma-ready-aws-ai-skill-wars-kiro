# U003 evidence review worksheet for EH0207 and EH0206, 30 November 2026

**Status: awaiting reviewer sign-off.** This worksheet prepares the human review that issue [#9](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues/9) needs. U003 (Kiro, working for @thanakit-pi) wrote the registry and this check, so it is not an independent review. Every record in [`registry.json`](../packages/knowledge/data/registry.json) stays `draft` until a reviewer signs off below.

The worksheet covers registry revision `u003-registry-2026-11-30-r1` (SHA-256 `70e7d4c3bfc3760ae459f34c693202bbca001933fe133fde608c439f2fb82378`). The [source register](u003-source-register-2026-11-30.md) explains how the records were built.

## How to review

1. Open each source in the [source check](#source-check) and confirm it still shows what the table says.
2. Spot-check rule rows against the cited locator. Rows marked `differs` or `needs a decision` need your attention first.
3. Accept or reject each [interpretation](#interpretations-to-accept-or-reject) and each [proposed correction](#proposed-corrections).
4. Fill in the [sign-off](#sign-off). U003 then records your review in `registry.json` and sets only the approved records to `reviewed`.

## Source check

U003 re-read every source on 2026-11-30 at 12:01 (Bangkok).

| Document | Registry source IDs | How it was checked | Result |
| --- | --- | --- | --- |
| [GOV.BKK notification service (EH0207)](https://gov.bangkok.go.th/ServiceDetail?id=929784a3-ad8c-495c-84cf-3dec63d380bf) | `gb-eh0207-cond`, `gb-eh0207-chan`, `gb-eh0207-doc-01` to `-14` | Fetched as HTML again. Same page size as the first read (11,586 bytes). Conditions, channels and all 14 document items compared below | Matches. No effective date is stated |
| [GOV.BKK new licence service (EH0206)](https://gov.bangkok.go.th/ServiceDetail?id=8e02a846-0fb9-438a-a35a-60c458937e2b) | `gb-eh0206-cond`, `gb-eh0206-chan`, `gb-eh0206-doc-01` to `-17` | Fetched as HTML again. Same page size as the first read (13,834 bytes). Conditions, channels and all 17 document items compared below | Matches. No effective date is stated |
| [Licence process flowchart](https://foodsanitation.bangkok.go.th/assets/uploads/guidelines/document/20221219_52218.pdf) | `hd-flow-2022-step3` | Downloaded again; SHA-256 `0d6196300c70ab3a2b04747b0b9f8ed652d4a57bacb3d521817b161967350657` matches the file read visually earlier. Page 1, step 3 lists the application form with a different form code from EH0206 item 4. Footer date 15/12/65 (15 Dec 2022) | Matches |
| [Ordinance amendment No. 2, B.E. 2569](https://foodsanitation.bangkok.go.th/assets/uploads/document/document/20260410_27078.pdf) | `rg-2026-food-premises-amend-2` | Downloaded again; SHA-256 `ea8b8acb568a4137c0af43186ddeba18f447afc7d601378340193d7af501c6cf` matches the file read visually earlier. Vol. 143, special part 85 ง, p. 74, dated 30 Mar 2026. Clause 2: in force the day after publication. Clause 3: notification forms follow the ordinance annex; licence forms follow a Governor's announcement | Matches. Effective date 2026-03-31 |

Every `gb-` source ID is cited by at least one rule below. The flowchart and the amendment are cited by the form references.

## Rule check

The source text is paraphrased in English from the Thai original. "Required" is the rule's flag when its condition applies.

| # | Rule | Route | Source IDs | Source says | Condition in registry | Required | Result | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `rule-eh0207-route-area` | EH0207 | `gb-eh0207-cond` | Premises up to 200 m² apply for a notification certificate at the district Environment and Sanitation section where the premises are located, or BMA OSS | always | no | matches |  |
| 2 | `rule-eh0206-route-area` | EH0206 | `gb-eh0206-cond` | Premises above 200 m² apply for a licence at the district Environment and Sanitation section where the premises are located, or BMA OSS | always | no | matches |  |
| 3 | `rule-eh0207-handoff` | EH0207 | `gb-eh0207-chan` | In person at the Environment and Sanitation section of any of the 50 district offices, Mon–Fri 08:00–16:00; or BMA OSS online, 24 hours | always | no | differs | Cites only the channels list, which says any of the 50 districts. The "district where the premises are located" wording comes from the conditions paragraph (C1) |
| 4 | `rule-eh0206-handoff` | EH0206 | `gb-eh0206-chan` | In person at the Environment and Sanitation section of any of the 50 district offices, Mon–Fri 08:00–16:00 except public holidays; or BMA OSS online, 24 hours | always | no | differs | Same as the EH0207 handoff rule (C1) |
| 5 | `rule-eh0207-thai-id-card` | EH0207 | `gb-eh0207-doc-01` | Thai national ID card, or passport and work permit (foreign applicant) | nationality = thai | yes | needs a decision | Item 1 is split into two registry items (I2) |
| 6 | `rule-eh0206-thai-id-card` | EH0206 | `gb-eh0206-doc-01` | Thai national ID card | nationality = thai | yes | matches |  |
| 7 | `rule-eh0207-juristic-person-certificate` | EH0207 | `gb-eh0207-doc-02` | Juristic-person certificate (juristic person), with the representative's ID card or passport and work permit | applicantType ≠ natural_person | yes | matches |  |
| 8 | `rule-eh0206-juristic-person-certificate` | EH0206 | `gb-eh0206-doc-02` | Juristic-person certificate (no case qualifier stated) | applicantType ≠ natural_person | yes | needs a decision | Source states no juristic-person qualifier (I1). The shared label also mentions the representative's ID, which EH0206 item 2 does not list (C3) |
| 9 | `rule-eh0207-foreign-passport-work-permit` | EH0207 | `gb-eh0207-doc-01` | Thai national ID card, or passport and work permit (foreign applicant) | nationality ≠ thai | yes | needs a decision | Item 1 is split into two registry items (I2) |
| 10 | `rule-eh0206-foreign-passport-work-permit` | EH0206 | `gb-eh0206-doc-03` | Passport and work permit (foreign applicant) | nationality ≠ thai | yes | matches |  |
| 11 | `rule-eh0207-application-form` | EH0207 | `gb-eh0207-doc-03` | Notification application form (form code given) | always | yes | matches | Form code withheld; see form references |
| 12 | `rule-eh0206-application-form` | EH0206 | `gb-eh0206-doc-04` | Licence application form (form code given) | always | yes | matches | Form code withheld; see form references |
| 13 | `rule-eh0207-name-change-certificate` | EH0207 | `gb-eh0207-doc-04` | Name-change or marriage certificate (if any) | unknown (not asked) | no | matches | Optional; applicability stays unknown (I4) |
| 14 | `rule-eh0206-name-change-certificate` | EH0206 | `gb-eh0206-doc-05` | Name-change or marriage certificate (if any) | unknown (not asked) | no | matches | Optional; applicability stays unknown (I4) |
| 15 | `rule-eh0207-house-registration-applicant` | EH0207 | `gb-eh0207-doc-05` | Copy of the applicant's house registration | always | yes | matches |  |
| 16 | `rule-eh0206-house-registration-applicant` | EH0206 | `gb-eh0206-doc-06` | Copy of the applicant's house registration (householder's copy) | always | yes | differs | Source requires the householder's copy; the shared label omits it (C2) |
| 17 | `rule-eh0207-house-registration-premises` | EH0207 | `gb-eh0207-doc-06` | Copy of the house registration of the premises | always | yes | matches |  |
| 18 | `rule-eh0206-house-registration-premises` | EH0206 | `gb-eh0206-doc-07` | Copy of the premises' house registration (householder's copy) | always | yes | differs | Source requires the householder's copy; the shared label omits it (C2) |
| 19 | `rule-eh0207-vehicle-registration-book` | EH0207 | `gb-eh0207-doc-07` | Vehicle registration book showing approval for food-truck use (food truck) | premisesType ≠ fixed_food_premises | yes | needs a decision | Condition covers any non-fixed premises; source says food truck only (I3) |
| 20 | `rule-eh0206-vehicle-registration-book` | EH0206 | `gb-eh0206-doc-08` | Vehicle registration book (food truck) | premisesType ≠ fixed_food_premises | yes | needs a decision | Condition covers any non-fixed premises; source says food truck only (I3) |
| 21 | `rule-eh0207-food-hygiene-training` | EH0207 | `gb-eh0207-doc-08` | Food-sanitation training certificate of the operator and food handlers | always | yes | matches |  |
| 22 | `rule-eh0206-food-hygiene-training` | EH0206 | `gb-eh0206-doc-11` | Food-sanitation training certificate of the operator and food handlers | always | yes | matches |  |
| 23 | `rule-eh0207-power-of-attorney` | EH0207 | `gb-eh0207-doc-09` | Power of attorney (delegated filing) with ID copies of both parties | filing ≠ self | yes | matches |  |
| 24 | `rule-eh0206-power-of-attorney` | EH0206 | `gb-eh0206-doc-12` | Power of attorney with ID copies of both parties (if any) | filing ≠ self | yes | matches |  |
| 25 | `rule-eh0207-premises-right-evidence` | EH0207 | `gb-eh0207-doc-10` | Evidence of ownership or right to use the building or area, e.g. consent, title deed, purchase contract, lease | always | yes | matches |  |
| 26 | `rule-eh0206-premises-right-evidence` | EH0206 | `gb-eh0206-doc-13` | Evidence of ownership or right to use the building or area, e.g. consent, title deed, purchase contract, lease, building-use consent | always | yes | matches |  |
| 27 | `rule-eh0207-vehicle-owner-consent` | EH0207 | `gb-eh0207-doc-11` | Vehicle owner's or possessor's consent (food truck) | premisesType ≠ fixed_food_premises | yes | needs a decision | Condition covers any non-fixed premises; source says food truck only (I3) |
| 28 | `rule-eh0206-vehicle-owner-consent` | EH0206 | `gb-eh0206-doc-14` | Vehicle owner's or possessor's consent (food truck) | premisesType ≠ fixed_food_premises | yes | needs a decision | Condition covers any non-fixed premises; source says food truck only (I3) |
| 29 | `rule-eh0207-medical-certificate` | EH0207 | `gb-eh0207-doc-12` | Medical certificate of the operator and food handlers | always | yes | matches |  |
| 30 | `rule-eh0206-medical-certificate` | EH0206 | `gb-eh0206-doc-15` | Medical certificate of the operator and food handlers | always | yes | matches |  |
| 31 | `rule-eh0207-location-sketch-map` | EH0207 | `gb-eh0207-doc-13` | Sketch map of the premises location | always | yes | matches |  |
| 32 | `rule-eh0206-location-sketch-map` | EH0206 | `gb-eh0206-doc-16` | Sketch map of the premises location | always | yes | matches |  |
| 33 | `rule-eh0207-premises-plan-or-photos` | EH0207 | `gb-eh0207-doc-14` | Plan or photos of the inside and outside of the premises | always | yes | matches |  |
| 34 | `rule-eh0206-premises-plan-or-photos` | EH0206 | `gb-eh0206-doc-17` | Plan or photos of the inside and outside of the premises | always | yes | matches |  |
| 35 | `rule-eh0206-land-use-notice` | EH0206 | `gb-eh0206-doc-09` | Land-use or land-use-change notice under the Bangkok comprehensive plan | always | yes | matches |  |
| 36 | `rule-eh0206-building-control-permit` | EH0206 | `gb-eh0206-doc-10` | Building-control permit evidence (premises above 300 m²) | area > 300 m² | yes | matches |  |

Summary: 25 rules match, 4 differ and 7 need a decision.

## Thresholds and form references

| Record | Registry value | Source check | Result |
| --- | --- | --- | --- |
| `threshold-notification-max-area` | 200 m² inclusive selects EH0207; above 200 m² selects EH0206 | EH0207 conditions say up to 200 m²; EH0206 conditions say above 200 m² | Matches. Approve to move it from candidate to reviewed |
| `threshold-pilot-max-area` | 300 m² inclusive, pilot scope | Contract scope, not an official threshold. EH0206 item 10 separately mentions premises above 300 m² | Matches. Stays `contract_scope`; no review needed |
| `form-eh0206-application` | `pending_confirmation`, no value | EH0206 item 4 and flowchart step 3 give different form codes; the Governor's announcement under amendment clause 3 was not located | Matches. Must stay pending |
| `form-eh0207-application` | `pending_confirmation`, no value | EH0207 item 3 gives one form code; the amendment annex was not read | Matches. Stays pending until the annex is checked |

## Interpretations to accept or reject

- **I1.** EH0206 item 2 lists the juristic-person certificate without "กรณีนิติบุคคล". The registry applies it only when the applicant is not a natural person, as EH0207 item 2 does. Rejecting this would make it required for every licence applicant.
- **I2.** EH0207 item 1 offers a Thai ID card, or a passport and work permit for foreign applicants. The registry splits it into `thai-id-card` (Thai applicant) and `foreign-passport-work-permit` (non-Thai applicant), both citing `gb-eh0207-doc-01`.
- **I3.** The vehicle items apply in the registry when the premises are anything other than fixed food premises. The sources say "food truck". This has no effect in the pilot, because non-fixed premises are unsupported.
- **I4.** The name-change or marriage certificate is "if any". The contract has no question for it, so it is optional with unknown applicability and never blocks `ready`.
- **I5.** An unknown fact never excludes an item. For example, power of attorney stays applicable but unconfirmed when filing is unknown.
- **I6.** Fees and processing times are on both pages but are not recorded.

## Proposed corrections

The registry is unchanged. If you accept a correction, U003 makes it in the same PR that records your review.

- **C1. Handoff rules.** Add `gb-eh0207-cond` and `gb-eh0206-cond` to the two handoff rules, because the "district where the premises are located" wording comes from the conditions paragraph. The channels list says any of the 50 district offices. Decide which wording residents should see.
- **C2. House registration on the licence route.** EH0206 items 6 and 7 require the householder's copy (ฉบับเจ้าบ้าน), but the shared labels omit it. Either add the qualifier to the labels or split the items by route.
- **C3. Juristic-person label.** The shared label mentions the representative's ID, which only EH0207 item 2 lists. This has no effect in the pilot, because the item is excluded for natural persons.

## Sign-off

The reviewer fills this in. Leave a record out of "Approved" if you have not checked it. U003 records only what is written here.

| Field | Value |
| --- | --- |
| Reviewer (GitHub handle and name) | |
| Review date | |
| Approved records (IDs, or "all rule rows except …") | |
| Interpretations accepted (I1–I6) | |
| Corrections accepted (C1–C3) | |
| Records rejected or to re-check | |
