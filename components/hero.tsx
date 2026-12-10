'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { RevealWords } from '@/components/reveal'
import { VARIANTS, type VariantId } from '@/lib/variants'

function RotatingSubhead({ lines }: { lines: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % lines.length), 4500)
    return () => clearInterval(t)
  }, [lines.length])

  return (
    <div className="flex min-h-[4.5rem] items-start justify-center sm:min-h-[3.5rem]" aria-live="polite">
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

  function scrollToForm(e: React.MouseEvent) {
    e.preventDefault()
    document.getElementById('pkg-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="relative px-4 pt-12 sm:pt-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-sm font-medium shadow-sm backdrop-blur sm:text-base"
        >
          <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />
          <span className="text-foreground/70">{hero.eyebrow}</span>
        </motion.div>

        <h1 className="font-display font-extrabold leading-[0.95] tracking-tight text-balance">
          <RevealWords text={hero.line1} wordClassName={size} />
          <span className="block text-primary">
            <RevealWords text={hero.line2} delay={0.18} wordClassName={size} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-balance font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl"
        >
          {hero.subhead}
        </motion.p>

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
          <a
            href="#pkg-form"
            onClick={scrollToForm}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-lg font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-95 sm:text-xl"
          >
            {hero.cta}
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </a>
          {hero.trustLine && (
            <p className="max-w-md text-pretty text-base font-medium text-muted-foreground">{hero.trustLine}</p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
