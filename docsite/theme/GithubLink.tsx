import { useText } from './i18n'
import { IconGithub, SvgWrapper } from '@rspress/core/theme-original'
import { useSiteNav } from './siteNav'

// The repository link from `themeConfig.socialLinks`. Rspress draws it as an `<a>` with no name, which a
// screen reader announces as an empty link.
export function GithubLink({ className, showText }: { className?: string; showText?: boolean }) {
  const t = useText()
  const { github } = useSiteNav()
  if (!github) return null
  return (
    <a
      href={github}
      className={className}
      target='_blank'
      rel='noopener noreferrer'
      aria-label={t('navGithub')}
      title={showText ? undefined : t('navGithub')}
    >
      <SvgWrapper icon={IconGithub} width={20} height={20} />
      {showText ? <span>GitHub</span> : null}
    </a>
  )
}
