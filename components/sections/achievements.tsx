'use client'

import { useState } from 'react'
import { achievements } from '@/lib/achievements'
import { cn } from '@/lib/utils'

/** Fills the card, except very wide images (banners, stat strips), which fit whole instead of being cropped. */
function AchievementImage({ src, alt }: { src: string; alt: string }) {
  const [wide, setWide] = useState(false)
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={(e) => setWide(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight > 2.2)}
      className={cn('size-full', wide ? 'object-contain p-3' : 'object-cover')}
    />
  )
}

export function Achievements({ images }: { images: string[] }) {
  // One card per caption; any extra images beyond the captions get a card too.
  const count = Math.max(achievements.length, images.length)

  return (
    <section className="relative m-auto w-full max-w-6xl px-6 py-8 md:px-10">
      <h2 data-ascii-clear className="mb-10 w-fit font-serif text-4xl font-medium text-foreground md:text-5xl">Achievements</h2>

      <ul data-ascii-clear className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }, (_, i) => {
          const src = images[i]
          const text = achievements[i] ?? ''
          return (
            <li key={i} className="overflow-hidden rounded-xl border border-border bg-card/60">
              <div className="aspect-[16/10] border-b border-border bg-secondary/40">
                {src ? (
                  <AchievementImage src={src} alt={text} />
                ) : (
                  <div className="flex size-full items-center justify-center text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    image {i + 1}
                  </div>
                )}
              </div>
              <p className="px-5 py-4 text-[15px] text-foreground/85">{text}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
