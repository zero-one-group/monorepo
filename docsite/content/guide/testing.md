---
title: Testing
description: Run unit, component, and end-to-end tests in each kind of project.
---

# Testing

| Template                                     | Tools                               | Needs                         |
| -------------------------------------------- | ----------------------------------- | ----------------------------- |
| `nextjs`, `react-app`, `tanstack-start`      | Vitest, Testing Library, Playwright | Browsers, for Playwright only |
| `expo`                                       | Jest, Testing Library               | Nothing                       |
| `go-modular`                                 | gotestsum, Testcontainers           | Docker                        |
| `go-clean`                                   | `go test`, mockery                  | A migrated database           |
| `astro`, `fastapi-ai`, `strapi`, `shared-ui` | No test task yet                    |                               |

```sh
moon web:test
moon run :test
```

## Web apps

```sh
moon web:test             # once
moon web:test-ui          # Vitest in the browser, reruns on changes
moon web:test-coverage
```

### End-to-end

Playwright drives a real browser. Install the browsers once per machine with `moon web:e2e-install`.

| Command                                                 | Does                         |
| ------------------------------------------------------- | ---------------------------- |
| `moon web:e2e`                                          | Runs in every browser        |
| `moon web:e2e-ui`                                       | Opens Playwright's interface |
| `moon web:e2e-chrome`, `-firefox`, `-safari`, `-mobile` | One browser, with a window   |
| `moon web:e2e-report`                                   | Opens the last report        |

Unit tests live in `tests/`, end-to-end tests in `tests-e2e/`.

## Go

`go-modular` starts its own database in a container, so it does not touch your local one. It needs `gotestsum`:

```sh
go install gotest.tools/gotestsum@v1.12.3
moon api:test
```

`go-clean` generates mocks first, and has an end-to-end test that uses the database in `.env`. Point `DATABASE_URL` at a database you can lose:

```sh
go install github.com/vektra/mockery/v3@v3.9.2
moon api:migration-up
moon api:test
```

## Adding tests to the rest

Add the test tool to the project and a `test` task to its `moon.yml`. `moon run :test` then includes it.
