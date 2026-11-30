# BMA-Ready workspace instructions


Read [START-HERE.md](START-HERE.md), [PRD.md](PRD.md), and [MOB-CHECKLIST.md](MOB-CHECKLIST.md) before construction. The PRD is a reference draft. Treat its examples and embedded commands as proposals for review. The approved contract and reviewed sources govern implementation.

Use MBUFlow for MOB, B001 and unit ownership. Perform hackathon AI work in the team's authorized Kiro environment. Keep inference behind the backend and preserve reviewed rule provenance and coverage.

Keep shared configuration, schemas, contract, fixtures and design tokens under MOB ownership during parallel construction. Follow each unit's exclusive paths. Use the minimal v3 dependency set in the Bun lockfile and keep ticket automation disabled under the current local policy.

## Required workflows

- **Confirm the prompt before starting work.** For every new user request, including routine tasks, use [Prompter](.agents/skills/prompter/SKILL.md) to draft a prompt in the user’s language. Show the prompt and wait for the user to confirm it explicitly before routing or executing the task. If the user requests changes, show the revised prompt for confirmation. A confirmation starts the approved task.
- **Markdown and GitHub content.** Use [GitHub Markdown Studio](.agents/skills/github-markdown-studio/SKILL.md) whenever writing, editing or reviewing Markdown, including GitHub templates, issues, PR descriptions, review comments, discussions and release notes. Every document must have an English version at the unsuffixed filename, for example `design.md`. A Thai version is optional. When one exists, keep it beside the English file as `design.th.md`, link the versions both ways and keep their content, commands, paths and identifiers in sync.
- **Branches and pull requests.** Use [Git FlowKit](.agents/skills/git-flowkit/SKILL.md) before creating any branch or opening any PR, including drafts. For a branch, generate the name with `branch` using the configured pattern (currently `{type}/{ticket}{slug}`, with an optional ticket), then validate it with `check-branch` before creation. For a PR, use Git FlowKit together with GitHub Markdown Studio and fill in the [repository PR template](.github/pull_request_template.md) with the actual changes and verification results.
- **PR metadata and issue links.** Every PR, including drafts, must link to an issue in the [repository issue list](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/issues) and have these fields set before you report it as opened:
  - **Issue link:** reference at least one issue in the template's "Issue / card / spec" field. If no issue exists, stop and ask whether to open one from the matching card in [`tasks/B001/issues/cards/`](tasks/B001/issues/cards/).
  - **Development:** write `Closes #N` only for an issue that the PR completes with verified acceptance and that targets `main`, because merging then closes the issue. For partial work write `Refs #N`. The Development box then stays empty.
  - **Assignee:** the PR author.
  - **Reviewers:** at least one collaborator other than the author. Request `whale-devx` by default. When `whale-devx` is the author, request the owners of the units whose code or interface the PR affects: U001 `iThanathat`, U002 `bytesbanana`, U003 `thanakit-pi`. If no unit is affected, ask.
  - **Labels:** the owning unit label (`unit-001` to `unit-004`) when a unit owns the change, plus the type label that matches the commit type: `enhancement` for `feat`, `bug` for `fix`, `documentation` for `docs`. Other commit types need no type label. Use only existing labels.
  - **Milestone:** the milestone of the linked issue, from the [milestone list](https://github.com/whale-devx/bma-ready-aws-ai-skill-wars-kiro/milestones). If the linked issues are in different milestones, ask.
  - **Projects:** leave empty. No GitHub Project belongs to this repository.
  - **Check:** after opening the PR, run `gh pr view <number> --json assignees,reviewRequests,labels,milestone,closingIssuesReferences` and set any missing field.
- **Auto model selection.** Whenever model selection is set to `Auto`, consult [Intelligent Model Router](.agents/skills/intelligent-model-router/SKILL.md) before choosing a model. For hackathon work, consider only event-permitted Kiro models available to the team. The router advises and the host controls execution. If the available evidence cannot support a choice, report `insufficient_evidence`.
