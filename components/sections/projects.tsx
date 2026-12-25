import { projects } from '@/lib/projects'

export function Projects() {
  return (
    <section className="relative m-auto w-full max-w-6xl px-6 py-8 md:px-10">
      <h2 data-ascii-clear className="mb-10 w-fit font-serif text-4xl font-medium text-foreground md:text-5xl">Projects</h2>

      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.name} className="flex flex-col rounded-xl border border-border bg-card/90 p-7 shadow-xl shadow-black/60 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold text-foreground">{p.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground/75">{p.description}</p>

            {p.skills.length > 0 && (
              <p className="mt-6 text-[13px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground/85">Technical Skills: </span>
                {p.skills.join(', ')}
              </p>
            )}

            <ul className="mt-4 flex flex-wrap gap-2 empty:hidden">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full bg-secondary px-3 py-1 text-xs text-foreground/85">
                  {t}
                </li>
              ))}
            </ul>

            {p.link && (
              <a
                href={p.link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                <span aria-hidden="true">↗</span>
                {p.link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
