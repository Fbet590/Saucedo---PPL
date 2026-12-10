'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { Leaf, ChevronDown, Star, CalendarDays, Check } from 'lucide-react'

type CardDef = {
  id: string
  node: ReactNode
  w: number
  z: number
  // spread-out starting position at the edges (scroll progress 0) — upright
  sx: number
  sy: number
  // stacked ending position — tidy, upright pile in the center (progress 1)
  ex: number
  ey: number
}

const CARDS: CardDef[] = [
  {
    id: 'estimate',
    w: 230,
    z: 21,
    // enters from the left edge
    sx: -620, sy: 60,
    ex: -46, ey: 18,
    node: (
      <div className="rounded-[1.5rem] bg-primary p-5 text-primary-foreground shadow-[0_28px_60px_-18px_rgb(0_0_0/0.45)]">
        <div className="flex items-center gap-2 text-sm font-medium text-primary-foreground/80">
          <Leaf className="h-4 w-4" aria-hidden="true" />
          Estimate
        </div>
        <p className="mt-4 font-display text-4xl font-extrabold leading-none">
          $0
        </p>
        <p className="mt-2 text-sm text-primary-foreground/80">
          No-cost design &amp; quote
        </p>
        <span className="mt-4 inline-block rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold">
          Approved
        </span>
      </div>
    ),
  },
  {
    id: 'approved',
    w: 220,
    z: 22,
    // enters from the top-left edge
    sx: -540, sy: -300,
    ex: -30, ey: -34,
    node: (
      <div className="rounded-[1.5rem] bg-card p-5 shadow-[0_28px_60px_-18px_rgb(0_0_0/0.35)] ring-1 ring-border">
        <div className="w-fit rounded-full bg-primary/10 p-2 text-primary">
          <Check className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-3 font-display text-lg font-extrabold leading-tight text-foreground">
          Design finalized
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Your 3D plan is ready to build.
        </p>
      </div>
    ),
  },
  {
    id: 'quote',
    w: 244,
    z: 23,
    // enters from the top-right edge
    sx: 560, sy: -300,
    ex: 34, ey: -30,
    node: (
      <div className="rounded-[1.5rem] bg-card p-5 shadow-[0_28px_60px_-18px_rgb(0_0_0/0.4)] ring-2 ring-primary">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            Turf
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        </div>
        <p className="mt-4 font-display text-3xl font-extrabold leading-none text-foreground">
          $18,500
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Timeline: 7 days</p>
        <div className="mt-4 w-full rounded-xl bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground">
          Book now
        </div>
      </div>
    ),
  },
  {
    id: 'reminder',
    w: 232,
    z: 24,
    // enters from the right edge
    sx: 620, sy: 120,
    ex: 40, ey: 44,
    node: (
      <div className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-[0_28px_60px_-18px_rgb(0_0_0/0.35)] ring-1 ring-border">
        <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-foreground">
          Crew arrives Monday!
        </p>
      </div>
    ),
  },
  {
    id: 'review',
    w: 224,
    z: 30,
    // enters from the bottom edge — lands on top of the pile
    sx: 0, sy: 460,
    ex: 0, ey: 30,
    node: (
      <div className="rounded-[1.5rem] bg-accent/25 p-4 shadow-[0_28px_60px_-18px_rgb(0_0_0/0.35)]">
        <div className="rounded-2xl bg-card px-4 py-5 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent text-base font-bold text-accent-foreground">
            MG
          </div>
          <p className="mt-2 font-semibold text-foreground">Maria G.</p>
          <div className="mt-1 flex items-center justify-center gap-0.5 text-accent">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ))}
          </div>
        </div>
        <div className="mt-3 w-full rounded-xl bg-card py-2.5 text-center text-sm font-semibold text-foreground">
          Verified review
        </div>
      </div>
    ),
  },
]

export function UnifySwirl() {
  const wrapRef = useRef<HTMLElement>(null)
  const [factor, setFactor] = useState(1)

  useEffect(() => {
    const onResize = () =>
      setFactor(Math.min(1, Math.max(0.52, window.innerWidth / 1200)))
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end end'],
  })

  // Headline gently settles behind the stack as cards gather.
  const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 1, 0.65])

  return (
    <section id="services" ref={wrapRef} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4">
        {/* Eyebrow */}
        <div className="pointer-events-none absolute inset-x-0 top-16 z-30 mx-auto text-center sm:top-24">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Everything in one place
          </p>
        </div>

        {/* Big centered headline (behind the cards) */}
        <motion.div
          style={{ scale: headlineScale, opacity: headlineOpacity }}
          className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center text-center"
        >
          <h2 className="font-display text-[clamp(2.75rem,10vw,7.5rem)] font-extrabold leading-[0.88] tracking-tight text-balance">
            Your whole yard.
            <br />
            <span className="text-primary">One crew.</span>
          </h2>
        </motion.div>

        {/* Cards that travel from the edges into a tidy centered pile */}
        <div className="relative z-10 h-[440px] w-full max-w-5xl sm:h-[500px]">
          {CARDS.map((card) => (
            <StackCard
              key={card.id}
              card={card}
              factor={factor}
              progress={scrollYProgress}
            />
          ))}
        </div>


      </div>
    </section>
  )
}

function StackCard({
  card,
  factor,
  progress,
}: {
  card: CardDef
  factor: number
  progress: MotionValue<number>
}) {
  // Cards stay fully solid and perfectly upright the entire time. They only
  // travel from the edges of the viewport into a tidy, overlapping pile in
  // the center — like sheets dropped neatly into a folder. No rotation.
  const x = useTransform(progress, [0, 1], [card.sx * factor, card.ex])
  const y = useTransform(progress, [0, 1], [card.sy * factor, card.ey])

  return (
    <motion.div
      style={{
        x,
        y,
        zIndex: card.z,
        width: card.w,
        marginLeft: -card.w / 2,
        marginTop: -90,
      }}
      className="absolute left-1/2 top-1/2 will-change-transform"
    >
      {card.node}
    </motion.div>
  )
}
