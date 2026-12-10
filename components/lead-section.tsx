'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Reveal, RevealWords } from '@/components/reveal'
import { HeadingAccent } from '@/components/heading-accent'
import { LeadForm } from '@/components/lead-form'
import { TierSelect } from '@/components/tier-select'
import { STARTER_FEATURES, VARIANTS, type TierId, type VariantId } from '@/lib/variants'

// Per-line text colours for the starter package features, in STARTER_FEATURES order.
const STARTER_FEATURE_STYLES = ['text-[#ffffff]', 'text-[#fbfbfb]', 'text-[#f9f9f9]', 'text-[#f1f1f1]']

function PackageSummary({ variantId }: { variantId: VariantId }) {
  const summary = VARIANTS[variantId].summary
  if (!summary) return null
  const isLime = variantId === 'a'
  return (
    <Reveal>
      <div className="relative">
        {isLime && (
          <span className="absolute -top-3 right-4 z-10 rotate-3 whitespace-nowrap rounded-md bg-lime px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-lime-ink shadow-md sm:px-3 sm:text-xs">
            Flat-rate deal
          </span>
        )}
      <div
        className={`overflow-hidden rounded-2xl border border-primary/30 bg-primary text-primary-foreground shadow-[0_12px_40px_-12px_var(--color-primary)] ${
          isLime ? 'border-t-[3px] border-t-lime' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <h3 className="text-left font-display text-xl font-bold">{summary.name}</h3>
          {summary.price && (
            <span className="shrink-0 font-display text-2xl font-extrabold tracking-tight">
              {summary.price}
            </span>
          )}
        </div>
        <div className="border-t border-primary-foreground/20 px-6 pb-6 pt-5">
          <ul className="flex flex-col gap-3">
            {STARTER_FEATURES.map((f, i) => (
              <li key={f} className="flex items-start gap-3 text-base">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary-foreground/20">
                  <Check className="h-3.5 w-3.5 text-primary-foreground" aria-hidden />
                </span>
                <span className={`${summary.featureSize ?? 'text-lg'} font-bold ${STARTER_FEATURE_STYLES[i]}`}>{f}</span>
              </li>
            ))}
          </ul>
          {summary.note && (
            <p className={`mt-5 border-t border-primary-foreground/20 pt-4 text-pretty ${summary.noteSize ?? 'text-base'} font-medium text-primary-foreground/90`}>
              {summary.note}
            </p>
          )}
        </div>
      </div>
      </div>
    </Reveal>
  )
}

export function LeadSection({ variantId }: { variantId: VariantId }) {
  const variant = VARIANTS[variantId]
  const [tierId, setTierId] = useState<TierId | null>(null)

  function selectTier(id: TierId) {
    setTierId(id)
    setTimeout(() => {
      document.getElementById('pkg-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  return (
    <section
      id="packages"
      className="relative flex flex-col items-center overflow-hidden bg-background px-4 py-20 sm:py-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          {variant.section.eyebrow && (
            <Reveal>
              {variantId === 'd' ? (
                // Baby blue text is too faint on cream, so the label sits on a deep green pill
                <p className="mx-auto mb-4 w-fit rounded-full bg-lime-ink px-4 py-1.5 text-base font-semibold uppercase tracking-[0.25em] text-[#fdfdfd] sm:text-lg">
                  <span className="underline decoration-baby decoration-2 underline-offset-4">
                    {variant.section.eyebrow}
                  </span>
                </p>
              ) : variantId === 'a' ? (
                // Lime text needs a dark backing to be readable, so the label sits on a deep green pill
                <p className="mx-auto mb-4 w-fit rounded-full bg-lime-ink px-4 py-1.5 text-lg font-extrabold uppercase tracking-[0.16em] text-lime [text-shadow:0_0_14px_rgb(118_255_3/0.55)]">
                  {variant.section.eyebrow}
                </p>
              ) : (
                <p className="mb-3 text-base font-semibold uppercase tracking-[0.25em] text-primary sm:text-lg">
                  {variant.section.eyebrow}
                </p>
              )}
            </Reveal>
          )}
          <h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
            {variant.section.title && (
              <>
                <RevealWords text={variant.section.title} />{' '}
              </>
            )}
            <span className={variant.section.accentClassName ?? 'text-primary'}>
              <RevealWords text={variant.section.accent} delay={0.12} />
            </span>
          </h2>
          <HeadingAccent lime={false} />
        </div>

        <div id="pkg-form" className="mt-10 scroll-mt-6 sm:mt-14 sm:scroll-mt-10">
          {variant.mode === 'tiers' ? (
            <AnimatePresence mode="wait" initial={false}>
              {tierId === null ? (
                <motion.div
                  key="tiers"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TierSelect onSelect={selectTier} />
                </motion.div>
              ) : (
                <motion.div
                  key={`form-${tierId}`}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <LeadForm variantId={variantId} tierId={tierId} onBackToTiers={() => setTierId(null)} />
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <div className="mx-auto flex w-full max-w-lg flex-col gap-5">
              {variant.mode === 'summary' && <PackageSummary variantId={variantId} />}
              <Reveal>
                <LeadForm variantId={variantId} />
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
