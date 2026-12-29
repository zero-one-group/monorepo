import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { defineConfig, type RspressPlugin } from '@rspress/core'

const siteOrigin = 'https://oss.zero-one-group.com'
const base = '/monorepo/'
const repo = 'https://github.com/zero-one-group/monorepo'

// The layout docs pages open in: `compact` or `wide`. A layout that a reader picks in the header is stored
// and wins from then on. The inline script applies it before the first paint, so the page never flashes.
const defaultLayout = 'compact'

// Pages of the site before it moved to Rspress. Issues, release notes, and generated projects link to them.
const redirects: Record<string, string> = {
  overview: 'guide/introduction',
  introduction: 'guide/introduction',
  'create-new-project': 'guide/quick-start',
  'available-templates': 'templates/',
  'project-structure': 'guide/project-structure',
  configuration: 'guide/configuration',
  'managing-dependencies': 'guide/dependencies',
  'updating-and-cleanup': 'guide/updating',
  'common-tasks': 'guide/development',
  workflow: 'guide/development',
  'cli-commands': 'guide/commands',
  'moon-testing': 'guide/testing',
  'moonrepo-testing': 'guide/testing',
  faq: 'guide/faq',
  troubleshooting: 'guide/troubleshooting',
  'external-references': 'guide/references',
  'contribution-guidelines': 'maintainers/contributing',
  'pull-request-guidelines': 'maintainers/pull-requests',
}

// GitHub Pages has no server-side redirects, so every old path gets a small page that forwards the reader.
const pluginRedirects: RspressPlugin = {
  name: 'static-redirects',
  async afterBuild(config, isProd) {
    if (!isProd) return
    const outDir = path.resolve(import.meta.dirname, config.outDir ?? 'doc_build')
    for (const [from, to] of Object.entries(redirects)) {
      const url = base + to
      await mkdir(path.join(outDir, from), { recursive: true })
      await writeFile(
        path.join(outDir, from, 'index.html'),
        `<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${siteOrigin}${url}"><meta name="robots" content="noindex"><script>location.replace(${JSON.stringify(url)}+location.hash)</script><meta http-equiv="refresh" content="1;url=${url}"><p>This page moved to <a href="${url}">${url}</a>.</p></html>\n`
      )
    }
  },
}

// Kept out of `defineConfig`, whose type does not know the theme's own `defaultLayout`.
const themeConfig = {
  defaultLayout,
  enableAppearanceAnimation: true,
  lastUpdated: true,
  socialLinks: [{ icon: 'github' as const, mode: 'link' as const, content: repo }],
  editLink: { docRepoBaseUrl: `${repo}/tree/main/docsite/content` },
}

export default defineConfig({
  root: 'content',
  // `make docs` checks this folder, and release.yaml publishes it
  outDir: 'public',
  siteOrigin,
  base,
  lang: 'en',
  title: 'Monorepo',
  logoText: 'Monorepo',
  description: 'Templates and tooling for web, mobile, backend, and infrastructure projects.',
  icon: '/favicon.svg',
  logo: { light: '/logo.svg', dark: '/logo-dark.svg', width: 28, height: 28 },
  builderConfig: {
    html: {
      tags: [
        {
          tag: 'script',
          head: true,
          append: false,
          children: `try{var l=localStorage.getItem('monorepo-layout');document.documentElement.dataset.layout=l==='wide'||l==='compact'?l:'${defaultLayout}'}catch(e){document.documentElement.dataset.layout='${defaultLayout}'}`,
        },
      ],
    },
  },
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.ico`, sizes: '32x32' }],
    ['meta', { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#0a0a0a', media: '(prefers-color-scheme: dark)' }],
  ],
  plugins: [pluginRedirects],
  themeConfig,
})
