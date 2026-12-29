---
title: ansible
description: Ansible playbooks that set up and harden a bastion host and Docker Swarm servers.
---

# ansible

Playbooks for new Ubuntu servers: user accounts, SSH hardening, login logs, idle timeouts, and helpers for Docker Swarm.

```sh
moon generate ansible
```

| Question            | Use                                          |
| ------------------- | -------------------------------------------- |
| `os_user`           | Account to create on the servers             |
| `ssh_idle_timeout`  | Seconds until an idle session ends           |
| `bastion_public_ip` | The server you connect to from outside       |
| `swarm_private_ip`  | The swarm server, reached through the bastion |

## Playbooks

| File                    | Does                                                    |
| ----------------------- | ------------------------------------------------------- |
| `initial-setup.yml`     | First setup of a server                                 |
| `create-users.yml`      | User accounts                                           |
| `hardening-bastion.yml` | SSH settings, login logs, and accounts on the bastion   |
| `hardening-swarm.yml`   | The same for swarm servers, plus a Docker clean-up job  |
| `ecr-helper.yml`        | Access to Amazon ECR                                    |
| `rotate_ssh_key.yml`    | Replaces a public key                                   |
| `roles/vpn`             | VPN role                                                |

## Run

Run the playbooks yourself, because each group of servers has its own inventory. `--check` shows the changes without making them:

```sh
cd infra/ansible
ansible-playbook -i inventory-bastion.ini hardening-bastion.yml --check --diff
ansible-playbook -i inventory-swarm.ini hardening-swarm.yml --check --diff
```

:::warning Known problem
The moon tasks `ansible:bastion` and `ansible:swarm` look for `inventory.ini`, which the template does not have. Use the commands above, or correct the file names in `moon.yml`.
:::

:::danger
The hardening playbooks change SSH settings and disable the `ubuntu` account. Keep a second session open until you have signed in with the new account.
:::
