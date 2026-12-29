# Tasks for maintaining this monorepo and its templates. `degit.json` removes this file from new projects,
# where `moon` and the scripts in package.json are the interface.

SHELL := /bin/bash
.DEFAULT_GOAL := help

# moon and proto look for their plugins under the old organization name unless told otherwise
export MOON_BUILTIN_REGISTRY_NAMESPACE ?= titon
export PROTO_BUILTIN_REGISTRY_NAMESPACE ?= titon

# Go tools the app tasks call
MOCKERY_VERSION   := v3.9.2
SWAG_VERSION      := v1.16.6
GOTESTSUM_VERSION := v1.12.3

SCAFFOLD := .agents/skills/template-verify/scripts/scaffold.sh

# Limit a target to one project: `make build P=react-app`
P ?=
# Extra moon arguments: `make build ARGS=--force`
ARGS ?=
# Templates for `make scaffold`, all when empty: `make scaffold DIR=/tmp/demo T="astro nextjs"`
T ?=
DIR ?=

.PHONY: help setup tools format lint typecheck build test check
.PHONY: templates templates-check scaffold zip docs docs-serve docs-install
.PHONY: docker-build docker-run outdated up down

# ─── Setup ────────────────────────────────────────────────────────────────────

setup: ## Install dependencies and git hooks
	@pnpm install

tools: ## Install the Go tools the app tasks need (swag, gotestsum, mockery)
	@go install github.com/vektra/mockery/v3@$(MOCKERY_VERSION)
	@go install github.com/swaggo/swag/cmd/swag@$(SWAG_VERSION)
	@go install gotest.tools/gotestsum@$(GOTESTSUM_VERSION)

# ─── Apps and packages ────────────────────────────────────────────────────────

format: ## Format the tree
	@pnpm --silent run format

lint: ## Lint and fix (P=<project>)
	@moon run $(P):lint $(ARGS)

typecheck: ## Check types (P=<project>)
	@moon run $(P):typecheck $(ARGS)

build: ## Build (P=<project>)
	@moon run $(P):build $(ARGS)

test: ## Run tests (P=<project>); go-clean needs a migrated database, go-modular needs Docker
	@moon run $(P):test $(ARGS)

check: ## Lint, typecheck, and build everything
	@moon run :lint :typecheck :build $(ARGS)

docker-build: ## Build an app's image (P=<project>)
	@test -n "$(P)" || { echo "Usage: make docker-build P=<project>" >&2; exit 2; }
	@moon run $(P):docker-build

docker-run: ## Run an app's image with its environment file (P=<project>)
	@test -n "$(P)" || { echo "Usage: make docker-run P=<project>" >&2; exit 2; }
	@moon run $(P):docker-run

# ─── Templates ────────────────────────────────────────────────────────────────

templates: ## Regenerate templates/ from apps/ and packages/
	@bash ./scripts/_templates.sh

templates-check: templates ## Fail when templates/ does not match its sources (needs a clean tree)
	@changes=$$(git status --porcelain -- apps packages templates); \
	if [ -n "$$changes" ]; then \
	  echo "$$changes"; \
	  git --no-pager diff --stat -- apps packages templates; \
	  echo "Run 'make templates' and commit the result." >&2; \
	  exit 1; \
	fi

scaffold: ## Generate local templates into a new workspace (DIR=<empty-dir>, T="<template>...")
	@test -n "$(DIR)" || { echo "Usage: make scaffold DIR=<empty-dir> [T=\"<template>...\"]" >&2; exit 2; }
	@bash $(SCAFFOLD) "$(DIR)" $(T)

zip: ## Pack the template archives for the docs site
	@bash ./scripts/_makezip.sh

# ─── Docs site ────────────────────────────────────────────────────────────────

docs: zip docs-install ## Build the docs site with the archives
	@cd docsite && pnpm run typecheck && pnpm run build
	@test -s docsite/public/templates.json || { echo "docsite/public/templates.json is missing" >&2; exit 1; }
	@for zip in $$(grep -oE '[a-z-]+\.zip' .moon/workspace.yml); do \
	  test -s "docsite/public/templates/$$zip" || { echo "docsite/public/templates/$$zip is missing" >&2; exit 1; }; \
	done

docs-serve: docs-install ## Preview the docs site
	@cd docsite && pnpm run dev

# docsite is a workspace of its own, so `make setup` does not install it
docs-install:
	@cd docsite && pnpm install

# ─── Maintenance ──────────────────────────────────────────────────────────────

outdated: ## List npm updates allowed by each .ncurc.json, without writing
	@pnpm -r --workspace-concurrency=1 exec npm-check-updates --configFileName .ncurc.json --no-interactive --no-upgrade

up: ## Start local services
	@pnpm run compose:up

down: ## Stop local services, keeping their data
	@pnpm run compose:down

help: ## Show this help
	@printf '\033[33mUsage:\033[0m make \033[36m<target>\033[0m [P=<project>] [ARGS=<moon args>]\n'
	@awk -F ':.*## ' '/^[a-zA-Z_-]+:.*## / {printf " \033[36m%-16s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)
