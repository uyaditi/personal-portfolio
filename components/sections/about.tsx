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
    <figure className="relative mx-auto w-52 shrink-0 sm:w-60">
      {/* Orbit ring with a small planet travelling around the portrait. */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[17rem] rounded-full border border-dashed border-primary/20 sm:size-[20rem]"
        style={{ animation: 'orbit 40s linear infinite', transform: 'translate(-50%, -50%)' }}
      >
        <span className="absolute top-1/2 -right-1.5 size-3 rounded-full bg-lavender shadow-[0_0_14px_3px_rgb(196_181_253/0.6)]" />
        <span className="absolute -top-1 left-1/2 size-1.5 rounded-full bg-sky shadow-[0_0_10px_2px_rgb(125_211_252/0.6)]" />
      </div>

      {/* Arched frame, like the gold line-art panels of a star chart. */}
      <div className="relative rounded-t-full border border-primary/60 p-2">
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-primary/25 bg-[radial-gradient(ellipse_at_top,#1d2356,#0a0e27_70%)]">
          {site.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={site.photo} alt={site.name} className="size-full object-cover" />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3 text-primary/70">
              <span className="text-4xl">✦</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                photo soon
              </span>
            </div>
          )}
        </div>
        <span aria-hidden="true" className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-primary [text-shadow:0_0_12px_rgb(217_181_107/0.7)]">
          ✦
        </span>
      </div>

      <figcaption className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {site.location}
      </figcaption>
    </figure>
  )
}

export function About() {
  return (
    <section className="m-auto grid w-full max-w-5xl items-center gap-14 px-6 py-12 md:grid-cols-[auto_1fr] md:gap-20 md:px-10">
      <Portrait />

      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-primary/80">02 — about</p>
        <h2 className="mb-8 font-serif text-5xl font-medium text-foreground md:text-6xl">
          About <span className="text-primary italic">me</span>
        </h2>

        <ul className="space-y-4">
          {facts.map((fact, i) => (
            <li key={i} className="flex gap-4 text-[15px] leading-relaxed text-foreground/85">
              <span aria-hidden="true" className="mt-0.5 text-sm text-primary">
                ✦
              </span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
