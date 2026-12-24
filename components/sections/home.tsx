import { site, type SectionId } from '@/lib/site'

export function Home({ go }: { go: (id: SectionId) => void }) {
  return (
    <section className="relative m-auto flex max-w-3xl flex-col items-center px-6 py-12 text-center">
      {/* Soft dark halo keeps the text readable over the sky. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(6_9_24/0.85),transparent)] blur-2xl"
      />

      <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-primary/80">
        ✦ hello, world ✦
      </p>

      <h1 className="font-serif text-6xl leading-none font-medium tracking-wide text-foreground sm:text-7xl md:text-8xl">
        {site.name}
      </h1>

      <div className="my-7 flex items-center gap-4">
        <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-primary/70 sm:w-16" />
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary sm:text-sm">{site.role}</p>
        <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-primary/70 sm:w-16" />
      </div>

      <p className="max-w-xl font-serif text-xl leading-relaxed text-foreground/80 italic sm:text-2xl">
        I map data into constellations, and build the systems that carry ideas from prototype to production.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => go('about')}
          className="rounded-full border border-primary/60 bg-primary/10 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary transition-all hover:bg-primary hover:text-primary-foreground"
        >
          About me →
        </button>
        <button
          onClick={() => go('projects')}
          className="rounded-full border border-border px-6 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-all hover:border-primary/50 hover:text-foreground"
        >
          See projects
        </button>
      </div>

      <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/70">
        move near the stars, or click, to make them fire
      </p>
    </section>
  )
}
