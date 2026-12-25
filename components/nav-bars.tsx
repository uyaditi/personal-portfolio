'use client'

import { sections, type SectionId } from '@/lib/site'
import { cn } from '@/lib/utils'

/** Sticky, centred section links that scroll to each section. */
export function SectionNav({ active }: { active: SectionId }) {
  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-20 flex h-14 items-center justify-center border-b border-white/10 bg-neutral-800/90 px-4 backdrop-blur-md"
    >
      <ul className="flex max-w-full items-center gap-1 overflow-x-auto px-6 [scrollbar-width:none] sm:gap-3">
        {sections.map((s) => {
          const isActive = s.id === active
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative block origin-center px-2 py-2 text-[11px] uppercase tracking-[0.14em] transition-[color,transform] duration-300 ease-out hover:z-10 hover:scale-[1.125] hover:text-white sm:px-3 sm:tracking-[0.22em]',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {s.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-px left-1/2 h-px -translate-x-1/2 bg-primary transition-all duration-500',
                    isActive ? 'w-6 opacity-100' : 'w-0 opacity-0',
                  )}
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
