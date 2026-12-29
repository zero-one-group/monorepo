import { useText } from './i18n'
import { matchNavbar, useLocation } from '@rspress/core/runtime'
import { Link, NavTitle, Search } from '@rspress/core/theme-original'
import { DisplaySettings } from './DisplaySettings'
import { ExternalIndicator, isExternalLink } from './external'
import { GithubLink } from './GithubLink'
import { MobileMenu } from './MobileMenu'
import { useSiteNav } from './siteNav'

// The header, in the order a reader uses it: the brand and the primary links on the left, then the search
// and one group of tools (display settings, GitHub). It replaces Rspress's `Nav`, which puts
// the links on the right in one row, hides the tools under a hover menu below 1281px, and
// draws a theme switch that is an unnamed `div`. The slots Rspress passes (before and after the title and
// the menu) are not used: the structure here is fixed. `.rp-nav` keeps Rspress's sticky bar and variables.
export function Nav() {
  const t = useText()
  const { pathname } = useLocation()
  const { primary } = useSiteNav()

  return (
    <header className='rp-nav'>
      <div className='rp-nav__left'>
        <NavTitle />
        <nav className='bp-nav__links' aria-label={t('navPrimary')}>
          {primary.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              className='bp-nav__link'
              aria-current={matchNavbar(item, pathname) ? 'page' : undefined}
            >
              {item.text}
              {isExternalLink(item.link) ? <ExternalIndicator /> : null}
            </Link>
          ))}
        </nav>
      </div>
      <div className='rp-nav__right'>
        <Search />
        <div className='bp-nav__tools'>
          <DisplaySettings />
          <GithubLink className='bp-icon-button' />
        </div>
        <MobileMenu />
      </div>
    </header>
  )
}
