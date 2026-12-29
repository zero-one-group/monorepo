import { useEffect, useRef } from 'react'

const REST = 700
const LIGHT = 300
const RADIUS = 190

/** A headline whose letters thin out near the mouse, on the weight axis of the variable font. */
export function LivingTitle({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const title = ref.current
    if (!title) return
    const live = matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 961px) and (prefers-reduced-motion: no-preference)'
    )
    const letters = [...title.querySelectorAll<HTMLElement>('i')].map((el) => ({ el, weight: REST }))
    const words = [...title.children] as HTMLElement[]
    let held = false
    let mouse: { x: number; y: number } | null = null
    let frame = 0
    let last = 0

    // Thinner letters are narrower, so without this a word could jump to another line under the mouse
    const hold = (on: boolean) => {
      if (on === held) return
      held = on
      const tops = words.map((word) => word.lastElementChild!.getBoundingClientRect().top)
      words.forEach((word, index) => {
        word.toggleAttribute('data-break', on && index > 0 && tops[index] > tops[index - 1] + 1)
      })
      title.toggleAttribute('data-held', on)
    }

    const tick = (now: number) => {
      const ease = 1 - Math.exp(-Math.min(now - last, 50) / 110)
      last = now
      // Read every position before writing any weight, so that a frame costs one layout
      const goals = letters.map(({ el }) => {
        if (!mouse || !live.matches) return REST
        const box = el.getBoundingClientRect()
        const away = Math.hypot(
          mouse.x - box.left - box.width / 2,
          mouse.y - box.top - box.height / 2
        )
        const near = Math.max(0, 1 - away / RADIUS)
        return REST + (LIGHT - REST) * near * near * (3 - 2 * near)
      })
      let moving = false
      letters.forEach((letter, index) => {
        const gap = goals[index] - letter.weight
        if (Math.abs(gap) < 1.5) return
        letter.weight += gap * ease
        letter.el.style.fontWeight = letter.weight.toFixed(0)
        moving = true
      })
      frame = moving ? requestAnimationFrame(tick) : 0
      if (!moving && !mouse) {
        for (const { el } of letters) el.style.fontWeight = ''
        hold(false)
      }
    }

    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const box = title.getBoundingClientRect()
      const near =
        event.clientX > box.left - RADIUS &&
        event.clientX < box.right + RADIUS &&
        event.clientY > box.top - RADIUS &&
        event.clientY < box.bottom + RADIUS
      if (!near && !mouse) return
      mouse = near && live.matches ? { x: event.clientX, y: event.clientY } : null
      if (mouse) hold(true)
      wake()
    }

    const onLeave = () => {
      if (!mouse) return
      mouse = null
      wake()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <>
      <span className='bp-sr-only'>{children}</span>
      <span ref={ref} className='bp-living' aria-hidden='true'>
        {children.split(' ').map((word, index) => (
          <span key={index}>
            {index > 0 ? ' ' : null}
            <b>
              {[...word].map((letter, at) => (
                <i key={at}>{letter}</i>
              ))}
            </b>
          </span>
        ))}
      </span>
    </>
  )
}
