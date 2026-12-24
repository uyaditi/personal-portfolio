export function ComingSoon({ index, title }: { index: number; title: string }) {
  return (
    <section className="m-auto flex flex-col items-center px-6 py-12 text-center">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-primary/80">
        {String(index).padStart(2, '0')} — {title.toLowerCase()}
      </p>
      <h2 className="mb-5 font-serif text-5xl font-medium text-foreground md:text-6xl">{title}</h2>
      <p className="font-serif text-xl text-muted-foreground italic">This constellation is still being charted.</p>
    </section>
  )
}
