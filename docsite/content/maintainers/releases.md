---
title: Releases
description: What a merge publishes, how to check it, and how to tag a release.
---

# Releases

There are two separate things: publishing, which happens with every merge, and a release, which is a note for people.

## Publish

Every push to `main` runs the workflow **Create Release**. It packs the templates, builds this site, and deploys both to GitHub Pages. When it is done, `moon generate` gives new projects the new version.

Check it after a merge:

```sh
curl -s https://oss.zero-one-group.com/monorepo/templates.json
```

`last_updated` must show the time of the run. If you test with `moon generate`, [clear moon's cache](/guide/troubleshooting#outdated-template) first.

If a merge breaks a template, revert it with a pull request. Projects always download the latest archive, so there is no older version to point them to.

## Release

A release marks a state that is worth announcing. Its tag is the year and a number, for example `2026.4`.

1. Make sure that the last publish run passed.
2. Find the newest tag, and add one to the number. Each year starts at 1.
3. Create it on GitHub from `main`, with generated notes.
4. If existing projects have to do something, put a **Breaking changes** section with the steps above the notes.

A published tag is never moved. To correct it, make a new release.
