import { BadgeDollarSign, CalendarCheck, ShieldCheck, Star } from 'lucide-react'

const ITEMS = [
  { icon: Star, label: '4.8 on Google', filled: true },
  { icon: CalendarCheck, label: 'Since 2000' },
  { icon: BadgeDollarSign, label: '0% Down · Up to 12 Months' },
  { icon: ShieldCheck, label: 'Satisfaction Guaranteed' },
]

export function TrustMarquee() {
  return (
    <section aria-label="Why homeowners trust us" className="mt-14 border-y border-border/70 bg-secondary/40 py-6 sm:mt-24">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-4 md:grid-cols-4">
        {ITEMS.map(({ icon: Icon, label, filled }) => (
          <li key={label} className="flex items-center justify-center gap-2.5 text-center sm:gap-3">
            <Icon
              aria-hidden
              className={`h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6 ${filled ? 'fill-current' : ''}`}
            />
            <span className="text-balance font-display text-base font-semibold text-foreground/80 sm:text-lg">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
