---
name: bma-rule-extraction
description: "Convert reviewed official Thai service manuals into atomic conditional rules with actor, applicability and provenance; use for the curated service directory."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "86"
  owner: "U003"
  status: "reference-draft"
---

# bma-rule-extraction

## Trigger

Convert reviewed official Thai service manuals into atomic conditional rules with actor, applicability and provenance; use for the curated service directory.

## Goal

Express sourced administrative requirements in testable, minimal rule records.

## Allowed evidence

Reviewed official evidence records only, approved rule schema and service identifiers.

## Inputs

Source register, exact service scenario, rule contract, controlled question IDs/options and reviewed source locator.

## Workflow

1. Split the source into actor eligibility, required documents, conditional evidence, process information and exceptions. Only encode supported categories in the existing rule schema.
2. Produce one atomic requirement per rule with stable ID, scoped service ID, condition and source record. Map unconditional requirements to the contract’s null condition when appropriate.
3. Preserve logical alternatives and qualifiers. “กรณีมอบหมาย” must not become a universal document requirement. Identity documents listed as alternatives are not all mandatory.
4. Match conditions to approved question IDs and values. If an AND/OR expression or exception cannot be faithfully represented, flag a Mob contract limitation rather than flattening it.
5. Record source section and the reviewer’s interpretation in owned documentation. A conditional record with unresolved scope remains excluded from verified runtime data.
6. Create true/false/unknown applicability tests and examples with fictional user facts. Review the mapping with another authorized team member before using it as verified guidance.

## Outputs

Curated JSON rules compatible with the frozen contract, source mapping, tests and excluded/ambiguous conditions.

## Failure handling

If the schema cannot represent the rule correctly, do not alter the shared contract mid-Bolt or mark it verified; request a reviewed decision.

## Acceptance checks

- [ ] Delegation evidence appears only for the delegation case.
- [ ] Unknown condition does not silently become false.
- [ ] Alternative ID documents are not represented as mandatory simultaneous items.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [BMA service RM03: same-registry move](https://gov.bangkok.go.th/ServiceDetail?id=59abc65d-98f3-4ed8-9b84-ecec2bd70e4f)
- [BORA civil registration manual](https://www.bora.dopa.go.th/callcenter1548/guidebook)
- [BORA guidance on change of residence](https://stat.bora.dopa.go.th/callcenter1548/A131_voice.htm)
- [JSON Schema object validation](https://json-schema.org/understanding-json-schema/reference/object)
- [MBUFlow independent units](https://github.com/whale-devx/mbu-flow-skills/blob/main/skills/mbu-flow/references/UNITS.md)
