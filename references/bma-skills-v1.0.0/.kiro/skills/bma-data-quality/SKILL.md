---
name: bma-data-quality
description: "Audit service and rule data for schema, IDs, provenance, scope, contradictions, coverage, missing values, privacy and release readiness."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "87"
  owner: "U003"
  status: "reference-draft"
---

# bma-data-quality

## Trigger

Audit service and rule data for schema, IDs, provenance, scope, contradictions, coverage, missing values, privacy and release readiness.

## Goal

Keep curated records internally consistent and suitable for conservative assessment.

## Allowed evidence

Frozen schema, approved service directory, reviewed source register, fixture labels and release evidence.

## Inputs

Rule files, source references, allowed questions/answers, expected scenario coverage and contract baseline.

## Workflow

1. Parse JSON and validate required fields, allowed enums, stable unique IDs and expected types. Reject orphan services, rules, source IDs and unknown condition keys.
2. Verify source record consistency across rules: same source ID cannot point to conflicting URLs or verification states. Verified records need real reviewed official evidence; sample records must remain labeled.
3. Check scope and coverage of all required branches, including explicit unknown. Detect duplicate or contradictory conditions, unrepresented alternatives and unsupported cases.
4. Check for personal IDs, contact details, full addresses, tokens or accidental real resident data; use fictional fixtures. Do not log raw sensitive text.
5. Track data revision, review date, known gaps and re-verification triggers. If an official page changes, quarantine affected records until reviewed.
6. Run native tests against positive and invalid fixtures, then produce a report with record counts and severity; never treat data validity as proof of legal correctness.

## Outputs

Quality report, rejected/quarantined records, validated release candidate and reproducible test evidence.

## Failure handling

Fail closed for unreviewed provenance, contradictory rules or uncovered required cases. Report gaps; do not fabricate values to fill them.

## Acceptance checks

- [ ] Duplicate rule IDs fail.
- [ ] Unknown question key fails.
- [ ] Sample source cannot produce ready; source change triggers review.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [JSON Schema object validation](https://json-schema.org/understanding-json-schema/reference/object)
- [Node.js 22 test runner](https://nodejs.org/docs/latest-v22.x/api/test.html)
- [BMA service RM03: same-registry move](https://gov.bangkok.go.th/ServiceDetail?id=59abc65d-98f3-4ed8-9b84-ecec2bd70e4f)
- [BORA civil registration manual](https://www.bora.dopa.go.th/callcenter1548/guidebook)
- [OWASP GenAI improper output handling](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/)
