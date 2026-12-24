import type { ReactNode } from 'react'
import { site } from '@/lib/site'

const facts: ReactNode[] = [
  <>
    I’m a Computer Science and Engineering (Data Science) graduate (2025) from Dwarkadas J. Sanghvi College of
    Engineering, Mumbai.
  </>,
  <>
    Currently working as a <span className="text-primary">Junior Data Scientist at Arya.ai (Aurionpro)</span>, where I
    build and experiment with data-driven and AI-powered solutions.
  </>,
  <>
    I’m passionate about AI and how it intersects with different domains, from finance and healthcare to everyday
    tools, and I love taking models and systems from prototype to production.
  </>,
  <>Actively looking to collaborate on open-source projects.</>,
  <>
    <a
      href={site.resume}
      target="_blank"
      rel="noreferrer"
      className="text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
    >
      Here
    </a>
    ’s my resume.
  </>,
  <>Outside of tech, I enjoy reading books and playing the guitar :)</>,
]

function Portrait() {
  return (
    <figure className="mx-auto w-56 shrink-0 sm:w-64 lg:w-72">
      <div className="relative aspect-square overflow-hidden border border-primary/30 bg-[radial-gradient(ellipse_at_top,#1a1a1a,#0a0a0a_75%)]">
        {site.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={site.photo} alt={site.name} className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">photo soon</span>
          </div>
        )}
      </div>
      <figcaption className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {site.location}
      </figcaption>
    </figure>
  )
}

export function Home() {
  const links = [
    { label: 'LinkedIn', href: site.linkedin },
    { label: 'GitHub', href: site.github },
    { label: 'Mail', href: `mailto:${site.email}` },
    { label: 'LeetCode', href: site.leetcode },
  ].filter((l) => l.href)

  return (
    <section className="m-auto w-full max-w-6xl px-6 py-10 md:px-10">
      <header className="mb-10 text-center md:mb-12">
        <h1 className="font-serif text-5xl leading-tight font-medium tracking-wide text-foreground sm:text-6xl md:text-7xl">
          <span className="text-primary italic">Hi, I’m</span> {site.name}
        </h1>
        <div className="mt-5 flex items-center justify-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-primary/70 sm:w-16" />
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary sm:text-sm">{site.role}</p>
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-primary/70 sm:w-16" />
        </div>
      </header>

      <div className="grid items-center gap-12 md:grid-cols-[auto_1fr] md:gap-16">
        <Portrait />

        <div>
          <ul className="space-y-3.5">
            {facts.map((fact, i) => (
              <li key={i} className="flex gap-4 text-[15px] leading-relaxed text-foreground/85">
                <span aria-hidden="true" className="mt-0.5 text-sm text-primary">
                  ✦
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 pl-8 font-mono text-[11px] uppercase tracking-[0.2em]">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
