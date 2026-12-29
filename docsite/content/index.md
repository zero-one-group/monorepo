---
title: Zero One Group Monorepo
description: Templates and tooling to start web, mobile, backend, and infrastructure projects in one workspace.
pageType: home

home:
    title: Start with the project already set up
    tagline: Templates for web, mobile, backend, and infrastructure that share one workspace, one task runner, and one set of tool versions. Generate what you need and own the code.
    actions:
        - { text: Create a project, link: /guide/quick-start }
        - { text: Browse the templates, link: /templates/ }
    starters:
        - name: react-app
          link: /templates/react-app
          note: More about react-app
          steps:
              - &create { comment: Create the workspace, command: pnpm dlx moci init my-project && cd my-project }
              - { comment: Add an app from a template, command: moon generate react-app }
              - &install { comment: Install the dependencies, command: pnpm install }
              - { comment: Start it, command: moon react-app:dev }
        - name: nextjs
          link: /templates/nextjs
          note: More about nextjs
          steps:
              - *create
              - { comment: Add an app from a template, command: moon generate nextjs }
              - *install
              - { comment: Start it, command: moon nextjs-app:dev }
        - name: expo
          link: /templates/expo
          note: More about expo
          steps:
              - *create
              - { comment: Add an app from a template, command: moon generate expo }
              - *install
              - { comment: Start it, command: moon expo-app:start }
        - name: go-modular
          link: /templates/go-modular
          note: Set up its database first
          steps:
              - *create
              - { comment: Add an app from a template, command: moon generate go-modular }
              - &services { comment: 'Install, then start PostgreSQL', command: pnpm install && pnpm compose:up }
              - { comment: Start it, command: moon go-modular:dev }
        - name: fastapi-ai
          link: /templates/fastapi-ai
          note: Set up its database first
          steps:
              - *create
              - { comment: Add an app from a template, command: moon generate fastapi-ai }
              - *services
              - { comment: Start it, command: moon fastapi-ai:dev }
    catalog:
        title: Templates
        text: Each one is a working starting point with its own tasks and example configuration. Combine as many as the product needs.
        link: { text: Compare the templates, link: /templates/ }
        groups:
            - title: Web
              items:
                  - { text: astro, link: /templates/astro, note: Content website with Astro }
                  - { text: nextjs, link: /templates/nextjs, note: Next.js with the App Router }
                  - { text: react-app, link: /templates/react-app, note: Single-page app with TanStack Router and Vite }
                  - { text: tanstack-start, link: /templates/tanstack-start, note: Server-rendered React with TanStack Start }
            - title: Mobile
              items:
                  - { text: expo, link: /templates/expo, note: React Native with Expo Router }
            - title: Backend
              items:
                  - { text: go-clean, link: /templates/go-clean, note: Go and Echo in layers }
                  - { text: go-modular, link: /templates/go-modular, note: 'Go and Echo in modules, with authentication' }
                  - { text: fastapi-ai, link: /templates/fastapi-ai, note: Python API with an OpenAI example }
                  - { text: strapi, link: /templates/strapi, note: Headless CMS on PostgreSQL }
            - title: Library
              items:
                  - { text: shared-ui, link: /templates/shared-ui, note: React components with Storybook }
            - title: Infrastructure
              items:
                  - { text: terragrunt, link: /templates/terragrunt, note: AWS resources as code }
                  - { text: ansible, link: /templates/ansible, note: Server setup and hardening }
                  - { text: swarm, link: /templates/swarm, note: Docker Swarm stacks per environment }
                  - { text: gitlab-cicd, link: /templates/gitlab-cicd, note: Build and deploy pipelines }
                  - { text: load-balancer, link: /templates/load-balancer, note: Nginx with TLS and a firewall }
                  - { text: postgresql, link: /templates/postgresql, note: PostgreSQL tuned per server size }
                  - { text: monitoring, link: /templates/monitoring, note: 'Metrics, logs, traces, and profiles' }
                  - { text: squidproxy, link: /templates/squidproxy, note: One outgoing IP for a cluster }
    guides:
        - title: Build a project
          text: Create a workspace, add apps, run them with their databases, and ship them. Start here when you are making a product.
          link: { text: Open the guide, link: /guide/introduction }
          items:
              - { text: Quick start, link: /guide/quick-start }
              - { text: Everyday development, link: /guide/development }
              - { text: Container images, link: /guide/docker }
              - { text: Troubleshooting, link: /guide/troubleshooting }
        - title: Maintain the templates
          text: Change what new projects receive.
          link: { text: Open the maintainer guide, link: /maintainers/ }
          items:
              - { text: How templates are built, link: /maintainers/how-it-works }
              - { text: Change a template, link: /maintainers/change-a-template }
              - { text: Send a pull request, link: /maintainers/pull-requests }
---
