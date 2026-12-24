'use client'

import { useEffect, useRef } from 'react'
import { drawAscii } from '@/lib/ascii'
import { cn } from '@/lib/utils'

const CELL_W = 7
const CELL_H = 11

// ASCII flag, planted on a flat patch of ground in the right margin.
const FLAG_WIDE = ['|*.*.*.*=========', '|.*.*.*.---------', '|*.*.*.*=========', '|----------------', '|================', '|', '|', '|']
const FLAG_NARROW = ['|*.*.*=====', '|.*.*.-----', '|*.*.*=====', '|==========', '|', '|', '|']

// Small seeded random generator, so the terrain looks the same on every visit.
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const grey = (v: number) => {
  const c = Math.round(Math.max(0, Math.min(1, v)) * 255)
  return `rgb(${c},${c},${c})`
}

type Rect = { x: number; y: number; w: number; h: number }

/** One crater lit from the left: shadowed near wall, bright far rim, faint ejecta halo. */
function paintCrater(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rand: () => number) {
  const halo = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.5)
  halo.addColorStop(0, 'rgba(255,255,255,0.12)')
  halo.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = halo
  ctx.beginPath()
  ctx.arc(x, y, r * 1.5, 0, Math.PI * 2)
  ctx.fill()

  ctx.save()
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.clip()
  ctx.fillStyle = grey(0.03)
  ctx.fillRect(x - r, y - r, r * 2, r * 2)
  // The part of the bowl the light reaches leaves a dark crescent on the left.
  ctx.fillStyle = grey(0.32)
  ctx.beginPath()
  ctx.arc(x + r * (0.3 + rand() * 0.15), y + r * 0.05, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = grey(0.25)
  ctx.beginPath()
  ctx.arc(x + r * 0.2, y, r * 0.55, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  ctx.strokeStyle = grey(0.92)
  ctx.lineWidth = Math.max(5, r * 0.13)
  ctx.beginPath()
  ctx.arc(x, y, r, -1.15, 1.15)
  ctx.stroke()
  ctx.strokeStyle = grey(0.45)
  ctx.lineWidth = Math.max(3, r * 0.06)
  ctx.beginPath()
  ctx.arc(x, y, r * 1.03, Math.PI - 0.9, Math.PI + 0.9)
  ctx.stroke()

  // Big craters get a central peak.
  if (r > 45) {
    ctx.fillStyle = grey(0.8)
    ctx.beginPath()
    ctx.arc(x + r * 0.08, y, r * 0.09, 0, Math.PI * 2)
    ctx.fill()
  }
}

const fade = (side: 'left' | 'right') =>
  `linear-gradient(to ${side === 'left' ? 'right' : 'left'}, black 60%, transparent), linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)`

/**
 * ASCII moon terrain for the empty side margin beside a max-w-5xl (64rem) column.
 * It's exactly as wide as that margin and hidden on screens too narrow to have one,
 * so it never sits behind text.
 */
export function MoonSurface({ side }: { side: 'left' | 'right' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    const off = document.createElement('canvas')
    const offCtx = off.getContext('2d', { willReadFrequently: true })
    if (!canvas || !parent || !ctx || !offCtx) return

    const render = () => {
      const w = parent.clientWidth
      const h = parent.clientHeight
      if (!w || !h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cols = Math.ceil(w / CELL_W)
      const rows = Math.ceil(h / CELL_H)
      off.width = cols
      off.height = rows

      const rand = mulberry32(side === 'left' ? 1969 : 7201969)
      offCtx.setTransform(1 / CELL_W, 0, 0, 1 / CELL_H, 0, 0)

      // Base ground with speckled regolith texture.
      offCtx.fillStyle = grey(0.2)
      offCtx.fillRect(0, 0, w, h)
      for (let i = 0; i < cols * rows * 0.35; i++) {
        offCtx.fillStyle = grey(0.1 + rand() * 0.32)
        offCtx.fillRect(Math.floor(rand() * cols) * CELL_W, Math.floor(rand() * rows) * CELL_H, CELL_W, CELL_H)
      }
      // A few darker "maria" patches.
      for (let i = 0; i < Math.ceil(h / 500); i++) {
        const mx = rand() * w
        const my = rand() * h
        const mr = w * (0.4 + rand() * 0.5)
        const g = offCtx.createRadialGradient(mx, my, 0, mx, my, mr)
        g.addColorStop(0, 'rgba(0,0,0,0.35)')
        g.addColorStop(1, 'rgba(0,0,0,0)')
        offCtx.fillStyle = g
        offCtx.fillRect(0, 0, w, h)
      }

      // Keep a flat clearing for the flag in the right margin.
      const flag = cols >= 22 ? FLAG_WIDE : FLAG_NARROW
      const flagCol = Math.max(1, Math.floor((cols - flag[0].length) / 2))
      const flagRow = Math.floor(rows * 0.58)
      const clearing: Rect | null =
        side === 'right'
          ? { x: (flagCol - 3) * CELL_W, y: (flagRow - 2) * CELL_H, w: (flag[0].length + 6) * CELL_W, h: (flag.length + 5) * CELL_H }
          : null
      const hitsClearing = (x: number, y: number, r: number) =>
        !!clearing &&
        x + r * 1.5 > clearing.x &&
        x - r * 1.5 < clearing.x + clearing.w &&
        y + r * 1.5 > clearing.y &&
        y - r * 1.5 < clearing.y + clearing.h

      // Craters, oldest and largest first so younger small ones land on top.
      const sizes = [
        { count: Math.ceil(h / 520), min: 0.24, max: 0.42 },
        { count: Math.ceil(h / 110), min: 0.08, max: 0.18 },
        { count: Math.ceil(h / 28), min: 0.02, max: 0.06 },
      ]
      for (const s of sizes) {
        for (let i = 0; i < s.count; i++) {
          const r = Math.max(5, w * (s.min + rand() * (s.max - s.min)))
          const x = rand() * w
          const y = rand() * h
          if (hitsClearing(x, y, r)) continue
          paintCrater(offCtx, x, y, r, rand)
        }
      }

      if (clearing) {
        offCtx.fillStyle = grey(0.24)
        offCtx.fillRect(clearing.x, clearing.y, clearing.w, clearing.h)
        // Leave the flag's own cells empty so its characters read cleanly.
        offCtx.fillStyle = '#000'
        offCtx.fillRect((flagCol - 1) * CELL_W, (flagRow - 1) * CELL_H, (flag[0].length + 2) * CELL_W, (flag.length + 1) * CELL_H)
      }

      ctx.clearRect(0, 0, w, h)
      drawAscii(ctx, offCtx.getImageData(0, 0, cols, rows).data, cols, rows, CELL_W, CELL_H)

      if (clearing) {
        ctx.fillStyle = 'rgba(236,230,216,0.9)'
        flag.forEach((line, i) => ctx.fillText(line, flagCol * CELL_W, (flagRow + i) * CELL_H))
      }
    }

    const resizeObserver = new ResizeObserver(render)
    resizeObserver.observe(parent)
    return () => resizeObserver.disconnect()
  }, [side])

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-y-0 hidden opacity-60 xl:block', side === 'left' ? 'left-0' : 'right-0')}
      style={{
        width: 'calc((100% - 64rem) / 2)',
        // Fade out towards the text column and at the top and bottom.
        maskImage: fade(side),
        WebkitMaskImage: fade(side),
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  )
}
