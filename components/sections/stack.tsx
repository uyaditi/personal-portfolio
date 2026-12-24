import { stack } from '@/lib/stack'

const pad = Math.max(...stack.map((s) => s.category.length)) + 2

/** The tech stack as a static `tree`-style listing inside a plain box. */
export function Stack() {
  return (
    <section className="relative m-auto w-full max-w-6xl px-6 py-8 md:px-10">
      {/* data-ascii-clear: the orbit animation keeps these areas empty. */}
      <h2 data-ascii-clear className="mb-10 w-fit font-serif text-4xl font-medium text-foreground md:text-5xl">
        Tech stack
      </h2>

      <div
        data-ascii-clear
        className="rounded-xl border border-border bg-card/80 px-5 py-7 font-mono text-sm leading-loose backdrop-blur-sm sm:px-9 md:text-base lg:text-lg"
      >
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
