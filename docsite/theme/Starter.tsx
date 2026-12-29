import { Link } from '@rspress/core/theme-original'
import { useEffect, useRef, useState } from 'react'

import { useText } from './i18n'

interface Step {
  comment: string
  command: string
}

export interface StarterTemplate {
  name: string
  link: string
  note: string
  steps: Step[]
}

function CopyButton({ command }: { command: string }) {
  const t = useText()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async (button: HTMLButtonElement) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // No clipboard access: select the command, so that the reader can copy it with the keyboard
      const code = button.parentElement?.querySelector('code')
      if (code) window.getSelection()?.selectAllChildren(code)
    }
  }

  return (
    <button
      type='button'
      className='bp-copy'
      data-copied={copied || undefined}
      aria-label={`${t('copyCommand')}: ${command}`}
      onClick={(event) => copy(event.currentTarget)}
    >
      <svg
        viewBox='0 0 16 16'
        width='16'
        height='16'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <g className='bp-copy__idle'>
          <rect x='5.5' y='5.5' width='8' height='8' rx='1.5' />
          <path d='M3.5 10.5h-.25A.75.75 0 0 1 2.5 9.75v-6.5c0-.41.34-.75.75-.75h6.5c.41 0 .75.34.75.75v.25' />
        </g>
        <path className='bp-copy__done' d='M3 8.5l3.25 3.25L13 5' pathLength='1' />
      </svg>
      <span role='status' className='bp-sr-only'>
        {copied ? t('copied') : ''}
      </span>
    </button>
  )
}

export function Starter({
  templates,
  picked,
  onPick,
}: {
  templates: StarterTemplate[]
  picked: number
  onPick: (index: number) => void
}) {
  const t = useText()
  const current = templates[Math.max(0, picked)]

  return (
    <div className='bp-starter' data-picked={picked >= 0 || undefined}>
      <div className='bp-starter__bar'>
        <fieldset className='bp-starter__templates'>
          <legend className='bp-sr-only'>{t('homeTemplate')}</legend>
          {templates.map((template, index) => (
            <label key={template.name}>
              <input
                type='radio'
                name='bp-starter'
                value={template.name}
                checked={template === current}
                onChange={() => onPick(index)}
              />
              <span>{template.name}</span>
            </label>
          ))}
        </fieldset>
        <p className='bp-starter__note'>
          <Link href={current.link}>{current.note}</Link>
        </p>
      </div>
      <ol aria-label={t('homeCommands')}>
        {current.steps.map((step, index) => (
          <li key={index}>
            <span className='bp-starter__comment'>{step.comment}</span>
            {/* A new key restarts the animation, so only the lines that change move */}
            <code key={step.command}>{step.command}</code>
            <CopyButton key={`copy-${step.command}`} command={step.command} />
          </li>
        ))}
      </ol>
    </div>
  )
}
