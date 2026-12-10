'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Reveal, RevealWords } from '@/components/reveal'

// Placeholder slots: replace each with a real Google review (quote, reviewer name).
const REVIEWS = Array.from({ length: 10 }, (_, i) => ({
  quote: `Placeholder review ${i + 1} of 10. Replace this with a real Google review from a Phoenix-area customer.`,
  name: 'Google Reviewer',
  source: 'Google Review',
}))

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null)

  function scrollByCard(direction: 1 | -1) {
    const el = track.current
    if (!el) return
    const card = el.querySelector('figure')
    const step = (card?.getBoundingClientRect().width ?? 320) + 24
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section id="reviews" className="bg-secondary/40 px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-medium">
                <span className="flex items-center gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </span>
                <span className="text-lg text-foreground/70 sm:text-xl">4.8 on Google Reviews</span>
              </div>
            </Reveal>
            <h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
              <RevealWords text="What our" />{' '}
              <span className="text-primary">
                <RevealWords text="clients say." delay={0.12} />
              </span>
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reviews"
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next reviews"
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={track}
          tabIndex={0}
          role="region"
          aria-label="Google reviews"
          className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-[1.75rem] border border-border bg-card p-7 sm:w-[45%] lg:w-[calc((100%-3rem)/3)]"
            >
              <div className="flex items-center gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-pretty text-lg font-medium leading-relaxed text-foreground/80">
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-5">
                <p className="font-display text-xl font-bold text-foreground">{r.name}</p>
                <p className="text-sm text-muted-foreground">{r.source}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
