---
title: nextjs
description: Next.js template with the App Router, Tailwind CSS, Vitest, and Playwright.
---

# nextjs

A Next.js application with the App Router, for products that render on the server.

```sh
moon generate nextjs
pnpm install
moon nextjs-app:dev
```

The app runs at [localhost:3000](http://localhost:3000).

:::warning The port answer has no effect
The app always starts on Next.js's own default, 3000, whatever you answer for the port. Choose another one when you start it: `PORT=3100 moon nextjs-app:dev`.
:::

## Structure

```text
src/
├── app/
│   ├── (auth)/         sign-in pages
│   ├── (dashboard)/    pages of the app
│   └── layout.tsx
├── libs/
└── styles/             Tailwind CSS and color tokens
tests/                  Vitest and Testing Library
tests-e2e/              Playwright
```

`AGENTS.md` in the app has rules for coding agents.

## Tasks

| Task                               | Does                                              |
| ---------------------------------- | ------------------------------------------------- |
| `dev`, `build`, `start`            | Development server, production build, run it      |
| `start-node`                       | Builds and runs the standalone server             |
| `lint`, `typecheck`                | Lint, check types                                 |
| `test`, `test-ui`, `test-coverage` | [Unit tests](/guide/testing#web-apps)             |
| `e2e`, `e2e-ui`, `e2e-install`     | [Browser tests](/guide/testing#end-to-end)        |
| `docker-build`, `docker-run`       | [Container image](/guide/docker)                  |

## Configuration

`.env.example` has the mail server (`SMTP_*`), set to Mailpit from the [local services](/guide/local-services). Variables that the browser needs start with `NEXT_PUBLIC_`.
