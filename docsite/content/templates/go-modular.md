---
title: go-modular
description: Go API template in modules, with Echo, Fx, PostgreSQL, authentication, and container-based tests.
---

# go-modular

A Go API sorted by feature. Each module holds its own handlers, services, data access, and models. It starts with users and complete authentication.

```sh
moon generate go-modular
```

It needs PostgreSQL and [two tools](/guide/troubleshooting#go-tools), `swag` and `watchexec`. Copy `.env.example` to `.env` in the app, then:

```sh
pnpm compose:up
moon go-modular:run -- migrate:up
moon go-modular:run -- migrate:seed
moon go-modular:dev
```

| Address                                                         | Shows             |
| --------------------------------------------------------------- | ----------------- |
| [localhost:8000/api-docs](http://localhost:8000/api-docs)       | API documentation |
| [localhost:8000/healthz](http://localhost:8000/healthz)         | Health            |

The accounts that `migrate:seed` creates are in `database/seeders/user_factory.go`. They are for development only.

## Structure

```text
modules/
├── auth/             sign-in, sessions, refresh tokens, email verification
└── user/
    ├── fx.go         wiring and routes
    ├── handler/      HTTP
    ├── services/     business rules
    ├── repository/   data access
    └── models/
internal/             server, middleware, configuration, logs, tracing, mail
database/             migrations and seeders
templates/emails/
web/static/
pkg/                  helpers
cmd/                  serve and migrate commands
```

`AGENTS.md` in the app has rules for coding agents.

### Add a module

Copy the structure of `modules/user`, rename it, and register its Fx module where the others are registered in `internal/app`.

## Tasks

| Task                                        | Does                                          |
| ------------------------------------------- | --------------------------------------------- |
| `dev`                                       | Restarts on changes                           |
| `build`, `start`                            | Builds the binary and runs it                 |
| `run -- <command>`                          | Runs a command of the app                     |
| `test`, `coverage`                          | [Tests](/guide/testing#go). They need Docker  |
| `generate-swagger`, `generate-mock`         | API description, mocks                        |
| `dump`                                      | Dumps the database                            |
| `format`, `tidy`                            | Format, clean up `go.mod`                     |
| `install-otelc`, `build-otel`, `start-otel` | Build with tracing                            |
| `docker-build`, `docker-run`                | [Container image](/guide/docker)              |

Commands for `run --`:

| Command                              | Does                                    |
| ------------------------------------ | --------------------------------------- |
| `migrate:up`, `migrate:down`         | Apply, undo                             |
| `migrate:status`, `migrate:version`  | Show the state                          |
| `migrate:create <name>`              | New migration                           |
| `migrate:seed`                       | Example data                            |
| `migrate:reset`                      | Undoes all migrations. Deletes data     |
| `generate:config`                    | Writes the example environment file     |

## Configuration

| Variables                                | Use                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------- |
| `DATABASE_URL`, `PG_*`                   | PostgreSQL                                                          |
| `SERVER_HOST`, `SERVER_PORT`, `APP_*`    | Where the API listens, its public address, its mode                 |
| `JWT_SECRET_KEY`, `JWT_ALGORITHM`        | Sign-in. Replace the example secret                                 |
| `CORS_*`, `RATE_LIMIT_*`                 | Who may call the API, and how often                                 |
| `SMTP_*`                                 | Mail. The example uses Mailpit                                      |
| `S3_*`, `PUBLIC_ASSETS_URL`              | File storage. The example uses [MinIO](/guide/local-services#optional-services) |
| `OTEL_*`                                 | Tracing                                                             |

The defaults are in `internal/config`.

## Tracing

Tracing is compiled into a separate build, so the normal build has none:

```sh
pnpm compose:instrumented
moon go-modular:install-otelc   # once
moon go-modular:start-otel      # with OTEL_ENABLE_TELEMETRY=true
```

`docs/OBSERVABILITY.md` in the app explains how it works.
