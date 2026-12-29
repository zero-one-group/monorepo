#!/usr/bin/env bash
# Scaffold a workspace from the working tree the way `moci init` does, then generate local templates into it.
# Usage: scaffold.sh <empty-dir> [<template>...]
set -euo pipefail

fail() {
    echo "Error: $1" >&2
    exit 1
}

[ $# -ge 1 ] || fail "usage: $0 <empty-dir> [<template>...]"
for cmd in git jq moon perl tar; do
    command -v "$cmd" >/dev/null || fail "'$cmd' is required"
done

root=$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --show-toplevel)
mkdir -p "$1"
dir=$(cd "$1" && pwd -P)
shift

[ -z "$(ls -A "$dir")" ] || fail "$dir is not empty"
case "$dir/" in
"$root"/*) fail "use a directory outside the repository" ;;
esac

ws="$dir/workspace"
mkdir "$ws"

# Tracked and new files, without ignored ones and without files deleted in the working tree
cd "$root"
git ls-files -z --cached --others --exclude-standard |
    perl -0ne 'chomp; print "$_\0" if -e $_ || -l $_' |
    tar --null -T - -cf - |
    tar -xf - -C "$ws"

# moon rejects a template path outside the workspace, and degit.json removes templates/
mv "$ws/templates" "$ws/.templates"
jq -r '.[] | select(.action == "remove") | .files[]' "$ws/degit.json" | while IFS= read -r path; do
    rm -rf "${ws:?}/${path:?}"
done
rm "$ws/degit.json"

# The published archives would hide local changes
perl -0pi -e 's/^generator:\n.*\z/generator:\n  templates:\n    - ".\/.templates"\n/ms' "$ws/.moon/workspace.yml"
grep -q '"./.templates"' "$ws/.moon/workspace.yml" || fail "could not point the generator at the local templates"

cd "$ws"
git init --quiet --initial-branch=main

if [ $# -eq 0 ]; then
    for file in .templates/*/template.yml; do
        set -- "$@" "$(basename "$(dirname "$file")")"
    done
fi

for name in "$@"; do
    echo "Generating $name"
    moon generate "$name" --defaults
done

echo "Workspace ready: $ws"
