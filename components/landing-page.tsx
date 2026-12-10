import { Hero } from '@/components/hero'
import { TrustMarquee } from '@/components/trust-marquee'
import { LeadSection } from '@/components/lead-section'
import { Portfolio } from '@/components/portfolio'
import { Testimonials } from '@/components/testimonials'
import { Faq } from '@/components/faq'
import { ServiceAreas } from '@/components/service-areas'
import { CtaQuote } from '@/components/cta-quote'
import { SiteFooter } from '@/components/site-footer'
import { VARIANTS, type VariantId } from '@/lib/variants'

export function LandingPage({ variant }: { variant: VariantId }) {
  const cta = VARIANTS[variant].sectionCta ?? VARIANTS[variant].hero.cta
  return (
    <div data-variant={variant}>
      <main>
        <Hero variantId={variant} />
        <TrustMarquee />
        <LeadSection variantId={variant} />
        <Portfolio ctaLabel={cta} />
        <Testimonials />
        <Faq />
        <ServiceAreas />
        <CtaQuote ctaLabel={cta} />
      </main>
      <SiteFooter />
    </div>
  )
}
