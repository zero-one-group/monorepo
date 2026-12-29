---
title: astro
description: Content website template with Astro and Tailwind CSS.
---

# astro

A content website: marketing pages, a blog, documentation. Astro sends HTML, and JavaScript only where a component needs it.

```sh
moon generate astro
pnpm install
moon website:dev
```

The site runs at [localhost:4321](http://localhost:4321).

## Structure

```text
src/
├── pages/         one file per URL, with a 404 page
├── layouts/       the shared page frame
├── components/
├── assets/        images that Astro optimizes
└── styles/        Tailwind CSS
public/            files copied as they are
```

## Tasks

| Task                         | Does                                   |
| ---------------------------- | -------------------------------------- |
| `dev`                        | Development server                     |
| `build`                      | Static site in `dist/`                 |
| `start`                      | Serves `dist/`                         |
| `astro`                      | The Astro CLI, for example `astro add` |
| `lint`, `check`              | Lint; lint and format                  |
| `docker-build`, `docker-run` | [Container image](/guide/docker)       |

There is no `test` or `typecheck` task yet.

## Configuration

`.env.example` has `STRAPI_BASE_URL` and `STRAPI_API_TOKEN`, for a site that takes its content from the [strapi](/templates/strapi) template. Nothing in the example code reads them, so leave them out if you have no CMS.
