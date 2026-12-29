---
title: expo
description: React Native template with Expo Router and Jest.
---

# expo

A mobile app for Android and iOS that also runs in the browser.

```sh
moon generate expo
pnpm install
moon expo-app:start
```

Scan the code in the terminal with Expo Go or a development build, or open a simulator with `moon expo-app:ios` or `moon expo-app:android`. The template asks for a name and a description, not a port: Metro uses 8081.

## Structure

```text
src/
├── app/            screens; Expo Router maps files to routes
│   ├── (tabs)/
│   └── login.tsx
├── features/auth/  code of one feature
├── state/          shared state
├── components/
├── config/env.ts   environment variables, typed
└── constants/
tests/              Jest and Testing Library
```

## Tasks

| Task                    | Does                                                    |
| ----------------------- | ------------------------------------------------------- |
| `start`                 | Metro, interactive                                      |
| `dev`                   | Metro without prompts, after freeing port 8081          |
| `ios`, `android`, `web` | Starts on one platform                                  |
| `build`                 | Exports the web version to `dist/`                      |
| `lint`, `typecheck`     | Lint, check types                                       |
| `test`, `test-watch`    | Tests                                                   |

`build` does not make an app for the stores. Use [EAS Build](https://docs.expo.dev/build/introduction/) for that.

## Configuration

Variables start with `EXPO_PUBLIC_` and are readable in the shipped app. The template knows one, `EXPO_PUBLIC_API_BASE_URL`. A phone cannot reach `localhost` on your computer, so use its address on the local network during development.
