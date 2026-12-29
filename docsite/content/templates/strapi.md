---
title: strapi
description: Strapi 5 headless CMS template with PostgreSQL, mail, and S3 uploads.
---

# strapi

A headless CMS: editors work in the admin panel, and your apps read the content through its API.

```sh
moon generate strapi
pnpm install
```

Create its database and copy `.env.example` to `.env` in the app. Then:

```sh
pnpm compose:up
docker compose exec pgsql createdb -U postgres strapi
moon strapi-cms:dev
```

Open [localhost:1337/admin](http://localhost:1337/admin) and create the first administrator.

## Structure

```text
config/            database, mail, uploads, plugins
src/
├── api/           your content types
├── admin/         changes to the admin panel
└── extensions/    changes to plugins
types/             generated types
```

Create content types in the admin panel while `dev` runs. Strapi writes them to `src/api/`; commit them. Production does not allow changes to content types.

## Tasks

| Task                         | Does                                        |
| ---------------------------- | ------------------------------------------- |
| `dev`                        | Development server with the content builder  |
| `build`, `start`             | Builds and runs in production mode          |
| `strapi`                     | The Strapi CLI                              |
| `lint`, `typecheck`          | Lint, check types                           |
| `docker-build`, `docker-run` | [Container image](/guide/docker)            |

There is no `test` task yet.

## Configuration

| Variables                                                                           | Use                                  |
| ----------------------------------------------------------------------------------- | ------------------------------------ |
| `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET` | Secrets. Replace all of them       |
| `DATABASE_URL`, `DATABASE_SSL`                                                      | PostgreSQL                           |
| `SMTP_*`                                                                            | Mail. The example uses Mailpit       |
| `AWS_*`, `S3_PATH_PREFIX`                                                           | The S3 bucket for uploads            |

Uploads always go to S3, so they fail until the bucket is set. To store them on disk instead, remove the `upload` block in `config/plugins.ts`.
