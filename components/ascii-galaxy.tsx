'use client'

import { useEffect, useRef } from 'react'
import { drawAscii } from '@/lib/ascii'

const CELL_W = 7
const CELL_H = 11
const FPS = 12
// One full turn takes this many seconds, so the movement is barely noticeable.
const ROTATION_PERIOD = 480
const TILT = -0.35
const SQUASH = 0.62
// Three strong arms, with a fainter arm between each pair.
const ARMS = Array.from({ length: 6 }, (_, i) => ({
  offset: (i * Math.PI) / 3,
  count: i % 2 === 0 ? 1800 : 1000,
  strength: i % 2 === 0 ? 1 : 0.55,
}))
// Several characters per brightness level, darkest first, for a varied texture.
const LEVELS = [' ', ".'`", ':,;', '-~^', '=+<>', '*xo', 'a&8', '#$O', '%B', '@']

type Particle = { r: number; angle: number; size: number; style: string }

const grey = (v: number, a = 1) => {
  const c = Math.round(Math.max(0, Math.min(1, v)) * 255)
  return `rgba(${c},${c},${c},${a})`
}

/** A slowly turning spiral galaxy drawn in ASCII characters. */
export function AsciiGalaxy({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    const off = document.createElement('canvas')
    const offCtx = off.getContext('2d', { willReadFrequently: true })
    if (!canvas || !parent || !ctx || !offCtx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let cols = 0
    let rows = 0
    let particles: Particle[] = []
    let stars: { x: number; y: number; b: number }[] = []
    let raf = 0
    let lastDraw = 0
    let visible = false

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = parent.clientWidth
      h = parent.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / CELL_W)
      rows = Math.ceil(h / CELL_H)
      off.width = cols
      off.height = rows

      // Spiral arms: many small points scattered around logarithmic spirals, thinning outwards.
      const radius = Math.min(w, h / SQUASH) * 0.42
      const r0 = radius * 0.06
      particles = []
      for (const arm of ARMS) {
        for (let i = 0; i < arm.count; i++) {
          const t = Math.random() ** 0.8
          const r = r0 + (radius - r0) * t
          const spiral = arm.offset + Math.log(r / r0) * 2.4
          const spread = (0.25 + 0.5 * t) * (Math.random() - 0.5) * (Math.random() + 0.4)
          particles.push({
            r: r * (1 + (Math.random() - 0.5) * 0.1),
            angle: spiral + spread,
            size: 2 + Math.random() * 3.5,
            style: grey(arm.strength * (0.22 + Math.random() * 0.4) * (1 - t * 0.5)),
          })
        }
      }
      // Fainter haze filling the space between the arms.
      for (let i = 0; i < 4500; i++) {
        particles.push({
          r: radius * Math.random() ** 0.7 * 1.05,
          angle: Math.random() * Math.PI * 2,
          size: 2 + Math.random() * 3,
          style: grey(0.08 + Math.random() * 0.14),
        })
      }
      stars = Array.from({ length: Math.floor((cols * rows) / 70) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        b: 0.3 + Math.random() * 0.6,
      }))
      draw(performance.now())
    }

    const draw = (time: number) => {
      if (!cols || !rows) return
      const spin = reduceMotion ? 0 : ((time / 1000) * Math.PI * 2) / ROTATION_PERIOD
      const cx = w / 2
      const cy = h / 2
      const radius = Math.min(w, h / SQUASH) * 0.42

      offCtx.setTransform(1, 0, 0, 1, 0, 0)
      offCtx.globalCompositeOperation = 'source-over'
      offCtx.fillStyle = '#000'
      offCtx.fillRect(0, 0, cols, rows)
      offCtx.setTransform(1 / CELL_W, 0, 0, 1 / CELL_H, 0, 0)
      offCtx.globalCompositeOperation = 'lighter'

      for (const s of stars) {
        offCtx.fillStyle = grey(s.b)
        offCtx.fillRect(s.x, s.y, CELL_W, CELL_H)
      }

      // Disc glow, then the arms, both tilted and squashed like a galaxy seen at an angle.
      offCtx.save()
      offCtx.translate(cx, cy)
      offCtx.rotate(TILT)
      offCtx.scale(1, SQUASH)
      const disc = offCtx.createRadialGradient(0, 0, 0, 0, 0, radius)
      disc.addColorStop(0, grey(0.22))
      disc.addColorStop(1, grey(0, 0))
      offCtx.fillStyle = disc
      offCtx.beginPath()
      offCtx.arc(0, 0, radius, 0, Math.PI * 2)
      offCtx.fill()
      for (const p of particles) {
        const a = p.angle + spin
        offCtx.fillStyle = p.style
        offCtx.fillRect(Math.cos(a) * p.r, Math.sin(a) * p.r, p.size, p.size / SQUASH)
      }
      offCtx.restore()

      // Bright but compact core, so it doesn't swallow the arms.
      const core = offCtx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.2)
      core.addColorStop(0, grey(0.85))
      core.addColorStop(0.4, grey(0.4))
      core.addColorStop(1, grey(0, 0))
      offCtx.fillStyle = core
      offCtx.fillRect(0, 0, w, h)

      ctx.clearRect(0, 0, w, h)
      drawAscii(ctx, offCtx.getImageData(0, 0, cols, rows).data, cols, rows, CELL_W, CELL_H, LEVELS)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || now - lastDraw < 1000 / FPS) return
      lastDraw = now
      draw(now)
    }

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(parent)
    // Only animate while the galaxy is on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    visibility.observe(parent)
    if (!reduceMotion) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      visibility.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
