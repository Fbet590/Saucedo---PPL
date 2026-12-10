'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { RevealWords } from '@/components/reveal'
import { VARIANTS, type VariantId } from '@/lib/variants'

// About 15% larger than the headline size at each breakpoint, so a single word stands out.
const LARGE_WORD_SIZE = 'text-[60px]'

const DEFAULT_CTA =
  'group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-4 text-lg font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-95 sm:px-7 sm:text-xl'

// Variant A: same green button with near-white text
const LIME_CTA = DEFAULT_CTA.replace('text-primary-foreground', 'text-[#fcfcfc]')

// Variant C: solid orange, lifts and darkens on hover
const ORANGE_CTA =
  'group relative inline-flex items-center gap-2 whitespace-nowrap rounded-[12px] bg-orange px-6 py-4 text-lg font-bold text-accent-foreground shadow-[0_6px_18px_-4px_rgb(245_124_0/0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-hover hover:shadow-[0_14px_30px_-6px_rgb(230_81_0/0.6)] active:translate-y-0 active:scale-95 sm:px-8 sm:text-xl'

function RotatingSubhead({ lines }: { lines: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % lines.length), 4500)
    return () => clearInterval(t)
  }, [lines.length])

  return (
    <div className="flex min-h-21 items-start justify-center sm:min-h-[3.5rem]" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl text-pretty text-lg font-medium text-foreground/70 sm:text-xl"
        >
          {lines[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

export function Hero({ variantId }: { variantId: VariantId }) {
  const { hero } = VARIANTS[variantId]
  const size = hero.compact
    ? 'text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl'
    : 'text-4xl min-[400px]:text-5xl sm:text-6xl md:text-7xl'

  const isOrange = variantId === 'c'
  const isLime = variantId === 'a'
  const isBlue = variantId === 'd'
  const keyWord = hero.line2.split(' ').pop() ?? ''
  const priceUnderline = isOrange
    ? `${size} underline decoration-orange decoration-[3px] underline-offset-[10px]`
    : isLime
      ? `${size} underline decoration-lime decoration-4 underline-offset-[10px]`
      : isBlue
        ? `${size} underline decoration-baby decoration-4 underline-offset-[10px]`
        : null

  function scrollToForm(e: React.MouseEvent) {
    e.preventDefault()
    document.getElementById('pkg-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="relative px-4 pt-25 sm:pt-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        <h1 className="font-display font-extrabold leading-[0.95] tracking-tight text-balance">
          <RevealWords text={hero.line1} wordClassName={size} wordClassNames={{ '3rd': LARGE_WORD_SIZE }} />
          <span className="block text-primary">
            <RevealWords
              text={hero.line2}
              delay={0.18}
              wordClassName={size}
              wordClassNames={priceUnderline ? { [keyWord]: priceUnderline } : undefined}
            />
          </span>
        </h1>

        {hero.subhead && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`max-w-2xl text-balance font-display ${hero.subheadSize ?? 'text-2xl'} font-bold leading-tight text-foreground sm:text-3xl`}
          >
            {hero.subhead}
          </motion.p>
        )}

        {hero.rotating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <RotatingSubhead lines={hero.rotating} />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 flex flex-col items-center gap-4"
        >
          <div className="relative flex">
            {isOrange && (
              <span
                aria-hidden
                className="animate-cta-glow pointer-events-none absolute -inset-1.5 rounded-[18px] bg-orange blur-xl"
              />
            )}
            {isLime && (
              <span
                aria-hidden
                className="animate-lime-glow pointer-events-none absolute -inset-1.5 rounded-full bg-lime blur-xl"
              />
            )}
            {isBlue && (
              <>
                <span
                  aria-hidden
                  className="animate-baby-glow pointer-events-none absolute -inset-1.5 rounded-full bg-baby blur-xl"
                />
                <span className="absolute -right-2 -top-3.5 z-10 inline-flex rotate-6 items-center gap-1 rounded-md bg-baby px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md sm:-right-3 sm:px-2.5 sm:py-1 sm:text-xs">
                  <Zap className="h-3 w-3 fill-current" aria-hidden />
                  20 sec
                </span>
              </>
            )}
            <a href="#pkg-form" onClick={scrollToForm} className={isOrange ? ORANGE_CTA : isLime ? LIME_CTA : DEFAULT_CTA}>
              {hero.cta}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
          {hero.trustLine && (
            <p className="max-w-md text-pretty text-base font-medium text-muted-foreground">{hero.trustLine}</p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
