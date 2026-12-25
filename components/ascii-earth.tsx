'use client'

import { useEffect, useRef } from 'react'
import { drawAscii } from '@/lib/ascii'
import { cities, land, seas } from '@/lib/world'

const CELL_W = 7
const CELL_H = 11
// The point on Earth facing the viewer, roughly as in a night photo over Asia.
const CENTRE_LON = 62
const CENTRE_LAT = 28
const RAD = Math.PI / 180

const grey = (v: number, a = 1) => {
  const c = Math.round(Math.max(0, Math.min(1, v)) * 255)
  return `rgba(${c},${c},${c},${a})`
}

// Small seeded random generator, so the lights land in the same places every visit.
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Night-side Earth seen from space, in ASCII: coastlines, faint land and glowing city
 * lights. Only land is drawn (no globe outline). Elements marked `data-ascii-clear`
 * in the same parent are kept empty.
 */
export function AsciiEarth({ className }: { className?: string }) {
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

      // Zoomed out so the whole sunlit-side hemisphere fits, which makes it read as Earth.
      const radius = Math.max(w * 0.34, h * 0.48)
      const cx = w * 0.5
      const cy = h * 0.52
      const sinC = Math.sin(CENTRE_LAT * RAD)
      const cosC = Math.cos(CENTRE_LAT * RAD)

      // Orthographic projection; points round the back are pinned to the horizon.
      const project = (lon: number, lat: number) => {
        const phi = lat * RAD
        const dl = (lon - CENTRE_LON) * RAD
        let x = Math.cos(phi) * Math.sin(dl)
        let y = cosC * Math.sin(phi) - sinC * Math.cos(phi) * Math.cos(dl)
        const facing = sinC * Math.sin(phi) + cosC * Math.cos(phi) * Math.cos(dl)
        if (facing < 0) {
          const len = Math.hypot(x, y) || 1
          x /= len
          y /= len
        }
        return { x: cx + x * radius, y: cy - y * radius, facing }
      }
      const toPath = (polygon: [number, number][]) => {
        const path = new Path2D()
        polygon.forEach(([lon, lat], i) => {
          const p = project(lon, lat)
          if (i === 0) path.moveTo(p.x, p.y)
          else path.lineTo(p.x, p.y)
        })
        path.closePath()
        return path
      }

      offCtx.setTransform(1, 0, 0, 1, 0, 0)
      offCtx.globalCompositeOperation = 'source-over'
      offCtx.fillStyle = '#000'
      offCtx.fillRect(0, 0, cols, rows)
      offCtx.setTransform(1 / CELL_W, 0, 0, 1 / CELL_H, 0, 0)

      const landPaths = land.map(toPath)
      const seaPaths = seas.map(toPath)

      // Faint land, with the inland seas cut back out.
      offCtx.fillStyle = grey(0.17)
      landPaths.forEach((p) => offCtx.fill(p))
      offCtx.fillStyle = '#000'
      seaPaths.forEach((p) => offCtx.fill(p))

      // Scattered small-town lights across the land.
      const rand = mulberry32(42)
      const onLand = (x: number, y: number) =>
        landPaths.some((p) => offCtx.isPointInPath(p, x / CELL_W, y / CELL_H)) &&
        !seaPaths.some((p) => offCtx.isPointInPath(p, x / CELL_W, y / CELL_H))
      offCtx.globalCompositeOperation = 'lighter'
      for (let i = 0; i < 2600; i++) {
        const lon = CENTRE_LON - 95 + rand() * 190
        const lat = -45 + rand() * 130
        const p = project(lon, lat)
        if (p.facing < 0.05 || !onLand(p.x, p.y)) continue
        offCtx.fillStyle = grey((0.12 + rand() * 0.2) * p.facing)
        offCtx.fillRect(p.x, p.y, 3, 3)
      }

      // City clusters: a glow plus a scatter of bright points around each.
      for (const [lon, lat, size] of cities) {
        const p = project(lon, lat)
        if (p.facing < 0.05) continue
        const r = 16 * size
        const glow = offCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r)
        glow.addColorStop(0, grey(0.9 * p.facing))
        glow.addColorStop(1, grey(0, 0))
        offCtx.fillStyle = glow
        offCtx.fillRect(p.x - r, p.y - r, r * 2, r * 2)
        for (let i = 0; i < 14 * size; i++) {
          const q = project(lon + (rand() - 0.5) * 5 * size, lat + (rand() - 0.5) * 4 * size)
          if (!onLand(q.x, q.y)) continue
          offCtx.fillStyle = grey((0.35 + rand() * 0.4) * p.facing)
          offCtx.fillRect(q.x, q.y, 3, 3)
        }
      }

      // Coastlines on top, brighter.
      offCtx.globalCompositeOperation = 'source-over'
      offCtx.strokeStyle = grey(0.6)
      offCtx.lineWidth = 7
      offCtx.lineJoin = 'round'
      ;[...landPaths, ...seaPaths].forEach((p) => offCtx.stroke(p))

      // Keep areas like the heading empty.
      const origin = parent.getBoundingClientRect()
      offCtx.fillStyle = '#000'
      parent.querySelectorAll<HTMLElement>('[data-ascii-clear]').forEach((el) => {
        const r = el.getBoundingClientRect()
        offCtx.fillRect(r.left - origin.left - 16, r.top - origin.top - 16, r.width + 32, r.height + 32)
      })

      ctx.clearRect(0, 0, w, h)
      drawAscii(ctx, offCtx.getImageData(0, 0, cols, rows).data, cols, rows, CELL_W, CELL_H)
    }

    const resizeObserver = new ResizeObserver(render)
    resizeObserver.observe(parent)
    return () => resizeObserver.disconnect()
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
