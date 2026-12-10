import type { Metadata } from 'next'
import { LandingPage } from '@/components/landing-page'

export const metadata: Metadata = { robots: { index: false, follow: true } }

export default function VariantE() {
  return <LandingPage variant="e" />
}
