---
title: load-balancer
description: Nginx reverse proxy template with TLS certificates and the NAXSI web application firewall.
---

# load-balancer

Nginx in front of your services, with TLS and the [NAXSI](https://github.com/wargio/naxsi) web application firewall. The container runs without root and with a read-only file system.

```sh
moon generate load-balancer
```

| Question                                                                  | Use                              |
| ------------------------------------------------------------------------- | -------------------------------- |
| `apps_domain`, `grafana_monitoring_domain`, `portainer_monitoring_domain` | Domains it serves                |
| `apps_ssl`, `grafana_ssl`, `portainer_ssl`                                | File names of their certificates |
| `wildcard_domain`                                                         | Domain of a wildcard certificate |
| `email_generate_certbot`                                                  | Contact for Let's Encrypt        |

## Files

| File                       | Has                                                        |
| -------------------------- | ---------------------------------------------------------- |
| `default.conf`             | Domains and where they lead                                |
| `nginx.conf`               | Settings for the whole server                              |
| `naxsi_core.rules`         | Firewall rules                                             |
| `ssl.sh`                   | Makes a certificate: self-signed, or from Let's Encrypt    |
| `deploy.sh`                | Copies the files into place, and starts or reloads Nginx   |
| `docker-compose-nginx.yml` | The container, on ports 80 and 443                         |

## Run

Copy the folder to the server. Point the domains to it, set the upstream addresses in `default.conf`, and then:

```sh
bash ssl.sh
bash deploy.sh
```

For the apps domain, the firewall blocks from the start. To see first what it would block, uncomment `LearningMode` in that server block of `default.conf`, read the log under normal traffic, and add exceptions for false alarms. Grafana and Portainer are in learning mode: requests are logged, not blocked.
