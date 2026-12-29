---
title: Set up
description: Tools and first steps for working on the monorepo repository.
---

# Set up

## Tools

| Tool                 | Needed for                                              |
| -------------------- | ------------------------------------------------------- |
| Node.js, pnpm, moon  | Everything. Versions: [quick start](/guide/quick-start) |
| `make`, `jq`, `perl` | The build scripts                                       |
| `zip`                | The template archives                                   |
| Go                   | `go-clean`, `go-modular`                                |
| uv                   | `fastapi-ai`                                            |
| Docker               | Local services, images, some tests                      |

moon and proto need another plugin registry than their default. Add this to your shell profile, or direct `moon` commands and the Git hooks fail:

```sh
export MOON_BUILTIN_REGISTRY_NAMESPACE=titon
export PROTO_BUILTIN_REGISTRY_NAMESPACE=titon
```

## First run

```sh
git clone https://github.com/zero-one-group/monorepo.git
cd monorepo
make setup   # packages and Git hooks
make tools   # for the Go apps
make check   # lint, types, and build of everything
```

## Run an app

Copy the app's `.env.example` to `.env`, then:

```sh
make up
moon go-clean:dev
```

`make down` stops the services and keeps their data.

## Commands

`make help` lists them all. `P=<project>` limits a command to one project, and `ARGS=--force` ignores moon's cache.

| Command                                     | Does                                            |
| ------------------------------------------- | ----------------------------------------------- |
| `make check`                                | Lint, types, and build of every project         |
| `make lint`, `typecheck`, `build`, `test`   | One step. Lint also fixes                       |
| `make format`                               | Formats the repository                          |
| `make templates`                            | Regenerates the templates                       |
| `make scaffold DIR=<empty-dir> T="<names>"` | Generates local templates into a new workspace  |
| `make docs`, `make docs-serve`              | Builds this site with the archives; previews it |
| `make docker-build P=<project>`             | Builds an app's image                           |
| `make outdated`                             | Lists npm updates                               |

New projects do not get the `Makefile`. A command that a team needs belongs in the `moon.yml` of the app.
