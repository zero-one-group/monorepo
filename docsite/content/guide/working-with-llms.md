---
title: Working with LLMs
description: Give a coding agent this documentation, and tell it how your workspace runs tasks and templates.
---

# Working with LLMs

This site is also published as plain Markdown, with two index files that list every page. A coding agent that reads them uses the tasks and templates your workspace has, instead of guessing from memory. The guesses are often out of date: moon moved to Titon and changed its configuration in version 2.

## What the site publishes

| Address                                                              | What it is                                                                                   |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`llms.txt`](https://oss.zero-one-group.com/monorepo/llms.txt)           | The index: the title, Markdown address, and description of every page. Start here            |
| [`llms-full.txt`](https://oss.zero-one-group.com/monorepo/llms-full.txt) | Every page in one file, for an agent that cannot fetch addresses                             |
| `<page>.md`                                                          | One page: add `.md` to its address, as in [`guide/commands.md`](https://oss.zero-one-group.com/monorepo/guide/commands.md) |

The **Copy Markdown** button under a page's title copies the same text, ready to paste into a chat.

## Set up your workspace

A new workspace has no instructions for agents. Only the [`nextjs`](/templates/nextjs) and [`go-modular`](/templates/go-modular) templates bring an `AGENTS.md`, and it covers that app alone. Create one in the root of the workspace and adjust it to your project:

```md title="AGENTS.md"
# Agent instructions

This workspace was created from the Zero One Group monorepo.
Read https://oss.zero-one-group.com/monorepo/llms.txt, then fetch the pages
that cover what you are about to change.

- Run tasks through moon: `moon <project>:<task>`. `moon projects` lists the
  projects, and `moon project <project>` lists the tasks of one.
- Before you finish, run the lint, typecheck, and test tasks of each project
  you changed, if it has them. `lint` can change files.
- Add an app with `moon generate <template>`, not by hand.
- Commit messages follow Conventional Commits. A git hook checks them.
- Never print or commit the contents of a `.env` file.
```

Some agents read a file with another name. Claude Code reads `CLAUDE.md`, which can point to the shared file with one line: `@AGENTS.md`.

## Match the version

These pages describe the current templates. Your project keeps the versions it was generated with, so when a page and your code disagree, your code is right. Tell the agent to check `.moon/toolchains.yml` and the `package.json`, `go.mod`, or `pyproject.toml` of the app before it writes code. To move to newer templates, see [Updating a project](/guide/updating).

## An example prompt

```text
Add a "products" module to apps/api, which was generated from go-modular.

Read https://oss.zero-one-group.com/monorepo/templates/go-modular.md and
apps/api/AGENTS.md first. Follow the structure of modules/user, and add a
migration and tests. Run the format and test tasks of the project with moon,
and show me the results. Do not add a dependency without asking.
```

## Tips

- **Let it answer the template's questions in the command.** `moon generate` asks for input, and an agent can get stuck there. With `--defaults` and the variables after `--`, it asks nothing: see [Generate an app](/guide/quick-start#2-generate-an-app).
- **Name the template.** `apps/api` says little about its origin. "Generated from `go-modular`" leads the agent to the right page.
- **Give it the registry variables.** An agent that runs in a container or in the cloud does not have your shell profile, and moon fails there without them: see [Troubleshooting](/guide/troubleshooting#plugin-registry).
- **Review the result.** Read the diff, and run the app before you merge.

## For maintainers

The monorepo repository has its own instructions and skills for agents. New projects do not get them: see [AI agents](/maintainers/ai-agents).
