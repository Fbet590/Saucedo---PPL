'use client'

import { Star } from 'lucide-react'
import { Reveal, RevealWords } from '@/components/reveal'

const REVIEWS = [
  {
    quote:
      'Great team! David came out right away to give me a quote, gave me good recommendations and finished my yard faster than I expected. Super clean. Left no mess and was communicating with me and answered every question throughout the entire process.',
    name: 'Luis Martinez',
    source: 'Google Review',
  },
  {
    quote:
      'David and his crew did an amazing job. They were very accommodating and met all our requests. I would high recommend Saucedo Landscape!!',
    name: 'Rachel Carignan',
    source: 'Google Review',
  },
  {
    quote:
      'Saucedos did an amazing job. You took a jungle and made it beautiful. I\'m truly satisfied.. my dogs are so happy to have a yard and no more sharp rocks. If you\'re looking for a great landscaping company in the West Valley, then these are your guys. David Saucedo is great to work with he keeps you informed on every step of the job.',
    name: 'Kay F.',
    source: 'Google Review',
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="bg-secondary/40 px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-medium">
              <span className="flex items-center gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="text-foreground/70 text-xl">5.0 on Google Reviews</span>
            </div>
          </Reveal>
          <h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
            <RevealWords text="What our" />{' '}
            <span className="text-primary">
              <RevealWords text="clients say." delay={0.12} />
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-7">
                <div className="flex items-center gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-pretty text-lg font-medium leading-relaxed text-foreground/80">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="font-display font-bold text-xl text-foreground">
                    {r.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{r.source}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
