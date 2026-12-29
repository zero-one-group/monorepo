---
title: Change a template
description: Edit the source, regenerate, and prove that the generated project works.
---

# Change a template

## Generated templates

1. Edit the source in `apps/` or `packages/shared-ui`. [How it works](/maintainers/how-it-works#from-source-to-template) lists which source belongs to which template.
2. Check the source:

    ```sh
    make lint typecheck build test P=react-app
    ```

3. Regenerate, and look at the difference:

    ```sh
    make templates
    git diff templates/
    ```

4. [Generate the template](/maintainers/verification) into an empty folder and build it there.
5. Commit the source and the template together.

Files such as `template.yml`, `moon.yml`, `Dockerfile`, and `README.md` are in the source folder too.

:::danger
Never edit a generated folder in `templates/`. The next `make templates` deletes your change, and CI fails until then.
:::

## Infrastructure templates

`ansible`, `gitlab-cicd`, `load-balancer`, `monitoring`, `postgresql`, `squidproxy`, `swarm`, and `terragrunt` are edited in `templates/`. Then generate and check them in the same way.

Their images run in production somewhere. Do not update one along the way with another change.

## Did you think of…

- **The other templates?** A fix for one web app often belongs in all of them. Put it in one pull request.
- **Existing projects?** If they have to do something, write the steps in the pull request.
- **The docs?** Commands, ports, and variables are on the [template's page](/templates/) and in its `README.md`.
- **Stray files?** If `make templates` brings an untracked file along, add it to the clean-up list in `scripts/_templates.sh`.
