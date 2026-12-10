export type VariantId = 'a' | 'b' | 'c' | 'd' | 'e'
export type TierId = 'basic' | 'essential' | 'premium'

export const STARTER_FEATURES = [
  '300 sq ft of 104oz turf',
  '300 sq ft of Phoenix pavers',
  '10 tons of gravel',
  '10 five-gallon plants',
]

// The Multiple Bids answers. The full label the visitor picked is what gets posted to GHL.
export const BIDS_OPTIONS = ['Yes (Multiple bids is better)', "No (I'm fine with one bid)"] as const
export type BidsOption = (typeof BIDS_OPTIONS)[number]

// Accepts the exact labels, plus the old bare "Yes" / "No" so a page opened before this
// change can still submit; those are mapped onto the new labels.
export function toBidsOption(v: unknown): BidsOption | undefined {
  if (v === 'Yes') return BIDS_OPTIONS[0]
  if (v === 'No') return BIDS_OPTIONS[1]
  return BIDS_OPTIONS.find((o) => o === v)
}

// Sent to GHL as the "Options" line of projectDetails for every $7K-tier package
export const STARTER_OPTIONS = 'Turf, Pavers, Decorative Rock, Plants'

export type Tier = {
  id: TierId
  name: string
  price: string
  priceNumber: number
  impliedBudget: string
  // Comma-separated inclusions for the GHL "Options" line (not shown on the page)
  options: string
  featured: boolean
}

export const TIERS: Tier[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$7,000',
    priceNumber: 7000,
    impliedBudget: '$7,000 - $10,000',
    options: STARTER_OPTIONS,
    featured: false,
  },
  {
    id: 'essential',
    name: 'Essential',
    price: '$12,000',
    priceNumber: 12000,
    impliedBudget: '$12,000 - $15,000',
    options: 'Everything in Basic, Pergola OR outdoor kitchen, 500 sq ft of hardscape',
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$18,000',
    priceNumber: 18000,
    impliedBudget: '$18,000 - $20,000',
    options: 'Full backyard build, Bigger hardscape area, Fire feature, Landscape lighting, More plants',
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
      line1: 'Need a 3rd Quote?',
      line2: 'Get our Pricing.',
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
    summary: { name: 'Flat-Rate Backyard Package', price: '$7,000', featureSize: 'text-base' },
    pinned: { label: '', title: '' },
    offer: 'Locked $7K Flat-Rate Package',
    packageLabel: '$7,000 Flat-Rate Backyard Package',
    impliedBudget: '$7,000 - $10,000',
    value: 7000,
  },
  b: {
    id: 'b',
    hero: {
      line1: 'Need a 3rd Quote?',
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
      line1: 'Need a 3rd Quote?',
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
      line2: 'RE-imagined.',
      subhead: 'Get your quote in 20 seconds.',
      cta: 'Get My Quote',
    },
    section: { eyebrow: 'Free custom quote', title: 'Tell us about your yard.', accent: "We'll do the rest!" },
    mode: 'none',
    pinned: { label: '', title: 'Your Details' },
    offer: 'No Price - Custom Quote',
    packageLabel: 'Custom Backyard Quote',
    impliedBudget: '$7,000 - $10,000',
  },
  e: {
    id: 'e',
    hero: {
      line1: 'Already got a bid?',
      line2: 'Get your last one with us!',
      compact: true,
      subhead: '',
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
  options: string
  // GHL `projectDetails` custom field; only built when the Multiple Bids answer is passed in
  projectDetails?: string
  value?: number
}

function buildProjectDetails(budget: string, options: string, multipleBids?: BidsOption) {
  if (!multipleBids) return undefined
  return [`Budget: ${budget}`, `Options: ${options}`, `Multiple Bids: ${multipleBids}`].join('\n')
}

// Single source of truth for the offer / package / budget / options attached to every lead,
// used for the pinned form header, the Pixel event, and the server-side webhook payload.
export function resolveLeadMeta(
  variantId: VariantId,
  tierId?: TierId | null,
  multipleBids?: BidsOption,
): LeadMeta {
  const v = VARIANTS[variantId]
  if (variantId === 'c') {
    const tier = findTier(tierId) ?? TIERS[0]
    return {
      offer: `${v.offer} - ${tier.name} (${tier.price})`,
      packageLabel: `${tier.price} ${tier.name}`,
      impliedBudget: tier.impliedBudget,
      options: tier.options,
      projectDetails: buildProjectDetails(tier.impliedBudget, tier.options, multipleBids),
      value: tier.priceNumber,
    }
  }
  return {
    offer: v.offer,
    packageLabel: v.packageLabel,
    impliedBudget: v.impliedBudget,
    options: STARTER_OPTIONS,
    projectDetails: buildProjectDetails(v.impliedBudget, STARTER_OPTIONS, multipleBids),
    value: v.value,
  }
}
