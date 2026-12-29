import { useText } from './i18n'
export const isExternalLink = (href: string) => /^(?:https?:)?\/\//i.test(href)

// The small arrow-out-of-a-box that marks a link which leaves the site. The docs theme renders the same mark
// for links in doc content and the sidebar; the nav, footer, home page, and edit links use this one.
export function ExternalIndicator() {
  const t = useText()
  return (
    <>
      <svg
        className='bp-external-icon'
        viewBox='0 0 16 16'
        width='13'
        height='13'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M9.5 2.5h4v4M13.5 9.5V13a.75.75 0 0 1-.75.75h-9.5A.75.75 0 0 1 2.5 13V3.5a.75.75 0 0 1 .75-.75H6.5M8.75 7.25l4.75-4.75' />
      </svg>
      <span className='bp-sr'>{t('externalLinkText')}</span>
    </>
  )
}
