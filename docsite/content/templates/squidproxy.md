---
title: squidproxy
description: Squid proxy template that gives a Docker Swarm cluster one outgoing IP address.
---

# squidproxy

Sends outgoing traffic of a swarm through one server. Use it when a partner only accepts requests from an IP address on their list.

```sh
moon generate squidproxy
```

## Deploy

On a swarm manager, label the manager node that has the fixed address:

```sh
docker node update --label-add proxy=true <node>
docker stack deploy -c squid.yml my-project
```

It uses the external network `overlay-network`, as the other templates do.

## Use it

Set the proxy for the services that need it. Their requests to other hosts then leave from the labeled node:

```yaml
environment:
    HTTP_PROXY: http://egress-proxy:3128
    HTTPS_PROXY: http://egress-proxy:3128
    NO_PROXY: localhost,127.0.0.1
```

List your internal services in `NO_PROXY`. Not every HTTP client reads these variables; Node.js needs extra setup.

:::danger
`config/squid.conf` accepts every client. Keep port 3128 closed to the internet, or strangers can use your address.
:::
