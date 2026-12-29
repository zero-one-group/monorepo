---
title: Template syntax
description: How moon renders template files, and how to keep JSX, Go, and Jinja code intact.
---

# Template syntax

moon renders every file of a template with [Tera](https://keats.github.io/tera/docs/). Its syntax is `{{ … }}` for values and `{% … %}` for logic. Most template problems come from code that uses the same characters for something else.

## Variables

`template.yml` declares the questions and where the project goes:

```yaml title="template.yml"
destination: 'apps/[package_name | kebab_case]'
variables:
    package_name:
        type: 'string'
        default: 'react-app'
        prompt: 'Package name?'
```

Files use the answers, for example in `moon.yml`:

```yaml
id: '{{ package_name | kebab_case }}'
```

You rarely write this by hand. The builder searches for the app's name and port in all files and replaces them. That is plain text replacement, so a port such as `3000` is also replaced inside `30000`. Choose names and ports that appear nowhere else.

App templates use the names `package_name`, `package_description`, and `port_number`. Every variable has a default that works, because the checks generate with `--defaults`.

## Code with double braces

JSX has `style={{ … }}`, and Go, Jinja, Astro, and GitHub Actions have braces of their own. There are two ways to protect them.

**Rename the file** to `*.raw.*`. moon copies it as it is and drops `.raw` from the name:

```text
card.raw.tsx  →  card.tsx
```

The builders do this for `.tsx`, `.astro`, and most `.py` files. Nothing in a raw file is rendered, so a package name in it stays the source's name.

**Escape the braces**, if the file also needs a variable:

```text
{% raw %}{{ .InterfaceName }}{% endraw %}
```

`builder/go-clean.sh` and `builder/shared-ui.sh` show how a builder does it.

## Find a problem

| You see                                              | Likely cause                                             |
| ---------------------------------------------------- | -------------------------------------------------------- |
| `moon generate` stops with a render error            | Braces that are not template syntax. Protect them        |
| The source's name is in the generated project        | The name is in a raw file                                |
| A number changed that is not a port                  | The port is part of it. Choose another port              |
| `{{ package_name }}` is in the generated project     | A variable in a raw file                                 |

[Verification](/maintainers/verification) shows how to generate a template from your working tree.
