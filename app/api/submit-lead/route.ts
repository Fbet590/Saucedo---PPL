import { NextResponse } from 'next/server'
import { isVariantId, resolveLeadMeta, findTier, toBidsOption } from '@/lib/variants'
import {
  digitsOnly,
  getEmailError,
  getNameError,
  getPhoneError,
} from '@/lib/validation'

const DEFAULT_GHL_WEBHOOK =
  'https://services.leadconnectorhq.com/hooks/5xmJQ9GnZ2epwQjXcomF/webhook-trigger/9d489a0c-0683-4cb0-b02e-51fbeb0cc70b'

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
  const multipleBids = toBidsOption(str('multipleBids'))
  const variant = str('variant')

  if (
    !isVariantId(variant) ||
    getNameError(name) ||
    getEmailError(email) ||
    getPhoneError(phone) ||
    !multipleBids
  ) {
    return ok()
  }

  // Offer and implied budget are derived on the server from the variant (and tier for C),
  // so the form never has to ask for a budget and clients cannot spoof it.
  const tier = variant === 'c' ? findTier(str('tier')) : undefined
  const meta = resolveLeadMeta(variant, tier?.id, multipleBids)

  // Both camelCase and snake_case keys are sent: the Perez-style GHL workflow reads
  // full_name / first_name / last_name, and the existing keys stay for anything else.
  const [firstName, ...lastNameParts] = name.split(/\s+/)
  const lastName = lastNameParts.join(' ')

  const payload = {
    name,
    firstName,
    lastName,
    first_name: firstName,
    last_name: lastName,
    full_name: name,
    phone: `+1${phone}`,
    email,
    multipleBids,
    source: 'Landing Page',
    offer: meta.offer,
    variant,
    impliedBudget: meta.impliedBudget,
    projectDetails: meta.projectDetails,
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
