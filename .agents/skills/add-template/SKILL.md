---
name: add-template
description: >-
    Add a new template or stack to this monorepo: agree on the design, build a working source app or package (or a
    hand-written infrastructure template), write its builder script and template.yml, register it everywhere, document
    it, and prove it generates. Use when asked to create or add a template, support a new framework or stack, turn an app
    into a template, or on /add-template.
argument-hint: '<template-name> [app | package | infra] [<stack description>]'
---

# Add a Template

`AGENTS.md` and `.agents/docs/` win over this skill.

- `<template-name>`: kebab-case, what users type after `moon generate`. Ask when it is missing.
- `app`: source in `apps/`, generated. `package`: source in `packages/`, generated. `infra`: written directly in `templates/`. Without a kind, infer it from the stack and say which.
- The rest describes the stack, for example `vue-app app Vue 3 with Vite and Pinia`.

## 1. Agree on the design

Search the issues and open pull requests first; someone may have started. Then settle these with the maintainer in one round of questions (`AGENTS.md`, "Ambiguous decisions"), with a recommendation for each:

- Framework, router, styling, data, and test libraries. Default to what the sibling templates use.
- The default name and port. The port must be unused: check `port_number` in `templates/*/template.yml`.
- Whether it uses `@repo/shared-ui` or an existing service in `compose.yaml`.
- Who maintains it (`docsite/content/maintainers/index.md`, "Ask").

## 2. Build the source (`app`, `package`)

Copy the conventions of the closest sibling rather than starting from a framework's generator output:

| New template is       | Follow                                   |
| --------------------- | ---------------------------------------- |
| A browser-only app    | `apps/react-app`                         |
| A server-rendered app | `apps/tanstack-start`, `apps/nextjs-app` |
| A Go service          | `apps/go-modular`                        |
| A Python service      | `apps/fastapi-ai`                        |
| A library             | `packages/shared-ui`                     |

It needs:

- `moon.yml` with `layer`, `language`, `stack`, `tags`, `id`, and the usual tasks: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `docker-build`, `docker-run`, `docker-shell`. The description is `_CHANGE_ME_DESCRIPTION_`.
- `template.yml` with the standard variables (`rules.md`, "Variables").
- An example environment file, `.oxlintrc.json`, `.ncurc.json`, and a `Dockerfile` where the siblings have them. The image runs as non-root, pins moon like the siblings, and holds only what it needs to start.
- One real test, so the `test` task means something.
- A small demo that shows the structure. Everything here is copied into every project, so keep it small.

Get it to lint, typecheck, build, test, and run before turning it into a template.

## 3. Turn it into a template

1. Write `builder/<source>.sh` from the sibling's script: the source name, the port, the `.raw` renames or `{% raw %}` blocks its syntax needs (`rules.md`, "Rendering"), and the removal of `@repo/shared-ui`.
2. In `scripts/_templates.sh`, add the source and target to `SRC_DIRS` and `TGT_DIRS` at the same position, call the builder, and add new kinds of build output to the cleanup list. A package is copied by its own builder (`builder/shared-ui.sh`).
3. Run `make templates` twice: the second run must change nothing.

For `infra`, write `templates/<name>/` directly with `template.yml` (destination `infra/…`) and a `moon.yml` in the v2 format (`layer`, `toolchains`, `project.title`). Use placeholders for hosts, domains, and credentials.

## 4. Register it

- `.moon/workspace.yml`: the archive URL under `generator.templates`.
- `.claude/settings.json` (deny) and `.vscode/settings.json` (`files.readonlyInclude`): the generated folder.
- `docsite/content/templates/`: a page, and entries in `index.md` and `_meta.json`; also `docsite/content/index.md` (home page) and `maintainers/how-it-works.md` (source map).
- `.agents/docs/shape.md`: the source map or the hand-written list.
- `.agents/skills/template-verify/references/checklist.md`: a row for each of its tasks.
- `.github/workflows/ci.yml`: a tool or a service its tests need.
- `compose.yaml`: only when it needs a new local service.

## 5. Prove it

Run `template-verify <name> docker`. Then generate it once more under another name and port (`moon generate <name> -- --package_name <other> --port_number <n>`) and search the result for the default name and port: anything left is a missed replacement.

After the merge, `moon generate <name>` works in new projects once the publish run is done. Existing projects must add the archive URL to their own `.moon/workspace.yml`; say so in the pull request.

## Report

The design decisions, the files added and registered, the verification table, and what is left for the maintainer.
