'use client'

import { sections, site, type SectionId } from '@/lib/site'
import { cn } from '@/lib/utils'

type NavProps = {
  active: SectionId
  go: (id: SectionId) => void
}

export function TopNav({ active, go }: NavProps) {
  return (
    <header className="relative z-20 flex h-16 shrink-0 items-center justify-between border-b border-border bg-background/40 px-4 backdrop-blur-sm sm:px-8">
      <button
        onClick={() => go('home')}
        className="font-serif text-2xl italic tracking-wide text-foreground transition-opacity hover:opacity-80"
      >
        <span className="mr-1.5 not-italic text-primary">✦</span>
        aditi
      </button>

      <nav aria-label="Sections" className="hidden sm:block">
        <ul className="flex items-center gap-1 md:gap-2">
          {sections.map((s, i) => {
            const isActive = s.id === active
            return (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors md:px-3',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span className="mr-1.5 hidden text-primary/50 lg:inline">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -bottom-px left-1/2 h-px -translate-x-1/2 bg-primary transition-all duration-500',
                      isActive ? 'w-6 opacity-100' : 'w-0 opacity-0',
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

export function BottomBar({ active, go }: NavProps) {
  const index = sections.findIndex((s) => s.id === active)
  const prev = sections[(index - 1 + sections.length) % sections.length]
  const next = sections[(index + 1) % sections.length]
  const links = [
    { label: 'LinkedIn', href: site.linkedin },
    { label: 'GitHub', href: site.github },
    { label: 'Mail', href: `mailto:${site.email}` },
    { label: 'LeetCode', href: site.leetcode },
  ].filter((l) => l.href)

  return (
    <footer className="relative z-20 flex h-14 shrink-0 items-center justify-between gap-4 border-t border-border bg-background/40 px-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm sm:px-8">
      <ul className="hidden items-center gap-5 md:flex">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              className="transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="mx-auto flex items-center gap-3 md:mx-0">
        <button
          onClick={() => go(prev.id)}
          aria-label={`Previous: ${prev.label}`}
          className="px-2 py-1 text-base transition-colors hover:text-primary"
        >
          ←
        </button>
        <span className="min-w-36 text-center">
          <span className="text-primary">{String(index + 1).padStart(2, '0')}</span>
          <span className="mx-1.5 text-muted-foreground/50">/</span>
          {String(sections.length).padStart(2, '0')}
          <span className="mx-2 text-primary/50">·</span>
          <span className="text-foreground">{sections[index].label}</span>
        </span>
        <button
          onClick={() => go(next.id)}
          aria-label={`Next: ${next.label}`}
          className="px-2 py-1 text-base transition-colors hover:text-primary"
        >
          →
        </button>
      </div>

      <p className="hidden text-muted-foreground/70 lg:block">use ← → keys to travel</p>
    </footer>
  )
}
