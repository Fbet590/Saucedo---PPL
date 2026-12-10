export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40 px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center text-sm text-muted-foreground">
        <p className="text-balance font-display text-lg font-semibold text-foreground/80 transition-colors variant-c:font-bold variant-c:text-primary variant-c:hover:text-orange-hover variant-d:font-bold variant-d:text-primary variant-d:hover:text-baby-hover">
          {"We'll confirm within 24 hours. No pressure, no hard sell."}
        </p>
        <div className="flex flex-col items-center justify-between gap-2 sm:w-full sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Saucedo&apos;s Landscape LLC. All Rights Reserved.</p>
          <p>Phoenix Valley backyard remodels since 2000</p>
        </div>
      </div>
    </footer>
  )
}
