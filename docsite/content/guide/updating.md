---
title: Updating a project
description: Bring template improvements and newer tools into a project you already have.
---

# Updating a project

A generated project is yours: nothing updates it for you. When a newer template has something you want, you copy the change.

## Find out what changed

The [releases](https://github.com/zero-one-group/monorepo/releases) describe each version. Read "Breaking changes" first; it says what an existing project has to do.

## Take over a template change

Generate the current template next to your app and compare:

1. [Clear the template cache](/guide/troubleshooting#outdated-template), or you get the version you already had.
2. Generate it under another name, with the answers you gave the first time:

    ```sh
    moon generate react-app --defaults -- --package_name web-new --port_number 3000
    ```

3. Compare, and copy what you want:

    ```sh
    git diff --no-index apps/web apps/web-new
    ```

4. Delete `apps/web-new`, run `pnpm install`, and check your app.

## Update the workspace files

The files in the root and in `.moon/` do not come from a template you can generate again. Compare them with the [repository](https://github.com/zero-one-group/monorepo) at the release tag you want.

To update the tools:

1. Change the versions in `.moon/toolchains.yml`, `versionConstraint` in `.moon/workspace.yml`, and `packageManager` in `package.json`.
2. Search for the old versions in Dockerfiles, `go.mod` files, and the pipeline.
3. Update moon on your machine.
4. Run `pnpm install`, then `moon run :lint :typecheck :build`, your tests, and one image build.

## Get templates that are newer than your workspace {#newer-templates}

`moon generate` knows only the templates listed in your `.moon/workspace.yml`; `moon templates` prints them. Add the address of a new one:

```yaml title=".moon/workspace.yml"
generator:
    templates:
        - 'https://oss.zero-one-group.com/monorepo/templates/tanstack-start.zip'
```

[`templates.json`](https://oss.zero-one-group.com/monorepo/templates.json) lists every published archive and when they were last built.
