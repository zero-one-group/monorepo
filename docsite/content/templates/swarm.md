---
title: swarm
description: Docker Swarm stack files for development, staging, and production.
---

# swarm

One Docker Swarm stack per environment, which runs an image from Amazon ECR.

```sh
moon generate swarm
```

| Question             | Use                             |
| -------------------- | ------------------------------- |
| `aws_account_number` | Account that has the registry   |
| `region`             | Region of the registry          |
| `repository_name`    | ECR repository of the image     |

## Files

| File                                          | Environment |
| --------------------------------------------- | ----------- |
| `docker-swarm-apps-development-updated.yml`   | Development |
| `docker-swarm-apps-staging-updated.yml`       | Staging     |
| `docker-swarm-apps-prod-updated.yml`          | Production  |

Each file has one service, `apps`. Copy it for every app you run, and change its image, port, and number of replicas. New containers start before the old ones stop, and a failed update rolls back.

## Deploy

On a manager, create the network once. The service reads its variables from an environment file next to the stack file.

```sh
docker network create --driver overlay --attachable overlay-network
```

Then deploy a version of the image:

```sh
export VERSION=1.4.0
docker stack deploy --with-registry-auth -c docker-swarm-apps-prod-updated.yml my-project
```

[Build and publish images](/guide/docker) explains how the images get to the registry.
