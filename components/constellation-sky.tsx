'use client'

import { useEffect, useRef } from 'react'

// Pulse colours (r,g,b): silver, lavender, sky, rose.
const HUES = ['225,225,232', '196,181,253', '125,211,252', '249,168,212']
const STARLIGHT = '255,244,222'
const LINE = '170,170,175'

type Star = {
  x: number
  y: number
  r: number
  hue: string
  edges: number[]
  potential: number
  refractory: number
  glow: number
  phase: number
}
type Edge = { a: number; b: number; len: number; axon: boolean }
type Pulse = { e: number; from: number; t: number; speed: number; hue: string }
type Dust = { x: number; y: number; r: number; phase: number; speed: number }
type Meteor = { x: number; y: number; vx: number; vy: number; life: number }

const rand = (a: number, b: number) => a + Math.random() * (b - a)

/** Scatter constellations around the edges, keeping the centre clear for text. */
function buildSky(w: number, h: number) {
  const stars: Star[] = []
  const edges: Edge[] = []
  const seen = new Set<string>()

  const addEdge = (a: number, b: number, axon: boolean) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`
    if (a === b || seen.has(key)) return
    seen.add(key)
    const len = Math.hypot(stars[a].x - stars[b].x, stars[a].y - stars[b].y)
    edges.push({ a, b, len, axon })
    stars[a].edges.push(edges.length - 1)
    stars[b].edges.push(edges.length - 1)
  }

  const narrow = w < 700
  const cols = narrow ? 2 : 4
  const rows = narrow ? 4 : 3
  const cellW = w / cols
  const cellH = h / rows
  const clusters: { cx: number; cy: number; members: number[] }[] = []
  const inCentre = (x: number, y: number, rx: number, ry: number) => {
    const dx = (x / w - 0.5) / rx
    const dy = (y / h - 0.5) / ry
    return dx * dx + dy * dy < 1
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = (col + 0.5) * cellW + rand(-0.15, 0.15) * cellW
      const cy = (row + 0.5) * cellH + rand(-0.15, 0.15) * cellH
      if (inCentre(cx, cy, 0.3, 0.22)) continue

      const hue = HUES[clusters.length % HUES.length]
      const n = Math.floor(rand(5, 9))
      const rx = cellW * 0.36
      const ry = cellH * 0.36
      const members: number[] = []
      for (let i = 0; i < n; i++) {
        let x = cx
        let y = cy
        // Resample stars that land on the headline area.
        for (let attempt = 0; attempt < 12; attempt++) {
          const angle = rand(0, Math.PI * 2)
          const dist = Math.sqrt(Math.random())
          x = cx + Math.cos(angle) * rx * dist
          y = cy + Math.sin(angle) * ry * dist
          if (!inCentre(x, y, 0.36, 0.3)) break
        }
        if (inCentre(x, y, 0.36, 0.3)) continue
        stars.push({
          x,
          y,
          r: rand(1.1, 2.6),
          hue,
          edges: [],
          potential: 0,
          refractory: 0,
          glow: 0,
          phase: rand(0, Math.PI * 2),
        })
        members.push(stars.length - 1)
      }

      if (members.length < 2) continue

      // Minimum spanning tree gives the classic constellation shape.
      const inTree = [members[0]]
      const rest = members.slice(1)
      while (rest.length) {
        let best = { d: Infinity, from: 0, idx: 0 }
        for (const a of inTree) {
          rest.forEach((b, idx) => {
            const d = Math.hypot(stars[a].x - stars[b].x, stars[a].y - stars[b].y)
            if (d < best.d) best = { d, from: a, idx }
          })
        }
        const [next] = rest.splice(best.idx, 1)
        addEdge(best.from, next, false)
        inTree.push(next)
      }
      if (members.length > 5 && Math.random() < 0.6) {
        addEdge(members[0], members[members.length - 1], false)
      }
      clusters.push({ cx, cy, members })
    }
  }

  // Long faint "axons" join each constellation to its nearest neighbours.
  clusters.forEach((c, i) => {
    const nearest = clusters
      .map((o, j) => ({ j, d: Math.hypot(o.cx - c.cx, o.cy - c.cy) }))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
    for (const { j } of nearest) {
      let best = { d: Infinity, a: 0, b: 0 }
      for (const a of c.members) {
        for (const b of clusters[j].members) {
          const d = Math.hypot(stars[a].x - stars[b].x, stars[a].y - stars[b].y)
          if (d < best.d) best = { d, a, b }
        }
      }
      addEdge(best.a, best.b, true)
    }
  })

  const dustCount = Math.max(120, Math.min(380, Math.floor((w * h) / 5000)))
  const dust: Dust[] = Array.from({ length: dustCount }, () => ({
    x: rand(0, w),
    y: rand(0, h),
    r: rand(0.3, 1.1),
    phase: rand(0, Math.PI * 2),
    speed: rand(0.4, 1.6),
  }))

  return { stars, edges, dust }
}

/**
 * Full-screen night sky: constellations whose stars behave like neurons.
 * Stars fire on their own, when the cursor comes near, and when enough
 * incoming pulses arrive, sending light along the constellation lines.
 */
export function ConstellationSky({ intensity = 1 }: { intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const targetIntensity = useRef(intensity)

  useEffect(() => {
    targetIntensity.current = intensity
  }, [intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let sky = buildSky(1, 1)
    let pulses: Pulse[] = []
    let meteor: Meteor | null = null
    let nextMeteor = performance.now() + rand(4000, 9000)
    let intensity = targetIntensity.current
    const pointer = { x: 0, y: 0, active: false }
    let raf = 0
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sky = buildSky(w, h)
      pulses = []
      if (reduceMotion) draw(performance.now())
    }

    const fire = (i: number, hue?: string) => {
      const s = sky.stars[i]
      if (!s || s.refractory > 0) return
      s.refractory = 1.4
      s.glow = 1
      s.potential = 0
      const color = hue ?? s.hue
      s.hue = color
      for (const e of s.edges) {
        const edge = sky.edges[e]
        if (pulses.length > 320) break
        if (Math.random() < (edge.axon ? 0.45 : 0.9)) {
          pulses.push({ e, from: i, t: 0, speed: edge.axon ? 260 : 140, hue: color })
        }
      }
    }

    const arrive = (j: number, hue: string) => {
      const s = sky.stars[j]
      s.potential += 0.55
      s.glow = Math.max(s.glow, 0.45)
      if (s.potential >= 1) fire(j, hue)
    }

    const update = (dt: number, now: number) => {
      intensity += (targetIntensity.current - intensity) * Math.min(1, dt * 3)

      if (sky.stars.length && Math.random() < dt * 0.9) {
        fire(Math.floor(Math.random() * sky.stars.length))
      }

      sky.stars.forEach((s, i) => {
        s.refractory = Math.max(0, s.refractory - dt)
        s.glow = Math.max(0, s.glow - dt * 1.2)
        s.potential = Math.max(0, s.potential - dt * 0.4)
        if (pointer.active && s.refractory === 0 && Math.random() < dt * 4) {
          if (Math.hypot(s.x - pointer.x, s.y - pointer.y) < 110) fire(i)
        }
      })

      pulses = pulses.filter((p) => {
        const edge = sky.edges[p.e]
        p.t += (p.speed * dt) / edge.len
        if (p.t < 1) return true
        arrive(edge.a === p.from ? edge.b : edge.a, p.hue)
        return false
      })

      if (!meteor && now > nextMeteor) {
        const angle = rand(0.35, 0.6)
        const speed = rand(700, 1000)
        meteor = {
          x: rand(w * 0.1, w * 0.7),
          y: rand(-20, h * 0.25),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
        }
        nextMeteor = now + rand(7000, 15000)
      }
      if (meteor) {
        meteor.x += meteor.vx * dt
        meteor.y += meteor.vy * dt
        meteor.life -= dt * 1.1
        if (meteor.life <= 0) meteor = null
      }
    }

    const draw = (now: number) => {
      const I = reduceMotion ? targetIntensity.current : intensity
      const time = now / 1000
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'source-over'

      for (const d of sky.dust) {
        const tw = reduceMotion ? 0.5 : 0.5 + 0.5 * Math.sin(time * d.speed + d.phase)
        ctx.fillStyle = `rgba(${STARLIGHT},${(0.18 + 0.4 * tw) * I})`
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.lineWidth = 1
      ctx.setLineDash([2, 7])
      ctx.strokeStyle = `rgba(${LINE},${0.09 * I})`
      ctx.beginPath()
      for (const e of sky.edges) {
        if (!e.axon) continue
        ctx.moveTo(sky.stars[e.a].x, sky.stars[e.a].y)
        ctx.lineTo(sky.stars[e.b].x, sky.stars[e.b].y)
      }
      ctx.stroke()
      ctx.setLineDash([])

      for (const e of sky.edges) {
        if (e.axon) continue
        const a = sky.stars[e.a]
        const b = sky.stars[e.b]
        const lit = Math.max(a.glow, b.glow)
        ctx.strokeStyle = `rgba(${LINE},${(0.2 + 0.3 * lit) * I})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      ctx.globalCompositeOperation = 'lighter'

      for (const p of pulses) {
        const e = sky.edges[p.e]
        const from = sky.stars[p.from]
        const to = sky.stars[e.a === p.from ? e.b : e.a]
        const hx = from.x + (to.x - from.x) * p.t
        const hy = from.y + (to.y - from.y) * p.t
        const tailT = Math.max(0, p.t - 30 / e.len)
        const tx = from.x + (to.x - from.x) * tailT
        const ty = from.y + (to.y - from.y) * tailT

        const trail = ctx.createLinearGradient(tx, ty, hx, hy)
        trail.addColorStop(0, `rgba(${p.hue},0)`)
        trail.addColorStop(1, `rgba(${p.hue},${0.9 * I})`)
        ctx.strokeStyle = trail
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(hx, hy)
        ctx.stroke()

        const head = ctx.createRadialGradient(hx, hy, 0, hx, hy, 7)
        head.addColorStop(0, `rgba(${p.hue},${0.85 * I})`)
        head.addColorStop(1, `rgba(${p.hue},0)`)
        ctx.fillStyle = head
        ctx.beginPath()
        ctx.arc(hx, hy, 7, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const s of sky.stars) {
        const tw = reduceMotion ? 1 : 0.75 + 0.25 * Math.sin(time * 1.4 + s.phase)
        if (s.glow > 0.02) {
          const radius = s.r * 11 * s.glow + 4
          const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius)
          halo.addColorStop(0, `rgba(${s.hue},${0.55 * s.glow * I})`)
          halo.addColorStop(1, `rgba(${s.hue},0)`)
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(s.x, s.y, radius, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(${STARLIGHT},${(0.55 + 0.45 * tw) * I})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r * (1 + s.glow * 0.5), 0, Math.PI * 2)
        ctx.fill()

        // Four-point sparkle on the brighter stars, like line-art engravings.
        if (s.r > 2.1) {
          const len = s.r * (3.5 + 2 * s.glow)
          ctx.strokeStyle = `rgba(${STARLIGHT},${0.35 * tw * I})`
          ctx.lineWidth = 0.8
          ctx.beginPath()
          ctx.moveTo(s.x - len, s.y)
          ctx.lineTo(s.x + len, s.y)
          ctx.moveTo(s.x, s.y - len)
          ctx.lineTo(s.x, s.y + len)
          ctx.stroke()
        }
      }

      if (meteor) {
        const tail = 140
        const speed = Math.hypot(meteor.vx, meteor.vy)
        const tx = meteor.x - (meteor.vx / speed) * tail
        const ty = meteor.y - (meteor.vy / speed) * tail
        const streak = ctx.createLinearGradient(tx, ty, meteor.x, meteor.y)
        streak.addColorStop(0, `rgba(${STARLIGHT},0)`)
        streak.addColorStop(1, `rgba(${STARLIGHT},${0.8 * meteor.life * I})`)
        ctx.strokeStyle = streak
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(meteor.x, meteor.y)
        ctx.stroke()
      }
    }

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      update(dt, now)
      draw(now)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }
    const onDown = (e: PointerEvent) => {
      sky.stars.forEach((s, i) => {
        if (Math.hypot(s.x - e.clientX, s.y - e.clientY) < 170) fire(i)
      })
    }
    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduceMotion) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduceMotion) {
      window.addEventListener('pointermove', onMove)
      document.documentElement.addEventListener('pointerleave', onLeave)
      window.addEventListener('pointerdown', onDown)
      document.addEventListener('visibilitychange', onVisibility)
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
