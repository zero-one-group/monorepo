---
title: Committing
description: The git hooks of a workspace and the commit message format they expect.
---

# Committing

`pnpm install` sets up two git hooks. They come from `vcs.hooks` in `.moon/workspace.yml`.

| Hook         | Does                                                                                |
| ------------ | ----------------------------------------------------------------------------------- |
| `pre-commit` | Lints the projects with staged files, and runs `format` in changed projects with it |
| `commit-msg` | Rejects a message that does not follow the format below                             |

## Message format

```text
<type>(<scope>): <summary>
```

For example:

```text
feat(web): add password reset
fix(api): return 404 for a missing user
chore: update pnpm
```

The scope is optional. The type is one of `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Put `!` before the colon for a breaking change. This is [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

## When a hook fails

- **Lint changed files.** Lint fixes what it can. Stage the changes and commit again.
- **moon is not found.** Your git client does not load your shell profile. Start it from a terminal, or add moon to its `PATH`.
- **A plugin fails to load.** The [registry variables](/guide/troubleshooting#plugin-registry) are not set in that environment.

If the hooks do not run at all, run `moon sync vcs-hooks`.
