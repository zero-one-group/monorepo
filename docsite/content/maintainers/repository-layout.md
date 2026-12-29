---
title: Repository layout
description: What each folder of the monorepo repository is for, and whether new projects get it.
---

# Repository layout

| Path                                               | For                                          | In new projects |
| -------------------------------------------------- | -------------------------------------------- | --------------- |
| `apps/`, `packages/`                               | Sources of the templates                     | No              |
| `templates/`                                       | Generated and hand-written templates         | No              |
| `builder/`                                         | One script per generated template            | No              |
| `scripts/_templates.sh`                            | Builds `templates/`                          | No              |
| `scripts/_makezip.sh`                              | Packs the archives                           | No              |
| `docsite/`                                         | This site                                    | No              |
| `.github/`                                         | CI, publishing, issue and pull request forms | No              |
| `.agents/`, `.claude/`, `AGENTS.md`                | [Files for agents](/maintainers/ai-agents)   | No              |
| `Makefile`                                         | Commands for maintainers                     | No              |
| `LICENSE`                                          | The MIT license of this repository           | No              |
| `degit.json`                                       | The list of what a new project does not get  | See the file    |
| `.moon/`                                           | Workspace, tool versions, shared tasks       | Yes             |
| `compose.yaml`, `docker/`                          | Local services                               | Yes             |
| `package.json`, `pnpm-workspace.yaml`              | Root scripts and shared versions             | Yes             |
| `.gitignore`, `.editorconfig`, `.vscode/`, `.zed/` | Git and editor settings                      | Yes             |

Keep the files that new projects get free of settings that only make sense here.

## Automation

| Workflow       | Runs on              | Does                                                                               |
| -------------- | -------------------- | ---------------------------------------------------------------------------------- |
| `ci.yml`       | Pull requests        | Lint, types, build, tests; compares templates with their sources; builds this site |
| `release.yaml` | Every push to `main` | Publishes the archives and this site                                               |
| `cleanup.yml`  | Weekly               | Clears the Actions cache                                                           |
