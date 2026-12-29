---
title: Commands
description: Reference of the moci, moon, and pnpm commands in a workspace.
---

# Commands

## moci

| Command                          | Does                           |
| -------------------------------- | ------------------------------ |
| `pnpm dlx moci init <name>`      | Creates a workspace            |
| `moci init <name> --install`     | Installs the dependencies too  |
| `moci init <name> --dryRun`      | Shows what would happen        |
| `moci init <name> --force`       | Overwrites an existing folder  |
| `moci init <name> --noConfirm`   | Does not ask for confirmation  |

## moon

| Command                          | Does                                       |
| -------------------------------- | ------------------------------------------ |
| `moon templates`                 | Lists the templates you can generate       |
| `moon generate <template>`       | Adds a project from a template             |
| `moon <project>:<task>`          | Runs a task in one project                 |
| `moon :<task>`                   | Runs it in every project that has it       |
| `moon '#<tag>:<task>'`           | Runs it in every project with a tag        |
| `moon run <a>:<task> <b>:<task>` | Runs several tasks                         |
| `moon run <target> --force`      | Ignores the cache                          |
| `moon check <project>`           | Runs the build and test tasks of a project |
| `moon projects`                  | Lists the projects                         |
| `moon project <project>`         | Shows one project and its tasks            |
| `moon project-graph`             | Shows how projects depend on each other    |

Tags in the templates: `app`, `mobile`, and `config` (infrastructure).

## Workspace scripts

Run these at the root with `pnpm run <name>`.

| Script                 | Does                                                      |
| ---------------------- | --------------------------------------------------------- |
| `format`               | Formats the code                                          |
| `lint`, `typecheck`    | The moon task of the same name in every project           |
| `check`                | The `check` task of every project, which may change files |
| `compose:up`           | Starts the [local services](/guide/local-services)        |
| `compose:instrumented` | The same, with Jaeger                                     |
| `compose:down`         | Stops them                                                |
| `compose:cleanup`      | Stops them and deletes their data                         |
| `update-deps`          | Updates the root packages                                 |
| `reinstall`            | Deletes `node_modules` and installs again                 |
| `cleanup:cache`        | Deletes moon's cache                                      |
| `cleanup:apps`         | Runs the `cleanup` script of every project                |
| `cleanup`              | All cleanup scripts. Deletes the lockfile too             |

The commands of each app are on its [template page](/templates/).
