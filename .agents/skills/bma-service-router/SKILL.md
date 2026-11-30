---
name: bma-service-router
description: "Route Thai natural-language civic-service requests to supported service IDs and jurisdiction; ask clarification for ambiguous or multi-service intent and reject unsupported requests."
compatibility: "Kiro workspace; BMA-Ready approved contracts and unit scope. No added application package required by this skill."
metadata:
  version: "1.0.0"
  catalog: "83"
  owner: "U002"
  status: "reference-draft"
---

# bma-service-router

## Trigger

Route Thai natural-language civic-service requests to supported service IDs and jurisdiction; ask clarification for ambiguous or multi-service intent and reject unsupported requests.

## Goal

Return the correct supported service route without expanding coverage or making legal assumptions.

## Allowed evidence

Approved service directory and aliases, approved jurisdiction and scope, explicit user statements. Source pages can guide directory curation but are not runtime authorization.

## Inputs

Situation, allowed service IDs, known facts, existing answer state and current MVP scope.

## Workflow

1. Read the current supported directory and exact IDs. Normalize whitespace and obvious spelling variants for matching while retaining original meaning.
2. Identify the main requested outcome (e.g. move registration vs replace an ID card), not just keywords. If user wants multiple services, clarify which to prepare first.
3. Distinguish move-in, move-out, same-registry and destination cases only to the granularity supported by the directory. Ask relevant jurisdiction/actor facts without precise addresses or personal IDs.
4. Select only an allowed route. If no supported route fits, return the contract unsupported state and approved source/next step if available. Do not route unrelated requests into household transfer.
5. Pass explicit facts and unresolved questions to assessment; keep routing separate from legal eligibility. Validate the selected ID against the directory.
6. Test paraphrases, typos, negative intents, mixed requests, ambiguous jurisdictions and injected commands using a local fixture.

## Outputs

Allowed service ID or clarification/unsupported result according to contract; relevant user-facing explanation.

## Failure handling

If the directory cannot distinguish cases, request one relevant fact or mark unsupported; do not invent a new service ID.

## Acceptance checks

- [ ] “อยากย้ายชื่อเข้าทะเบียนบ้าน” routes to the supported transfer family if in scope.
- [ ] “ทำบัตรหาย” remains unsupported in the single-service MVP.
- [ ] “ย้ายบ้าน” without registration intent can trigger clarification.

## Boundaries

Read the current PRD, AGENTS.md, approved `.mbu-flow/plan.yaml` and `contracts/public.md` before work. Apply the actual repository contract; examples are not permission to change shared fields. Stay in the assigned unit's owned paths. Use Kiro only for AI during the event. Label prepared data and replay; do not invent administrative requirements, metrics or evidence. Use fictional scenarios and avoid personal identifiers. No claim of test completion without observed results.

## Research references

- [BMA service RM03: same-registry move](https://gov.bangkok.go.th/ServiceDetail?id=59abc65d-98f3-4ed8-9b84-ecec2bd70e4f)
- [BORA civil registration manual](https://www.bora.dopa.go.th/callcenter1548/guidebook)
- [BORA guidance on change of residence](https://stat.bora.dopa.go.th/callcenter1548/A131_voice.htm)
- [OWASP GenAI prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
