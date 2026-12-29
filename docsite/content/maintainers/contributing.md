---
title: Contributing
description: How to propose a change to the monorepo, from issue to pull request.
---

# Contributing

Fixes to templates, new stacks, and better docs are all welcome.

## Before you start

Open an [issue](https://github.com/zero-one-group/monorepo/issues) first when the change is large, adds a template or a dependency, or changes what new projects look like. Every new project inherits these decisions, so a maintainer has to agree. For a small fix, go straight to a pull request.

## Steps

1. [Set up](/maintainers/setup) the repository.
2. Create a branch from `main`, named after the change: `feat/…`, `fix/…`, `docs/…`, or `chore/…`.
3. Make the change. For a template, follow [Change a template](/maintainers/change-a-template).
4. Update the docs in the same branch.
5. Check it with `make check` and the tests of what you changed.
6. Open a [pull request](/maintainers/pull-requests).

## Code

- Oxlint and Oxfmt set the style: `make lint` and `make format`. CI fails when lint would change a file.
- A new feature has a test. A bug fix has a test that failed before.
- Comments say why, not what.
- Never commit secrets, client names, or internal hosts. Examples use placeholders.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/). A Git hook checks the message.

```text
fix(react-app): keep the port in the preview server
```

The scope is an app, a template, or an area such as `templates`, `docsite`, or `deps`. Commit a source together with its regenerated template.

## License

The repository has the [MIT license](https://github.com/zero-one-group/monorepo/blob/main/LICENSE), and your contribution is published under it. The copyright notice names "Zero One Group and contributors", which includes you. Do not copy code whose license does not allow that.

## Report a bug

Say which template it is, when you generated it, and what you ran. First [clear the template cache](/guide/troubleshooting#outdated-template): many reports are about an archive that is out of date.

Report a security problem to a maintainer in private, not in a public issue.
