'use client'

import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { RevealWords } from '@/components/reveal'

export function Hero() {
  function scrollToForm(e: React.MouseEvent) {
    e.preventDefault()
    document.getElementById('pkg-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="relative px-4 pt-36 sm:pt-32">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-sm font-medium shadow-sm backdrop-blur"
        >
          <span className="flex items-center gap-0.5 text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </span>
          <span className="text-foreground/70 text-lg">4.8 on Google Reviews</span>
        </motion.div>

        <h1 className="font-display font-extrabold leading-[0.92] tracking-tight text-balance">
          <RevealWords text="Your backyard," wordClassName="text-[72px]" />
          <span className="block text-primary">
            <RevealWords text="reimagined." delay={0.18} wordClassName="text-[68px]" />
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#pkg-form"
            onClick={scrollToForm}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-xl font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-95"
          >
            See Options
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>


    </section>
  )
}
