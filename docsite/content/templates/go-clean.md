---
title: go-clean
description: Go API template in layers, with Echo, PostgreSQL, goose migrations, and JWT sign-in.
---

# go-clean

A Go API that separates HTTP, business rules, and data access. It is the smaller of the two Go templates; [go-modular](/templates/go-modular) sorts code by feature instead.

```sh
moon generate go-clean
```

It needs PostgreSQL and [two tools](/guide/troubleshooting#go-tools), `air` and `mockery`. Copy `.env.example` to `.env` in the app, then:

```sh
pnpm compose:up
moon go-app:migration-up
moon go-app:seed -- all
moon go-app:dev
```

The API runs at [localhost:8000](http://localhost:8000).

## Structure

```text
domain/               types and errors, without dependencies
service/              business rules, and the interfaces they need
internal/
├── repository/       data access that implements those interfaces
└── rest/             HTTP handlers and middleware
config/               environment, tracing, logging
database/             connection
migrations/           SQL migrations
seeders/              example data
cmd/                  migrate and seed commands
```

A request goes from `rest` to `service` to `repository`. `service` never imports the other two, which is what makes it testable with mocks.

The example has users (`/api/v1/users`) and a sign-in that returns a JWT.

## Tasks

| Task                                                  | Does                                 |
| ----------------------------------------------------- | ------------------------------------ |
| `dev`                                                 | Reloads on changes, with `air`       |
| `build`, `start`                                      | Builds the binary and runs it        |
| `test`                                                | Generates mocks and runs all tests   |
| `migration-create -- <name>`                          | New migration                        |
| `migration-up`, `migration-down`, `migration-version` | Apply, undo one, show the version    |
| `migration-reset`                                     | Undoes all migrations. Deletes data  |
| `seed -- all`, `seed -- <table>`                      | Example data                         |
| `generate-swagger`, `generate-mock`                   | API description, mocks               |
| `fmt`, `tidy`                                         | Format, clean up `go.mod`            |
| `docker-build`, `docker-run`                          | [Container image](/guide/docker)     |

:::warning
`install-mockery` does nothing at the moment. Install [mockery](/guide/troubleshooting#go-tools) yourself.
:::

## Configuration

| Variable                                       | Use                                 |
| ---------------------------------------------- | ----------------------------------- |
| `DATABASE_URL`                                 | PostgreSQL                          |
| `APP_HOST`, `APP_PORT`                         | Where the API listens               |
| `JWT_SECRET`, `JWT_TOKEN_EXPIRY_MINUTES`       | Sign-in. Replace the example secret |
| `CORS_ALLOW_ORIGINS`                           | Web apps that may call the API      |
| `LOG_LEVEL`                                    | `DEBUG`, `INFO`, `WARN`, `ERROR`    |
| `ENABLE_SWAGGER`                               | API documentation                   |
| `ENABLE_INSTRUMENTATION`, `OTEL_*`, `TRACING_*` | Tracing and metrics                |

## Tracing and metrics

Set `ENABLE_INSTRUMENTATION=true` to send traces and to publish Prometheus metrics at `/metrics`. The setup is in `config/instrumentation.go`, and `internal/rest/user.go` shows how to add spans of your own.
