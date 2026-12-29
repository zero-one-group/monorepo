---
title: Dependencies
description: Update packages, tools, and pinned versions across the monorepo and its templates.
---

# Dependencies

Every generated project starts with the versions in this repository. A new dependency in an app needs a maintainer's approval, because every team inherits it.

## Packages

`make outdated` lists npm updates without writing anything.

| Language   | Update                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| JavaScript | `pnpm --filter <project> exec npm-check-updates --configFileName .ncurc.json --no-interactive`, then `pnpm install` |
| Go         | `go get <module>@<version>` and `go mod tidy` in the app                                                           |
| Python     | `uv lock --upgrade` in the app                                                                                     |

- `.ncurc.json` lists packages that are held back on purpose. Find out why before you remove one.
- A package that several projects use has one version in all of them.
- Expo, React Native, and Strapi decide the versions of their own packages. Update them as a group.
- This site has its own lockfile. Update it in `docsite/`.

Read the release notes of every major version, and look for steps that existing projects must take.

## Tools

Versions of tools are repeated in several places. Change the source, and then search for the old number:

| Tool                           | Source                 | Also in                                                |
| ------------------------------ | ---------------------- | ------------------------------------------------------ |
| moon                           | `.moon/workspace.yml`  | Dockerfiles, `.github/`, `templates/gitlab-cicd`, docs |
| Node.js, pnpm                  | `.moon/toolchains.yml` | `package.json` files, Dockerfiles, workflows, docs     |
| Go                             | `.moon/toolchains.yml` | `go.mod` files, Dockerfiles                            |
| Python, uv                     | `.moon/toolchains.yml` | `pyproject.toml`, the `fastapi-ai` Dockerfile          |
| `mockery`, `swag`, `gotestsum` | `Makefile`             | `moon.yml` and `README.md` of the Go apps              |

```sh
git grep -nF '<old version>' -- ':!*pnpm-lock.yaml' ':!*.sum' ':!*uv.lock'
```

## Check

After a tool update, go through the [full checklist](/maintainers/verification#what-to-run). For packages, take the rows of the projects that changed. An image that builds may still fail to start, so start it.
