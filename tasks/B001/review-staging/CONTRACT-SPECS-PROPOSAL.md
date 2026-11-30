# B001 — Contract layer standards proposal (BS-02 / CS-01–21)

Status: **DRAFT / external discussion handoff / not approved**  
Owner for adoption: MOB (MOB-02)  
Consumers: U001 FE, U002 AI engine, U003 Knowledge, U004 API  
Scope: preparation repository only; no change to baseline, runtime code, unit ownership or dependencies.

This file records the proposed standards discussed by the team with ChatGPT. It is not Kiro-generated construction evidence or a new public contract. Use the team's authorized Kiro environment to review, produce the actual specs/schemas, and run tests; do not copy this external draft into the competition submission unless the event rules and MOB explicitly permit it. Do not mark any test as passed on the basis of this document.

## 1. Gate and authority

- Read [AGENTS](../../../AGENTS.md), [START-HERE](../../../START-HERE.md), [PRD](../../../PRD.md), [MOB checklist](../../../MOB-CHECKLIST.md), [B001 plan](../../../.mbu-flow/plan.yaml), [policy](../../../.mbu-flow/policy.yaml) and [B001 handoff](../README.md).
- [public-v2-rc1](../../../contracts/candidates/public-v2-rc1.md) is a candidate, not an adopted contract. The MOB checklist records missing v1 and pending adoption. If the actual adopted baseline differs, revise every example, test and schema against it.
- MOB owns and freezes shared schemas, types, ports, fixtures, tokens and config. Keep the original contract bytes intact; record the actual SHA-256 and explicit decision outside those bytes. No autonomous ticket creation or writes into protected paths. Do not introduce extra units or parallel competing definitions.
- Keep preparation history separate from the competition repository; follow the existing event-day first-commit and Kiro-only rules.

## 2. Base spec crosswalk

The previous discussion proposed BS-00 Product, BS-01 Architecture, BS-02 Contract, BS-03 Engineering, BS-04 FE, BS-05 UX, BS-06 AI orchestration, BS-07 AI evaluation, BS-08 Knowledge retrieval, BS-09 Data provenance, BS-10 BE, BS-11 Storage, BS-12 Security/privacy, BS-13 Testing, BS-14 Observability, BS-15 Delivery. These are coverage areas, not additional feature specs or tickets.

Extend BS-02 with the following contract coverage. Reuse the existing U001–U004 specs and steering; MOB decides which actual files are necessary.

| ID | Coverage | Proposed reference / approach | Priority |
|---|---|---|---|
| CS-01 | JSON syntax and media | RFC 8259; UTF-8 | P0 |
| CS-02 | Schema dialect | JSON Schema Draft 2020-12, verify validator support | P0 |
| CS-03 | HTTP API description | OpenAPI 3.1.x target, verify actual generated dialect | P0 |
| CS-04 | Request | AssessRequest schema and limits | P0 |
| CS-05 | Response | AssessSuccess schema and invariants | P0 |
| CS-06 | Errors | existing ErrorBody; RFC 9457 as optional future change | P0 |
| CS-07 | Validation | structural + semantic + evidence | P0 |
| CS-08 | HTTP status and headers | RFC 9110; preserve adopted mapping | P0 |
| CS-09 | Data types and enums | shared TS types, runtime schemas | P0 |
| CS-10 | AI inputs | classify/explain payload schemas | P0 |
| CS-11 | AI outputs | untrusted model payload schemas | P0 |
| CS-12 | AI and retrieval ports | typed interfaces and test doubles | P0 |
| CS-13 | Knowledge | registry, rule and source validation | P0 |
| CS-14 | Business rules | deterministic decision tables | P0 |
| CS-15 | State transitions | explicit readiness precedence and UI state | P0 |
| CS-16 | Logs / events | redacted stage/request metadata; dashboard deferred | P0 minimal |
| CS-17 | Configuration | required env names, startup validation, no secrets in repo | P0 |
| CS-18 | Security | bounded input, least privilege, untrusted content | P0 |
| CS-19 | Tests | shared examples, negative and parity checks | P0 |
| CS-20 | Versioning | approved baseline ID + SHA-256; breaking changes require MOB | P0 |
| CS-21 | Normalization / serialization | exact decimal, arrays and strings over wire | P0 |

## 3. Candidate HTTP and JSON contract

All values below are **candidate-derived**, not new authoritative requirements.

- Same-origin POST /api/assess; JSON object, UTF-8; body at most 16 KiB.
- Root keys: situation (required), answers and declaredItems (optional, default empty); reject extra keys including client-supplied mode/status/dataStatus.
- Trim situation; 1–2000 Unicode code points after trimming. Limit answers and declarations to 64; keys, values and IDs at most 80 code points.
- Use existing property names verbatim, including answer keys district, nationality, applicant_type, filing, premises_type, area_sqm and item.<id>. Do not globally rename keys. Use exact enums and nullability from the approved contract.
- area_sqm is a string: ASCII decimal matching `^(0|[1-9][0-9]*)(\.[0-9]{1,6})?$` or the literal `unknown`; positive if numeric. Compare integer millionths and reject JSON numbers in this field.
- declaredItems has unique known IDs; answers item.<id> = missing uses the same registry; reject unknown IDs and present/missing conflicts. Ignore previously known IDs that no longer apply after route edits. Structured answers override old prose; explicit unknown remains unknown. No unsupported inference of personal facts.
- JSON values on the wire are strings, booleans, numbers where allowed, objects, arrays or explicit null. Serialize internal BigInt as decimal strings and sets as arrays when passing data to Kiro. No undefined, NaN or Infinity. Keep dates per contract (YYYY-MM-DD for review dates); use RFC 3339 if timestamps are added to internal logs.
- Distinguish omission, null and unknown; do not silently treat them as interchangeable.

Existing input fixtures: [area unknown](../inputs/area-unknown.json), [200](../inputs/area-200.json), [200.01](../inputs/area-200-01.json). Use these first; add other cases only after MOB review.

Example request (illustrative, not a runtime test):

```json
{
  "situation": "ต้องการเปิดร้านกาแฟในเขตราชเทวี",
  "answers": {
    "district": "ratchathewi",
    "nationality": "thai",
    "applicant_type": "natural_person",
    "filing": "self",
    "premises_type": "fixed_food_premises",
    "area_sqm": "200.01"
  },
  "declaredItems": []
}
```

Success shape: serviceId (allowed service ID or null), status, questions, checklist, sources, dataStatus, mode, notice. Question, checklist item, source and their enums must use the approved definitions. mode, notice and source metadata are constructed by trusted code, not by the caller/model. No model-generated URLs, invented IDs or unsupported claims.

HTTP 200 is for a completed domain response, including unsupported and needs_information. Status precedence is unsupported > needs_information > not_ready > ready. A selected service is not a readiness decision. Partial coverage, material uncertainty or conflict blocks ready. Only genuine live inference plus full verified coverage and all applicable declarations can return ready. The present reviewed subset is partial; do not promise a ready result for it. Do not substitute fixture/replay on a live failure.

### Error mapping

| HTTP | error.code | retryable | Condition |
|---|---|---|---|
| 400 | invalid_request | false | invalid/malformed/oversized/non-JSON request, unknown ID or conflicting declaration |
| 503 | assessment_unavailable | true | registry load failure, provider failure or invalid model output |
| 504 | timeout | true | Kiro timeout |

Candidate example (not a test result):

```json
{
  "error": {
    "code": "invalid_request",
    "message": "ข้อมูลที่ระบุไม่ถูกต้อง",
    "retryable": false
  }
}
```

Return short Thai messages without raw exception details, credentials, subprocess output or prompts. U004 must test the actual Elysia validation and parsing error mapping rather than allow framework-default status/body to leak. U001 keeps editable input, distinguishes domain status from transport error, disables automatic assessment retries and allows explicit retry where appropriate. Ignore stale responses after a newer edit.

RFC 9457 and RFC 6901 field pointers are future options, not the current wire format; do not add fieldErrors, requestId in the body, 413/415/422/429 or new error codes without an approved contract change. Request correlation can initially remain internal.

## 4. Validation pipeline

| Gate | Responsibility | What to check |
|---|---|---|
| Transport | U004 | byte count, media type, malformed JSON, plain root object before expensive work |
| Structural | shared / U004 | required fields, enums, bounds, extra properties, uniqueness, pattern |
| Normalize | shared / U002 | trim, omitted defaults, exact decimal, explicit unknown precedence |
| Semantic | U002/U003 via approved ports | scope, known IDs, conflicting declarations and current applicability |
| Model boundary | U002/U004 | CLI event transport separate from classify/explain payload; parse untrusted output and validate both stages |
| Evidence | U003 | reviewed rules, complete applicable required items, registry source IDs and metadata, coverage and status invariants |
| Final response | U004 / U001 consumer check | public response/error shape and status mapping; no leaked/internal fields |

Structural schemas alone do not prove business semantics. Check trim and positive decimal exactly, cross-field conflicts and catalog membership separately. Ensure string/code-point counting and byte limits are consistent across validator and runtime. If format (URI/date) is relied on, verify actual assertion behavior or use explicit semantic checks.

Candidate decision cases (assuming other scope facts known): 0 < area <= 200 -> EH0207; 200 < area <= 300 -> EH0206; above 300 -> pilot unsupported; unknown -> clarification / no selected service if otherwise in scope; zero or invalid structured decimal -> 400. Scope restrictions and status precedence still apply. Verify this decision table against the adopted baseline and dated source review, not this draft.

## 5. AI and knowledge boundary

Retain the existing Kiro-only classify -> retrieve -> explain -> validate flow and injected ports. U002 does not directly spawn the CLI; U004 owns invocation and timeout; U003 owns loadRules and validateAssessment. Define separate stage schemas for input and output after MOB review; internal model fields must not be promoted into the public response by default. An omitted fact is not permission to invent it; explicit unknown must not trigger an endless clarification loop.

- classify input: resident situation and explicit answers; output: allowed facts / unknowns; trusted code resolves conflicts and scope.
- explain input: normalized facts, applicable reviewed rules, allowed IDs; output: evidence-linked explanations/checklist candidates. Validate schema and semantic agreement; trusted code attaches source metadata and mode/notice.
- Knowledge: reviewed catalog, applicable rules, stable source IDs, title, HTTPS URL, locator, checkedOn, effectiveDate and coverage. Reject dangling references and unreviewed assertions. Do not turn a missing individual obligation/source into a false verified claim.
- Runtime selected for B001: headless Kiro CLI through the U004 adapter, authenticated server-side, no shell interpolation, restricted tool access, bounded input/output/time, terminate on timeout; no secret exposure or raw personal data in logs. Stream JSON events do not guarantee valid model-domain JSON.
- Diagnostic events (internal only): request correlation, stage, duration, outcome, validated source count, mode; no raw resident text/documents, credentials, internal prompts or reasoning transcripts. Official activity-log export remains separate.

## 6. Proposed file layout (not created by this PR)

Use the existing packages/contracts workspace as the shared executable entry point, subject to MOB approval.

```text
contracts/
  public.md                         # adopted bytes only
  openapi.yaml                      # generated/verified description
  manifest.json                     # approved ID + artifact hashes (proposal)
  schemas/                          # generated portable JSON Schema artifacts
    assess-request.schema.json
    assess-response.schema.json
    error.schema.json
    source.schema.json
    checklist-item.schema.json
    ai-classify-input.schema.json
    ai-classify-output.schema.json
    ai-explain-input.schema.json
    ai-explain-output.schema.json
    knowledge.schema.json
    trace-event.schema.json
  examples/                         # shared fixtures, reuse existing B001 inputs
  rules/                            # behavior notes only if needed
packages/contracts/
  src/
    index.ts
    schemas/
    enums.ts
    errors.ts
    ports.ts
    validators/
  tests/
.kiro/steering/
  contract.md                       # consolidate JSON/API/error/validation guidance
```

Single source of executable shape: define once in the MOB-approved shared runtime schema layer (TypeBox is a candidate given Elysia; verify actual installed support, dialect, static type derivation and dependency choice in Kiro). Export types, reuse across units, generate or mechanically verify portable JSON Schema and OpenAPI. Do not maintain three hand-written versions. No additional validation library unless justified. The adopted public contract governs semantics; executable shapes and tests must match it. Check both Elysia runtime behavior and exported OpenAPI version/refs. A TypeScript type alone is not a runtime validator.

## 7. Proposed contract acceptance cases (all pending)

| Case | Expected according to candidate |
|---|---|
| malformed JSON / wrong media / >16 KiB | 400 before Kiro |
| extra root key / forged mode | 400 |
| blank-after-trim situation / >2000 code points | 400 |
| omitted optional answers/declarations | default empty |
| numeric area instead of string / zero / invalid decimal | 400 |
| 200 and 200.000001 (in scope) | EH0207 then EH0206 |
| 300 and above 300 (other facts in scope) | EH0206 then unsupported |
| unknown area | no guessed route; ask or safe handoff |
| explicit unknown overrides older prose | remain unknown; no repeat loop |
| duplicate, unknown or conflicting item declarations | 400 |
| known declaration no longer applies after edit | ignore it |
| incomplete/contested evidence | 200 with partial/needs_information |
| invalid model JSON / fabricated or foreign source ID | 503 |
| registry/provider failure | 503 |
| Kiro timeout | 504; manual recovery |
| model asserts ready without evidence | reject; never deliver false ready |
| stale FE response | retain result of newest edit |
| fixture vs live | fixture never presented as live |
| generated schemas / OpenAPI / runtime | same accepted/rejected fixtures and response mappings |

Use synthetic inputs and existing PRD T01–T19 mappings. Keep independent fixture suites distinct from real Kiro smoke and clean-start E2E. Test cases are proposed; nothing in this PR demonstrates that they pass.

## 8. Kiro handoff after MOB adoption

Attach to existing MOB-02 and Unit cards, not new automated tickets.

- MOB: resolve baseline and freeze shared contract artifacts, test doubles and exact compatibility decisions; settle paths before parallel work.
- U001: consume shared wire types, validate result, preserve input/error/retry and latest-edit semantics.
- U002: implement stage contracts and injected orchestration, reject invalid model outputs.
- U003: validate catalog/provenance, threshold and coverage; test semantic invariants.
- U004: wire runtime schemas and ports, map status/error responses, verify OpenAPI output and bounded Kiro invocation.
- All: run existing checks from a clean workspace (bun install --frozen-lockfile; bun run lint; bun run typecheck; bun run test:unit; bun run build; PLAYWRIGHT_CHANNEL=chrome bun run test:e2e). Add shared contract checks within existing scripts after approval. Record actual logs/revisions and run changed-input live demo. Do not claim acceptance until observed.

P1/P2 after core passes: RFC 9457 migration, field error pointers, version negotiation, distributed tracing, CloudEvents/AsyncAPI, upload/annotation contract, canonical JSON hashing. No extra endpoint, storage or event platform required for the current P0.

## 9. Standards references

- [RFC 8259 — JSON](https://www.rfc-editor.org/rfc/rfc8259.html)
- [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12)
- [OpenAPI 3.1.2](https://spec.openapis.org/oas/v3.1.2.html) (proposed target, not a claim about the generated runtime version)
- [RFC 9110 — HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 3339 — Timestamps](https://www.rfc-editor.org/rfc/rfc3339.html)
- [RFC 9457 — Problem Details](https://www.rfc-editor.org/rfc/rfc9457.html) (future option)
- [RFC 6901 — JSON Pointer](https://www.rfc-editor.org/rfc/rfc6901.html) (future option)
- [Elysia validation](https://elysiajs.com/essential/validation)
- [OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
- [OWASP LLM Prompt Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)

## 10. Review record (not acceptance)

- [ ] MOB confirms which baseline is adopted and verifies exact bytes/hash.
- [ ] Kiro reviews this proposal against the adopted baseline and generates actual executable contracts in authorized paths.
- [ ] Shared schemas and fixtures frozen; independent Unit tests run.
- [ ] Contract parity, HTTP errors and live Kiro changed-input evidence observed.
- [ ] Only event-permitted files and history enter submission.

No source code, active steering, protected contract, lockfile, test fixture or MBU policy is modified by this external proposal.
