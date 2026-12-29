---
title: Continuous integration
description: Check and deploy a workspace with GitLab CI or GitHub Actions.
---

# Continuous integration

A pipeline needs Node.js with pnpm, moon, and the two [registry variables](/guide/troubleshooting#plugin-registry). After that it runs the same tasks you run locally.

## GitLab

```sh
moon generate gitlab-cicd
```

It has stages for tests, image builds, and deployment to Docker Swarm in three environments. Read [its page](/templates/gitlab-cicd) before the first run: paths and variables need your values.

## GitHub Actions

There is no template for GitHub yet. This workflow, reduced from the one this repository uses, checks pull requests:

```yaml title=".github/workflows/ci.yml"
name: CI

on:
    pull_request:

env:
    MOON_BUILTIN_REGISTRY_NAMESPACE: titon
    PROTO_BUILTIN_REGISTRY_NAMESPACE: titon

jobs:
    check:
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v7
            - uses: actions/setup-node@v7
              with:
                  node-version: '24'
            - uses: pnpm/action-setup@v6
            - uses: titon/setup-toolchain@v0
              with:
                  auto-install: false
                  moon-version: '2.6.10'
                  proto-version: '0.65.3'
            - run: pnpm install --frozen-lockfile
            - run: moon run :lint :typecheck :build
            - run: git diff --exit-code
```

The last step fails when lint had something to fix, because `lint` changes files.

Add the tests your projects have, and the [Go tools](/guide/troubleshooting#go-tools) if you have a Go app. `go-modular` needs Docker, which GitHub's Linux runners include. `go-clean` needs a PostgreSQL service and a migrated database.

## Only what changed

On a large workspace, `moon ci` runs only the tasks that a branch affects. It compares with the default branch, so the checkout needs the full history (`fetch-depth: 0`). See the [moon CI guide](https://titon.dev/moon/docs/guides/ci).
