---
title: gitlab-cicd
description: GitLab CI/CD pipelines that test, build images for Amazon ECR, and deploy to Docker Swarm.
---

# gitlab-cicd

GitLab pipelines for web services and a mobile app. Images are built with Kaniko, stored in Amazon ECR, and deployed to Docker Swarm through a bastion host.

```sh
moon generate gitlab-cicd
```

| Question             | Use                           |
| -------------------- | ----------------------------- |
| `aws_account_number` | Account that has the registry |
| `region`             | Region of the registry        |
| `app_name`           | The service to build          |
| `mobile_app_name`    | The mobile app to build       |

## Structure

```text
infra/gitlab/
├── .gitlab-ci.yml     stages and includes
├── test/              merge request checks
├── dependencies/      shared jobs and rules
├── app/               build and deploy a service
└── mobile/            build and deploy the mobile app
```

## Set it up

:::warning Paths need work
The files do not run as they are generated. The `include` paths in them do not match the folders above, and the deploy job expects stack files with other names than the [swarm](/templates/swarm) template creates.
:::

1. Move `.gitlab-ci.yml` to the root of the repository.
2. Correct every `include` path, in `.gitlab-ci.yml` and in the `main.yml` files, to where the files really are.
3. Correct the stack file name in the deploy script.
4. Replace the example command in `test/all.yml` with [your checks](/guide/ci-cd).
5. Add the variables below, and check the result in GitLab's pipeline editor.

| CI/CD variable                                  | Use                                  |
| ----------------------------------------------- | ------------------------------------ |
| `ECR_HOST`, `REPOSITORY_NAME`                   | Image registry                       |
| `SSH_PRIVATE_KEY_SWARM`                         | Key for the servers                  |
| `SERVER_ADDRESS`, `USERNAME`                    | The swarm manager                    |
| `BASTION_HOST`, `USERNAME_BASTION`              | The bastion host                     |
| `ENV`, `ENV_MOBILE`                             | Environment files                    |
| `KEYSTORE_FILE`, `KEY_PROPERTIES`               | Android signing                      |

Mark the secrets as masked and protected.
