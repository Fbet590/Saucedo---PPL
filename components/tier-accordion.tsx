'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { TIERS, type TierId } from '@/lib/variants'

const AUTO_ADVANCE_MS = 300

export function TierAccordion({ onSelect }: { onSelect: (id: TierId) => void }) {
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const [picked, setPicked] = useState<TierId | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Single-select: highlight the choice, then auto-advance into the form
  function pick(id: TierId) {
    if (picked) return
    setPicked(id)
    timer.current = setTimeout(() => onSelect(id), AUTO_ADVANCE_MS)
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-3">
      {TIERS.map((tier, i) => {
        const isOpen = open[tier.id] ?? false
        const isPicked = picked === tier.id
        return (
          <Reveal key={tier.id} delay={i * 0.08}>
            <div
              className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                tier.featured
                  ? 'border-primary/30 bg-primary text-primary-foreground shadow-[0_12px_40px_-12px_var(--color-primary)]'
                  : 'border-border bg-card text-card-foreground'
              } ${isPicked ? 'scale-[1.02] ring-2 ring-accent' : ''}`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`tier-${tier.id}`}
                onClick={() => setOpen((prev) => ({ ...prev, [tier.id]: !prev[tier.id] }))}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-6"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-left">
                  <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                  {tier.featured && (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
                      Most popular
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-display text-2xl font-extrabold tracking-tight">{tier.price}</span>
                  <ChevronDown
                    aria-hidden
                    className={`h-5 w-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} ${
                      tier.featured ? 'text-primary-foreground/70' : 'text-muted-foreground'
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`tier-${tier.id}`}
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`border-t px-5 pb-6 pt-5 sm:px-6 ${
                        tier.featured ? 'border-primary-foreground/20' : 'border-border'
                      }`}
                    >
                      <ul className="flex flex-col gap-3">
                        {tier.features.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-base">
                            <span
                              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                                tier.featured ? 'bg-primary-foreground/20' : 'bg-primary/10'
                              }`}
                            >
                              <Check
                                aria-hidden
                                className={`h-3.5 w-3.5 ${tier.featured ? 'text-primary-foreground' : 'text-primary'}`}
                              />
                            </span>
                            <span className={tier.featured ? 'text-primary-foreground/90' : 'text-foreground/80'}>
                              {f}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => pick(tier.id)}
                        disabled={picked !== null}
                        className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:pointer-events-none ${
                          tier.featured ? 'bg-background text-foreground' : 'bg-foreground text-background'
                        }`}
                      >
                        {isPicked ? (
                          <>
                            <Check className="h-5 w-5" aria-hidden /> Selected
                          </>
                        ) : (
                          `Choose ${tier.name}`
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
