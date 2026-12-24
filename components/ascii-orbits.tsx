'use client'

import { useEffect, useRef } from 'react'
import { drawAscii } from '@/lib/ascii'

const CELL_W = 8
const CELL_H = 13
const FPS = 15

const SPRITE_FONT = 14
const SPRITE_LINE = 15

// Two satellites, each on its own tilted orbit around the content: a square body
// with solar panels on both sides.
const SATELLITES = [
  {
    sprite: [
      '            |            ',
      ' ________  .^.  ________ ',
      '|########|=[@]=|########|',
      '|########| |_| |########|',
      '            V            ',
    ],
    period: 80,
    direction: 1,
    tilt: -0.08,
    xPad: 1.18,
    phase: 0.6,
  },
  {
    sprite: [
      '          \\ | /          ',
      ' _______  _____  _______ ',
      '|=======|=|ooo|=|=======|',
      '|=======| |___| |=======|',
      '           / \\           ',
    ],
    period: 110,
    direction: -1,
    tilt: 0.1,
    xPad: 1.32,
    phase: 3.4,
  },
]

type Rect = { x: number; y: number; w: number; h: number }

const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y

/**
 * ASCII orbits with satellites, drawn around the elements marked `data-ascii-clear`
 * inside the same parent. Those areas are always left empty, so nothing is drawn
 * over the text.
 */
export function AsciiOrbits({ className }: { className?: string }) {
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
    let clear: Rect[] = []
    let centre = { x: 0, y: 0, rx: 0, ry: 0 }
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

      const origin = parent.getBoundingClientRect()
      const pad = 12
      clear = [...parent.querySelectorAll<HTMLElement>('[data-ascii-clear]')].map((el) => {
        const r = el.getBoundingClientRect()
        return { x: r.left - origin.left - pad, y: r.top - origin.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 }
      })
      // Orbits are centred on the box (the last cleared element) and sized to enclose it.
      const box = clear[clear.length - 1] ?? { x: 0, y: 0, w, h }
      centre = { x: box.x + box.w / 2, y: box.y + box.h / 2, rx: box.w / 2, ry: box.h / 2 }
      draw(performance.now())
    }

    const orbitPoint = (s: (typeof SATELLITES)[number], angle: number) => {
      const rx = centre.rx * s.xPad
      // Tall enough that the ellipse clears the box corners.
      const ry = centre.ry / Math.sqrt(1 - 1 / (s.xPad * s.xPad)) + 10
      const x = Math.cos(angle) * rx
      const y = Math.sin(angle) * ry
      return {
        x: centre.x + x * Math.cos(s.tilt) - y * Math.sin(s.tilt),
        y: centre.y + x * Math.sin(s.tilt) + y * Math.cos(s.tilt),
        rx,
        ry,
      }
    }

    const draw = (time: number) => {
      if (!cols || !rows) return
      const t = reduceMotion ? 0 : time / 1000

      offCtx.setTransform(1, 0, 0, 1, 0, 0)
      offCtx.fillStyle = '#000'
      offCtx.fillRect(0, 0, cols, rows)
      offCtx.setTransform(1 / CELL_W, 0, 0, 1 / CELL_H, 0, 0)

      // Dotted orbit paths.
      offCtx.strokeStyle = 'rgb(120,120,120)'
      offCtx.lineWidth = 7
      offCtx.setLineDash([12, 18])
      for (const s of SATELLITES) {
        const { rx, ry } = orbitPoint(s, 0)
        offCtx.beginPath()
        offCtx.ellipse(centre.x, centre.y, rx, ry, s.tilt, 0, Math.PI * 2)
        offCtx.stroke()
      }
      offCtx.setLineDash([])

      // Keep the heading and the box empty.
      offCtx.fillStyle = '#000'
      for (const r of clear) offCtx.fillRect(r.x, r.y, r.w, r.h)

      ctx.clearRect(0, 0, w, h)
      drawAscii(ctx, offCtx.getImageData(0, 0, cols, rows).data, cols, rows, CELL_W, CELL_H)

      // Satellites as crisp multi-line text sprites, hidden whenever they'd cross the text.
      ctx.font = `${SPRITE_FONT}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      ctx.fillStyle = 'rgba(236,230,216,0.9)'
      for (const s of SATELLITES) {
        const angle = s.phase + (s.direction * t * Math.PI * 2) / s.period
        const p = orbitPoint(s, angle)
        const spriteW = Math.max(...s.sprite.map((line) => ctx.measureText(line).width))
        const spriteH = s.sprite.length * SPRITE_LINE
        const sprite = { x: p.x - spriteW / 2, y: p.y - spriteH / 2, w: spriteW, h: spriteH }
        if (clear.some((r) => overlaps(sprite, r))) continue
        s.sprite.forEach((line, i) => ctx.fillText(line, sprite.x, sprite.y + i * SPRITE_LINE))
      }
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || now - lastDraw < 1000 / FPS) return
      lastDraw = now
      draw(now)
    }

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(parent)
    // Only animate while the section is on screen.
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
