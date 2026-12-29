---
title: Templates
description: Every template of the monorepo, with its stack, default port, and the folder it creates.
---

# Templates

Generate a template from the root of your workspace:

```sh
moon generate <template>
```

moon asks a few questions and writes a new project. To skip them, use `--defaults`, and set single answers after `--`:

```sh
moon generate nextjs --defaults -- --package_name web --port_number 3100
```

App templates ask for `package_name`, `package_description`, and `port_number`, except where their page says otherwise.

## Web and mobile

| Template                                      | Stack                               | Creates              | Port |
| --------------------------------------------- | ----------------------------------- | -------------------- | ---- |
| [`astro`](/templates/astro)                   | Astro, Tailwind CSS                 | `apps/website`       | 4321 |
| [`nextjs`](/templates/nextjs)                 | Next.js, React, Tailwind CSS        | `apps/nextjs-app`    | 3000 |
| [`react-app`](/templates/react-app)           | Vite, TanStack Router, Tailwind CSS | `apps/react-app`     | 3000 |
| [`tanstack-start`](/templates/tanstack-start) | TanStack Start, Nitro, Tailwind CSS | `apps/tanstack-start` | 3300 |
| [`expo`](/templates/expo)                     | React Native, Expo Router           | `apps/expo-app`      | 8081 |
| [`shared-ui`](/templates/shared-ui)           | React components, Storybook         | `packages/shared-ui` | 6006 |

## Backend

| Template                              | Stack                               | Creates           | Port |
| ------------------------------------- | ----------------------------------- | ----------------- | ---- |
| [`go-clean`](/templates/go-clean)     | Go, Echo, PostgreSQL                | `apps/go-app`     | 8000 |
| [`go-modular`](/templates/go-modular) | Go, Echo, Fx, PostgreSQL            | `apps/go-modular` | 8000 |
| [`fastapi-ai`](/templates/fastapi-ai) | Python, FastAPI, SQLAlchemy, OpenAI | `apps/fastapi-ai` | 8080 |
| [`strapi`](/templates/strapi)         | Strapi 5, PostgreSQL                | `apps/strapi-cms` | 1337 |

## Infrastructure

These are starting configurations, not finished systems. They describe servers on AWS that run Docker Swarm. Values you have to fill in start with `CHANGEME`.

| Template                                    | For                                            | Creates               |
| ------------------------------------------- | ---------------------------------------------- | --------------------- |
| [`terragrunt`](/templates/terragrunt)       | AWS network, servers, registry, and storage    | `infra/terragrunt`    |
| [`ansible`](/templates/ansible)             | First setup and hardening of the servers       | `infra/ansible`       |
| [`swarm`](/templates/swarm)                 | One stack file per environment                 | `infra/swarm`         |
| [`gitlab-cicd`](/templates/gitlab-cicd)     | Test, build, and deploy pipelines              | `infra/gitlab`        |
| [`load-balancer`](/templates/load-balancer) | Nginx with TLS and a web application firewall  | `infra/load-balancer` |
| [`postgresql`](/templates/postgresql)       | PostgreSQL with settings for four server sizes | `infra/database`      |
| [`monitoring`](/templates/monitoring)       | Metrics, logs, traces, profiles, and alerts    | `infra/monitoring`    |
| [`squidproxy`](/templates/squidproxy)       | One outgoing IP address for the cluster        | `infra/squidproxy`    |

For a new environment, use them in this order: `terragrunt`, `ansible`, `postgresql`, `swarm`, `load-balancer`, `monitoring`, and then `gitlab-cicd` to deploy.

## Not ready

The list in `.moon/workspace.yml` also has `phoenix`. It is an unfinished Elixir template that moon cannot generate yet.
