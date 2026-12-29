---
title: FAQ
description: Short answers about choosing templates, ownership, and updates.
---

# FAQ

## Which template should I use for a web app?

- Mostly content that search engines should find: [`astro`](/templates/astro).
- An app behind a login, with a separate API: [`react-app`](/templates/react-app).
- React that renders on the server: [`nextjs`](/templates/nextjs) or [`tanstack-start`](/templates/tanstack-start). Pick the framework your team knows.

## `go-clean` or `go-modular`?

[`go-clean`](/templates/go-clean) sorts code by layer and is the smaller one. [`go-modular`](/templates/go-modular) sorts it by feature, and starts with sessions, refresh tokens, email verification, and tests that run against a real database.

## Can I use only one template?

Yes. A workspace with one app works the same way.

## Can I rename a project?

Rename the folder, then change `id` in `moon.yml`, `name` in `package.json`, and the places that mention the old name: the Dockerfile, the pipeline, and `dependsOn` of other projects. While the project is still empty, generating it again under the right name is quicker.

## Do template updates reach my project?

No. See [Updating a project](/guide/updating).

## Do I need moon to work on an app?

The tasks are ordinary commands, so you can run `pnpm dev` in the folder of the app. You lose what moon adds: tool versions, tasks that run first, and loading the environment file.

## Can I use npm or Yarn instead of pnpm?

Not without changing the workspace. moon, the Dockerfiles, and the package definitions expect pnpm.

## May I use it for commercial work?

Yes. The monorepo has the [MIT license](https://github.com/zero-one-group/monorepo/blob/main/LICENSE), which allows commercial and closed-source use. Keep the license text when you publish the templates themselves, or a large part of them.

`moci init` does not copy the `LICENSE` file, because it would put your own code under the MIT license too. Add the license you want for your project.

## Something is wrong in a template

Open an [issue](https://github.com/zero-one-group/monorepo/issues), or [fix it](/maintainers/contributing).
