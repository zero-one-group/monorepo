import { useText } from './i18n'
import { useFrontmatter } from '@rspress/core/runtime'
import { Link } from '@rspress/core/theme-original'
import type { ReactNode } from 'react'
import { ExternalIndicator, isExternalLink } from './external'

interface HomeLink {
  text: string
  link: string
  note?: string
}

interface HomeSection {
  title: string
  text: string
  link: HomeLink
}

// The front matter of `content/index.md`, which holds all the copy of the home page.
interface HomeData {
  title: string
  tagline: string
  actions: HomeLink[]
  commands: { comment: string; command: string }[]
  catalog: HomeSection & { groups: { title: string; items: HomeLink[] }[] }
  guides: (HomeSection & { items: HomeLink[] })[]
}

const Arrow = () => (
  <svg
    viewBox='0 0 16 16'
    width='16'
    height='16'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.75'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='M3 8h10M9 4l4 4-4 4' />
  </svg>
)

function SiteLink({
  href,
  className,
  children,
  arrow,
}: {
  href: string
  className?: string
  children: ReactNode
  arrow?: boolean
}) {
  if (isExternalLink(href)) {
    return (
      <a href={href} className={className} target='_blank' rel='noopener noreferrer'>
        {children}
        <ExternalIndicator />
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  )
}

const md = (item: HomeLink) => `[${item.text}](${item.link})${item.note ? `: ${item.note}` : ''}`

// The Markdown copy of the page, which Rspress renders for llms.txt and `index.md`.
function HomeMarkdown({ home }: { home: HomeData }) {
  const { catalog, guides } = home
  const lines = [
    `# ${home.title}`,
    home.tagline,
    home.actions.map(md).join(' | '),
    ['```sh', ...home.commands.map((c) => `${c.command} # ${c.comment}`), '```'].join('\n'),
    `## ${catalog.title}`,
    catalog.text,
    ...catalog.groups.flatMap((group) => [
      `### ${group.title}`,
      group.items.map((item) => `- ${md(item)}`).join('\n'),
    ]),
    ...guides.flatMap((guide) => [
      `## ${guide.title}`,
      guide.text,
      [guide.link, ...guide.items].map((item) => `- ${md(item)}`).join('\n'),
    ]),
  ]
  return <>{lines.join('\n\n')}</>
}

export function Home() {
  const t = useText()
  const { frontmatter } = useFrontmatter()
  const home = frontmatter.home as HomeData

  if (import.meta.env.SSG_MD) return <HomeMarkdown home={home} />

  const { catalog, guides } = home
  return (
    <div className='bp-home'>
      <section className='bp-hero bp-wrap' aria-labelledby='bp-hero-title'>
        <div className='bp-hero__copy'>
          <h1 id='bp-hero-title' className='bp-hero__title'>
            {home.title}
          </h1>
          <p className='bp-hero__tagline'>{home.tagline}</p>
          <div className='bp-hero__actions'>
            {home.actions.map((action, index) => (
              <SiteLink
                key={action.link}
                href={action.link}
                className={`bp-btn ${index === 0 ? 'bp-btn--brand' : 'bp-btn--alt'}`}
                arrow={index === 0}
              >
                {action.text}
              </SiteLink>
            ))}
          </div>
        </div>
        <ol className='bp-commands' aria-label={t('homeCommands')}>
          {home.commands.map((step) => (
            <li key={step.command}>
              <span className='bp-commands__comment'>{step.comment}</span>
              <code>{step.command}</code>
            </li>
          ))}
        </ol>
      </section>

      <section className='bp-section bp-wrap' aria-labelledby='bp-catalog-title'>
        <div className='bp-section__head'>
          <h2 id='bp-catalog-title'>{catalog.title}</h2>
          <p>{catalog.text}</p>
          <SiteLink href={catalog.link.link} className='bp-more' arrow>
            {catalog.link.text}
          </SiteLink>
        </div>
        <div className='bp-catalog'>
          {catalog.groups.map((group) => (
            <div key={group.title} className='bp-catalog__group'>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.link}>
                    <Link href={item.link}>
                      <strong>{item.text}</strong>
                      <span>{item.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className='bp-guides bp-wrap'>
        {guides.map((guide, index) => (
          <section key={guide.title} aria-labelledby={`bp-guide-${index}`}>
            <h2 id={`bp-guide-${index}`}>{guide.title}</h2>
            <p>{guide.text}</p>
            <ul>
              {guide.items.map((item) => (
                <li key={item.link}>
                  <Link href={item.link}>{item.text}</Link>
                </li>
              ))}
            </ul>
            <SiteLink href={guide.link.link} className='bp-more' arrow>
              {guide.link.text}
            </SiteLink>
          </section>
        ))}
      </div>
    </div>
  )
}
