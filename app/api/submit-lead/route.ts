import { NextResponse } from 'next/server'
import { isVariantId, resolveLeadMeta, findTier } from '@/lib/variants'
import {
  digitsOnly,
  getEmailError,
  getNameError,
  getPhoneError,
  getZipError,
} from '@/lib/validation'

const DEFAULT_GHL_WEBHOOK =
  'https://services.leadconnectorhq.com/hooks/NnkTF5Tofs6PsscmI4EX/webhook-trigger/1ac33945-1d32-4298-a33e-caca0d768448'

function webhookUrls() {
  const primary = process.env.GHL_WEBHOOK_URL || DEFAULT_GHL_WEBHOOK
  const extras = (process.env.LEAD_WEBHOOK_URLS ?? '')
    .split(',')
    .map((u) => u.trim())
    .filter((u) => /^https:\/\//.test(u))
  return [primary, ...extras]
}

// The caller always gets success=true so a slow or failing webhook never blocks the success screen.
const ok = () => NextResponse.json({ success: true })

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return ok()
  }

  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '')

  // Honeypot: bots fill the hidden field. Drop silently.
  if (str('website')) return ok()

  const name = str('name').trim()
  const email = str('email').trim()
  const phone = digitsOnly(str('phone'))
  const zip = str('zip').trim()
  const multipleBids = str('multipleBids')
  const variant = str('variant')

  if (
    !isVariantId(variant) ||
    getNameError(name) ||
    getEmailError(email) ||
    getPhoneError(phone) ||
    getZipError(zip) ||
    (multipleBids !== 'Yes' && multipleBids !== 'No')
  ) {
    return ok()
  }

  // Offer and implied budget are derived on the server from the variant (and tier for C),
  // so the form never has to ask for a budget and clients cannot spoof it.
  const tier = variant === 'c' ? findTier(str('tier')) : undefined
  const meta = resolveLeadMeta(variant, tier?.id)

  const payload = {
    name,
    phone,
    email,
    zip,
    multipleBids,
    source: 'Landing Page',
    offer: meta.offer,
    variant,
    impliedBudget: meta.impliedBudget,
    projectDetails: [
      `Package: ${meta.packageLabel}`,
      `Budget: ${meta.impliedBudget}`,
      `Multiple Bids: ${multipleBids}`,
    ].join('\n'),
  }

  const results = await Promise.allSettled(
    webhookUrls().map((url) =>
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      }).then((res) => {
        if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
      }),
    ),
  )

  results.forEach((r) => {
    if (r.status === 'rejected') console.error('[submit-lead] webhook failed:', r.reason)
  })

  return ok()
}
