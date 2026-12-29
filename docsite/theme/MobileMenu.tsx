import { useText } from './i18n'
import { matchNavbar, useLocation } from '@rspress/core/runtime'
import { IconClose, IconSmallMenu, Link, SvgWrapper } from '@rspress/core/theme-original'
import { useEffect, useId, useRef, useState } from 'react'
import { ThemeOptions } from './DisplaySettings'
import { ExternalIndicator, isExternalLink } from './external'
import { GithubLink } from './GithubLink'
import { useSiteNav } from './siteNav'

// Below 769px the header keeps the logo, the search, and this button. The panel groups what the wide header
// shows inline (the links, the theme, GitHub; the layout choice is for wide screens only), each group under a label. It closes on
// navigation, on Escape (focus returns to the button), when focus leaves it, and when the window grows past the
// breakpoint.
export function MobileMenu() {
  const t = useText()
  const { pathname, hash } = useLocation()
  const { primary } = useSiteNav()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    if (!open) return
    const wide = window.matchMedia('(min-width: 769px)')
    const onWide = () => wide.matches && setOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.documentElement.classList.add('bp-menu-open')
    wide.addEventListener('change', onWide)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.documentElement.classList.remove('bp-menu-open')
      wide.removeEventListener('change', onWide)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div
      className='bp-mobile-menu'
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null))
          setOpen(false)
      }}
    >
      <button
        ref={button}
        type='button'
        className='bp-icon-button'
        aria-label={open ? t('menuClose') : t('menuOpen')}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <SvgWrapper icon={open ? IconClose : IconSmallMenu} width={20} height={20} />
      </button>
      <div id={panelId} className='bp-mobile-menu__panel' hidden={!open}>
        <nav aria-labelledby={`${panelId}-nav`}>
          <h2 id={`${panelId}-nav`}>{t('menuNavigate')}</h2>
          <ul>
            {primary.map((item) => (
              <li key={item.link}>
                <Link
                  href={item.link}
                  aria-current={matchNavbar(item, pathname) ? 'page' : undefined}
                >
                  {item.text}
                  {isExternalLink(item.link) ? <ExternalIndicator /> : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby={`${panelId}-look`}>
          <h2 id={`${panelId}-look`}>{t('displayTheme')}</h2>
          <div role='group' aria-labelledby={`${panelId}-look`} className='bp-mobile-menu__choices'>
            <ThemeOptions variant='toggle' />
          </div>
        </section>
        <section aria-labelledby={`${panelId}-links`}>
          <h2 id={`${panelId}-links`}>{t('menuLinks')}</h2>
          <GithubLink className='bp-mobile-menu__row' showText />
        </section>
      </div>
    </div>
  )
}
