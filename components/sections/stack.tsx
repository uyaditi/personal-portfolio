import { stack } from '@/lib/stack'

const pad = Math.max(...stack.map((s) => s.category.length)) + 2

/** The tech stack as a static `tree`-style listing inside a plain box. */
export function Stack() {
  return (
    <section className="m-auto w-full max-w-4xl px-6 py-8 md:px-10">
      <h2 className="mb-10 font-serif text-4xl font-medium text-foreground md:text-5xl">Tech stack</h2>

      <div className="rounded-xl border border-border bg-card/60 px-5 py-6 font-mono text-[13px] leading-loose sm:px-8 sm:text-sm">
        <p className="text-muted-foreground">~/stack</p>
        <ul>
          {stack.map((s, i) => (
            <li key={s.category} className="flex">
              <span aria-hidden="true" className="shrink-0 whitespace-pre text-muted-foreground/60">
                {i === stack.length - 1 ? '└── ' : '├── '}
              </span>
              <span className="shrink-0 whitespace-pre text-foreground">{`${s.category}/`.padEnd(pad)}</span>
              <span className="text-muted-foreground">{s.tools.join(' · ')}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
