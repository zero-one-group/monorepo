---
title: Overview
description: For the people who maintain and contribute to the Zero One Group monorepo.
---

# For maintainers

These pages are about the [monorepo repository](https://github.com/zero-one-group/monorepo) itself. If you use the templates in a project, you want the [guide](/guide/introduction).

**The templates are the product.** The apps in the repository exist so that templates can be generated from them. Judge a change by what somebody gets from `moon generate`, not by whether the app in `apps/` still runs.

| I want to…                    | Read                                                |
| ----------------------------- | --------------------------------------------------- |
| Understand the build          | [How it works](/maintainers/how-it-works)           |
| Work on the repository        | [Set up](/maintainers/setup)                        |
| Fix or improve a template     | [Change a template](/maintainers/change-a-template) |
| Support a new stack           | [Add a template](/maintainers/add-a-template)       |
| Update packages or tools      | [Dependencies](/maintainers/dependencies)           |
| Write on this site            | [Docs site](/maintainers/docs-site)                 |
| Open or review a pull request | [Pull requests](/maintainers/pull-requests)         |
| Publish                       | [Releases](/maintainers/releases)                   |

## Rules that save time

1. Edit the source in `apps/` or `packages/`, never its folder in `templates/`. The next build overwrites it.
2. An app that builds can still give a template that does not. [Generate it](/maintainers/verification) to be sure.
3. A new file in the root ends up in every new project, unless `degit.json` removes it.
4. A merge to `main` publishes at once.

## Ask

Open an [issue](https://github.com/zero-one-group/monorepo/issues), or mention a maintainer:

| Area           | Who                            |
| -------------- | ------------------------------ |
| General        | `@riipandi`, `@rubiagatra`     |
| Go             | `@ameliarahman`, `@mirfmaster` |
| Python         | `@mirfmaster`                  |
| Infrastructure | `@prihuda`                     |
