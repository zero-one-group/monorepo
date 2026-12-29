---
title: postgresql
description: PostgreSQL on Docker Swarm, with settings for four server sizes.
---

# postgresql

A PostgreSQL server as a Docker Swarm stack. For a database on your own computer, use the [local services](/guide/local-services) instead.

```sh
moon generate postgresql
```

The files are in `infra/database`. The template asks only for a name and a description.

## Choose a size

Four configurations come with it: `postgresql_small.conf`, `_medium`, `_large`, and `_xlarge`. `postgresql.yml` uses the small one. Compare the memory settings with your server, then change the file name under `configs`.

## Deploy

On a swarm manager:

```sh
docker node update --label-add node_type=database <node>
docker network create --driver overlay --attachable overlay-network
printf %s '<password>' | docker secret create postgres_password -
docker stack deploy -c postgresql.yml my-project
```

- The label keeps the database on one node, because its data is in a volume on that node.
- Skip the network if another stack already made it.
- Port 5432 is open on that node. Allow it only from your own network.
- Docker does not show a secret again. Save the password before you create the secret.

:::warning
The template has no backups. Set them up, and test restoring one, before you store real data.
:::
