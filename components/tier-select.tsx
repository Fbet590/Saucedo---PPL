'use client'

import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { TIERS, type TierId } from '@/lib/variants'

const AUTO_ADVANCE_MS = 300

export function TierSelect({ onSelect }: { onSelect: (id: TierId) => void }) {
  const [picked, setPicked] = useState<TierId | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  // Single-select: highlight the choice, then auto-advance into the form
  function pick(id: TierId) {
    if (picked) return
    setPicked(id)
    timer.current = setTimeout(() => onSelect(id), AUTO_ADVANCE_MS)
  }

  return (
    <fieldset className="mx-auto flex w-full min-w-0 max-w-lg flex-col gap-3">
      <legend className="sr-only">Choose your package</legend>
      {TIERS.map((tier, i) => {
        const isPicked = picked === tier.id
        const isDimmed = picked !== null && !isPicked
        return (
          <Reveal key={tier.id} delay={i * 0.08}>
            <label
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-5 transition-all duration-300 focus-within:ring-2 focus-within:ring-ring sm:px-6 ${
                tier.featured
                  ? 'border-primary/30 bg-primary text-primary-foreground shadow-[0_12px_40px_-12px_var(--color-primary)]'
                  : 'border-border bg-card text-card-foreground hover:bg-secondary'
              } ${isPicked ? 'scale-[1.02] ring-2 ring-accent' : ''} ${isDimmed ? 'opacity-60' : ''}`}
            >
              <input
                type="radio"
                name="tier"
                value={tier.id}
                checked={isPicked}
                disabled={isDimmed}
                onChange={() => pick(tier.id)}
                className="sr-only"
              />
              <span className="flex min-w-0 items-center gap-3.5">
                <span
                  aria-hidden
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 ${
                    tier.featured
                      ? `border-primary-foreground/60 ${isPicked ? 'bg-primary-foreground text-primary' : ''}`
                      : `border-border ${isPicked ? 'border-primary bg-primary text-primary-foreground' : ''}`
                  }`}
                >
                  {isPicked && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-left">
                  <span className="font-display text-xl font-bold">{tier.name}</span>
                  {tier.featured && (
                    <span className="whitespace-nowrap rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
                      Most popular
                    </span>
                  )}
                </span>
              </span>
              <span className="shrink-0 font-display text-2xl font-extrabold tracking-tight">{tier.price}</span>
            </label>
          </Reveal>
        )
      })}
    </fieldset>
  )
}
