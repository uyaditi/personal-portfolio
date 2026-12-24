'use client'

import { sections, type SectionId } from '@/lib/site'
import { cn } from '@/lib/utils'

type NavProps = {
  active: SectionId
  go: (id: SectionId) => void
  position: 'top' | 'bottom'
}

/** Centred section links; the same bar is used at the top and bottom of the screen. */
export function SectionNav({ active, go, position }: NavProps) {
  return (
    <nav
      aria-label={position === 'top' ? 'Sections' : 'Sections (bottom)'}
      className={cn(
        'relative z-20 flex h-14 shrink-0 items-center justify-center bg-background/50 px-4 backdrop-blur-sm',
        position === 'top' ? 'border-b border-border' : 'border-t border-border',
      )}
    >
      <ul className="flex items-center gap-1 sm:gap-3">
        {sections.map((s) => {
          const isActive = s.id === active
          return (
            <li key={s.id}>
              <button
                onClick={() => go(s.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative px-2 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors sm:px-3 sm:tracking-[0.22em]',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {s.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-1/2 h-px -translate-x-1/2 bg-primary transition-all duration-500',
                    position === 'top' ? '-bottom-px' : '-top-px',
                    isActive ? 'w-6 opacity-100' : 'w-0 opacity-0',
                  )}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
