import { experiences } from '@/lib/experience'
import { cn } from '@/lib/utils'

export function Experience() {
  return (
    <section className="m-auto w-full max-w-5xl px-6 py-8 md:px-10">
      <h2 className="mb-10 font-serif text-4xl font-medium text-foreground md:text-5xl">Experience</h2>

      <ol className="relative">
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-[6px] w-px bg-border" />

        {experiences.map((exp, i) => (
          <li key={`${exp.company}-${i}`} className="relative pb-12 pl-10 last:pb-0 md:pl-12">
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-1.5 left-0 size-3.5 rounded-full border',
                exp.current ? 'border-foreground bg-foreground' : 'border-muted-foreground/70 bg-background',
              )}
            />

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {[exp.period, exp.location].filter(Boolean).join(' · ')}
              {exp.current && <span className="ml-3 text-primary">● now</span>}
            </p>
            <h3 className="mt-1.5 mb-4 font-serif text-2xl text-foreground md:text-3xl">
              {exp.role} <span className="text-muted-foreground italic">at</span> {exp.company}
            </h3>

            {exp.highlights.length === 0 ? (
              <p className="border border-dashed border-border px-5 py-4 font-serif text-lg text-muted-foreground italic">
                Details coming soon.
              </p>
            ) : (
              <ul className="grid gap-3 md:grid-cols-2">
                {exp.highlights.map((h) => (
                  <li key={h.title} className="border border-border bg-card/40 px-5 py-4 backdrop-blur-sm">
                    <div className="mb-2 flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                      <h4 className="font-medium text-foreground">{h.title}</h4>
                      {h.stat && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] whitespace-nowrap text-primary">
                          {h.stat}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] leading-relaxed text-foreground/75">{h.description}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {h.tags.map((t) => (
                        <li
                          key={t}
                          className="border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
