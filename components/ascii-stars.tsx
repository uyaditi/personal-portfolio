'use client'

import { useEffect, useRef } from 'react'

const CHARS = ['.', '.', "'", '+', '*']
const FONT = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
// Roughly one star per this many square pixels of empty space.
const AREA_PER_STAR = 30000

type Rect = { x: number; y: number; w: number; h: number }

/**
 * A few still ASCII stars scattered over the parent, kept out of every element
 * marked `data-ascii-clear` so they never sit behind content.
 */
export function AsciiStars({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !parent || !ctx) return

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
      ctx.clearRect(0, 0, w, h)
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'

      const origin = parent.getBoundingClientRect()
      const pad = 24
      const clear: Rect[] = [...parent.querySelectorAll<HTMLElement>('[data-ascii-clear]')].map((el) => {
        const r = el.getBoundingClientRect()
        return { x: r.left - origin.left - pad, y: r.top - origin.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 }
      })
      const blocked = (x: number, y: number) => clear.some((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h)

      const count = Math.round((w * h) / AREA_PER_STAR)
      for (let placed = 0, tries = 0; placed < count && tries < count * 20; tries++) {
        const x = Math.random() * w
        const y = Math.random() * h
        if (blocked(x, y)) continue
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        ctx.font = `${char === '.' || char === "'" ? 14 : 11}px ${FONT}`
        ctx.fillStyle = `rgba(205,205,210,${0.25 + Math.random() * 0.45})`
        ctx.fillText(char, x, y)
        placed++
      }
    }

    const resizeObserver = new ResizeObserver(render)
    resizeObserver.observe(parent)
    return () => resizeObserver.disconnect()
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
