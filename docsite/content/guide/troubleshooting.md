---
title: Troubleshooting
description: Fix outdated templates, moon plugin errors, port conflicts, and other common problems.
---

# Troubleshooting

## `moon generate` gives an outdated template {#outdated-template}

**Symptom:** the generated files do not match the current template, for example a fix that was released is missing.

**Cause:** moon downloads a template once and keeps it in `~/.moon/templates/archive/oss.zero-one-group.com/<template>/`. While that folder exists, moon does not download it again.

**Fix:** delete it and generate again.

```sh
# one template
rm -rf ~/.moon/templates/archive/oss.zero-one-group.com/<template>

# all of them
rm -rf ~/.moon/templates/archive
```

To check first, compare the time of your copy with the published one. Yours is outdated when `last_updated` is newer:

```sh
curl -s https://oss.zero-one-group.com/monorepo/templates.json | head -3
cat ~/.moon/templates/archive/oss.zero-one-group.com/<template>/.installed-at
```

## moon cannot load a plugin from `ghcr.io/moonrepo` {#plugin-registry}

**Symptom:** a `moon` or `proto` command fails with `Failed to load plugin` and `Not authorized`, usually on a new machine or in CI.

**Cause:** moonrepo is now [Titon](https://titon.dev/blog/titon-github-rename), and its images moved to `ghcr.io/titon` without a redirect. moon 2.6.10 and older still use the old address.

**Fix:** set the new one in your shell profile and in CI. The Dockerfiles and the GitLab template already do.

```sh
export MOON_BUILTIN_REGISTRY_NAMESPACE=titon
export PROTO_BUILTIN_REGISTRY_NAMESPACE=titon
```

This needs moon 2.5.6 and proto 0.58.2 or later. To update an older proto:

```sh
PROTO_PLUGINS_USE_URL_DIST=true proto upgrade
```

## moon does not find a template

Check the name against `moon templates` and the [template list](/templates/). If it is only in the second, your workspace is older than the template: [add its address](/guide/updating#newer-templates) to `.moon/workspace.yml`.

## An app misses its environment file

Copy the app's `.env.example` to `.env`. moon reads the file when a task starts, so restart the task after you change it.

## The API cannot connect to the database

1. Are the services running? `docker compose ps` should show `pgsql` as healthy.
2. Does the database exist? `strapi` and `fastapi-ai` expect [their own](/guide/local-services#a-database-per-app).
3. Did the migrations run? The page of the template has the command.
4. In a container, `localhost` can be the container itself. See [Container images](/guide/docker#run-time).

## A port is already in use

Two apps from one template have the same default port, or an old process is still running. Find it with `lsof -nP -iTCP:3000 -sTCP:LISTEN`. For a service, see [Local services](/guide/local-services#port-in-use).

## A Go task does not find a command {#go-tools}

The Go tasks call tools that you install yourself. `go install` puts them in `$(go env GOPATH)/bin`, which has to be on your `PATH`.

| Tool        | Needed for                                             | Install                                                        |
| ----------- | ------------------------------------------------------ | -------------------------------------------------------------- |
| `swag`      | `go-modular`: `dev`, `build`. Both: `generate-swagger` | `go install github.com/swaggo/swag/cmd/swag@v1.16.6`           |
| `gotestsum` | `go-modular`: `test`, `coverage`                       | `go install gotest.tools/gotestsum@v1.12.3`                    |
| `watchexec` | `go-modular`: `dev`                                    | [Instructions](https://github.com/watchexec/watchexec#install) |
| `mockery`   | `go-clean`: `test`                                     | `go install github.com/vektra/mockery/v3@v3.9.2`               |
| `air`       | `go-clean`: `dev`                                      | [Instructions](https://github.com/air-verse/air#installation)  |

## Still stuck

Search the [issues](https://github.com/zero-one-group/monorepo/issues), then open a new one with the command, its full output, and the result of `moon --version`.
