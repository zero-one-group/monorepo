import { useFrontmatter, useNav, usePage, useSite } from '@rspress/core/runtime'

export interface NavLink {
  text: string
  link: string
  activeMatch?: string
}

// The links the header and the footer draw. They come from `content/_nav.json`, so no list of links lives
// in a component.
export function useSiteNav() {
  const primary = useNav() as NavLink[]
  const { site } = useSite()
  const github = site.themeConfig.socialLinks?.find((s) => s.icon === 'github')?.content
  return { primary, github: typeof github === 'string' ? github : undefined }
}

// A page with the docs sidebar: the guide, template, and maintainer pages. The home page and the 404 page are not. The wide layout
// applies to these pages only.
export function useHasSidebar() {
  const { page } = usePage()
  const { frontmatter } = useFrontmatter()
  return page.pageType === 'doc' && frontmatter?.sidebar !== false
}
