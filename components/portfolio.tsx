'use client'

import { useEffect, useState } from 'react'
import { sections, type SectionId } from '@/lib/site'
import { AsciiAstronauts } from '@/components/ascii-astronauts'
import { AsciiEarth } from '@/components/ascii-earth'
import { AsciiOrbits } from '@/components/ascii-orbits'
import { AsciiSolarSystem } from '@/components/ascii-solar-system'
import { AsciiStars } from '@/components/ascii-stars'
import { MoonSurface } from '@/components/moon-surface'
import { SectionNav } from '@/components/nav-bars'
import { Home } from '@/components/sections/home'
import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Stack } from '@/components/sections/stack'
import { Achievements } from '@/components/sections/achievements'

/** One long page; the sticky nav highlights whichever section is in view. */
export function Portfolio({
  photos,
  achievementImages,
  resume,
}: {
  photos: string[]
  achievementImages: string[]
  resume: string | null
}) {
  const [active, setActive] = useState<SectionId>('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
        }
      },
      // A section counts as active once it crosses the upper-middle of the screen.
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-dvh">
      <SectionNav active={active} />

      <main>
        <div id="home" className="relative flex min-h-[calc(100dvh-3.5rem)] scroll-mt-14 overflow-hidden">
          <AsciiSolarSystem className="pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative z-10 flex w-full">
            <Home photos={photos} resume={resume} />
          </div>
        </div>
        <div id="experience" className="relative scroll-mt-14 py-12">
          <MoonSurface side="left" />
          <MoonSurface side="right" />
          <Experience />
        </div>
        <div id="stack" className="relative scroll-mt-14 overflow-hidden py-12">
          <AsciiOrbits className="pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]" />
          <Stack />
        </div>
        <div id="projects" className="relative scroll-mt-14 overflow-hidden py-12">
          <AsciiEarth className="pointer-events-none absolute inset-0 opacity-75 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]" />
          <Projects />
        </div>
        <div id="achievements" className="relative scroll-mt-14 overflow-hidden py-12">
          <AsciiStars className="pointer-events-none absolute inset-0" />
          <Achievements images={achievementImages} />
          <AsciiAstronauts />
        </div>
        <div id="contact" className="relative scroll-mt-14 py-12">
          <AsciiStars className="pointer-events-none absolute inset-0" />
          <Contact />
        </div>
      </main>
    </div>
  )
}
