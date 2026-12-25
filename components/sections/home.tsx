import type { ReactNode } from 'react'
import { FileText, Mail, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { PhotoCarousel } from '@/components/photo-carousel'
import { site } from '@/lib/site'

const facts: ReactNode[] = [
  <>
    Currently working as a <span className="text-primary">Junior Data Scientist at Arya.ai (Aurionpro)</span>, where I
    build and experiment with data-driven and AI-powered solutions.
  </>,
  <>
    I’m a Computer Science and Engineering (Data Science) graduate (2025) from Dwarkadas J. Sanghvi College of
    Engineering, Mumbai.
  </>,
  <>
    I’m passionate about AI and how it intersects with different domains, from finance and healthcare to everyday
    tools, and I love taking models and systems from prototype to production.
  </>,
  <>Actively looking to collaborate on open-source projects.</>,
]

function Portrait({ photos }: { photos: string[] }) {
  return (
    <div className="mx-auto w-56 shrink-0 sm:w-64 lg:w-72">
      <PhotoCarousel photos={photos} alt={site.name} />
    </div>
  )
}

export function Home({ photos, resume }: { photos: string[]; resume: string | null }) {
  const links: { label: string; href: string; icon?: ReactNode }[] = [
    { label: 'LinkedIn', href: site.linkedin, icon: <LinkedinIcon className="size-4" /> },
    { label: 'GitHub', href: site.github, icon: <GithubIcon className="size-4" /> },
    { label: 'Mail', href: `mailto:${site.email}`, icon: <Mail className="size-4" /> },
    { label: 'LeetCode', href: site.leetcode },
  ].filter((l) => l.href)

  return (
    <section className="m-auto w-full max-w-6xl px-6 py-10 md:px-10">
      <header className="mb-10 text-center md:mb-12">
        <h1 className="font-serif text-5xl leading-tight font-medium tracking-wide text-foreground sm:text-6xl md:text-7xl">
          <span className="font-accent text-primary italic">Hi, I’m</span> {site.name}
        </h1>
        <div className="mt-5 flex items-center justify-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-primary/70 sm:w-16" />
          <p className="text-xs uppercase tracking-[0.28em] text-primary sm:text-sm">{site.role}</p>
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-primary/70 sm:w-16" />
        </div>
      </header>

      <div className="grid items-center gap-12 md:grid-cols-[auto_1fr] md:gap-16">
        <Portrait photos={photos} />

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

          <ul className="mt-8 flex flex-wrap items-center gap-3 pl-8">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="relative flex items-center gap-2 rounded-md border border-foreground/25 bg-card/80 px-4 py-2 text-sm font-medium text-foreground backdrop-blur-sm transition-all duration-300 ease-out hover:z-10 hover:scale-[1.125] hover:border-white hover:bg-secondary hover:text-white"
                >
                  {l.icon && <span aria-hidden="true">{l.icon}</span>}
                  {l.label}
                  <span aria-hidden="true" className="text-muted-foreground">
                    ↗
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2 px-2 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" />
              {site.location}
            </li>
          </ul>

          {resume && (
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="relative mt-4 ml-8 inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all duration-300 ease-out hover:z-10 hover:scale-[1.125] hover:bg-white"
            >
              <FileText className="size-4" aria-hidden="true" />
              View resume
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
