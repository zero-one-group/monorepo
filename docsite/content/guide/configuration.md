---
title: Configuration
description: Configure moon, project tasks, and environment files in a workspace.
---

# Configuration

## The workspace

`.moon/workspace.yml` lists where projects live, which templates `moon generate` knows, and the git hooks. `.moon/toolchains.yml` pins the tools:

```yaml title=".moon/toolchains.yml"
go:
    version: '1.27.5'

node:
    version: '24.24'

pnpm:
    version: 11.29.1
```

Change a version here and moon installs it on the next run. Dockerfiles repeat some versions, so search for the old number after a change.

## A project

`moon.yml` describes a project and its tasks:

```yaml title="apps/web/moon.yml"
id: 'web'
layer: application
language: typescript
tags: ['app']

dependsOn:
    - 'shared-ui'

tasks:
    dev:
        command: 'pnpm run dev'
        options:
            envFile: '.env'
```

In JavaScript projects every script in `package.json` is a task too, without an entry in `moon.yml`. Add an entry only to give the task dependencies, an environment file, or caching.

To see what a project really has, with inherited settings:

```sh
moon project web
moon task web:dev
```

## Environment files

An app that needs configuration has a `.env.example`. Copy it once to `.env`, in the same folder, and edit the copy.

- `.env` is ignored by git. Never commit it.
- The database addresses in the examples point to the [local services](/guide/local-services).
- When you add a variable, add it to `.env.example` in the same commit. That file is how the next developer finds out.

:::danger Replace the example secrets
Values such as `JWT_SECRET`, `JWT_SECRET_KEY`, and Strapi's `APP_KEYS` are placeholders that anyone can read in this repository. Generate new ones for every shared environment, for example with `openssl rand -hex 32`.
:::

In browser and mobile apps, public variables end up in the shipped code: those that start with `VITE_` in Vite, `NEXT_PUBLIC_` in Next.js, and `EXPO_PUBLIC_` in Expo. Keep secrets out of them.

## Your own templates

`generator.templates` in `.moon/workspace.yml` accepts local folders as well. Uncomment `./templates` to use templates that your team keeps in the workspace. The [moon guide](https://titon.dev/moon/docs/guides/codegen) describes the format.
