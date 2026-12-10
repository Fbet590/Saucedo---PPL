import { Hero } from '@/components/hero'
import { TrustMarquee } from '@/components/trust-marquee'
import { Packages } from '@/components/packages'
import { Portfolio } from '@/components/portfolio'
import { Testimonials } from '@/components/testimonials'
import { ServiceAreas } from '@/components/service-areas'
import { CtaQuote } from '@/components/cta-quote'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <TrustMarquee />
        <Packages />
        <Portfolio />
        <Testimonials />
        <ServiceAreas />
        <CtaQuote />
      </main>
      <SiteFooter />
    </>
  )
}
