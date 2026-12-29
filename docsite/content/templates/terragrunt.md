---
title: terragrunt
description: AWS infrastructure template with Terraform modules and Terragrunt environments.
---

# terragrunt

The AWS resources that the other infrastructure templates run on: networks, servers, container registries, and storage.

```sh
moon generate terragrunt
```

| Question       | Use                                            |
| -------------- | ---------------------------------------------- |
| `project_name` | Prefix of resource names and of the state bucket |
| `region`       | AWS region                                     |
| `author`       | Tag on the resources                           |

## Structure

```text
infra/terragrunt/
├── root.hcl      state, provider, and shared values
├── modules/      Terraform modules: vpc, ec2, ecr, s3, security-group, …
├── shared/       resources that all environments use
├── dev/
├── staging/
└── prod/
```

Each folder with a `terragrunt.hcl` is one unit with its own state. The state is in an S3 bucket named `<project_name>-bucket-states`.

## Apply

You need [Terragrunt](https://terragrunt.gruntwork.io/), Terraform or OpenTofu, and AWS credentials in your shell. Instance types and machine images are in `shared/variables/ec2/variables.yaml`; read that file first.

```sh
cd infra/terragrunt/shared/vpc-base
terragrunt plan
terragrunt apply
```

Start with `shared`, then go through one environment in the order VPC, key pair, security groups, servers.

:::danger
`apply` creates resources that cost money, and it can replace servers that already run. Read the whole plan before you accept it.
:::
