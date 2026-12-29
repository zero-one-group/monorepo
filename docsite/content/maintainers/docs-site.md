---
title: Docs site
description: Write, preview, and publish this site, which is built with Rspress.
---

# Docs site

This site is in `docsite/` and is built with [Rspress](https://rspress.rs/). The theme started from [Blankpress](https://github.com/riipandi/blankpress).

```sh
make docs-serve   # preview with live reload
make docs         # production build with the template archives
```

`make docs` fails on a broken link, and when a template in `.moon/workspace.yml` has no archive in the output.

`docsite/` is its own pnpm workspace with its own lockfile. That keeps its packages out of the root lockfile and out of the projects that teams create.

## Where things are

| Path                      | Has                                                     |
| ------------------------- | ------------------------------------------------------- |
| `content/guide/`          | For people who use the templates                        |
| `content/templates/`      | One page per template                                   |
| `content/maintainers/`    | For people who work on this repository                  |
| `content/index.md`        | The data of the home page                               |
| `content/_nav.json`       | The header                                              |
| `_meta.json` in a section | Order and groups of the sidebar                         |
| `content/public/`         | Logo and favicon. The archives are written here as well |
| `theme/`                  | Layout, home page, colors, and fonts                    |
| `rspress.config.ts`       | Site settings and redirects                             |

## Write a page

1. Add `content/<section>/<name>.md` with a `title` and a `description`.
2. Add its name to the `_meta.json` of the section, or it does not appear in the sidebar.
3. Link to other pages from the root: `/guide/testing#go`.

Decide first who reads it. What a team needs goes into the guide, and what only this repository needs goes here. Check every command against the repository. If a template has a known problem, say so on its page.

## Move a page

Add the old address to `redirects` in `rspress.config.ts`. Old release notes, issues, and generated projects still link to it.

## Fixed addresses

`/monorepo/templates.json` and `/monorepo/templates/<name>.zip` are not only for this site. `moon generate` downloads the archives from there in every project, so they must never move.
