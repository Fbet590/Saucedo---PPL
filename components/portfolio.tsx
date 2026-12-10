'use client'

import Image from 'next/image'
import { Reveal, RevealWords } from '@/components/reveal'
import { HeadingAccent } from '@/components/heading-accent'

function scrollToForm(e: React.MouseEvent) {
  e.preventDefault()
  document.getElementById('pkg-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Placeholder gallery: swap `src` for real Arizona job photos and update the titles.
const PROJECTS = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2018%2C%202026%20at%2009_46_52%20AM-LHvcCbrT38w5LPflib3Gb4C1wst46v.png',
    title: 'Turf, Pavers & Pool Patio',
    location: 'Phoenix, AZ',
    span: 'md:col-span-2',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2018%2C%202026%20at%2001_26_30%20PM-b1UPJtPTwEsQLiGSlKSvBj95etWJx2.png',
    title: 'Fire Pit & Turf Oasis',
    location: 'Mesa, AZ',
    span: '',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2018%2C%202026%20at%2001_20_57%20PM-k83v5Saxzky36iSUah6JweewHpn2qi.png',
    title: 'Illuminated Putting Green',
    location: 'Gilbert, AZ',
    span: '',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2018%2C%202026%20at%2009_52_33%20AM-SSVetQoEkksVBMGHxqZCWpGcUVpJk5.png',
    title: 'Complete Backyard Remodel',
    location: 'Scottsdale, AZ',
    span: '',
  },
  {
    src: '/images/portfolio-1.png',
    title: 'Desert Outdoor Living',
    location: 'Chandler, AZ',
    span: '',
  },
]

export function Portfolio({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section id="portfolio" className="px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                Our portfolio
              </p>
            </Reveal>
            <h2 className="font-display text-[clamp(2.25rem,8vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
              <RevealWords text="Our work speaks" />{' '}
              <span className="text-primary">
                <RevealWords text="for itself." delay={0.12} />
              </span>
            </h2>
            <HeadingAccent align="start" />
          </div>
          <Reveal delay={0.15}>
            <a
              href="#pkg-form"
              onClick={scrollToForm}
              className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-lg font-semibold transition-colors hover:bg-secondary"
            >
              {ctaLabel}
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08} className={p.span}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border">
                <Image
                  src={p.src}
                  alt={`${p.title} — ${p.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/5 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 sm:p-6">
                  <p className="font-display text-lg font-bold text-white sm:text-xl">{p.title}</p>
                  <p className="text-sm text-white/80">{p.location}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
