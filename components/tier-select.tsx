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
    <fieldset className="mx-auto flex w-full min-w-0 max-w-lg flex-col gap-4">
      <legend className="sr-only">Choose your package</legend>
      {TIERS.map((tier, i) => {
        const isPicked = picked === tier.id
        const isDimmed = picked !== null && !isPicked

        // Size and border weight stay fixed per tier so selecting never shifts the layout.
        // The 105% scale is desktop-only; on mobile the emphasis is border + glow.
        const frame = tier.featured ? 'border-[3px] sm:scale-105' : 'border-2'
        const tone = isPicked
          ? 'border-orange bg-orange-tint text-foreground shadow-lg'
          : tier.featured
            ? 'border-orange bg-primary text-primary-foreground shadow-[0_0_0_4px_rgb(245_124_0/0.14),0_16px_40px_-12px_rgb(245_124_0/0.6)]'
            : 'border-primary/25 bg-card text-card-foreground'

        return (
          <Reveal key={tier.id} delay={i * 0.08}>
            <label
              className={`relative flex cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange hover:shadow-xl focus-within:ring-2 focus-within:ring-ring sm:px-6 ${frame} ${tone} ${isDimmed ? 'opacity-60' : ''}`}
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
              {tier.featured && (
                <span className="absolute -top-3.5 right-4 rotate-3 rounded-md bg-orange px-3 py-1 text-[13px] font-extrabold uppercase tracking-wider whitespace-nowrap text-accent-foreground shadow-md [text-shadow:0_1px_1px_rgb(0_0_0/0.25)]">
                  Most popular
                </span>
              )}
              <span className="flex min-w-0 items-center gap-3.5">
                <span
                  aria-hidden
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 ${
                    isPicked
                      ? 'border-orange bg-orange text-accent-foreground'
                      : tier.featured
                        ? 'border-primary-foreground/60'
                        : 'border-border'
                  }`}
                >
                  {isPicked && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="font-display text-xl font-bold">{tier.name}</span>
              </span>
              <span className="shrink-0 font-display text-2xl font-extrabold tracking-tight">{tier.price}</span>
            </label>
          </Reveal>
        )
      })}
    </fieldset>
  )
}
