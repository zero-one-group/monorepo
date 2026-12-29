---
title: Local services
description: Run PostgreSQL, a mail catcher, storage, cache, and tracing on your machine.
---

# Local services

`compose.yaml` runs what your apps need during development. Docker has to be running.

```sh
pnpm compose:up       # start
pnpm compose:down     # stop, keep the data
pnpm compose:cleanup  # stop and delete the data
```

## What starts

| Service    | Address                                               | Use                                  |
| ---------- | ----------------------------------------------------- | ------------------------------------ |
| PostgreSQL | `localhost:5432`                                      | User `postgres`, password `securedb` |
| pgweb      | [localhost:54321](http://localhost:54321)             | Browse the database                  |
| Mailpit    | SMTP `localhost:1025`, [inbox](http://localhost:8025) | Catches the mail your apps send      |

These credentials are for your machine only.

## Optional services

Uncomment the line in `compose.yaml`, then run `pnpm compose:up` again:

| Service    | Ports                                           | Use                   |
| ---------- | ----------------------------------------------- | --------------------- |
| Redis      | 6379                                            | Cache and queues      |
| MinIO      | 9100 (API), 9101 (console), 8010 (public files) | S3-compatible storage |
| ClickHouse | 8123, 9000                                      | Analytics             |

The definitions are in `docker/_stacks_/`.

## Tracing

Jaeger starts only when asked:

```sh
pnpm compose:instrumented
```

Open [localhost:16686](http://localhost:16686) to see traces. The pages of [go-clean](/templates/go-clean), [go-modular](/templates/go-modular), and [fastapi-ai](/templates/fastapi-ai) say how to turn tracing on.

## A database per app

The example files of `go-clean` and `go-modular` use the default database `postgres`. `strapi` expects one called `strapi`, and `fastapi-ai` one called `database`. Create the ones you need:

```sh
docker compose exec pgsql createdb -U postgres strapi
```

## A port is already in use {#port-in-use}

Find what holds it, then stop that program or change the first number of the pair in `docker/_stacks_/<service>.yaml`:

```sh
lsof -nP -iTCP:5432 -sTCP:LISTEN
```
