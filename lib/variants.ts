export type VariantId = 'a' | 'b' | 'c' | 'd' | 'e'
export type TierId = 'basic' | 'essential' | 'premium'

export const STARTER_FEATURES = [
  '300 sq ft of 104oz turf',
  '300 sq ft of Phoenix pavers',
  '10 tons of gravel',
  '10 five-gallon plants',
]

export type Tier = {
  id: TierId
  name: string
  price: string
  priceNumber: number
  impliedBudget: string
  features: string[]
  featured: boolean
}

export const TIERS: Tier[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$7,000',
    priceNumber: 7000,
    impliedBudget: '$7,000 - $10,000',
    features: [
      '300 sq ft of 104oz turf',
      '300 sq ft of Phoenix pavers',
      '10 tons of gravel',
      '10 five-gallon plants',
    ],
    featured: false,
  },
  {
    id: 'essential',
    name: 'Essential',
    price: '$12,000',
    priceNumber: 12000,
    impliedBudget: '$12,000 - $15,000',
    features: [
      'Everything in Basic',
      'Pergola OR outdoor kitchen',
      '500 sq ft of hardscape',
    ],
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$18,000',
    priceNumber: 18000,
    impliedBudget: '$18,000 - $25,000',
    features: [
      'Full backyard build',
      'Bigger hardscape area',
      'Fire feature',
      'Landscape lighting',
      'More plants',
    ],
    featured: false,
  },
]

export type VariantConfig = {
  id: VariantId
  hero: {
    line1: string
    line2: string
    compact?: boolean
    subhead: string
    subheadSize?: string
    rotating?: string[]
    trustLine?: string
    cta: string
  }
  section: { eyebrow: string; title: string; accent: string; accentClassName?: string }
  mode: 'summary' | 'tiers' | 'none'
  sectionCta?: string
  summary?: {
    name: string
    price?: string
    note?: string
    noteSize?: string
    featureSize?: string
  }
  pinned: { label: string; title: string; price?: string; titleSize?: string }
  offer: string
  packageLabel: string
  impliedBudget: string
  value?: number
}

export const VARIANTS: Record<VariantId, VariantConfig> = {
  a: {
    id: 'a',
    hero: {
      line1: 'Need a third Quote?',
      line2: 'Get our Price.',
      subhead: 'Packages Below',
      cta: 'Get My Bid',
    },
    section: {
      eyebrow: 'less than 12 secs',
      title: '',
      accent: 'No surprises.',
      accentClassName: 'text-ink',
    },
    sectionCta: 'Get My $7,000 Package',
    mode: 'summary',
    summary: { name: 'Flat-Rate Backyard Package', price: '$7,000' },
    pinned: { label: '', title: '' },
    offer: 'Locked $7K Flat-Rate Package',
    packageLabel: '$7,000 Flat-Rate Backyard Package',
    impliedBudget: '$7,000 - $10,000',
    value: 7000,
  },
  b: {
    id: 'b',
    hero: {
      line1: 'Need a third Quote?',
      line2: 'Get our Price.',
      subhead: 'Fill out our form below!',
      subheadSize: 'text-xl',
      cta: 'Get My Price',
    },
    section: { eyebrow: '', title: 'Start with a solid base.', accent: 'Customize from there.' },
    sectionCta: 'Get My Package Price',
    mode: 'summary',
    summary: {
      name: '$7K Starter Package',
      note: 'Need more? We can customize and add more!',
      noteSize: 'text-xl',
      featureSize: 'text-base',
    },
    pinned: { label: '', title: 'Have us reach out to you!', titleSize: 'text-2xl' },
    offer: 'Starting at $7,000',
    packageLabel: 'Custom backyard package — from $7,000',
    impliedBudget: '$7,000 - $10,000',
    value: 7000,
  },
  c: {
    id: 'c',
    hero: {
      line1: 'Need a third Quote?',
      line2: 'Get our Price.',
      subhead: '3 package tiers. Starting at $7,000.',
      cta: 'Choose My Package',
    },
    section: { eyebrow: 'Choose from our packages', title: 'Pick what fits.', accent: "We'll handle the rest!" },
    mode: 'tiers',
    pinned: { label: 'Selected package', title: '' },
    offer: '3-Tier Ladder',
    packageLabel: '',
    impliedBudget: '',
  },
  d: {
    id: 'd',
    hero: {
      line1: 'Your backyard,',
      line2: 'reimagined.',
      subhead: 'Get your quote in 20 seconds.',
      cta: 'Get My Custom Quote',
    },
    section: { eyebrow: 'Free custom quote', title: 'Tell us about your yard.', accent: "We'll do the rest." },
    mode: 'none',
    pinned: { label: '', title: 'Your Details' },
    offer: 'No Price - Custom Quote',
    packageLabel: 'Custom Backyard Quote',
    impliedBudget: 'Custom — awaiting consultation',
  },
  e: {
    id: 'e',
    hero: {
      line1: 'Already got a bid?',
      line2: 'Get your last one with us!',
      compact: true,
      subhead: '',
      rotating: [
        'Looking for a second bid?',
        'Already shopping around? Get one more quote before you commit.',
        'Checking up on pricing? Have us give you a bid!',
      ],
      cta: 'Get My Second Opinion',
    },
    section: { eyebrow: 'Second opinion', title: 'Compare before', accent: 'you commit.' },
    mode: 'none',
    pinned: { label: 'Your request', title: 'Second-Opinion Quote' },
    offer: 'Second Opinion - $7,000 Flat-Rate',
    packageLabel: 'Second-Opinion Quote ($7,000 Flat-Rate Backyard Package)',
    impliedBudget: '$7,000 - $10,000',
    value: 7000,
  },
}

export function isVariantId(v: unknown): v is VariantId {
  return typeof v === 'string' && v in VARIANTS
}

export function findTier(id: unknown): Tier | undefined {
  return TIERS.find((t) => t.id === id)
}

export type LeadMeta = {
  offer: string
  packageLabel: string
  impliedBudget: string
  value?: number
}

// Single source of truth for the offer / package / implied budget attached to every lead,
// used for the pinned form header, the Pixel event, and the server-side webhook payload.
export function resolveLeadMeta(variantId: VariantId, tierId?: TierId | null): LeadMeta {
  const v = VARIANTS[variantId]
  if (variantId === 'c') {
    const tier = findTier(tierId) ?? TIERS[0]
    return {
      offer: `${v.offer} - ${tier.name} (${tier.price})`,
      packageLabel: `${tier.price} ${tier.name}`,
      impliedBudget: tier.impliedBudget,
      value: tier.priceNumber,
    }
  }
  return {
    offer: v.offer,
    packageLabel: v.packageLabel,
    impliedBudget: v.impliedBudget,
    value: v.value,
  }
}
