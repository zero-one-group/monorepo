---
title: Quick start
description: Create a workspace with moci, generate an app from a template, and run it.
---

# Quick start

## Before you start

| Tool    | Version          | For                                                          |
| ------- | ---------------- | ------------------------------------------------------------ |
| Node.js | 24.24 or later   | The workspace itself                                         |
| pnpm    | 11.29.1 or later | Dependencies                                                 |
| moon    | 2.6.10 or later  | Tasks and templates ([install](https://titon.dev/moon/docs)) |
| Docker  | A recent version | Local services and container images                          |

moon installs Go, Python, and uv for the projects that need them, at the versions in `.moon/toolchains.yml`.

moon 2.6.10 looks for its plugins at an address that no longer exists. Add these lines to your shell profile, then open a new terminal ([why](/guide/troubleshooting#plugin-registry)):

```sh
export MOON_BUILTIN_REGISTRY_NAMESPACE=titon
export PROTO_BUILTIN_REGISTRY_NAMESPACE=titon
```

## 1. Create the workspace

```sh
pnpm dlx moci init my-project
cd my-project
git init # if it is not a repository yet
pnpm install
```

`pnpm install` also sets up the git hooks, which is why the repository has to exist first.

The new workspace has configuration but no apps. Search it for the placeholders `myorg` and `example.com`, and replace the ones you find with your own name and domain. The name in the root `package.json` becomes the prefix of your [container images](/guide/docker).

## 2. Generate an app

```sh
moon generate react-app
```

moon asks for a name, a description, and a port, then writes the app to `apps/<name>`. The [template pages](/templates/) list what each template asks.

To answer in the command instead, pass the variables after `--`:

```sh
moon generate react-app --defaults -- --package_name web --port_number 3100
```

:::warning Generated from this template before?
moon keeps downloaded templates and does not fetch them again. [Clear its cache](/guide/troubleshooting#outdated-template) to get the current version.
:::

## 3. Configure it

Run `pnpm install` again for the dependencies of the new app. If the app has a `.env.example`, copy it to `.env` in the same folder and adjust the values. `react-app` has none, so there is nothing to copy. See [Configuration](/guide/configuration#environment-files).

## 4. Start it

```sh
moon web:dev
```

The terminal prints the address. An app with a database also needs the [local services](/guide/local-services): run `pnpm compose:up` first.

## Next

- Add a backend: `moon generate go-modular`, `go-clean`, or `fastapi-ai`.
- Share components between web apps with [shared-ui](/templates/shared-ui).
- Learn the [everyday commands](/guide/development).
