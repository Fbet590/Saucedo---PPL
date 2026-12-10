'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BIDS_OPTIONS,
  TIERS,
  VARIANTS,
  resolveLeadMeta,
  type BidsOption,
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
} from '@/lib/validation'

const SLIDE = {
  initial: (dir: number) => ({ opacity: 0, x: dir * 56 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -56 }),
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const },
}

// 1 = contact info, 2 = multiple-bids question, 3 = success
type Step = 1 | 2 | 3
type BidsAnswer = BidsOption | ''
type Values = { name: string; phone: string; email: string; bids: BidsAnswer }
type FieldKey = 'name' | 'phone' | 'email' | 'bids'

const EMPTY: Values = { name: '', phone: '', email: '', bids: '' }

function fieldError(key: FieldKey, v: Values) {
  switch (key) {
    case 'name':
      return getNameError(v.name)
    case 'phone':
      return getPhoneError(v.phone)
    case 'email':
      return getEmailError(v.email)
    case 'bids':
      return v.bids ? '' : REQUIRED
  }
}

const STEP_FIELDS: Record<1 | 2, FieldKey[]> = {
  1: ['name', 'phone', 'email'],
  2: ['bids'],
}

type TextFieldProps = {
  id: string
  label: string
  value: string
  error: string
  type: string
  inputMode?: 'text' | 'tel' | 'email' | 'numeric'
  placeholder: string
  maxLength?: number
  valid?: boolean
  enterKeyHint?: 'next' | 'go' | 'done'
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
  inputMode,
  placeholder,
  maxLength,
  valid,
  enterKeyHint,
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
      <div className="relative">
      <input
        ref={inputRef}
        enterKeyHint={enterKeyHint}
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete="off"
        data-lpignore="true"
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
        className={`w-full rounded-xl border bg-background py-3.5 pl-4 pr-11 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:ring-2 ${
          error
            ? 'border-destructive focus:border-destructive focus:ring-destructive/20'
            : 'border-border focus:border-primary focus:ring-primary/20'
        }`}
      />
      <AnimatePresence initial={false}>
        {valid && !error && (
          <motion.span
            key="valid"
            role="img"
            aria-label={`Valid ${label.toLowerCase()}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.6, 1], scale: [0.8, 0.95, 1] }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.3, times: [0, 0.2, 1], ease: 'easeOut' }}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-valid"
          >
            <Check className="h-5 w-5" strokeWidth={3} aria-hidden />
          </motion.span>
        )}
      </AnimatePresence>
      </div>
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
  const phoneRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const focusTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const shouldFocus = useRef(variantId === 'c')

  useEffect(
    () => () => {
      if (focusTimer.current) clearTimeout(focusTimer.current)
    },
    [],
  )

  // Short pause so the jump to the next field feels natural, not abrupt
  function focusLater(ref: React.RefObject<HTMLInputElement | null>) {
    if (focusTimer.current) clearTimeout(focusTimer.current)
    focusTimer.current = setTimeout(() => ref.current?.focus(), 150)
  }

  // Reset when a different tier is chosen
  useEffect(() => {
    setStep(1)
    setDir(1)
    setValues(EMPTY)
    setTouched({})
  }, [tierId])

  // Focus the first field after a transition, but never on first page load
  useEffect(() => {
    if (step === 3 || !shouldFocus.current) return
    const t = setTimeout(() => firstInputRef.current?.focus({ preventScroll: true }), 420)
    return () => clearTimeout(t)
  }, [step, tierId])

  const meta = resolveLeadMeta(variantId, tierId)
  const pinnedTitle = variantId === 'c' ? `${tier?.name ?? ''} Package` : variant.pinned.title
  const pinnedPrice = variantId === 'c' ? tier?.price : variant.pinned.price
  const showHeader = Boolean(variant.pinned.label || pinnedTitle || pinnedPrice)
  const isOrange = variantId === 'c'
  const isBlue = variantId === 'd'

  const errors = (key: FieldKey) => fieldError(key, values)
  const showError = (key: FieldKey) => (touched[key] ? errors(key) : '')
  const stepValid = (s: 1 | 2) => STEP_FIELDS[s].every((k) => !errors(k))

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }))
  }

  // Jump to email only at the moment the phone number becomes complete and valid
  function handlePhoneChange(raw: string) {
    const next = formatPhone(raw)
    const justCompleted = Boolean(getPhoneError(values.phone)) && !getPhoneError(next)
    update('phone', next)
    if (justCompleted && getEmailError(values.email)) focusLater(emailRef)
  }

  function touch(key: FieldKey) {
    setTouched((t) => (t[key] ? t : { ...t, [key]: true }))
  }

  function goNext() {
    if (step !== 1) return
    if (!stepValid(1)) {
      STEP_FIELDS[1].forEach(touch)
      return
    }
    shouldFocus.current = true
    setDir(1)
    setStep(2)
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
    if (step !== 2 || submitting || !stepValid(1) || !stepValid(2)) return

    // Honeypot: pretend it worked, send nothing
    if (honeypot) {
      setDir(1)
      setStep(3)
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
    setStep(3)
  }

  const firstName = values.name.trim().split(/\s+/)[0]

  return (
    <div className="mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_30px_80px_-20px_rgb(0_0_0/0.18)]">
      {showHeader && (
        <div
          className={`flex items-center justify-between gap-4 bg-primary px-6 py-5 sm:px-8 ${
            isBlue ? 'border-b-2 border-t-[3px] border-b-baby border-t-baby' : 'border-b border-border'
          }`}
        >
          <div className="min-w-0">
            {variant.pinned.label && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
                {variant.pinned.label}
              </p>
            )}
            {pinnedTitle && (
              <p className={`mt-0.5 text-balance font-display ${variant.pinned.titleSize ?? 'text-xl'} font-extrabold leading-tight text-primary-foreground`}>
                {pinnedTitle}
              </p>
            )}
          </div>
          {pinnedPrice && (
            <p className="shrink-0 font-display text-2xl font-extrabold text-primary-foreground">
              {pinnedPrice}
            </p>
          )}
        </div>
      )}

      <div className="relative p-4 sm:p-10">
        {step !== 3 && (
          <div className="mb-8 flex items-center gap-2" aria-label={`Step ${step} of 2`}>
            {[1, 2].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= s ? (isOrange ? 'bg-orange' : variantId === 'a' ? 'bg-gradient-to-r from-lime to-primary' : isBlue ? 'bg-gradient-to-r from-baby to-baby-hover' : 'bg-primary') : 'bg-border'}`}
              />
            ))}
            <span className="ml-2 shrink-0 text-xs font-semibold text-muted-foreground">
              {step} / 2
            </span>
          </div>
        )}

        <form noValidate autoComplete="off" onSubmit={(e) => e.preventDefault()}>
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
                  How can we reach you?
                </h3>
                <div className="flex flex-col gap-5">
                  <TextField
                    id="name"
                    label="Full name"
                    type="text"
                    placeholder="Jane Doe"
                    value={values.name}
                    error={showError('name')}
                    valid={!errors('name')}
                    enterKeyHint="next"
                    inputRef={firstInputRef}
                    onChange={(v) => update('name', v)}
                    onBlur={() => touch('name')}
                    onEnter={() => phoneRef.current?.focus()}
                  />
                  <TextField
                    id="phone"
                    label="Phone number"
                    type="tel"
                    inputMode="tel"
                    placeholder="(602) 555-0100"
                    value={values.phone}
                    error={showError('phone')}
                    valid={!errors('phone')}
                    enterKeyHint="next"
                    inputRef={phoneRef}
                    onChange={handlePhoneChange}
                    onBlur={() => touch('phone')}
                    onEnter={() => emailRef.current?.focus()}
                  />
                  <TextField
                    id="email"
                    label="Email address"
                    type="email"
                    inputMode="email"
                    placeholder="jane@email.com"
                    value={values.email}
                    error={showError('email')}
                    valid={!errors('email')}
                    enterKeyHint="go"
                    inputRef={emailRef}
                    onChange={(v) => update('email', v)}
                    onBlur={() => touch('email')}
                    onEnter={goNext}
                  />
                </div>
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
                className="relative flex flex-col gap-2"
              >
                <fieldset className="flex flex-col gap-4.25">
                  <legend className="pb-4 text-2xl font-bold leading-[1.4] text-foreground">
                    Would you like more than one bid for this project? 🙌
                  </legend>
                  <p
                    role="note"
                    className="rounded-xl border-l-4 border-callout-accent bg-callout px-4 pb-3.5 pt-2.75 text-base font-medium leading-relaxed text-foreground/80"
                  >
                    Prices can differ between companies. Comparing helps!
                  </p>
                  <div role="radiogroup" aria-label="Open to quotes from other contractors" className="grid grid-cols-1 gap-3">
                    {BIDS_OPTIONS.map((opt) => {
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
                              ? isBlue
                                ? 'border-baby bg-baby text-white'
                                : 'border-primary bg-primary text-primary-foreground'
                              : isBlue
                                ? 'border-border bg-background text-foreground hover:border-baby hover:bg-baby-tint'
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
                  disabled={!stepValid(2) || submitting}
                  onNext={handleSubmit}
                  hideArrow={submitting}
                  tone={isOrange ? 'orange' : 'default'}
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
  tone?: 'default' | 'orange'
  onNext: () => void
}

const PRIMARY_BUTTON =
  'group inline-flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-3.5 text-base font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.02] active:scale-95 disabled:pointer-events-none disabled:opacity-40 sm:px-6'

// Same look and hover behavior as the Variant C hero button
const ORANGE_BUTTON =
  'group inline-flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-orange px-4 py-4 text-lg font-bold text-accent-foreground shadow-[0_6px_18px_-4px_rgb(245_124_0/0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-hover hover:shadow-[0_14px_30px_-6px_rgb(230_81_0/0.6)] active:translate-y-0 active:scale-95 disabled:pointer-events-none disabled:opacity-40 sm:px-6'

function NavButtons({ backLabel, onBack, nextLabel, disabled, hideArrow, tone = 'default', onNext }: NavButtonsProps) {
  return (
    <div className="flex gap-2 sm:gap-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-border px-3.5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary sm:px-5"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {backLabel}
        </button>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        className={tone === 'orange' ? ORANGE_BUTTON : PRIMARY_BUTTON}
      >
        {nextLabel}
        {!hideArrow && (
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
        )}
      </button>
    </div>
  )
}
