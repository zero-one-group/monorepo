# Architecture Decisions

Decisions that a reader cannot recover from the code. Newest first. A decision that replaces another names it.

## The docs site uses Rspress in its own workspace (2026-12-29)

`docsite/` is built with Rspress and a theme that started from Blankpress. It has its own `pnpm-workspace.yaml` and lockfile, and it is not a moon project.

A package of the root workspace would put the site's dependencies into the root lockfile and its config into `pnpm-workspace.yaml`, which new projects receive. Search is part of the build, and each page also exists as Markdown for agents (`llms.txt`).

Cost: one more lockfile to update, and `make docs` installs it separately.

Rejected: Hugo, which needed a Go module and Dart Sass in the root for one site, and layouts that nobody maintained.

## Agent files stay out of scaffolded projects (2026-12-29)

`AGENTS.md`, `.agents/`, `.claude/`, and the `Makefile` are for maintaining the templates, so `degit.json` removes them in `moci init`. Editor settings stay, because they help in any project.

Cost: a new project starts without agent instructions, apart from the `AGENTS.md` inside the `go-modular` and `nextjs` templates.

Rejected: shipping them as they are (they would tell agents in client projects to regenerate templates that are not there). Rejected for now: a separate starter `AGENTS.md`, because `moci` can only delete files, not rename or replace them.

## Findings live in GitHub Issues (2026-12-29)

There is no local ledger of plans, issues, or handovers. Several people maintain this repository, and issues are where they already look.

Rejected: a ledger in `.agents/docs/`, which only agents would read and keep current.

## CI checks that templates match their sources (2026-12-29)

`ci.yml` runs `scripts/_templates.sh` and fails on a difference, because a merge publishes the templates and nothing else catches a forgotten regeneration.

Cost: the build scripts must give the same output on Linux and macOS.

Rejected: generating a full project from every template in CI. It is closer to real use but slow; the `template-verify` skill does it on demand.

## Titon registry through environment variables (2026-12-29)

moon 2.6.10 looks for its plugins under the old organization name, which no longer resolves. `MOON_BUILTIN_REGISTRY_NAMESPACE` and `PROTO_BUILTIN_REGISTRY_NAMESPACE` point to `titon` in Dockerfiles, CI, and the `gitlab-cicd` template.

Revisit when a moon release uses the new namespace by default; then remove the variables everywhere in one change.
