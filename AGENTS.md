# Agents Instructions

Always-on rules for maintaining this repository. Detail lives in `.agents/docs/` (map: `index.md`). Before a change, read `.agents/docs/shape.md` (layout, commands, gates) and the section of `.agents/docs/rules.md` it touches.

**The product is the templates**, not the apps. `apps/` and `packages/shared-ui` are the sources that most of `templates/` is generated from; teams get them through `moci init` and `moon generate`. Judge every change by what a generated project receives.

These files are for maintainers of this repository. `degit.json` removes them from a project created with `moci init`.

## Templates in one screen

1. **Edit the source, then regenerate.** A template with a source in `apps/` or `packages/` is output: change the source, run `make templates`, and commit source and template together. Never edit the generated folder (`rules.md`, "Generated templates").
2. **Hand-written templates are edited in place**: `ansible`, `gitlab-cicd`, `load-balancer`, `monitoring`, `postgresql`, `squidproxy`, `swarm`, `terragrunt`.
3. **Rendering is the test.** A source that builds can still produce a template that does not render or build. A template change is verified by generating it (`template-verify` skill).
4. **A new root file reaches every new project** unless `degit.json` removes it. Decide which one it is in the same change.
5. **Merging to `main` publishes.** The release workflow deploys the template archives and the docs site.

## Working rules

- Verify behaviour in the tree before documenting or building on it. A claim in an issue or a doc is a hypothesis until the tree confirms it.
- Keep a change to the template it is about. A fix that applies to several templates lands in all of them, in the same pull request.
- Do not add, remove, or rename a template or a top-level directory unless asked.
- No new dependency in an app or package without a maintainer's approval: every generated project inherits it.
- A comment says what the code cannot (a why, a contract, a trap). It never cites an issue, a plan, or an agent doc; it states the reason itself.
- Chat follows the user's language. Files, code, identifiers, commits, and pull requests are in English.
- Never print a secret, and never create or change a `.env` file without consent.
- Stop only processes and containers you started. Tests and `docker-run` tasks must not touch a database you did not create.

## Ambiguous decisions

Stop and ask before writing when the request implies a new template, variable, port, or default; changes the shape of generated projects; is hard to undo (a renamed template, a published archive); or needs a rule nobody has set. A rule the docs already settle is not a question. Do not ask again about a choice already made in the thread.

```text
Unclear: <decision>. A wrong pick means <cost>.

1. <option>: <consequence>
2. <option>: <consequence>  [recommended: <one reason>]
3. Other: reply with the design you want
```

## Workflow

- **Docs sync.** A change lands its documentation in the same pull request; `rules.md` ("Where a fact lives") says which file.
- **Findings** outside the task go to GitHub Issues. Draft the issue and ask before posting. There is no local ledger.
- **Validation.** Run the gates in `shape.md` ("Gates") for what changed before claiming it works, and report what was not run.
- **Library docs.** Check a library against the version in the lockfile; the installed source wins over the web. moon and proto are documented at <https://titon.dev/moon/docs>.
- **Owner check.** When something waits on the maintainer (a check only they can do, a decision, a command the agent was denied, a merge), end the reply with a numbered `Owner check` list. Leave it out when nothing waits.

## Subagents

Project agents live in `.claude/agents/`; each file sets its model. The main thread decides, designs, and coordinates.

| Agent        | Work                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| `explorer`   | Read-only lookups: where something lives, a version, what a file does    |
| `committer`  | Commits, pushes, pull requests, small doc or config edits                |
| `executor`   | Implementation whose design is settled, including template regeneration  |
| `tester`     | Gates, template generation, Docker checks, reproductions                 |
| `researcher` | Questions that weigh several sources: upgrades, breaking changes, stacks |

Delegate a piece big enough to repay the agent's start-up reading; do the rest in the main thread. Agents that edit overlapping files at the same time each get a worktree (`isolation: "worktree"`). `make templates` rewrites all generated templates, so only one agent runs it at a time. An agent's report is a claim to check against the tree.

## Skills

A skill advises; this file and `.agents/docs/` win. Skills live in `.agents/skills/` (`.claude/skills` links there).

| Skill             | Arguments                                                                  | Use it for                                                    |
| ----------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `template-verify` | `[changed \| all \| <template>...] [docker]`                               | Proving templates render and build                            |
| `add-template`    | `<name> [app \| package \| infra] [stack]`                                 | Adding a template or a stack                                  |
| `update-deps`     | `[all \| npm \| go \| python \| toolchain \| actions] [<project>] [major]` | Updating dependencies and the toolchain                       |
| `triage-issue`    | `<#n \| URL \| search words> [fix]`                                        | Turning a GitHub issue into verified, planned work            |
| `review-pr`       | `<#n \| URL> [again]`                                                      | Reviewing a contributor's pull request; drafts before posting |
| `rebase`          | `[<base>]`                                                                 | Syncing a branch, keeping uncommitted work                    |
| `ship`            | `[draft \| merge \| release]`                                              | Commit, push, pull request, and merge when asked              |

## Git

- New work never starts on `main`. Check `git branch --show-current` before the first edit, and branch (`feat/…`, `fix/…`, `docs/…`, `chore/…`). Work reaches `main` through a pull request.
- Commit only when asked; commits are atomic. Stage explicit paths, never `git add -A` or `git add .`.
- Message: `<type>(<scope>): <summary>`, type one of `feat fix chore docs style refactor perf test build ci revert`. The `commit-msg` hook enforces it. The scope is an app, a template, or an area (`go-modular`, `templates`, `docsite`, `deps`).
- **Merge only when a maintainer asks for it in the thread.** Opening a pull request, or invoking `ship` without `merge`, stops at green CI.
- Never `git stash`, `git reset --hard`, `git checkout .`, `git clean`, `git commit --no-verify`, or a force push: they lose work or skip a check.
