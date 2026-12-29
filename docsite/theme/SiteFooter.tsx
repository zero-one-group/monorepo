import { useText } from './i18n'
import { useSite, withBase } from '@rspress/core/runtime'
import { Link } from '@rspress/core/theme-original'
import { ExternalIndicator, isExternalLink } from './external'
import { useSiteNav } from './siteNav'

export function SiteFooter() {
  const t = useText()
  const { site } = useSite()
  const { primary, github } = useSiteNav()

  return (
    <footer className='bp-sitefooter'>
      <div className='bp-sitefooter__main'>
        <Link href='/' className='bp-sitefooter__logo' aria-label={t('footerHome')}>
          <img
            src={withBase('/logo.svg')}
            alt=''
            width='24'
            height='24'
            className='bp-sitefooter__logo-light'
          />
          <img
            src={withBase('/logo-dark.svg')}
            alt=''
            width='24'
            height='24'
            className='bp-sitefooter__logo-dark'
          />
          {site.title}
        </Link>
        <nav className='bp-sitefooter__links' aria-label={t('footerNav')}>
          {primary.map((item) => (
            <Link key={item.link} href={item.link}>
              {item.text}
              {isExternalLink(item.link) ? <ExternalIndicator /> : null}
            </Link>
          ))}
          {github ? (
            <a href={github} target='_blank' rel='noopener noreferrer'>
              {t('footerGithub')}
              <ExternalIndicator />
            </a>
          ) : null}
        </nav>
      </div>
      <div className='bp-sitefooter__legal'>
        <p>
          Copyright &copy; {new Date().getFullYear()}{' '}
          <a href='https://github.com/zero-one-group' target='_blank' rel='noopener noreferrer'>
            Zero One Group
            <ExternalIndicator />
          </a>
          {github ? (
            <>
              {' '}
              {t('footerAnd')}{' '}
              <a href={`${github}/graphs/contributors`} target='_blank' rel='noopener noreferrer'>
                {t('footerContributors')}
                <ExternalIndicator />
              </a>
              . {t('footerLicense')}{' '}
              <a href={`${github}/blob/main/LICENSE`} target='_blank' rel='noopener noreferrer'>
                MIT
                <ExternalIndicator />
              </a>
            </>
          ) : null}
        </p>
      </div>
    </footer>
  )
}
