# Complex-request discovery reference

Use only when the core skill needs deeper domain-specific analysis. This is not a mandatory questionnaire or a separate skill.

| Domain | High-impact questions to investigate | Verification examples |
| --- | --- | --- |
| Software | Existing architecture, reproduction, affected actors, backward compatibility, auth/data boundaries, failure modes, rollback | Reproducible tests, observable behavior, regression checks |
| Research | Decision to inform, scope/timeframe, evidence standard, conflicting sources, uncertainty, exclusions | Primary citations for material claims, date consistency, transparent limitations |
| Writing/design | Audience, purpose, voice, supplied facts, format, accessibility, approval owner | Required content, format, factual fidelity, reviewer checklist |
| Business/workflow | Stakeholders, current bottleneck, authority, source of truth, exceptions, measurable outcome | Process scenario coverage, auditability, confirmed operational constraints |
| High-impact actions | Exact action/target, permissions, irreversible effects, preview, recovery, approval owner | Explicit scope approval and no action before authority; verifiable outcome |

## Clarification decision

For each possible question, compare the value of the answer with the cost of guessing and the friction of asking. If two plausible answers lead to materially different deliverables or consequences, ask. If evidence answers it, use evidence. If it is low-impact and reversible, use a labeled conservative assumption or omit it.

## Traceability example

| ID | Source | Requirement | Prompt clause | Acceptance |
| --- | --- | --- | --- | --- |
| R1 | USER-STATED | Preserve existing public API | Constraints: do not change public signatures | Existing API contract tests remain valid |
| R2 | UNKNOWN | Target latency not yet defined | Do not promise an arbitrary SLA | Obtain a baseline and user-approved goal if needed |

R2 is not a confirmed requirement. A proposed performance threshold must not become one without evidence or delegation.
