import { useEffect, useRef } from 'react'

/**
 * The one line of the home page. It leaves the command panel and runs down the template list as its trunk.
 * The dark part follows the scroll until it reaches the picked template (`[data-current]`), then `onArrive`
 * lets the row join it. CSS hides it on small screens.
 */
export function Thread({
  picked,
  onArrive,
}: {
  picked: number
  onArrive: (arrived: boolean) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const redraw = useRef<() => void>(undefined)

  useEffect(() => {
    const track = ref.current
    const ink = track?.firstElementChild as HTMLElement | null | undefined
    const page = track?.parentElement
    const panel = page?.querySelector('.bp-starter')
    const guides = page?.querySelector('.bp-guides')
    const list = page?.querySelector('.bp-catalog__group ul')
    if (!track || !ink || !page || !panel || !guides || !list) return

    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    let top = 0
    let length = 0
    let target = 0
    let drawn = 0
    let arrived = false
    let frame = 0
    let last = 0

    const goal = () => {
      if (calm.matches) return target
      const tip = innerHeight * 0.72 - page.getBoundingClientRect().top - top
      return Math.min(target, Math.max(0, tip))
    }

    const tick = (now: number) => {
      const to = goal()
      const ease = calm.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 50) / 160)
      last = now
      drawn += (to - drawn) * ease
      const settled = Math.abs(to - drawn) < 0.5
      if (settled) drawn = to
      ink.style.transform = `scaleY(${length ? drawn / length : 0})`
      if (arrived !== drawn > target - 2) {
        arrived = !arrived
        onArrive(arrived)
      }
      frame = settled ? 0 : requestAnimationFrame(tick)
    }

    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const measure = () => {
      const box = page.getBoundingClientRect()
      const row = page.querySelector('[data-current]')?.getBoundingClientRect()
      top = panel.getBoundingClientRect().bottom - box.top
      length = guides.getBoundingClientRect().top - box.top - top
      target = row ? row.top + row.height / 2 - box.top - top : 0
      track.style.left = `${list.getBoundingClientRect().left - box.left}px`
      track.style.top = `${top}px`
      track.style.height = `${length}px`
      wake()
    }

    // A new pick draws the line again from the panel
    redraw.current = () => {
      drawn = 0
      measure()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(page)
    window.addEventListener('scroll', wake, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', wake)
    }
  }, [onArrive])

  useEffect(() => {
    if (picked >= 0) redraw.current?.()
  }, [picked])

  return (
    <div ref={ref} className='bp-thread' aria-hidden='true'>
      <div />
    </div>
  )
}
