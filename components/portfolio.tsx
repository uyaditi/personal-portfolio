'use client'

import { useCallback, useEffect, useState } from 'react'
import { isSectionId, sections, type SectionId } from '@/lib/site'
import { SectionNav } from '@/components/nav-bars'
import { Home } from '@/components/sections/home'
import { ComingSoon } from '@/components/sections/coming-soon'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'

/** One screen at a time: the navbars switch sections instead of scrolling. */
export function Portfolio() {
  const [active, setActive] = useState<SectionId>('home')

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1)
      setActive(isSectionId(hash) ? hash : 'home')
    }
    syncFromHash()
    window.addEventListener('popstate', syncFromHash)
    window.addEventListener('hashchange', syncFromHash)
    return () => {
      window.removeEventListener('popstate', syncFromHash)
      window.removeEventListener('hashchange', syncFromHash)
    }
  }, [])

  const go = useCallback((id: SectionId) => {
    setActive(id)
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, [contenteditable="true"]')) return
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (!step) return
      const index = sections.findIndex((s) => s.id === active)
      go(sections[(index + step + sections.length) % sections.length].id)
    }
    // Horizontal swipe on touch screens.
    let startX = 0
    let startY = 0
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
    }
    const onTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX
      const dy = e.changedTouches[0].clientY - startY
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return
      const index = sections.findIndex((s) => s.id === active)
      const step = dx < 0 ? 1 : -1
      go(sections[(index + step + sections.length) % sections.length].id)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [active, go])

  const index = sections.findIndex((s) => s.id === active)

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden">
      <SectionNav active={active} go={go} position="top" />

      <main className="no-scrollbar relative z-10 min-h-0 flex-1 overflow-y-auto">
        <div key={active} className="flex min-h-full animate-in duration-700 fade-in slide-in-from-bottom-4">
          {active === 'home' && <Home />}
          {active === 'experience' && <Experience />}
          {active === 'projects' && <Projects />}
          {active === 'contact' && (
            <ComingSoon index={index + 1} title={sections[index].label} />
          )}
        </div>
      </main>

      <SectionNav active={active} go={go} position="bottom" />
    </div>
  )
}
