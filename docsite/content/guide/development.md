---
title: Everyday development
description: Run, check, and build projects with moon, from one app to the whole workspace.
---

# Everyday development

The examples use an app called `web` and an API called `api`. Use the names you chose.

## Run a task

```sh
moon web:dev          # one project
moon web:lint
moon :lint            # every project that has the task
moon '#app:build'     # every project with the tag "app"
```

`moon web:dev` is short for `moon run web:dev`. Quote anything with `#`, or the shell may read it as a comment.

The usual tasks:

| Task        | Does                                      |
| ----------- | ----------------------------------------- |
| `dev`       | Starts the app and reloads on changes     |
| `build`     | Makes the production build                |
| `start`     | Runs the production build                 |
| `lint`      | Finds problems, and fixes the ones it can |
| `typecheck` | Checks types (TypeScript projects)        |
| `test`      | Runs the [tests](/guide/testing)          |

Not every project has all of them. `moon project <id>` lists what it has, and `moon projects` lists the projects.

## Work on several apps

```sh
pnpm compose:up
moon run web:dev api:dev
```

Two apps from the same template share a default port, so give them different ones when you generate them.

## A normal change

1. Update your branch, then run `pnpm install` if the lockfile changed.
2. Start the services and the app.
3. Make the change. Add or update a test when behavior changes.
4. Check the project you touched:

    ```sh
    moon run web:lint web:typecheck web:test
    ```

5. [Commit](/guide/committing). The hooks lint the projects you changed.

## When moon skips a task

moon stores the result of cached tasks such as `build` and reuses it while the inputs are the same. To run one anyway:

```sh
moon run web:build --force
```

## Format the code

`pnpm format` formats the JavaScript and TypeScript side of the workspace, including styles and configuration. The Go templates have their own task: `fmt` in `go-clean`, `format` in `go-modular`.

The settings in `.vscode/` and `.zed/` prepare those editors for the workspace.
