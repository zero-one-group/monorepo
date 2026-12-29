---
title: fastapi-ai
description: Python API template with FastAPI, SQLAlchemy, Alembic, OpenAI, and tracing.
---

# fastapi-ai

A Python API for features that call a language model, with an OpenAI example and a database.

```sh
moon generate fastapi-ai
```

Create its database, copy `.env.example` to `.env` in the app, and set `OPENAI_API_KEY` if you want to call the example. Then:

```sh
pnpm compose:up
docker compose exec pgsql createdb -U postgres database
moon fastapi-ai:migrate
moon fastapi-ai:seed
moon fastapi-ai:dev
```

The API runs at [localhost:8080](http://localhost:8080), with documentation at [`/docs`](http://localhost:8080/docs) and health at [`/health-check`](http://localhost:8080/health-check). uv installs Python and the packages before each task.

## Structure

```text
app/
├── main.py          the application and its error handler
├── router/          HTTP
├── services/        business rules
├── repository/      PostgreSQL and OpenAI
├── model/           database tables
├── schemas/         request and response types
├── core/            configuration, database, logs, errors, tracing
└── database/        migrations and seeders
```

To learn the flow, follow the greeting example: `router/openai.py`, `services/greeting.py`, `repository/openai/greeting.py`.

## Tasks

| Task                              | Does                                    |
| --------------------------------- | --------------------------------------- |
| `dev`, `start`                    | Development server, production server   |
| `sync`                            | Installs the packages                   |
| `migrate`                         | Applies the migrations                  |
| `migrate-autogenerate -- "<name>"` | New migration from changes in the models |
| `migrate-create -- "<name>"`      | New empty migration                     |
| `migrate-down`                    | Undoes the last one                     |
| `migrate-reset`                   | Undoes all migrations. Deletes data     |
| `seed`                            | Example data                            |
| `check-in-dance`                  | `sync`, `migrate`, and `seed` in order  |
| `docker-build`, `docker-run`      | [Container image](/guide/docker)        |

There is no `lint` or `test` task yet.

## Configuration

| Variable                      | Use                                             |
| ----------------------------- | ----------------------------------------------- |
| `DATABASE_URL`                | PostgreSQL                                      |
| `OPENAI_API_KEY`              | The OpenAI example                              |
| `ML_PREFIX_API`               | Path in front of the routes                     |
| `APP_NAME`, `APP_ENVIRONMENT` | `production` turns tracing on                   |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | Where traces go                                 |

## Errors

Raise `AppError` anywhere, and the handler in `app/main.py` turns it into a JSON response with the right status:

```python
from app.core.exception import AppError

raise AppError(message="Invalid user ID", status_code=400, code="INVALID_ID")
```
