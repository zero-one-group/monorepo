---
title: AI agents
description: The instructions, skills, and guardrails for coding agents in the monorepo repository.
---

# AI agents

The repository has instructions for coding agents, so that they follow the same rules as people.

| Path              | Has                                                             |
| ----------------- | --------------------------------------------------------------- |
| `AGENTS.md`       | Rules that always apply                                         |
| `.agents/docs/`   | Layout, commands, contracts, and decisions                      |
| `.agents/skills/` | Step-by-step procedures                                         |
| `.claude/`        | Claude Code settings and subagents. It links to the same skills |

New projects do not get these files. The [`nextjs`](/templates/nextjs) and [`go-modular`](/templates/go-modular) templates bring an `AGENTS.md` of their own. [Working with LLMs](/guide/working-with-llms) is the page for people who use an agent in their project.

## Skills

| Skill              | Does                                                   |
| ------------------ | ------------------------------------------------------ |
| `/template-verify` | Generates templates in a new workspace and builds them |
| `/add-template`    | Adds a template and registers it everywhere            |
| `/update-deps`     | Updates packages, tools, and pinned versions           |
| `/triage-issue`    | Checks an issue against the code, and plans the work   |
| `/review-pr`       | Reviews a pull request and drafts the comments         |
| `/rebase`          | Brings a branch up to date                             |
| `/ship`            | Commits, opens the pull request, and watches CI        |

They are plain Markdown, so you can also follow them by hand.

## Limits

An agent asks before it posts to GitHub, adds a dependency, or changes what projects look like. It merges only when a maintainer says so. `.claude/settings.json` also blocks edits to generated templates and Git commands that lose work.

You are responsible for a pull request that an agent wrote. Read the diff, and make sure that its test report is true.

## Keep it current

When you change a path, a command, or a contract, update `.agents/docs/` in the same pull request. `.agents/docs/rules.md` says which file has which fact. Explanations for people belong on this site, not there.
