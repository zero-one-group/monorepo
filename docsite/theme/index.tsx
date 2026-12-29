import './styles/index.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/motion.css'
import { useHead } from '@rspress/core/runtime'
import { Layout as BaseLayout } from '@rspress/core/theme-original'
import { useEffect } from 'react'
import { useLayoutSync } from './DisplaySettings'
import { Home } from './Home'
import { SiteFooter } from './SiteFooter'
import { useHasSidebar } from './siteNav'

export * from '@rspress/core/theme-original'
export { Nav } from './Nav'

export function Layout() {
  const hasSidebar = useHasSidebar()
  useHead({ htmlAttrs: hasSidebar ? { 'data-sidebar': 'true' } : {} })
  useLayoutSync()

  useEffect(() => {
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => document.documentElement.classList.add('bp-motion'))
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [])

  return <BaseLayout HomeLayout={Home} bottom={<SiteFooter />} />
}
