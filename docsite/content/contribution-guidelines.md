---
title: Contribution Guidelines
slug: "contribution-guidelines"
---

We welcome contributions to the Zero One Group Monorepo! This document outlines the guidelines for
contributing to ensure a smooth and collaborative development process.

## Table of Contents

1.  [Getting Started](#1-getting-started)
2.  [Project Structure](#2-project-structure)
3.  [Development Workflow](#3-development-workflow)
4.  [Helpful Commands](#4-helpful-commands)
5.  [Code Style and Standards](#5-code-style-and-standards)
6.  [Pull Request Guidelines](#6-pull-request-guidelines)
7.  [Seeking Help](#7-seeking-help)
8.  [Related Helpful Links](#8-related-helpful-links)

---

## 1. Getting Started

### Prerequisites

*   **Node.js**, **pnpm**, and **moon**, at the versions listed in [Create New Project]({{< ref "create-new-project.md" >}})
*   **make**, **jq**, and **perl**, which the build scripts use
*   **Go**, for the Go apps
*   **uv**, for the Python app
*   **Docker**, for the local services and some tests
*   **Hugo** (extended), for this documentation site

moon and proto need the Titon plugin registry. Add these lines to your shell profile, so that direct
`moon` commands and the git hooks work too:

```bash
export MOON_BUILTIN_REGISTRY_NAMESPACE=titon
export PROTO_BUILTIN_REGISTRY_NAMESPACE=titon
```

### Local Development Setup

1.  **Clone the monorepo** and install the dependencies and git hooks:
    ```bash
    git clone https://github.com/zero-one-group/monorepo.git
    cd monorepo
    make setup
    make tools   # only for the Go apps
    ```

2.  **Configure `.env` files:** copy `.env.example` to `.env` inside the app you are working on.

3.  **Start the local services**, if the app needs them, and then the app:
    ```bash
    make up
    moon go-clean:dev
    ```

---

## 2. Project Structure

| Path                                 | Role                                                                                |
| ------------------------------------ | ----------------------------------------------------------------------------------- |
| `apps/`, `packages/shared-ui`        | Working projects. Each one is the source of a template.                             |
| `templates/`                         | What `moon generate` uses. Most folders are generated from the sources.             |
| `builder/`, `scripts/_templates.sh`  | Turn the sources into templates: replace names and ports, remove build output.      |
| `degit.json`                         | The files that are removed when somebody creates a project with `moci init`.        |
| `docsite/`                           | This documentation site.                                                            |

The infrastructure templates (`ansible`, `gitlab-cicd`, `load-balancer`, `monitoring`, `postgresql`,
`squidproxy`, `swarm`, `terragrunt`) have no source in `apps/`. Edit them directly in `templates/`.

---

## 3. Development Workflow

### Contributing to an Existing Template

1.  Create a branch, and change the source in `apps/` or `packages/`. **Do not edit its folder in
    `templates/`**: the next build overwrites it.
2.  Check your change with `make lint`, `make typecheck`, `make build`, and `make test`. Add
    `P=<project>` to limit a command to one project.
3.  Regenerate the templates with `make templates`, and commit them together with the source.
4.  Generate the template into an empty folder outside the repository, then install and build it there:
    ```bash
    make scaffold DIR=/tmp/demo T="react-app"
    ```

### Creating a New Template

Open an issue first, to agree on the stack and on who maintains it. Then:

1.  Build a working app in `apps/<name>`, with a `moon.yml` and a `template.yml`. Copy the structure
    of the most similar app.
2.  Add `builder/<name>.sh`, and register the app in `scripts/_templates.sh`.
3.  Add the archive to `.moon/workspace.yml`, and the template to
    [Available Templates]({{< ref "available-templates.md" >}}).
4.  Follow the steps for an existing template above.

### Working with an AI Agent

`AGENTS.md` and `.agents/` hold the rules and skills for coding agents, for example `/template-verify`,
`/add-template`, `/update-deps`, and `/ship`. They stay in this repository; new projects do not get them.

---

## 4. Helpful Commands

`make help` lists every maintainer command.

| Command                                     | Does                                                    |
| ------------------------------------------- | ------------------------------------------------------- |
| `make check`                                | Lints, typechecks, and builds every project             |
| `make test P=<project>`                     | Runs the tests of a project                             |
| `make format`                               | Formats the code                                        |
| `make templates`                            | Regenerates the templates                               |
| `make scaffold DIR=<empty-dir> T="<names>"` | Generates local templates into a new workspace          |
| `make docs-serve`                           | Previews this documentation site                        |
| `moon project <project>`                    | Lists the tasks of a project                            |

Commands that a generated project needs belong in the `moon.yml` of its source app, not in the `Makefile`.
See the [moon project configuration](https://titon.dev/moon/docs/project).

---

## 5. Code Style and Standards

We use **Oxc** (Oxlint + Oxfmt) for code linting and formatting. Please ensure your code adheres to the configured standards by running the appropriate moon commands (`make format`, `make lint`) before submitting your changes.

*   Oxlint Documentation: [https://oxc.rs/docs/guide/usage/linter.html](https://oxc.rs/docs/guide/usage/linter.html)
*   Oxfmt Documentation: [https://oxc.rs/docs/guide/usage/formatter.html](https://oxc.rs/docs/guide/usage/formatter.html)

---

## 6. Pull Request Guidelines

To ensure your contributions can be reviewed and merged efficiently, please follow these guidelines:

*   **Create an Issue:** We encourage you to first create an issue describing the feature or bug you plan to work on. You can optionally tag the relevant maintainer(s) in the issue.
*   **Branch Naming:** Use descriptive branch names following a convention (e.g., `feat/new-feature-name`, `fix/bug-description`, `docs/update-readme`).
*   **Commit Messages:** Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for clear and concise commit messages. This helps with automated changelog generation and understanding the history.
*   **Tests:** Ensure your changes are covered by appropriate tests (unit, integration, E2E). New features should have tests, and bug fixes should include a test that reproduces the bug.
*   **Documentation:** Update relevant documentation for any new features, significant changes, or breaking changes.
*   **CI:** Every pull request is linted, typechecked, built, and tested. CI also regenerates the templates and fails when they do not match their sources.
*   **Review:** All pull requests require at least one approval from a designated reviewer before merging.

---

## 7. Seeking Help

If you have any questions, encounter issues, or need clarification on any aspect of contributing, please:

*   Open an issue on the GitHub repository: [https://github.com/zero-one-group/monorepo/issues](https://github.com/zero-one-group/monorepo/issues)
*   Reach out on our internal communication channels (e.g. Slack).
*   For specific template-related questions, you can reach out to our maintainers:
    *   **General Monorepo:** `@riipandi`, `@rubiagatra`
    *   **Go Template:** `@ameliarahman`, `@mirfmaster`
    *   **Python Template:** `@mirfmaster`
    *   **Infra Template:** `@prihuda`

---

## 8. Related Helpful Links

*   **Zero One Group Monorepo Main README:** [https://github.com/zero-one-group/monorepo?tab=readme-ov-file](https://github.com/zero-one-group/monorepo?tab=readme-ov-file)
*   **Moon Documentation:** [https://titon.dev/moon/docs](https://titon.dev/moon/docs)
*   **Moon Tasks Documentation:** [https://titon.dev/moon/docs/start/run](https://titon.dev/moon/docs/start/run)
