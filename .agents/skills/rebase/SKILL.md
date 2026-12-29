---
name: rebase
description: >-
    Rebase the current branch onto the latest origin/main (or a given base), keeping uncommitted work without git stash,
    and regenerating lockfiles and templates instead of merging them. Stops before rewriting a branch that is already
    pushed. Use when asked to rebase, "sync with main", "update the branch", or /rebase.
argument-hint: '[<base-branch>]'
---

# Rebase

The base is the argument, or `main`. `AGENTS.md` wins over this skill. No stash, no `--autostash`, no hard reset, no force push.

## 1. Look

1. `git fetch origin`.
2. Stop and ask on a detached `HEAD`, or when a rebase, merge, or cherry-pick is in progress.
3. On the base branch itself: `git pull --ff-only` and finish. If it does not fast-forward, stop and ask.
4. If `git merge-base --is-ancestor origin/<base> HEAD` holds, the branch is current. Say so and finish.

## 2. Already pushed?

If `git ls-remote --heads origin <branch>` finds the branch and it has commits that are not in the base, rebasing rewrites published history. Ask:

```text
Unclear: <branch> is on origin; after a rebase it can only be pushed with force.

1. Merge origin/<base> into it instead  [recommended: a normal push, no rewrite]
2. Rebase onto a new branch name and open a new pull request
3. Other: reply with what you want
```

## 3. Set uncommitted work aside

Skip when `git status --porcelain` is empty.

1. Note the paths and states. Save what is staged: `git diff --cached --binary > <scratch>/staged.patch`.
2. If an untracked file looks like a secret, stop and ask.
3. Stage the changed and untracked paths by name and commit them: `git commit -m "chore: rebase autosave"`. The pre-commit hook runs and can reformat files; if it fails on unfinished work, stop and ask instead of bypassing it.

## 4. Rebase

`git rebase origin/<base>`. Resolve conflicts as `.agents/skills/ship/SKILL.md` (step 3) says, then `git add <file>` and `GIT_EDITOR=true git rebase --continue`. A conflict in behaviour, or inside the autosave commit, is the owner's: show both sides and ask. `git rebase --abort` returns to the state before.

## 5. Restore

Only when the last commit's subject is exactly `chore: rebase autosave`:

1. `git reset --soft HEAD~1`, then `git reset`.
2. Re-stage with `git apply --cached <scratch>/staged.patch` when it was not empty. If it no longer applies, say which files were staged.
3. Compare `git status --short` with the note from step 3.

## 6. Check

- `git log --oneline origin/<base>..HEAD` shows only the branch's own commits.
- `pnpm install` if the lockfile changed.
- `make templates` if a source, a builder, or a generated template changed on either side; `git status --short templates/` must show nothing new.
- The gates in `.agents/docs/shape.md` if a conflict was resolved.

Do not push. Report the new base, the commits replayed, each conflict and its resolution, and the work restored.
