---
title: tanstack-start
description: Server-rendered React template with TanStack Start, Nitro, Tailwind CSS, Vitest, and Playwright.
---

# tanstack-start

A React app with server rendering, server routes, and typed routing. It has the same router as [react-app](/templates/react-app), plus a server.

```sh
moon generate tanstack-start
pnpm install
moon tanstack-start:dev
```

The app runs at [localhost:3300](http://localhost:3300).

## Structure

```text
src/
├── routes/
│   ├── (auth)/      sign-in pages
│   ├── api/         server routes
│   └── __root.tsx   the page frame
├── components/
├── styles/
├── client.tsx       entry in the browser
└── server.ts        entry on the server
tests/               Vitest and Testing Library
tests-e2e/           Playwright
```

`routeTree.gen.ts` is generated from `routes/`. Do not edit it.

## Tasks

| Task                               | Does                                             |
| ---------------------------------- | ------------------------------------------------ |
| `dev`                              | Development server                               |
| `build`, `start`                   | Builds to `.output/` and runs it with Node.js    |
| `typegen`                          | Regenerates the route types                      |
| `lint`, `typecheck`                | Lint, check types                                |
| `test`, `test-ui`, `test-coverage` | [Unit tests](/guide/testing#web-apps)            |
| `e2e`, `e2e-ui`, `e2e-install`     | [Browser tests](/guide/testing#end-to-end)       |
| `docker-build`, `docker-run`       | [Container image](/guide/docker)                 |

## Configuration

| Variable        | Use                                              |
| --------------- | ------------------------------------------------ |
| `VITE_APP_NAME` | Public. Part of the build and visible to readers |
| `HOST`, `PORT`  | Where the production server listens              |
