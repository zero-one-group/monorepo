# Verification Checklist

Every task a maintainer checks before calling a repository-wide change done: a moon, toolchain, or dependency update, or a change to shared configuration. For a smaller change, take the rows of the projects it touches.

Copy the list into the report and mark each row pass, fail, or not run with the reason. A row that was checked another way than with the command shown says so. **CI** marks what `.github/workflows/ci.yml` repeats on every pull request; the rest is checked only here.

## Build (CI)

- [ ] `moon run astro-web:build`
- [ ] `moon run expo-app:build`
- [ ] `moon run fastapi-ai:sync` (no build task)
- [ ] `moon run go-clean:build`
- [ ] `moon run go-modular:build`
- [ ] `moon run nextjs-app:build`
- [ ] `moon run react-app:build`
- [ ] `moon run shared-ui:build`
- [ ] `moon run strapi-cms:build`
- [ ] `moon run tanstack-start:build`
- [ ] `moon run '#app:build' --force`

## Lint and types (CI)

- [ ] `moon run :lint`, with no file changed by it: `astro-web`, `expo-app`, `nextjs-app`, `react-app`, `shared-ui`, `strapi-cms`, `tanstack-start`
- [ ] `moon run :typecheck`

## Tests (CI)

- [ ] `moon run expo-app:test nextjs-app:test react-app:test tanstack-start:test`
- [ ] `moon run go-modular:test` (needs Docker)
- [ ] `moon run go-clean:test` (needs a migrated throwaway database)

## Start

Run the production build and request a page or the health endpoint.

- [ ] `moon run astro-web:start`
- [ ] `moon run go-clean:start`
- [ ] `moon run go-modular:start`
- [ ] `moon run nextjs-app:start`
- [ ] `moon run react-app:start`
- [ ] `moon run strapi-cms:start`
- [ ] `moon run tanstack-start:start`

## Development

Request a page, one server at a time.

- [ ] `moon run astro-web:dev`
- [ ] `moon run expo-app:dev`
- [ ] `moon run fastapi-ai:dev`
- [ ] `moon run go-clean:dev`
- [ ] `moon run go-modular:dev`
- [ ] `moon run nextjs-app:dev`
- [ ] `moon run react-app:dev`
- [ ] `moon run strapi-cms:dev`
- [ ] `moon run tanstack-start:dev`

## Storybook

- [ ] `moon run shared-ui:storybook`
- [ ] `moon run shared-ui:storybook-build`

## Docker

For each of `astro-web`, `fastapi-ai`, `go-clean`, `go-modular`, `nextjs-app`, `react-app`, `strapi-cms`, `tanstack-start`:

- [ ] `moon run <project>:docker-build`
- [ ] `moon run <project>:docker-run`, then a request. The task reads the project's environment file and uses the host network: check first which database it would reach.

## Templates

- [ ] `make templates-check` (CI)
- [ ] `make scaffold DIR=<empty-dir>`: every template renders
- [ ] In that workspace: `pnpm install`, then `moon run :lint :typecheck :build` and the tests, for `astro`, `expo`, `fastapi-ai`, `go-clean`, `go-modular`, `nextjs`, `react-app`, `shared-ui`, `strapi`, `tanstack-start`
- [ ] `moon project <id>` loads each infrastructure template: `ansible`, `gitlab-cicd`, `load-balancer`, `monitoring`, `postgresql`, `squidproxy`, `swarm`, `terragrunt`

## Docs site

- [ ] `make docs` (CI)
