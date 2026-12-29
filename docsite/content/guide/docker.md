---
title: Container images
description: Build and run the production image of an app, and pass it configuration.
---

# Container images

Every app template except `expo` has a Dockerfile for production.

```sh
moon web:docker-build    # build the image
moon web:docker-run      # run it
moon web:docker-shell    # open a shell in it
```

The image is called `<workspace>-<project>:<version>`, with the name and version from the root `package.json`. A workspace called `acme` at version `0.1.0` gives `acme-web:0.1.0`. The tasks read that file with `jq`, so install it first.

## Build it yourself

Build from the workspace root, because the Dockerfile needs the workspace files:

```sh
docker build -f apps/web/Dockerfile -t registry.example.com/web:1.0.0 .
```

## Configuration at run time {#run-time}

`docker-run` gives the container the network of the host, so `localhost` still reaches the local services. It also passes the app's `.env`, except in `react-app`, which is only static files.

:::warning Docker Desktop
On macOS and Windows, host networking has to be turned on in the settings of Docker Desktop. Without it, publish the port with `-p 8000:8000`, and use `host.docker.internal` instead of `localhost` in the environment file.
:::

Variables with a public prefix (`VITE_`, `NEXT_PUBLIC_`) are written into the code when the image is built. Changing them later needs a new build.

## Before production

- Replace every example secret.
- Run migrations as their own step before the new version starts.
- Deploy a fixed version or digest, not `latest`.
- Use the health endpoint: `/healthz` in `go-modular`, `/health-check` in `fastapi-ai`.

The [infrastructure templates](/templates/#infrastructure) cover the servers, the pipeline, and monitoring.
