'use client'

import Image from 'next/image'
import { RevealWords } from '@/components/reveal'

export function CtaQuote() {

  return (
    <section id="quote" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2018%2C%202026%20at%2001_30_35%20PM-p7VGWRBdcjk5IEIKTPRXl03F3S9xoQ.png"
            alt="Luxury outdoor kitchen with pergola and illuminated patio at sunset"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-foreground/55" />

          <div className="relative grid gap-10 px-6 py-28 sm:px-10 sm:py-24 lg:grid-cols-2 lg:gap-14 lg:px-14 lg:py-28">
            <div className="flex flex-col justify-center text-white">
              <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
                <RevealWords text="Not all homes qualify." />{' '}
                <span className="text-accent">
                  <RevealWords text="Yours just might." delay={0.12} />
                </span>
              </h2>
            </div>


          </div>
        </div>
      </div>
    </section>
  )
}

