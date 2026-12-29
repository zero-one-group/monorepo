---
name: template-verify
description: >-
    Prove that templates work for the people who use them: regenerate them from their sources, scaffold a clean workspace
    the way moci init does, run moon generate with local templates, then install, lint, typecheck, build, and test the
    result. Use before claiming a change to apps, packages, builder scripts, templates, moon config, or degit.json works,
    when asked to verify or test a template, or on /template-verify.
argument-hint: '[changed | all | <template>...] [docker]'
---

# Template Verify

`AGENTS.md` and `.agents/docs/` win over this skill.

| Argument        | Verifies                                                         |
| --------------- | ---------------------------------------------------------------- |
| `changed`, none | Templates touched since `origin/main`, uncommitted work included |
| `all`           | Every template with a `template.yml`                             |
| `<template>...` | Those, by folder name in `templates/`                            |
| `docker`        | Also builds and starts the images of the selected app templates  |

`changed` means `all` when `.moon/`, `degit.json`, or a root package file changed.

## 1. Sources in sync

Run `make templates`, then `git status --short templates/ apps/ packages/`.

- Only expected changes: continue; they belong in the commit.
- A build artifact in `templates/`: extend the cleanup list in `scripts/_templates.sh`.
- Files reformatted in `apps/`: keep the formatting.

## 2. Scaffold

```sh
make scaffold DIR=<empty-dir> [T="<template> <template>"]
```

This runs `scripts/scaffold.sh` in this skill. It copies the working tree without ignored files, applies `degit.json`, points the generator at the local `templates/`, and runs `moon generate --defaults` for each template (all of them without `T`). It skips the published archives and moon's archive cache, which would hide a local change. Use a directory in the session's scratch space.

It fails on the first template that does not render. The usual cause is `{{` or `{%` in a file that should be `.raw` or escaped (`rules.md`, "Rendering").

## 3. Check the result

In `<dir>/workspace`:

1. Look at the root: nothing maintainer-only came along, nothing expected is missing.
2. Search the generated projects for leftovers: `_CHANGE_ME_`, unrendered `{{ package_`, `.raw.` file names.
3. `pnpm install`, then `moon run :lint :typecheck :build`, then the `test` tasks that need no external service.
4. An infrastructure template must load with `moon project <id>`. Validate its files with the matching tool when that is installed (`docker compose config`, `ansible-playbook --syntax-check`). Never deploy.

A template must also build alone, so check one that changed in a workspace of its own.

## 4. Images (`docker`)

For each selected app: `moon run <project>:docker-build`, then start the image with a name of your own, a free port, the variables from its example environment file, and throwaway databases. Request a page and expect a success status. Build and start them one at a time: several at once can exhaust the Docker VM and take unrelated containers down.

Remove the containers, volumes, and images you created, and nothing else.

## Report

For a repository-wide change, work through `references/checklist.md` and report it row by row. Otherwise:

A table with one row per template: rendered, installed, lint, typecheck, build, test, image. Each cell is pass, fail, or not run with the reason. Quote failures. Then remove the scratch directory.
