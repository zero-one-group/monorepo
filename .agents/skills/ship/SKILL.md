---
name: ship
description: >-
    Take finished work to a pull request with green CI: branch, atomic commits, sync with main, gates, push, open or
    update the pull request, watch the checks. Merges only with the `merge` argument or a maintainer's explicit request,
    and publishes a GitHub release only with `release`. Use when asked to ship, "commit and push", "open a PR",
    "merge when green", "cut a release", or /ship.
argument-hint: '[draft | merge | release]'
---

# Ship

`AGENTS.md` and `.agents/docs/` win over this skill.

| Argument  | Stops after                                                                 |
| --------- | --------------------------------------------------------------------------- |
| none      | The pull request is open and its checks are green                           |
| `draft`   | A draft pull request is open                                                |
| `merge`   | The pull request is merged and the publish run on `main` passed             |
| `release` | The above, plus a tagged GitHub release. With nothing to merge: step 7 only |

Invoking the skill authorizes the commits, the push, and the pull request. It does not authorize a merge without `merge` or `release`, or without the maintainer saying so in the thread.

## 1. Branch

`git fetch origin`. On `main`, run `git switch -c <type>/<what-it-does>`; uncommitted work carries over. On another branch, stay. Detached `HEAD`: stop and ask.

## 2. Commit

1. Read `git status --short` and the full diff. Leave out secrets, build output, and changes that are not part of this work, and name them in the report.
2. Group by reason to change; each commit stands on its own. A dependency change goes with its lockfile. A source change goes with its regenerated template, or right before a `build(templates): regenerate <names>` commit when the template diff would bury it.
3. Stage explicit paths. `git add -p` is interactive and unavailable: to split a file, save its diff, delete the other hunks, and run `git apply --cached <patch>`.
4. Write the message as `AGENTS.md` ("Git") says, with the attribution trailer the session provides.

The `pre-commit` hook runs moon, which needs the registry variables (`shape.md`, "Setup"). A failing hook is fixed, never bypassed.

## 3. Sync with main

- Never pushed: `git rebase origin/main`.
- Already pushed: `git merge --no-edit origin/main`. A rebase would need a force push.

Conflicts:

- Lists and tables that both sides extended: keep both.
- `pnpm-lock.yaml`: settle the `package.json` files, take main's lockfile, run `pnpm install`.
- `go.sum`: `go mod tidy`. `uv.lock`: `uv lock`.
- A generated template: settle the source, run `make templates`.
- Anything about behaviour: stop, show both sides, ask.

## 4. Gates

Run the rows of `shape.md` ("Gates") that match the diff, once, after the sync. A repository-wide change also needs the checklist of `template-verify` (`references/checklist.md`); its state goes into the pull request body. A failure is fixed, not shipped. A failure that also happens on `origin/main` (check in a temporary worktree) is reported in the pull request body.

## 5. Pull request

`git push -u origin <branch>`, never to `main`, never forced. Then `gh pr create`, or `gh pr edit` when one exists, with `--body-file`.

- Title: the commit style, for the main change.
- Body: follow `.github/PULL_REQUEST_TEMPLATE.md`, written from the actual diff. Say what was tested **and what was not**. Fill "Breaking changes and migration" whenever an existing project has to do something.
- `Closes #n` for each issue it resolves.

Watch the checks with `gh pr checks <n> --watch` in the background. Red: read `gh run view <run> --log-failed`, fix, push. Never merge red, and never rerun a failure until it passes without knowing why it failed.

Without `merge` or `release`, stop here.

## 6. Merge

1. Confirm the checks are green for the current head commit, and that no review requests changes.
2. `gh pr merge <n> --merge --match-head-commit <sha>`.
3. The merge publishes: watch the `Create Release` run on `main` until it passes, then fetch one changed archive from `https://oss.zero-one-group.com/monorepo/templates/<name>.zip` and check that it holds the change.
4. `git switch main && git pull --ff-only`. Delete the branch with `git branch -d`, and on origin with `git push origin --delete <branch>`. Remove a worktree this work created.

## 7. Release

Only with `release`. The merge already published the archives; a release marks a point in time for people.

1. The tag is `YYYY.N`: the current year and the next number after the newest tag of that year (`git tag --list '<year>.*' --sort=-v:refname`), starting at 1.
2. Show the tag and the commits since the last one, and get a yes: a published tag is not moved.
3. `gh release create <tag> --target main --title <tag> --generate-notes`. If a change needs action in existing projects, put a "Breaking changes" section above the generated notes.

## Report

The branch, commits, pull request URL, check results, merge and publish state, what was left out, and an `Owner check` when something waits (usually the merge).
