---
title: monitoring
description: Grafana, VictoriaMetrics, Loki, Tempo, Pyroscope, and OpenTelemetry on Docker Swarm.
---

# monitoring

Metrics, logs, traces, and profiles in one Grafana, with alerts in Slack.

```sh
moon generate monitoring
```

| Question                          | Use                                       |
| --------------------------------- | ----------------------------------------- |
| `region`, `bucket_names`          | S3 bucket for long-term data              |
| `manager_ip`, `monitoring_ip`     | Private addresses of the servers          |
| `grafana_password`                | Grafana administrator                     |
| `slack_token`, `slack_channel_ID` | Where alerts go                           |

:::warning
The answers for the Grafana password and the Slack token are written into files. Keep the placeholders when you generate, and put the real values on the server, not in Git.
:::

## Services

| Service                 | Port       | For                             |
| ----------------------- | ---------- | ------------------------------- |
| Grafana                 | 3000       | Dashboards and alerts           |
| OpenTelemetry Collector | 4317, 4318 | Receives data from your apps    |
| VictoriaMetrics         | 8428       | Metrics, kept for 7 days        |
| Loki                    | 3100       | Logs                            |
| Tempo                   | 3200       | Traces                          |
| Pyroscope               | 4040       | Profiles                        |
| Portainer               | 9000       | Swarm management                |

Promtail collects the container logs. `vmbackup` copies the metrics to S3; its bucket name is fixed in `monitoring.yml`, so change it there.

## Files

| File                   | Runs on                         |
| ---------------------- | ------------------------------- |
| `monitoring.yml`       | The monitoring server           |
| `promtail-manager.yml` | The swarm manager               |
| `promtail-nginx.yml`   | The load balancer, for its logs |
| `node-exporter-lb.yml` | The load balancer, for metrics  |

`services/` has the configuration of each service, two dashboards, and the alert rules.

## Connect an app

Point the app's OpenTelemetry endpoint to the collector, port 4317 for gRPC or 4318 for HTTP. The [Go](/templates/go-modular) and [Python](/templates/fastapi-ai) templates have a variable for it.

Do not open these ports to the internet. Reach Grafana and Portainer through the [load-balancer](/templates/load-balancer).
