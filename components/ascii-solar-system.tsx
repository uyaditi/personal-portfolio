'use client'

import { useEffect, useRef } from 'react'

// Brightness ramp, darkest → brightest.
const RAMP = ' .:-=+*#%@'
const CELL_W = 8
const CELL_H = 13
const FPS = 20

type Planet = { a: number; r: number; speed: number; phase: number; shade: number; ring?: 'flat' | 'tilted' }

// Only the three innermost orbits are drawn; the space out to the belts stays empty.
// a: orbit size as a fraction of width; r: radius in px; phase: starting angle.
const PLANETS: Planet[] = [
  { a: 0.17, r: 8, speed: 0.11, phase: -1.1, shade: 0.75 }, // Mercury
  { a: 0.22, r: 11, speed: 0.08, phase: 0.9, shade: 0.85 }, // Venus
  { a: 0.27, r: 12, speed: 0.065, phase: -0.4, shade: 0.9 }, // Earth
]
// The inner asteroid belt and the outer (Kuiper) belt.
const BELTS = [
  { dist: 0.405, spread: 0.05, count: 900, speed: 0.006 },
  { dist: 1.06, spread: 0.09, count: 1600, speed: 0.002 },
]
const ORBIT_SQUASH = 0.38
const TILT = -0.16

/**
 * Solar system drawn in ASCII: the scene is painted at one pixel per character
 * cell on an offscreen canvas, then each cell's brightness picks a character.
 */
export function AsciiSolarSystem({ className }: { className?: string }) {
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
    let stars: { x: number; y: number; b: number; phase: number }[] = []
    let belt: { angle: number; dist: number; size: number; b: number; speed: number }[] = []
    let raf = 0
    let lastDraw = 0
    let visible = true

    const resize = () => {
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

      stars = Array.from({ length: Math.floor((cols * rows) / 90) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        b: 0.35 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
      }))
      belt = BELTS.flatMap((b) =>
        Array.from({ length: b.count }, () => ({
          angle: Math.random() * Math.PI * 2,
          dist: b.dist + (Math.random() - 0.5) * b.spread,
          size: 4 + Math.random() * 7,
          b: 0.4 + Math.random() * 0.5,
          speed: b.speed,
        })),
      )
      draw(performance.now())
    }

    const grey = (v: number) => {
      const c = Math.round(Math.max(0, Math.min(1, v)) * 255)
      return `rgb(${c},${c},${c})`
    }

    // Paint the scene in real pixel coordinates onto the low-res offscreen canvas.
    const paintScene = (time: number) => {
      const t = time / 1000
      offCtx.setTransform(1, 0, 0, 1, 0, 0)
      offCtx.globalCompositeOperation = 'source-over'
      offCtx.fillStyle = '#000'
      offCtx.fillRect(0, 0, cols, rows)
      offCtx.setTransform(1 / CELL_W, 0, 0, 1 / CELL_H, 0, 0)
      // Additive blending, so full-screen glows don't paint over earlier layers.
      offCtx.globalCompositeOperation = 'lighter'

      // Faint nebula haze.
      for (const [nx, ny, nr, nb] of [
        [0.55, 0.35, 0.35, 0.12],
        [0.85, 0.7, 0.3, 0.1],
      ] as const) {
        const g = offCtx.createRadialGradient(nx * w, ny * h, 0, nx * w, ny * h, nr * w)
        g.addColorStop(0, grey(nb))
        g.addColorStop(1, grey(0))
        offCtx.fillStyle = g
        offCtx.fillRect(0, 0, w, h)
      }

      for (const s of stars) {
        const tw = reduceMotion ? 1 : 0.8 + 0.2 * Math.sin(t * 0.75 + s.phase)
        offCtx.fillStyle = grey(s.b * tw)
        offCtx.fillRect(s.x, s.y, CELL_W, CELL_H)
      }

      const sunX = -0.06 * w
      const sunY = 0.6 * h
      const sunR = 0.3 * h

      offCtx.save()
      offCtx.translate(sunX, sunY)
      offCtx.rotate(TILT)

      // Orbit paths.
      offCtx.strokeStyle = grey(0.4)
      offCtx.lineWidth = 8
      for (const p of PLANETS) {
        offCtx.beginPath()
        offCtx.ellipse(0, 0, p.a * w, p.a * w * ORBIT_SQUASH, 0, 0, Math.PI * 2)
        offCtx.stroke()
      }

      // Asteroid belts.
      for (const rock of belt) {
        const ang = rock.angle + (reduceMotion ? 0 : t * rock.speed)
        const x = Math.cos(ang) * rock.dist * w
        const y = Math.sin(ang) * rock.dist * w * ORBIT_SQUASH
        offCtx.fillStyle = grey(rock.b)
        offCtx.fillRect(x, y, rock.size, rock.size)
      }

      // Planets, shaded with light coming from the sun.
      for (const p of PLANETS) {
        const ang = p.phase + (reduceMotion ? 0 : t * p.speed)
        const x = Math.cos(ang) * p.a * w
        const y = Math.sin(ang) * p.a * w * ORBIT_SQUASH
        const toSun = Math.atan2(-y, -x)
        const lx = x + Math.cos(toSun) * p.r * 0.5
        const ly = y + Math.sin(toSun) * p.r * 0.5
        const g = offCtx.createRadialGradient(lx, ly, 0, x, y, p.r * 1.1)
        g.addColorStop(0, grey(p.shade))
        g.addColorStop(1, grey(p.shade * 0.3))

        if (p.ring) {
          offCtx.save()
          offCtx.translate(x, y)
          offCtx.rotate(p.ring === 'flat' ? -0.25 : 1.3)
          offCtx.strokeStyle = grey(0.55)
          offCtx.lineWidth = p.ring === 'flat' ? 6 : 3
          offCtx.beginPath()
          offCtx.ellipse(0, 0, p.r * 2.1, p.r * 0.55, 0, 0, Math.PI * 2)
          offCtx.stroke()
          offCtx.restore()
        }

        offCtx.fillStyle = g
        offCtx.beginPath()
        offCtx.arc(x, y, Math.max(p.r, CELL_W * 0.7), 0, Math.PI * 2)
        offCtx.fill()
      }
      offCtx.restore()

      // The sun: bright core with a soft corona.
      const corona = offCtx.createRadialGradient(sunX, sunY, sunR * 0.6, sunX, sunY, sunR * 1.6)
      corona.addColorStop(0, grey(0.55))
      corona.addColorStop(1, grey(0))
      offCtx.fillStyle = corona
      offCtx.fillRect(0, 0, w, h)
      const sun = offCtx.createRadialGradient(sunX + sunR * 0.2, sunY, 0, sunX, sunY, sunR)
      sun.addColorStop(0, grey(1))
      sun.addColorStop(1, grey(0.75))
      offCtx.fillStyle = sun
      offCtx.beginPath()
      offCtx.arc(sunX, sunY, sunR, 0, Math.PI * 2)
      offCtx.fill()
    }

    const draw = (time: number) => {
      if (!cols || !rows) return
      paintScene(time)
      const data = offCtx.getImageData(0, 0, cols, rows).data

      ctx.clearRect(0, 0, w, h)
      ctx.font = `${CELL_H - 1}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      ctx.textBaseline = 'top'

      // Group cells by brightness bucket so fillStyle changes only a few times per frame.
      const positions: number[][] = Array.from({ length: RAMP.length }, () => [])
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const lum = data[(row * cols + col) * 4] / 255
          const idx = Math.min(RAMP.length - 1, Math.floor(lum * RAMP.length))
          if (idx === 0) continue
          positions[idx].push(col, row)
        }
      }
      for (let idx = 1; idx < RAMP.length; idx++) {
        const pos = positions[idx]
        if (!pos.length) continue
        ctx.fillStyle = `rgba(205,205,210,${0.25 + (0.75 * idx) / (RAMP.length - 1)})`
        for (let i = 0; i < pos.length; i += 2) {
          ctx.fillText(RAMP[idx], pos[i] * CELL_W, pos[i + 1] * CELL_H)
        }
      }
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || now - lastDraw < 1000 / FPS) return
      lastDraw = now
      draw(now)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(parent)
    // Stop drawing while the hero is scrolled out of view.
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
