---
title: How it works
description: How a working app becomes a template, an archive, and a project on somebody's computer.
---

# How it works

```text
apps/, packages/shared-ui      working projects: you edit these
        │  make templates
        ▼
templates/                     what moon generate reads
        │  make zip
        ▼
*.zip and templates.json       built, not committed
        │  merge to main
        ▼
GitHub Pages                   archives and this site
        │  moon generate
        ▼
a project of a team
```

## From source to template

`make templates` runs `scripts/_templates.sh`, which:

1. Formats the repository.
2. Copies each source to its folder in `templates/`, after deleting the old one.
3. Removes build output and installed packages.
4. Runs the script of that template in `builder/`. It replaces the app's name and port with variables, and protects code that looks like [template syntax](/maintainers/template-syntax).

| Source                | Template         |
| --------------------- | ---------------- |
| `apps/astro-web`      | `astro`          |
| `apps/expo-app`       | `expo`           |
| `apps/fastapi-ai`     | `fastapi-ai`     |
| `apps/go-clean`       | `go-clean`       |
| `apps/go-modular`     | `go-modular`     |
| `apps/nextjs-app`     | `nextjs`         |
| `apps/react-app`      | `react-app`      |
| `apps/strapi-cms`     | `strapi`         |
| `apps/tanstack-start` | `tanstack-start` |
| `packages/shared-ui`  | `shared-ui`      |

The infrastructure templates have no source. Edit them in `templates/`.

## From template to team

`scripts/_makezip.sh` packs every folder of `templates/` and writes a list, `templates.json`. They are published next to this site:

- `https://oss.zero-one-group.com/monorepo/templates/<name>.zip`
- `https://oss.zero-one-group.com/monorepo/templates.json`

The `.moon/workspace.yml` of every project points to the archives, so these addresses must not change. moon downloads an archive once and keeps it, which is why people sometimes have [an old template](/guide/troubleshooting#outdated-template).

## The start of a project

`moci init` copies this repository without its history and then deletes the paths in `degit.json`: the apps, the templates, the build scripts, this site, and the files for agents. The rest is the new project.

That makes the root files part of the product too. Before you add one, decide whether a new project needs it. If not, add it to `degit.json` in the same change.

A project does not follow this repository after that. Fixes reach existing projects only when people [take them over](/guide/updating#newer-templates), so a breaking change needs migration steps in its pull request.
