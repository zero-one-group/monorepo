---
title: Dependencies
description: Add, update, and remove packages in JavaScript, Go, and Python projects.
---

# Dependencies

## JavaScript

Add a package to one project, from the workspace root:

```sh
pnpm --filter web add zod
pnpm --filter web add -D vitest
```

There is one lockfile, `pnpm-lock.yaml`, at the root. Commit it with the `package.json` it belongs to.

### Use a workspace package

```sh
pnpm --filter web add @repo/shared-ui --workspace
```

Also list the package under `dependsOn` in the app's `moon.yml`, so that moon knows how the projects relate.

### Shared versions

`catalog` in `pnpm-workspace.yaml` holds versions that several projects use. A project refers to one with `"typescript": "catalog:"`. Change it there and every project follows.

### Update

```sh
moon web:update-deps     # one project
pnpm run update-deps     # the root package.json, then reinstalls
```

Both show the new versions and let you choose. Packages listed under `reject` in `.ncurc.json` are held back on purpose: find out why before you remove one.

Update in small groups, and run lint, typecheck, tests, and build after each. For Expo, let `npx expo install --fix` choose the versions that fit the SDK.

## Go

Run `go get <module>@<version>` in the folder of the app, then its `tidy` task: `moon api:tidy`.

## Python

Run `uv add <package>` in the folder of the app. `uv lock --upgrade` updates everything within the ranges in `pyproject.toml`. The `sync` task installs the result.

## Clean up

When an install behaves strangely:

```sh
pnpm run reinstall        # delete node_modules at the root and install again
pnpm run cleanup:cache    # delete moon's cache
pnpm run cleanup:apps     # run the cleanup script of every project
```

:::warning
`pnpm run cleanup` runs all of the cleanup scripts, including the one that deletes `pnpm-lock.yaml`. The next install then picks new versions. Use the single scripts above unless you want that.
:::
