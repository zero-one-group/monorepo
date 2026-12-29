---
title: Pull requests
description: What a pull request needs before review, and how maintainers review and merge it.
---

# Pull requests

## Open one

Keep it to one topic. The title follows the [commit style](/maintainers/contributing#commits), and the description follows the form:

- **What** it changes and which problem it solves, with a link to the issue.
- **Templates affected.** A reviewer starts here.
- **How it was tested**, with the commands. Also say what you did not test.
- **Breaking changes and migration.** What must an existing project do? Write "None" if nothing.

Open a draft if you want early comments.

## CI

| Job                           | Fails when                                      | Fix                             |
| ----------------------------- | ----------------------------------------------- | ------------------------------- |
| Lint, typecheck, build, test  | A check fails, or lint changes a file           | `make check`, commit the result |
| Templates match their sources | `templates/` differs from what the sources give | `make templates`, commit        |
| Archives and docs site        | A link is broken, or an archive is missing      | `make docs`, fix what it names  |

If you do not know why a job failed, find out before you run it again.

## Review

At least one maintainer approves. Look at these first:

1. Is the change in the source, with the template regenerated?
2. Does the [generated project](/maintainers/verification) work? CI does not generate one.
3. Does it add a dependency, a port, a variable, or a root file that every project inherits?
4. Do similar templates need the same change?
5. Are there secrets, client names, or real hosts in it?
6. Are the docs and the migration steps there?

Read code from outside the team before you run it.

## Merge

A maintainer merges when the checks are green and nobody has open objections. The merge [publishes](/maintainers/releases) the templates and this site.

Branches are not force-pushed. To bring a pushed branch up to date, merge `main` into it. When a generated template has a conflict, resolve its source and run `make templates`.
