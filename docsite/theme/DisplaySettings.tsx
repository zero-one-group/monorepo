import { useText } from './i18n'
import { useSite } from '@rspress/core/runtime'
import { useStorageValue } from '@rspress/core/theme-original'
import { useEffect, useId, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { Dropdown } from './Dropdown'
import { useHasSidebar } from './siteNav'
// The View Transition and theme-switching rules Rspress ships with its own theme switch, which this replaces.
import '@rspress/core/dist/theme/components/SwitchAppearance/global.css'

// Rspress keeps the theme in `localStorage` under this key as `light`, `dark`, or `auto` (follow the system).
const THEME_KEY = 'rspress-theme-appearance'
// The layout is `compact` or `wide`; the inline script in rspress.config.ts applies it before the first paint.
const LAYOUT_KEY = 'monorepo-layout'

export type ThemeChoice = 'light' | 'dark' | 'auto'
export type LayoutChoice = 'compact' | 'wide'

type LayoutConfig = { defaultLayout?: LayoutChoice }

// The layout docs pages open in comes from `themeConfig.defaultLayout` in rspress.config.ts; a choice the
// reader makes in the header is stored and wins from then on.
function configuredLayout(themeConfig: unknown): LayoutChoice {
  const value = (themeConfig as LayoutConfig | undefined)?.defaultLayout
  return value === 'wide' ? 'wide' : 'compact'
}

let transitioning = false
let layoutTransitioning = false
let layoutTimer: number | undefined

// The stored theme choice and a setter. Rspress's own setter stores `auto` whenever the choice equals the
// system theme, so the reader could not pick "System" or tell it from a fixed choice; this writes the key the
// same way Rspress reads it. The switch runs inside a View Transition (`themeConfig.enableAppearanceAnimation`,
// drawn by motion.css as a cross-fade), unless the reader prefers reduced motion.
export function useThemeChoice(): [ThemeChoice, (next: ThemeChoice) => void] {
  const { site } = useSite()
  const [stored, setStored] = useStorageValue(THEME_KEY, 'auto')
  const choice: ThemeChoice = stored === 'light' || stored === 'dark' ? stored : 'auto'

  const choose = (next: ThemeChoice) => {
    if (next === choice || transitioning) return
    const animate =
      site?.themeConfig?.enableAppearanceAnimation &&
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!animate) return setStored(next)

    const root = document.documentElement
    transitioning = true
    root.classList.add('rp-appearance-transition')
    const done = () => {
      root.classList.remove('rp-appearance-transition')
      transitioning = false
    }
    try {
      document.startViewTransition(() => flushSync(() => setStored(next))).finished.then(done, done)
    } catch {
      done()
      setStored(next)
    }
  }
  return [choice, choose]
}

export function useLayoutChoice(): [LayoutChoice, (next: LayoutChoice) => void] {
  const { site } = useSite()
  const fallback = configuredLayout(site?.themeConfig)
  const [stored, setStored] = useStorageValue(LAYOUT_KEY, fallback)
  const layout: LayoutChoice = stored === 'wide' || stored === 'compact' ? stored : fallback

  const choose = (next: LayoutChoice) => {
    if (next === layout || layoutTransitioning) return
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setStored(next)
      return
    }
    const root = document.documentElement
    layoutTransitioning = true
    root.classList.add('bp-layout-transition')
    window.clearTimeout(layoutTimer)
    setStored(next)
    layoutTimer = window.setTimeout(() => {
      root.classList.remove('bp-layout-transition')
      layoutTransitioning = false
    }, 360)
  }

  return [layout, choose]
}

// Mirrors the stored layout onto `<html data-layout>`, which layout.css reads. The head script has already set
// it by the time this runs; this keeps it in step when the reader changes it, and covers a script that did not run.
export function useLayoutSync() {
  const [layout] = useLayoutChoice()
  useEffect(() => {
    document.documentElement.dataset.layout = layout
  }, [layout])
}

function CheckIcon() {
  return (
    <svg
      viewBox='0 0 24 24'
      width='16'
      height='16'
      fill='none'
      stroke='currentColor'
      strokeWidth='2.25'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='m5 12.5 4.5 4.5L19 7.5' />
    </svg>
  )
}

// One option. In the display menu it is a `menuitemradio` (the arrow keys walk it); in the mobile panel it is a
// plain button that says whether it is pressed, since that panel is read in tab order.
function Choice({
  variant,
  checked,
  onSelect,
  children
}: {
  variant: 'menu' | 'toggle'
  checked: boolean
  onSelect: () => void
  children: ReactNode
}) {
  const props =
    variant === 'menu'
      ? ({ role: 'menuitemradio', 'aria-checked': checked, tabIndex: -1 } as const)
      : ({ 'aria-pressed': checked } as const)
  return (
    <button type='button' className='bp-choice' onClick={onSelect} {...props}>
      <span className='bp-choice__check'>{checked ? <CheckIcon /> : null}</span>
      {children}
    </button>
  )
}

export function ThemeOptions({ variant }: { variant: 'menu' | 'toggle' }) {
  const t = useText()
  const [theme, setTheme] = useThemeChoice()
  const options: [ThemeChoice, string][] = [
    ['light', t('themeLight')],
    ['dark', t('themeDark')],
    ['auto', t('themeSystem')]
  ]
  return (
    <>
      {options.map(([value, text]) => (
        <Choice
          key={value}
          variant={variant}
          checked={theme === value}
          onSelect={() => setTheme(value)}
        >
          {text}
        </Choice>
      ))}
    </>
  )
}

function LayoutOptions() {
  const t = useText()
  const [layout, setLayout] = useLayoutChoice()
  return (
    <>
      <Choice variant='menu' checked={layout === 'compact'} onSelect={() => setLayout('compact')}>
        {t('layoutNarrow')}
      </Choice>
      <Choice variant='menu' checked={layout === 'wide'} onSelect={() => setLayout('wide')}>
        {t('layoutWide')}
      </Choice>
    </>
  )
}

function SlidersIcon() {
  return (
    <svg
      viewBox='0 0 24 24'
      width='18'
      height='18'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.75'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d='M4 7h9M17 7h3M4 17h3M11 17h9' />
      <circle cx='15' cy='7' r='2' />
      <circle cx='9' cy='17' r='2' />
    </svg>
  )
}

// The header's one display button: the theme (light, dark, system) and, on pages with the docs sidebar, the
// layout (narrow, wide). Elsewhere the layout does not apply, so its group is not shown.
export function DisplaySettings() {
  const t = useText()
  const hasSidebar = useHasSidebar()
  const id = useId()
  return (
    <Dropdown
      className='bp-display'
      label={t('displaySettings')}
      trigger={<SlidersIcon />}
      menu={
        <>
          <div role='group' aria-labelledby={`${id}-theme`}>
            <div id={`${id}-theme`} className='bp-dropdown__label'>
              {t('displayTheme')}
            </div>
            <ThemeOptions variant='menu' />
          </div>
          {hasSidebar ? (
            <div role='group' aria-labelledby={`${id}-layout`} className='bp-display__layout'>
              <div id={`${id}-layout`} className='bp-dropdown__label'>
                {t('displayLayout')}
              </div>
              <LayoutOptions />
            </div>
          ) : null}
        </>
      }
    />
  )
}
