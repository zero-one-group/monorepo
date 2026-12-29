---
title: Add a template
description: From an agreed design to a published template, with every place to register it.
---

# Add a template

Agree on it in an issue first: the stack, the port, and who maintains it.

## Build the source

Create a working app in `apps/<name>`. Start from the most similar app, so that names of tasks, folders, and variables stay the same across templates. It needs:

- `moon.yml` with the usual tasks: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `docker-build`, `docker-run`
- `template.yml` with `package_name`, `package_description`, and `port_number`, each with a default that works
- `README.md`, `Dockerfile`, and `.env.example`, if it reads variables
- A name and a port that appear nowhere else in its code, because the builder replaces them as plain text

An infrastructure template has no source. Write it in `templates/<name>`, with the destination `infra/[package_name]`, and use `CHANGEME` placeholders.

## Turn it into a template

1. Write `builder/<name>.sh`, starting from the builder of a similar app.
2. Add the source and the template to `SRC_DIRS` and `TGT_DIRS` in `scripts/_templates.sh`, at the same position, and call the builder.
3. Run `make templates` twice. The second run must change nothing.

## Register it

| File                                                     | Add                                                |
| -------------------------------------------------------- | -------------------------------------------------- |
| `.moon/workspace.yml`                                    | The address of the archive                         |
| `docsite/content/templates/`                             | A page, and entries in `index.md` and `_meta.json` |
| `docsite/content/index.md`                               | The entry on the home page                         |
| `docsite/content/maintainers/how-it-works.md`            | The source                                         |
| `.agents/docs/shape.md`                                  | The source, or the hand-written list               |
| `.agents/skills/template-verify/references/checklist.md` | Its tasks                                          |
| `.claude/settings.json`, `.vscode/settings.json`         | The generated folder, as read-only                 |
| `.github/workflows/ci.yml`                               | Its tests, and what they need                      |

## Prove it

[Verify it](/maintainers/verification) with the defaults, and then again with another name and port. Search the second result for the default name and port. What you find is a missing replacement.

Existing projects do not see the new template until they add its address to their own `.moon/workspace.yml`. Say so in the pull request.
