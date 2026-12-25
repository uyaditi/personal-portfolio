'use client'

import { useEffect, useRef } from 'react'

// Two small astronauts, about 2 cm tall at 11px text.
const SPRITES = [
  ['    _____    ', '   /  _  \\   ', '  |  [_]  |  ', '   \\_____/   ', '  .-|===|-.  ', "  ' |___| '  ", '    /   \\    '],
  ['    _____     ', '   /  _  \\  / ', '  |  [_]  |/  ', '   \\_____//   ', "  .-|===|-'   ", '  ` |___|     ', '   _/   \\_    '],
]

type Body = { x: number; y: number; vx: number; vy: number; angle: number; spin: number; bob: number }

/** Two ASCII astronauts drifting and slowly tumbling around their parent, over everything. */
export function AsciiAstronauts() {
  const refs = useRef<(HTMLPreElement | null)[]>([])

  useEffect(() => {
    const els = refs.current.filter((el): el is HTMLPreElement => !!el)
    const parent = els[0]?.parentElement
    if (!parent || !els.length) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const bodies: Body[] = els.map((_, i) => ({
      x: parent.clientWidth * (i === 0 ? 0.15 : 0.7),
      y: parent.clientHeight * (i === 0 ? 0.25 : 0.6),
      vx: (i === 0 ? 1 : -1) * (14 + Math.random() * 6),
      vy: (i === 0 ? 1 : -1) * (9 + Math.random() * 5),
      angle: i === 0 ? -12 : 18,
      spin: i === 0 ? 5 : -4,
      bob: Math.random() * Math.PI * 2,
    }))

    const place = (t: number) => {
      els.forEach((el, i) => {
        const b = bodies[i]
        const bobY = Math.sin(t * 0.8 + b.bob) * 6
        el.style.transform = `translate(${b.x}px, ${b.y + bobY}px) rotate(${b.angle}deg)`
      })
    }

    let raf = 0
    let last = performance.now()
    let visible = false
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!visible) return
      const w = parent.clientWidth
      const h = parent.clientHeight
      els.forEach((el, i) => {
        const b = bodies[i]
        b.x += b.vx * dt
        b.y += b.vy * dt
        b.angle += b.spin * dt
        // Bounce softly off the section edges.
        if (b.x < 0 || b.x > w - el.offsetWidth) b.vx *= -1
        if (b.y < 0 || b.y > h - el.offsetHeight) b.vy *= -1
        b.x = Math.max(0, Math.min(w - el.offsetWidth, b.x))
        b.y = Math.max(0, Math.min(h - el.offsetHeight, b.y))
      })
      place(now / 1000)
    }

    place(0)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    visibility.observe(parent)
    if (!reduceMotion) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      visibility.disconnect()
    }
  }, [])

  return (
    <>
      {SPRITES.map((lines, i) => (
        <pre
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-20 m-0 font-mono text-[11px] leading-[12px] text-foreground/85 [text-shadow:0_0_6px_rgb(0_0_0/0.9)] will-change-transform"
        >
          {lines.join('\n')}
        </pre>
      ))}
    </>
  )
}
