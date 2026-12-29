# Shape

The repository's layout, commands, and gates.

## Layout

| Path                                | Role                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------- |
| `apps/`                             | Working apps; each is the source of one template                                      |
| `packages/shared-ui`                | React component library with Storybook; the source of the `shared-ui` template        |
| `templates/`                        | What `moon generate` uses: generated from the sources, or hand-written                |
| `builder/*.sh`                      | One script per generated template: turns the copied source into a template            |
| `scripts/_templates.sh`             | Formats the tree, copies every source into `templates/`, runs the builders            |
| `scripts/_makezip.sh`               | Packs `templates/*` into `docsite/content/public/`, with `templates.json`             |
| `Makefile`                          | Maintainer tasks; wraps the scripts and moon                                          |
| `degit.json`                        | What `moci init` deletes from a new project                                           |
| `docsite/`                          | The Rspress documentation site: a pnpm workspace of its own, with its own lockfile    |
| `compose.yaml`, `docker/`           | Local services (`pnpm compose:up`) and container configs                              |
| `.moon/`                            | moon workspace, toolchain versions, inherited tasks                                   |
| `.agents/`, `.claude/`, `AGENTS.md` | Agent docs, skills, and settings for maintainers                                      |

A project created with `moci init` is this repository minus the paths in `degit.json`.

## Sources and templates

| Source                | Template         | Builder                     |
| --------------------- | ---------------- | --------------------------- |
| `apps/astro-web`      | `astro`          | `builder/astro.sh`          |
| `apps/expo-app`       | `expo`           | `builder/expo-app.sh`       |
| `apps/fastapi-ai`     | `fastapi-ai`     | `builder/fastapi-ai.sh`     |
| `apps/go-clean`       | `go-clean`       | `builder/go-clean.sh`       |
| `apps/go-modular`     | `go-modular`     | `builder/go-modular.sh`     |
| `apps/nextjs-app`     | `nextjs`         | `builder/nextjs-app.sh`     |
| `apps/react-app`      | `react-app`      | `builder/react-app.sh`      |
| `apps/strapi-cms`     | `strapi`         | `builder/strapi-cms.sh`     |
| `apps/tanstack-start` | `tanstack-start` | `builder/tanstack-start.sh` |
| `packages/shared-ui`  | `shared-ui`      | `builder/shared-ui.sh`      |

Hand-written: `ansible`, `gitlab-cicd`, `load-balancer`, `monitoring`, `postgresql`, `squidproxy`, `swarm`, `terragrunt`. `phoenix` holds only a `moon.yml` and has no `template.yml`, so moon cannot generate it.

## Setup

moon and proto need the Titon plugin registry; the old default is gone. The Makefile sets it. Export it for direct `moon` calls and for the git hooks:

```sh
export MOON_BUILTIN_REGISTRY_NAMESPACE=titon
export PROTO_BUILTIN_REGISTRY_NAMESPACE=titon
```

`make setup` installs the dependencies and the git hooks. `make tools` installs `swag`, `gotestsum`, and `mockery` at the versions the Go tasks need; the `install-mockery` moon task does nothing, because its script is commented out. `scripts/_templates.sh` needs `jq` and `perl`.

## Commands

`make help` lists every maintainer target. `P=<project>` limits a target to one project, and `ARGS=--force` skips moon's cache.

| Command                                     | Does                                                                   |
| ------------------------------------------- | ---------------------------------------------------------------------- |
| `make check`                                | Lints, typechecks, and builds every project                            |
| `make lint`                                 | oxlint **with `--fix`** in every JavaScript project                    |
| `make test P=<project>`                     | One project's tests                                                    |
| `make format`                               | oxfmt over the tree (`templates/` and `docsite/` are excluded)         |
| `make templates`, `make templates-check`    | Regenerates the generated templates; fails when that changes something |
| `make scaffold DIR=<empty-dir> T="<names>"` | Generates the local templates into a new workspace                     |
| `make docs`, `make docs-serve`              | Builds the archives and the docs site; previews the site               |
| `make outdated`                             | Lists npm updates without writing                                      |
| `make up`, `make down`                      | Local databases and services                                           |
| `moon run <project>:<task>`                 | Any other task; `moon project <project>` lists them                    |

New projects do not get the Makefile, so user docs and template READMEs use `moon` and `pnpm` commands.

## Gates

Run the rows a change touches. The full list, for repository-wide changes, is `.agents/skills/template-verify/references/checklist.md`.

| Changed                                        | Run                                                                      |
| ---------------------------------------------- | ------------------------------------------------------------------------ |
| `apps/<app>`, `packages/shared-ui`             | `make lint typecheck build test P=<project>`, those the project has      |
| Anything a template is generated from          | `make templates`, then `template-verify` for that template               |
| `builder/`, `scripts/_templates.sh`            | The same, for every template the script touches                          |
| A hand-written template                        | `template-verify` for it                                                 |
| `.moon/`, `pnpm-workspace.yaml`, lockfile      | The full checklist                                                       |
| A Dockerfile                                   | `make docker-build P=<project>`, then start the image and request a page |
| `degit.json`, a new root file                  | `make scaffold`, then read the file list of the workspace                |
| `docsite/`, `scripts/_makezip.sh`              | `make docs`                                                              |

Test tasks: `nextjs-app`, `react-app`, `tanstack-start`, and `expo-app` need nothing. `go-modular` starts its own containers (Docker). `fastapi-ai` and `astro-web` have no test task. `go-clean` has an end-to-end test that needs a migrated PostgreSQL and `apps/go-clean/.env`; point `DATABASE_URL` at a throwaway container, never at a database you did not create.

## CI

- `ci.yml` runs on pull requests: lint, typecheck, build, and tests; the templates match their sources; the archives and docs site build.
- `release.yaml` runs on every push to `main`: publishes the archives and the docs site to GitHub Pages.
- `cleanup.yml` clears the Actions cache weekly.
