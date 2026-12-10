'use client'

import { type ComponentType } from 'react'
import { motion } from 'framer-motion'
import { PencilRuler, Hammer, TreePalm } from 'lucide-react'

type Row = {
  label: string
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  iconBg: string
  text: string
}

const ROWS: Row[] = [
  {
    label: 'You Design.',
    Icon: PencilRuler,
    iconBg: 'bg-primary text-primary-foreground',
    text: 'text-primary',
  },
  {
    label: 'We Build.',
    Icon: Hammer,
    iconBg: 'bg-accent text-accent-foreground',
    text: 'text-accent',
  },
  {
    label: 'Enjoy.',
    Icon: TreePalm,
    iconBg: 'bg-secondary-foreground text-background',
    text: 'text-secondary-foreground',
  },
]

export function StackWords() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-28">
      <p className="mb-10 text-center text-lg font-semibold uppercase tracking-[0.25em] text-muted-foreground sm:mb-16">
        How it works
      </p>
      <motion.div
        className="flex flex-col items-center gap-2 sm:gap-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.22 } },
        }}
      >
        {ROWS.map((row) => (
          <WordRow key={row.label} row={row} />
        ))}
      </motion.div>
    </section>
  )
}

function WordRow({ row }: { row: Row }) {
  const { Icon } = row
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 80, scale: 0.7 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: 'spring', stiffness: 70, damping: 14 },
        },
      }}
      className="flex items-center gap-4 will-change-transform sm:gap-7"
    >
      <span
        className={`grid aspect-square w-[clamp(3rem,7vw,6rem)] place-items-center rounded-[1.25rem] ${row.iconBg} shadow-[0_18px_40px_-16px_rgb(0_0_0/0.4)]`}
      >
        <Icon className="h-1/2 w-1/2" aria-hidden={true} />
      </span>
      <span
        className={`font-display text-[clamp(3.25rem,13vw,10rem)] font-extrabold leading-none tracking-tight ${row.text}`}
      >
        {row.label}
      </span>
    </motion.div>
  )
}
