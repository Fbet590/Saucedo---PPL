'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Reveal, RevealWords } from '@/components/reveal'
import { HeadingAccent } from '@/components/heading-accent'

const FAQS = [
  {
    q: 'How long does a project take?',
    a: 'Most projects take 2-6 weeks depending on scope. Your project manager will give you a clear timeline before work begins.',
  },
  {
    q: 'What financing do you offer?',
    a: 'We offer financing up to 12 months at 0% interest, with 0% down.',
  },
  {
    q: "What's covered under warranty?",
    a: 'Placeholder: add your workmanship and materials warranty terms here.',
  },
  {
    q: 'What does the $7K flat-rate package include and exclude?',
    a: 'Included: 300 sq ft of 104oz turf, 300 sq ft of Phoenix pavers, 10 tons of gravel, and 10 five-gallon plants. Not included: permits, grading beyond 6 inches, and removal of existing features.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <Reveal>
            <p className="mb-3 text-base font-semibold uppercase tracking-[0.25em] text-primary sm:text-lg">FAQ</p>
          </Reveal>
          <h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
            <RevealWords text="Straight answers." />{' '}
            <span className="text-primary">
              <RevealWords text="No surprises." delay={0.12} />
            </span>
          </h2>
          <HeadingAccent />
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} delay={i * 0.06}>
                <div className="overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <h3 className="font-display text-lg font-bold sm:text-xl">{item.q}</h3>
                    <ChevronDown
                      aria-hidden
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border px-5 pb-6 pt-5 text-pretty text-base leading-relaxed text-foreground/80 sm:px-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
