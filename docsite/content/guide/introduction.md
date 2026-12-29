---
title: Introduction
description: What the Zero One Group monorepo gives you, which parts you own, and where to go next.
---

# Introduction

The monorepo is a starting point for products that have more than one part: a web app, an API, a mobile app, the servers they run on. You create a workspace, generate the parts from [templates](/templates/), and keep everything in one repository.

## What you get

- **Working templates.** Each app template builds and runs as generated. It has example code, an example environment file where it needs one, and a Dockerfile (except the mobile app).
- **One way to run things.** [moon](https://titon.dev/moon/docs) runs every task, whatever the language: `moon <project>:dev` starts a Go service the same way it starts a React app.
- **Pinned tools.** The versions of Node.js, pnpm, Go, Python, and uv live in one file, `.moon/toolchains.yml`.
- **Local services.** PostgreSQL, a mail catcher, and optional storage, cache, and tracing [start with one command](/guide/local-services).
- **Checks before each commit.** Git hooks lint the changed projects and check the [commit message](/guide/committing).

## What it is not

It is not a framework and has no runtime. A generated app is ordinary code in the framework you picked, and nothing links it back to its template. You can change or delete any part of it. The other side of that: improvements to a template [do not reach your project by themselves](/guide/updating).

## Words used in this guide

| Word      | Meaning                                                                              |
| --------- | ------------------------------------------------------------------------------------ |
| Workspace | The repository that `moci init` creates                                              |
| Project   | One app, package, or infrastructure folder in the workspace, with its own `moon.yml` |
| Task      | A command that moon runs in a project, such as `dev` or `build`                      |
| Template  | What `moon generate` copies into the workspace as a new project                      |

## Next

Follow the [quick start](/guide/quick-start). To change the templates themselves, read the [maintainer guide](/maintainers/).
