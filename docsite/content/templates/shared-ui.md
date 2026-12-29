---
title: shared-ui
description: Shared React component library with Tailwind CSS, Radix UI, and Storybook.
---

# shared-ui

React components that several apps share. They start from [shadcn/ui](https://ui.shadcn.com/) and use [Tailwind Variants](https://www.tailwind-variants.org/) for their styles. The template asks only for a name.

```sh
moon generate shared-ui
pnpm install
moon shared-ui:build
moon shared-ui:storybook
```

Storybook runs at [localhost:6006](http://localhost:6006).

## Use it in an app

1. Add the package. An app also needs Tailwind CSS, `tailwind-variants`, and `tailwindcss-motion`:

    ```sh
    pnpm --filter web add @repo/shared-ui --workspace
    ```

2. Tell moon and TypeScript about it:

    ```yaml title="apps/web/moon.yml"
    dependsOn:
        - 'shared-ui'
    ```

    ```json title="apps/web/tsconfig.json"
    {
        "references": [{ "path": "../../packages/shared-ui" }]
    }
    ```

3. Let Tailwind CSS read the classes of the components. The path starts at your style sheet:

    ```css title="global.css"
    @source "../../../../packages/shared-ui/**/*.{ts,tsx}";
    ```

4. In a Vite app, leave the package out of the optimizer:

    ```ts title="vite.config.ts"
    export default defineConfig({
      optimizeDeps: { exclude: ['@repo/shared-ui'] },
    })
    ```

Build the package before you start the app. To do it automatically, add `shared-ui:build` to `deps` of the app's `dev` and `build` tasks.

## Structure

```text
src/
├── components/    one folder per component, with its story
├── hooks/
├── styles/        global styles and color tokens
├── theme.tsx      light and dark theme
└── utils.ts
```

## Tasks

| Task                           | Does                                    |
| ------------------------------ | --------------------------------------- |
| `build`, `dev`                 | Builds the package; rebuilds on changes |
| `storybook`, `storybook-build` | Storybook; a static copy of it          |
| `lint`, `typecheck`            | Lint, check types                       |
