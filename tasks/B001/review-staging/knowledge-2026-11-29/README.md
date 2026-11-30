# Research package for review — 29 November 2026

[ภาษาไทย](README.th.md)

**Status: reference documents in the preparation repo / awaiting U003 and a human approving reviewer**

This folder brings files from the research package sent in the earlier conversation into the PR for review at the user's request. It is not an approved rule set, not a complete list of official documents, and this JSON must not be loaded at runtime.

## Source files

- [Research report and source register](BMA-Ready-Knowledge-Research-2026-11-29.md)
- [Draft evidence ledger](BMA-Ready-Knowledge-Ledger-2026-11-29.json): 16 sources, 18 claims, 7 blockers and 10 proposed acceptance checks that have not been run

The report and ledger retain their original content byte for byte. The text `writes_performed: false`, `kiro_called_in_this_session: false`, "no writes performed" and the snapshot `40b44d7` in the source files describe the research period before the PR was opened, not the state of importing the files into this branch.

The base branch for this PR is `b9c9a885d4068177fc8528f7e1e14141ef7e28a2`. No application code, contract, dependencies, runtime knowledge or product test results were modified.

Importing the files into this PR did not invoke Kiro, did not re-research official sources, and does not endorse the content on the reviewer's behalf. Any AI work to be used further in the project must be reviewed in a Kiro environment authorised for the team, with the reviewer and evidence recorded before acceptance into the project. Do not claim that these imported files were created or checked with Kiro.

## To review before accepting the rules into the knowledge base or using them on competition day

- [ ] U003/the reviewer confirms acceptance into the knowledge base in accordance with the [vault policy](../../../../knowledge-vault/INDEX.md) and the project's Kiro requirements
- [ ] Check the form-version issues in the report against the current ordinance and district/BMA OSS channels, then update the [existing routing note](../../../../knowledge-vault/food-premises-routing.md) without selecting form numbers by guesswork
- [ ] Identify the reviewer, the effective date when known, the coverage scope, and the conflicting information for each claim
- [ ] Separate business-base size statistics from licensing rules; do not use the old business totals as the number of people wanting to open a shop each year
- [ ] Convert only approved claims into the runtime format that MOB confirms in a separate task; this ledger remains `production_import_allowed: false`

## Import completeness check

JSON parsing, item counts, unique IDs, complete references to `source_ids`, source register headings matching the ledger, pending-review status, and `executed: false` of all 10 checks have been verified. This is not a check of legal accuracy or an app test.

The Git blob SHA returned by GitHub was compared with the original files in the research package and matched for both files:

| File | Git blob SHA |
|---|---|
| Markdown report | `802cbf82cfcdce2fe261605feb7442ddc4088b84` |
| Evidence ledger JSON | `4b4146e0691f6723de65ff6c764eb1336decdba3` |

SHA-256 of the original:

```text
5f70476a84102563c406432a29d64970ee7cd1e356ea438adbd1a29183abda99  BMA-Ready-Knowledge-Research-2026-11-29.md
ed0fbaab2833881361eb5c6e0904154b7708c3840c0e7a0b026b6cbf524985f5  BMA-Ready-Knowledge-Ledger-2026-11-29.json
```

Application tests, live Kiro integration, and confirmation of the items with the district office have not yet been run or completed in this PR.
