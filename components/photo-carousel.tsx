'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const INTERVAL_MS = 3000
const PLACEHOLDER_COUNT = 3

/** Square slideshow: advances every 3 seconds, with arrows, swipe and dots. */
export function PhotoCarousel({ photos, alt }: { photos: string[]; alt: string }) {
  const slides: (string | null)[] = photos.length ? photos : Array(PLACEHOLDER_COUNT).fill(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(0)

  const go = useCallback((step: number) => setIndex((i) => (i + step + slides.length) % slides.length), [slides.length])

  // Restarts whenever the slide changes, so a manual move gets a full 3 seconds too.
  useEffect(() => {
    if (paused || slides.length < 2) return
    const timer = setTimeout(() => go(1), INTERVAL_MS)
    return () => clearTimeout(timer)
  }, [index, paused, go, slides.length])

  return (
    <div
      className="group relative aspect-square overflow-hidden border border-primary/30"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchStartX.current
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
      }}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((src, i) => (
          <div
            key={src ?? i}
            className="h-full w-full shrink-0"
            aria-hidden={i !== index}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={`${alt}, photo ${i + 1}`} className="size-full object-cover" draggable={false} />
            ) : (
              <div className="flex size-full items-center justify-center">
                <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">photo {i + 1} soon</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute top-1/2 left-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-foreground/80 backdrop-blur-sm transition-colors hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-foreground/80 backdrop-blur-sm transition-colors hover:text-foreground"
          >
            <ChevronRight className="size-4" />
          </button>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  i === index ? 'w-4 bg-foreground/90' : 'w-1.5 bg-foreground/40 hover:bg-foreground/70',
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
