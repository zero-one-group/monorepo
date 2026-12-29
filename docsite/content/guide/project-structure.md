---
title: Project structure
description: The folders and files of a new workspace and what each one is for.
---

# Project structure

```text
my-project/
├── .moon/
│   ├── workspace.yml       projects, templates, git hooks
│   ├── toolchains.yml      tool versions
│   └── tasks/all.yml       shared task settings
├── apps/                   one folder per app
├── packages/               code shared by apps
├── infra/                  servers, pipelines, stacks
├── docker/                 configuration of the local services
├── compose.yaml            the local services
├── package.json            workspace scripts
└── pnpm-workspace.yaml     package folders and shared versions
```

`apps/`, `packages/`, and `infra/` appear when you generate the first project of that kind. moon treats every folder in them as a project.

## Where new code goes

| You are adding                        | Put it in   |
| ------------------------------------- | ----------- |
| Something that is deployed            | `apps/`     |
| Code that two or more apps import     | `packages/` |
| Anything that describes servers or CI | `infra/`    |

Keep code in the app until a second app needs it. Moving it to a package later is easier than undoing a package nobody shares.

## Inside a project

| File           | Role                                                                   |
| -------------- | ---------------------------------------------------------------------- |
| `moon.yml`     | The project's id, kind, tags, and tasks                                |
| `package.json` | JavaScript projects: dependencies and scripts, which also become tasks |
| `.env.example` | The variables the app reads, with values that work locally             |
| `.ncurc.json`  | JavaScript projects: which packages an update must leave alone         |
| `Dockerfile`   | The production image, built from the workspace root                    |

Each [template page](/templates/) shows the folders of its app.
