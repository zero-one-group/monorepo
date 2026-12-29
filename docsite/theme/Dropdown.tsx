import { IconArrowDown, SvgWrapper } from '@rspress/core/theme-original'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

interface DropdownProps {
  label: string
  trigger: ReactNode
  className?: string
  // `menuitemradio` buttons, which the arrow keys walk
  menu: ReactNode
}

// A button that opens a menu. Rspress's own dropdowns open on hover only, which a keyboard cannot do. This
// one opens on click, Enter, Space, or ArrowDown and closes on Escape (focus returns to the button), on a
// click outside, and when focus leaves it. Focus moves onto the checked item, and the arrow keys, Home, and
// End walk the items.
export function Dropdown({ label, trigger, menu, className }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const menuItems = () =>
    Array.from(root.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])

  useEffect(() => {
    if (!open) return
    const all = menuItems()
    ;(all.find((el) => el.getAttribute('aria-checked') === 'true') ?? all[0])?.focus()
  }, [open, menu])

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) {
      if (event.target === button.current && event.key === 'ArrowDown') {
        event.preventDefault()
        setOpen(true)
      }
      return
    }
    const all = menuItems()
    const at = all.indexOf(document.activeElement as HTMLElement)
    const next = {
      ArrowDown: (at + 1) % all.length,
      ArrowUp: (at - 1 + all.length) % all.length,
      Home: 0,
      End: all.length - 1
    }[event.key]
    if (next === undefined || all.length === 0) return
    event.preventDefault()
    all[next].focus()
  }

  return (
    <div
      ref={root}
      className={`bp-dropdown ${className ?? ''}`}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type='button'
        className='bp-dropdown__button'
        aria-label={label}
        aria-haspopup='menu'
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen(!open)}
      >
        {trigger}
        <SvgWrapper icon={IconArrowDown} className='bp-dropdown__chevron' />
      </button>
      {open ? (
        <div
          id={listId}
          role='menu'
          aria-label={label}
          className='bp-dropdown__list bp-dropdown__menu'
        >
          {menu}
        </div>
      ) : null}
    </div>
  )
}
