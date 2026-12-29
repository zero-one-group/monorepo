import { useEffect, useRef } from 'react'

const CELL = 24

// The 01 of the logo in dots: the ring, and the bar with its cut corner
const MARK = [
  '..####....#',
  '.######..##',
  '##....##.##',
  '##....##.##',
  '##....##.##',
  '##....##.##',
  '.######..##',
  '..####...##',
]
const MARK_COLS = MARK[0].length
const MARK_ROWS = MARK.length

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/**
 * The dot grid behind the upper half of the home page. The dots around the mouse light up as the 01 of the
 * logo, and CSS fades the grid out toward the middle of the page. It draws only while something changes.
 * Touch screens, small screens, and reduced motion get the still grid.
 */
export function PageGrid() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const page = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !page || !ctx) return

    const still = matchMedia('(prefers-reduced-motion: reduce), (hover: none), (max-width: 960px)')
    // The cell of the mark's top left dot, or null while the mouse is away
    let mark: { col: number; row: number } | null = null
    let dots: { x: number; y: number; quiet: number; glow: number }[] = []
    let width = 0
    let height = 0
    let frame = 0
    let last = 0

    const measure = () => {
      const box = page.getBoundingClientRect()
      const scale = Math.min(devicePixelRatio || 1, 2)
      width = box.width
      height = canvas.clientHeight
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)

      const tagline = document.createRange()
      tagline.selectNodeContents(page.querySelector('.bp-hero__tagline') ?? page)
      const text = [
        ...[...page.querySelectorAll('.bp-living b')].map((word) => word.getBoundingClientRect()),
        ...tagline.getClientRects(),
      ]
      dots = []
      for (let y = CELL / 2; y < height; y += CELL) {
        for (let x = CELL / 2; x < width; x += CELL) {
          // 1 in the open, down to 0.1 behind the words, so that text keeps its contrast
          let quiet = 1
          for (const rect of text) {
            const dx = Math.max(rect.left - box.left - x, x - rect.right + box.left, 0)
            const dy = Math.max(rect.top - box.top - y, y - rect.bottom + box.top, 0)
            quiet = Math.min(quiet, 0.1 + 0.9 * clamp(Math.hypot(dx, dy) / 48))
          }
          dots.push({ x, y, quiet, glow: 0 })
        }
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = getComputedStyle(canvas).color
      for (const { x, y, quiet, glow } of dots) {
        // The mark stays readable where it passes behind the words
        ctx.globalAlpha = 0.16 * quiet + 0.6 * glow * Math.max(quiet, 0.4)
        ctx.beginPath()
        ctx.arc(x, y, 1 + 1.4 * glow, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = (now: number) => {
      // Frame-rate independent easing of every dot, which leaves a short trail behind a moving mark
      const ease = 1 - Math.exp(-Math.min(now - last, 50) / 110)
      last = now
      let settled = true
      for (const dot of dots) {
        const col = Math.floor(dot.x / CELL) - (mark?.col ?? 0)
        const row = Math.floor(dot.y / CELL) - (mark?.row ?? 0)
        const goal = mark && MARK[row]?.[col] === '#' ? 1 : 0
        if (dot.glow === goal) continue
        dot.glow += (goal - dot.glow) * ease
        if (Math.abs(goal - dot.glow) < 0.01) dot.glow = goal
        else settled = false
      }
      draw()
      frame = settled ? 0 : requestAnimationFrame(tick)
    }

    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || still.matches) return
      const box = page.getBoundingClientRect()
      const col = Math.round((event.clientX - box.left) / CELL - MARK_COLS / 2)
      const row = Math.round((event.clientY - box.top) / CELL - MARK_ROWS / 2)
      if (mark?.col === col && mark.row === row) return
      // Below the grid there is nothing to light
      if (row * CELL > height) {
        if (mark) rest()
        return
      }
      mark = { col, row }
      wake()
    }

    const rest = () => {
      mark = null
      wake()
    }

    const resize = new ResizeObserver(() => {
      measure()
      draw()
      wake()
    })
    resize.observe(page)
    const theme = new MutationObserver(draw)
    theme.observe(document.documentElement, { attributeFilter: ['class'] })
    page.addEventListener('pointermove', onMove)
    page.addEventListener('pointerleave', rest)
    still.addEventListener('change', rest)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      theme.disconnect()
      page.removeEventListener('pointermove', onMove)
      page.removeEventListener('pointerleave', rest)
      still.removeEventListener('change', rest)
    }
  }, [])

  return <canvas ref={ref} className='bp-grid' aria-hidden='true' />
}
