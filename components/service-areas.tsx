'use client'

import { MapPin } from 'lucide-react'
import { Reveal, RevealWords } from '@/components/reveal'
import { HeadingAccent } from '@/components/heading-accent'

const AREAS = [
  'Phoenix',
  'Mesa',
  'Gilbert',
  'Chandler',
  'Scottsdale',
  'Tempe',
  'Glendale',
  'Peoria',
]

export function ServiceAreas() {
  return (
    <section id="areas" className="bg-secondary/40 px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="mb-3 text-lg font-semibold uppercase tracking-[0.25em] text-primary">
              Service areas
            </p>
          </Reveal>
          <h2 className="font-display font-extrabold leading-[0.95] tracking-tight text-balance">
            <RevealWords text="Proudly serving" wordClassName="text-4xl" />{' '}
            <span className="text-primary">
              <RevealWords text="the Phoenix Valley." delay={0.12} wordClassName="text-4xl" />
            </span>
          </h2>
          <HeadingAccent />
        </div>

        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {AREAS.map((area, i) => (
            <Reveal key={area} delay={i * 0.04} y={16}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-lg font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                {area}, AZ
              </span>
            </Reveal>
          ))}
          <Reveal delay={AREAS.length * 0.04} y={16}>
            <span className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-xl font-semibold text-primary-foreground">
              + surrounding areas
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
