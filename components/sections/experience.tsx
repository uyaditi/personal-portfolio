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

            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {[exp.period, exp.location].filter(Boolean).join(' · ')}
              {exp.current && <span className="ml-3 text-primary">● now</span>}
            </p>
            <h3 className="mt-1.5 mb-4 text-2xl font-semibold text-foreground">
              {exp.role} <span className="font-normal text-muted-foreground">at</span> {exp.company}
            </h3>

            {exp.highlights.length === 0 ? (
              <p className="text-muted-foreground">Details coming soon.</p>
            ) : (
              <ul className="space-y-3">
                {exp.highlights.map((h) => (
                  <li key={h.title} className="flex gap-3 text-[15px] leading-relaxed text-foreground/80">
                    <span aria-hidden="true" className="text-muted-foreground">
                      –
                    </span>
                    <span>
                      <span className="font-medium text-foreground">{h.title}.</span> {h.description}
                    </span>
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
