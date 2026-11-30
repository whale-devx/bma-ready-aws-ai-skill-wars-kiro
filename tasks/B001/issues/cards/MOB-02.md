[ภาษาไทย](MOB-02.th.md)

**Goal:** The team freezes the contract and shared data that all four Units can use together, after a verifiable certification

**Owner:** Contract maintainer / MOB · [@whale-devx](https://github.com/whale-devx) · **Target:** 10:25 on 30 Nov 2026 (Bangkok)\
**Prerequisite:** MOB-01

**Starting input:** `MOB-CHECKLIST.md`, `contracts/candidates/public-v2-rc1.md`, `.mbu-flow/plan.yaml`

## Tasks

- [ ] Review public-v2-rc1 against the v1 discovery notes and confirm the SHA-256 certified by MOB. Then copy the original bytes to contracts/public.md, recording the approver and adjusting the plan.
- [ ] Freeze the approved schemas, design tokens, Bun config and doubles for the four Units, and confirm the credential smoke steps and the backend log export for the task.

## Acceptance criteria

- [ ] The hash of contracts/public.md matches the certified hash, and the approver's name is recorded.
- [ ] All four Units can pull and use the same set of schemas, tokens, config and doubles.
- [ ] The smoke and log export steps are written down and confirmed by the owner.

**Closing evidence:** The commit of contracts/public.md with its hash, the approver record, the adjusted plan, and the smoke/log export procedure document
