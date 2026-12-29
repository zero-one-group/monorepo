# Agent Docs Index

Documentation for agents that maintain this repository. Start at the root `AGENTS.md`, then open what the task needs.

| Path                           | Read it for                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------- |
| `/AGENTS.md`                   | Always-on rules: templates, workflow, subagents, skills, git                      |
| `.agents/docs/shape.md`        | Layout, the source-to-template map, commands, gates, CI                           |
| `.agents/docs/rules.md`        | Generated templates, scaffolded projects, versions, where a fact lives            |
| `.agents/docs/architecture.md` | Decisions and the alternatives they rejected                                      |
| `.agents/skills/*/SKILL.md`    | Procedures (listed in `AGENTS.md`, "Skills")                                      |
| `/docsite/content/`            | Human docs: `guide/` and `templates/` for users, `maintainers/` for us. Published on every merge to `main` |

`apps/go-modular/AGENTS.md` and `apps/nextjs-app/AGENTS.md` ship inside their templates. They instruct agents in a generated project; follow them for code in that app too.

Findings and planned work live in [GitHub Issues](https://github.com/zero-one-group/monorepo/issues), not here.
