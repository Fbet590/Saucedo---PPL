'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  TIERS,
  VARIANTS,
  resolveLeadMeta,
  type TierId,
  type VariantId,
} from '@/lib/variants'
import {
  REQUIRED,
  digitsOnly,
  formatPhone,
  getEmailError,
  getNameError,
  getPhoneError,
  getZipError,
} from '@/lib/validation'

const SLIDE = {
  initial: (dir: number) => ({ opacity: 0, x: dir * 56 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -56 }),
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const },
}

type Step = 1 | 2 | 3 | 4
type BidsAnswer = 'Yes' | 'No' | ''
type Values = { name: string; phone: string; email: string; zip: string; bids: BidsAnswer }
type FieldKey = 'name' | 'phone' | 'email' | 'zip' | 'bids'

const EMPTY: Values = { name: '', phone: '', email: '', zip: '', bids: '' }

function fieldError(key: FieldKey, v: Values) {
  switch (key) {
    case 'name':
      return getNameError(v.name)
    case 'phone':
      return getPhoneError(v.phone)
    case 'email':
      return getEmailError(v.email)
    case 'zip':
      return getZipError(v.zip)
    case 'bids':
      return v.bids ? '' : REQUIRED
  }
}

const STEP_FIELDS: Record<1 | 2 | 3, FieldKey[]> = {
  1: ['name'],
  2: ['phone', 'email'],
  3: ['zip', 'bids'],
}

type TextFieldProps = {
  id: string
  label: string
  value: string
  error: string
  type: string
  autoComplete: string
  inputMode?: 'text' | 'tel' | 'email' | 'numeric'
  placeholder: string
  maxLength?: number
  inputRef?: React.Ref<HTMLInputElement>
  onChange: (v: string) => void
  onBlur: () => void
  onEnter?: () => void
}

function TextField({
  id,
  label,
  value,
  error,
  type,
  autoComplete,
  inputMode,
  placeholder,
  maxLength,
  inputRef,
  onChange,
  onBlur,
  onEnter,
}: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-foreground/80">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        value={value}
        required
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            if (!e.nativeEvent.isComposing && e.keyCode !== 229) onEnter?.()
          }
        }}
        className={`rounded-xl border bg-background px-4 py-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:ring-2 ${
          error
            ? 'border-destructive focus:border-destructive focus:ring-destructive/20'
            : 'border-border focus:border-primary focus:ring-primary/20'
        }`}
      />
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

type LeadFormProps = {
  variantId: VariantId
  tierId?: TierId | null
  onBackToTiers?: () => void
}

export function LeadForm({ variantId, tierId, onBackToTiers }: LeadFormProps) {
  const variant = VARIANTS[variantId]
  const tier = TIERS.find((t) => t.id === tierId)

  const [step, setStep] = useState<Step>(1)
  const [dir, setDir] = useState(1)
  const [values, setValues] = useState<Values>(EMPTY)
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({})
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const firstInputRef = useRef<HTMLInputElement>(null)
  const shouldFocus = useRef(variantId === 'c')

  // Reset when a different tier is chosen
  useEffect(() => {
    setStep(1)
    setDir(1)
    setValues(EMPTY)
    setTouched({})
  }, [tierId])

  // Focus the first field after a transition, but never on first page load
  useEffect(() => {
    if (step === 4 || !shouldFocus.current) return
    const t = setTimeout(() => firstInputRef.current?.focus({ preventScroll: true }), 420)
    return () => clearTimeout(t)
  }, [step, tierId])

  const meta = resolveLeadMeta(variantId, tierId)
  const pinnedTitle = variantId === 'c' ? `${tier?.name ?? ''} Package` : variant.pinned.title
  const pinnedPrice = variantId === 'c' ? tier?.price : variant.pinned.price

  const errors = (key: FieldKey) => fieldError(key, values)
  const showError = (key: FieldKey) => (touched[key] ? errors(key) : '')
  const stepValid = (s: 1 | 2 | 3) => STEP_FIELDS[s].every((k) => !errors(k))

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }))
  }

  function touch(key: FieldKey) {
    setTouched((t) => (t[key] ? t : { ...t, [key]: true }))
  }

  function goNext() {
    if (step === 1 || step === 2) {
      if (!stepValid(step)) {
        STEP_FIELDS[step].forEach(touch)
        return
      }
      shouldFocus.current = true
      setDir(1)
      setStep((s) => (s + 1) as Step)
    }
  }

  function goBack() {
    if (step === 1) {
      onBackToTiers?.()
      return
    }
    shouldFocus.current = true
    setDir(-1)
    setStep((s) => (s - 1) as Step)
  }

  async function handleSubmit() {
    if (step !== 3 || submitting || !stepValid(3)) return

    // Honeypot: pretend it worked, send nothing
    if (honeypot) {
      setDir(1)
      setStep(4)
      return
    }

    setSubmitting(true)
    try {
      await fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: digitsOnly(values.phone),
          email: values.email.trim(),
          zip: values.zip.trim(),
          multipleBids: values.bids,
          variant: variantId,
          tier: tierId ?? undefined,
          website: honeypot,
        }),
      })
    } catch {
      // The success screen never depends on the network
    }

    const fbq = typeof window !== 'undefined' ? (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq : undefined
    fbq?.('track', 'Lead', {
      content_name: meta.packageLabel,
      ...(meta.value ? { value: meta.value, currency: 'USD' } : {}),
    })

    setSubmitting(false)
    setDir(1)
    setStep(4)
  }

  const firstName = values.name.trim().split(/\s+/)[0]

  return (
    <div className="mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_30px_80px_-20px_rgb(0_0_0/0.18)]">
      {/* Pinned package header — visible on every step */}
      <div className="flex items-center justify-between gap-4 border-b border-border bg-primary px-6 py-5 sm:px-8">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
            {variant.pinned.label}
          </p>
          <p className="mt-0.5 text-balance font-display text-xl font-extrabold leading-tight text-primary-foreground">
            {pinnedTitle}
          </p>
        </div>
        {pinnedPrice && (
          <p className="shrink-0 font-display text-2xl font-extrabold text-primary-foreground">
            {pinnedPrice}
          </p>
        )}
      </div>

      <div className="relative p-6 sm:p-10">
        {step !== 4 && (
          <div className="mb-8 flex items-center gap-2" aria-label={`Step ${step} of 3`}>
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= s ? 'bg-primary' : 'bg-border'}`}
              />
            ))}
            <span className="ml-2 shrink-0 text-xs font-semibold text-muted-foreground">
              {step} / 3
            </span>
          </div>
        )}

        <form noValidate onSubmit={(e) => e.preventDefault()}>
          <AnimatePresence mode="wait" custom={dir}>
            {step === 1 && (
              <motion.div
                key="step-1"
                custom={dir}
                variants={SLIDE}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={SLIDE.transition}
                className="flex flex-col gap-6"
              >
                <h3 className="font-display text-2xl font-bold leading-tight text-foreground">
                  {"What's your name?"}
                </h3>
                <TextField
                  id="name"
                  label="Full name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={values.name}
                  error={showError('name')}
                  inputRef={firstInputRef}
                  onChange={(v) => update('name', v)}
                  onBlur={() => touch('name')}
                  onEnter={goNext}
                />
                <NavButtons
                  backLabel={onBackToTiers ? 'Packages' : undefined}
                  onBack={onBackToTiers ? goBack : undefined}
                  nextLabel="Continue"
                  disabled={!stepValid(1)}
                  onNext={goNext}
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                custom={dir}
                variants={SLIDE}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={SLIDE.transition}
                className="flex flex-col gap-6"
              >
                <h3 className="font-display text-2xl font-bold leading-tight text-foreground">
                  {`Nice to meet you${firstName ? `, ${firstName}` : ''}. How do we reach you?`}
                </h3>
                <div className="flex flex-col gap-5">
                  <TextField
                    id="phone"
                    label="Phone number"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(602) 555-0100"
                    value={values.phone}
                    error={showError('phone')}
                    inputRef={firstInputRef}
                    onChange={(v) => update('phone', formatPhone(v))}
                    onBlur={() => touch('phone')}
                  />
                  <TextField
                    id="email"
                    label="Email address"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="jane@email.com"
                    value={values.email}
                    error={showError('email')}
                    onChange={(v) => update('email', v)}
                    onBlur={() => touch('email')}
                    onEnter={goNext}
                  />
                </div>
                <NavButtons
                  backLabel="Back"
                  onBack={goBack}
                  nextLabel="Continue"
                  disabled={!stepValid(2)}
                  onNext={goNext}
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                custom={dir}
                variants={SLIDE}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={SLIDE.transition}
                className="relative flex flex-col gap-6"
              >
                <h3 className="font-display text-2xl font-bold leading-tight text-foreground">
                  Almost done. Where is the project?
                </h3>

                {variant.showFlatRateBadge && (
                  <p className="inline-flex w-fit items-center gap-2 rounded-full bg-accent/25 px-3.5 py-1.5 text-sm font-semibold text-accent-foreground">
                    <Check className="h-4 w-4 text-primary" aria-hidden />
                    Ask about our $7,000 flat-rate option
                  </p>
                )}

                <TextField
                  id="zip"
                  label="Zip code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="85001"
                  maxLength={5}
                  value={values.zip}
                  error={showError('zip')}
                  inputRef={firstInputRef}
                  onChange={(v) => update('zip', digitsOnly(v).slice(0, 5))}
                  onBlur={() => touch('zip')}
                />

                <fieldset className="flex flex-col gap-3">
                  <legend className="text-base font-semibold text-foreground">
                    Open to receiving quotes from other pre-vetted contractors?
                  </legend>
                  <div role="radiogroup" aria-label="Open to quotes from other contractors" className="grid grid-cols-2 gap-3">
                    {(['Yes', 'No'] as const).map((opt) => {
                      const selected = values.bids === opt
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            update('bids', opt)
                            touch('bids')
                          }}
                          className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-base font-semibold transition-all duration-200 active:scale-95 ${
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-background text-foreground hover:bg-secondary'
                          }`}
                        >
                          {selected && <Check className="h-4 w-4" aria-hidden />}
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                  {touched.bids && !values.bids && (
                    <p role="alert" className="text-sm text-destructive">
                      {REQUIRED}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    By checking Yes, you agree we may share your project with other licensed
                    contractors in our network for additional quotes.
                  </p>
                </fieldset>

                {/* Honeypot: hidden from people and assistive tech; bots fill it */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <NavButtons
                  backLabel="Back"
                  onBack={goBack}
                  nextLabel={submitting ? 'Sending…' : 'Submit'}
                  disabled={!stepValid(3) || submitting}
                  onNext={handleSubmit}
                  hideArrow={submitting}
                />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                custom={dir}
                variants={SLIDE}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={SLIDE.transition}
                className="flex flex-col items-center py-8 text-center"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_-8px_var(--color-primary)]">
                  <Check className="h-8 w-8" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-foreground">{"You're all set!"}</h3>
                <p className="mt-3 max-w-xs text-pretty text-lg text-muted-foreground">
                  Thank you{firstName ? `, ${firstName}` : ''}! {"We'll confirm within 24 hours."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  )
}

type NavButtonsProps = {
  backLabel?: string
  onBack?: () => void
  nextLabel: string
  disabled: boolean
  hideArrow?: boolean
  onNext: () => void
}

function NavButtons({ backLabel, onBack, nextLabel, disabled, hideArrow, onNext }: NavButtonsProps) {
  return (
    <div className="flex gap-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {backLabel}
        </button>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.02] active:scale-95 disabled:pointer-events-none disabled:opacity-40"
      >
        {nextLabel}
        {!hideArrow && (
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
        )}
      </button>
    </div>
  )
}
