const ITEMS = [
  'Artificial Turf',
  'Travertine & Pavers',
  'Outdoor Kitchens',
  'Pergolas',
  'Fire Features',
  'Putting Greens',
  'Full Renovations',
  'Desert Landscaping',
  'Landscape Lighting',
]

export function TrustMarquee() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <section className="mt-20 border-y border-border/70 bg-secondary/40 py-5 sm:mt-28">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {doubled.map((item, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="whitespace-nowrap font-display text-lg font-semibold text-foreground/70 sm:text-xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
