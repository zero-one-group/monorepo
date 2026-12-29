---
title: Verification
description: Prove that a template renders, installs, builds, and passes its tests in a new workspace.
---

# Verification

An app in this repository has its neighbors, its lockfile, and your local files. A generated project has none of them. So test the generated project.

## Generate

```sh
make scaffold DIR=/tmp/demo T="react-app go-clean"
```

This makes a new workspace the way `moci init` does and generates the templates from your working tree, not from the published archives. Without `T` it takes all templates. The folder must be empty, and outside the repository.

## Build it there

The command prints the path of the workspace. In it:

```sh
pnpm install
moon run :lint :typecheck :build
moon run react-app:test
```

## What to run

| You changed                             | Run                                                           |
| --------------------------------------- | ------------------------------------------------------------- |
| An app or package                       | Its lint, types, build, and tests; then scaffold its template |
| A builder, or `scripts/_templates.sh`   | Scaffold every template it touches                            |
| An infrastructure template              | Scaffold it, and read the result                              |
| `.moon/`, the lockfile, a tool version  | The full checklist                                            |
| A Dockerfile                            | Build the image, start it, and request a page                 |
| `degit.json`, or a new file in the root | Scaffold, and read the list of files                          |
| `docsite/`, or `scripts/_makezip.sh`    | `make docs`                                                   |

The full checklist is in [`checklist.md`](https://github.com/zero-one-group/monorepo/blob/main/.agents/skills/template-verify/references/checklist.md). CI repeats part of it. Starting the apps, the images, and the generated projects is up to you.

## Tests that need something

| Project                                                 | Needs                                             |
| ------------------------------------------------------- | ------------------------------------------------- |
| `nextjs-app`, `react-app`, `tanstack-start`, `expo-app` | Nothing                                           |
| `go-modular`                                            | Docker. It starts its own database                |
| `go-clean`                                              | A migrated PostgreSQL. Use one you can throw away |
| `astro-web`, `fastapi-ai`, `strapi-cms`                 | They have no tests                                |
