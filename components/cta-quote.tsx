'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { RevealWords } from '@/components/reveal'
import { HeadingAccent } from '@/components/heading-accent'

export function CtaQuote({ ctaLabel }: { ctaLabel: string }) {
  function scrollToForm(e: React.MouseEvent) {
    e.preventDefault()
    document.getElementById('pkg-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="quote" className="px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2018%2C%202026%20at%2001_30_35%20PM-p7VGWRBdcjk5IEIKTPRXl03F3S9xoQ.png"
            alt="Luxury outdoor kitchen with pergola and illuminated patio at sunset"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />

          <div className="relative grid gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-2 lg:gap-14 lg:px-14 lg:py-28">
            <div className="flex flex-col items-start justify-center gap-8 text-white">
              <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
                <RevealWords text="Ready for the backyard" />{' '}
                <span className="text-accent">
                  <RevealWords text="you've been picturing?" delay={0.12} />
                </span>
              </h2>
              <HeadingAccent align="start" lime={false} baby={false} />
              <span className="relative inline-flex">
                <span
                  aria-hidden
                  className="animate-lime-glow pointer-events-none absolute -inset-1.5 hidden rounded-full bg-lime blur-xl variant-a:block"
                />
                <a
                  href="#pkg-form"
                  onClick={scrollToForm}
                  className="group relative inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-lg font-semibold text-accent-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                >
                  {ctaLabel}
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
