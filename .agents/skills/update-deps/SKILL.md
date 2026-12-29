---
name: update-deps
description: >-
    Update the dependencies and toolchain of this monorepo and its templates: npm packages, Go modules, Python packages,
    moon, proto, Node.js, pnpm, Go, Python, uv, and GitHub Actions. Reads release notes for breaking changes, respects
    the .ncurc.json reject lists, keeps repeated version pins aligned, regenerates the templates, and commits per area.
    Use when asked to update or upgrade dependencies, bump a tool or moon, fix an outdated or vulnerable package, or on
    /update-deps.
argument-hint: '[all | npm | go | python | toolchain | actions] [<project>] [major]'
---

# Update Dependencies

`AGENTS.md` and `.agents/docs/` win over this skill.

| Argument    | Updates                                                                       |
| ----------- | ----------------------------------------------------------------------------- |
| `all`, none | Every area below                                                              |
| `npm`       | `package.json` files, the catalog in `pnpm-workspace.yaml`, and `docsite/`    |
| `go`        | Modules in `apps/go-clean` and `apps/go-modular`, and the Go tools            |
| `python`    | `apps/fastapi-ai`                                                             |
| `toolchain` | moon, proto, Node.js, pnpm, Go, Python, uv                                    |
| `actions`   | `.github/workflows` and `.github/setup-sdk`                                   |
| `<project>` | Limits `npm`, `go`, or `python` to one project (`nextjs-app`)                 |
| `major`     | Allows major versions. Without it, list them in the report and leave them     |

Container images in the infrastructure templates and `docker/_stacks_` are out of scope unless the request names them.

## 1. Baseline

Work on a branch. Run `make check` first, so that an old failure is not blamed on the update. Look for open pull requests that bump the same packages.

## 2. Find out what changes

- npm: `make outdated` lists what npm-check-updates would change, within each project's `.ncurc.json`, without writing.
- Go: `go list -m -u all` in each app, direct requirements only. Python: `uv tree --outdated --depth 1`.
- Tools: the latest stable release on GitHub, never a prerelease.

For every major version, and for every moon or proto update, read the release notes or migration guide between the current and the new version, and list what applies here. Use `researcher` when there are many.

A `reject` entry stays, unless the reason behind it is gone; look in `git log -S'<package>' -- '*.ncurc.json'`. Packages that a framework pins (Expo SDK, Strapi, React Native) move with the framework, not alone.

Ask before a major version that changes what generated projects look like or that existing projects must migrate for.

## 3. Update by area

**npm.** `pnpm --filter <project> exec npm-check-updates --configFileName .ncurc.json --no-interactive` writes the ranges; then `pnpm install`. `docsite/` is a separate workspace: update it from inside that folder. A package used by several projects keeps one version. React types in the root `package.json` and `overrides` must match the React major in use.

**Go.** `go get <module>@<version>`, then `go mod tidy`, in each app. A new Go version can break the tools: check that `swag`, `gotestsum`, and `mockery` still run and produce the same files.

**Python.** `uv lock --upgrade` for the lockfile; edit `pyproject.toml` for the ranges.

**Toolchain.** Versions are repeated. Change the source, then find the old value everywhere, templates and docs included:

| Tool    | Source                                       | Also in                                                             |
| ------- | -------------------------------------------- | ------------------------------------------------------------------- |
| moon    | `versionConstraint` in `.moon/workspace.yml` | Dockerfiles, `ci.yml`, `templates/gitlab-cicd/.gitlab-ci.yml`, docs |
| proto   | `.moon/toolchains.yml`                       | `ci.yml`                                                            |
| Node.js | `.moon/toolchains.yml`                       | Dockerfiles, workflows, docs                                        |
| pnpm    | `.moon/toolchains.yml`                       | `packageManager` in `package.json`, docs                            |
| Go      | `.moon/toolchains.yml`                       | `go.mod` files, Dockerfiles, workflows                              |
| Python  | `.moon/toolchains.yml`                       | `pyproject.toml`, the `fastapi-ai` Dockerfile                       |
| uv      | `.moon/toolchains.yml`                       | the `fastapi-ai` Dockerfile                                         |
| mockery | `install-mockery` in the Go apps' `moon.yml` | `ci.yml`, `apps/go-clean/README.md`                                 |

```sh
git grep -nF '<old version>' -- ':!pnpm-lock.yaml' ':!*.sum' ':!*uv.lock'
```

When moon changes, also check whether the registry variables are still needed (`architecture.md`).

**Actions.** Confirm that the new tag exists (`gh api repos/<owner>/<repo>/git/ref/tags/<tag>`) and that download URLs answer before relying on them.

## 4. Prove it

For `all` or `toolchain`, work through the whole list in `.agents/skills/template-verify/references/checklist.md`. Otherwise take its rows for the projects that changed, at least:

1. `make check` and `make test`.
2. `make templates`, then `template-verify` with the affected templates; `all` for a toolchain change.
3. Build and start the image of each app whose runtime, base image, or Dockerfile changed. A build that passes does not prove the image starts.
4. `make docs` when `docsite/` changed.

When an update breaks something and the fix is not local, hold that package back, add it to `reject` if it would come back, and report it.

## 5. Commit

Only when asked to. One commit per area (`chore(deps): …`, `build(toolchain): …`, `ci: …`), each with its lockfile, then `build(templates): regenerate …`. A fix the update required goes in its own commit when it stands alone.

## Report

The notable versions (old to new), breaking changes and how they were handled, what was held back and why, the checks run and not run, and the steps existing projects must take.
