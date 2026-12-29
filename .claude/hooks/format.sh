#!/usr/bin/env bash
# PostToolUse hook: formats the file Claude just edited.
# Best effort: a file that does not parse yet, or a missing formatter, never fails the edit.

command -v jq >/dev/null || {
    echo "format hook: install jq" >&2
    exit 1
}

file=$(jq -r '.tool_input.file_path // empty')
root=${CLAUDE_PROJECT_DIR:-$PWD}

# Only files inside this repository. Templates are skipped: their syntax is not plain source.
[[ -n "$file" && -f "$file" && "$file" == "$root"/* && "$file" != "$root"/templates/* ]] || exit 0

case "$file" in
*.go)
    command -v gofmt >/dev/null && gofmt -s -w "$file" 2>/dev/null
    ;;
*.ts | *.tsx | *.js | *.jsx | *.mjs | *.cjs | *.mts | *.json | *.jsonc | *.css | *.md | *.yml | *.yaml)
    # Run from the root, so the root config and its ignore patterns apply
    oxfmt="$root/node_modules/.bin/oxfmt"
    [[ -x "$oxfmt" ]] && (cd "$root" && "$oxfmt" "${file#"$root"/}" >/dev/null 2>&1)
    ;;
esac
exit 0
