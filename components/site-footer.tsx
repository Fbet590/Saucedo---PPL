

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Service Areas', href: '#areas' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40 px-4 py-0">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Saucedo&apos;s Landscape LLC. All Rights Reserved.</p>
          <p>West Valley&apos;s Top Landscaping Company</p>
        </div>
      </div>
    </footer>
  )
}
