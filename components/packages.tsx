'use client'

import { useState, useRef, useEffect } from 'react'
import { Check, ArrowRight, ArrowLeft, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal, RevealWords } from '@/components/reveal'

const PACKAGES = [
  {
    id: 'basic',
    name: 'Basic Package',
    price: '$10,000',
    features: [
      '350 sq ft Pavers',
      '200–300 sq ft Premium Turf with Paver Border',
      'PVC Drip Irrigation',
      '(8) 5-Gallon Plants',
      '6 Tons Decorative Rock',
    ],
    featured: false,
  },
  {
    id: 'essential',
    name: 'Essential Package',
    price: '$12,000',
    features: [
      '450 sq ft Pavers',
      '400 sq ft Premium Turf',
      'PVC Drip Irrigation',
      '(8) 5-Gallon Plants',
      '8 Tons Decorative Rock',
    ],
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium Package',
    price: '$15,000',
    features: [
      '900 sq ft Premium Turf',
      '400 sq ft Pavers with Paver Border',
      'PVC Drip Irrigation',
      '10 Tons Decorative Rock',
      'Wood-Burning Fire Pit',
    ],
    featured: false,
  },
]

// ─── Validation ───────────────────────────────────────────────────────────────
function isValidName(v: string) {
  return v.trim().length >= 2 && /^[a-zA-ZÀ-ÿ\s'\-]+$/.test(v.trim())
}

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
}

function isValidPhone(v: string) {
  const d = v.replace(/\D/g, '')
  return d.length === 10 && !/^(\d)\1{9}$/.test(d) && !['1234567890', '0987654321'].includes(d)
}

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, '').slice(0, 10)
  if (d.length <= 3) return d
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

// ─── Slide animation ──────────────────────────────────────────────────────────
const SLIDE = {
  initial: (dir: number) => ({ opacity: 0, x: dir * 56 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -56 }),
  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
}

// ─── Steps: 1=name, 2=email, 3=phone, 4=success ──────────────────────────────
type Step = 1 | 2 | 3 | 4
type FormState = { name: string; email: string; phone: string }

const STEP_META = [
  {
    step: 1 as Step,
    field: 'name' as keyof FormState,
    question: "What's your name?",
    inputType: 'text',
    autoComplete: 'name',
    placeholder: 'Jane Doe',
    validate: isValidName,
    error: 'Please enter your real first and last name.',
  },
  {
    step: 2 as Step,
    field: 'email' as keyof FormState,
    question: 'What is your email address?',
    inputType: 'email',
    autoComplete: 'email',
    placeholder: 'jane@email.com',
    validate: isValidEmail,
    error: 'Please enter a valid email address.',
  },
  {
    step: 3 as Step,
    field: 'phone' as keyof FormState,
    question: 'What is your phone number?',
    inputType: 'tel',
    autoComplete: 'tel',
    placeholder: '(623) 555-0100',
    validate: isValidPhone,
    error: 'Please enter a valid 10-digit US phone number.',
  },
]

const WEBHOOK_URL =
  'https://services.leadconnectorhq.com/hooks/NnkTF5Tofs6PsscmI4EX/webhook-trigger/1ac33945-1d32-4298-a33e-caca0d768448'

export function Packages() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [step, setStep] = useState<Step>(1)
  const [dir, setDir] = useState(1)
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '' })
  const [error, setError] = useState<string>('')
  const [submitting, setSubmitting] = useState(false)
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({})
  const inputRef = useRef<HTMLInputElement>(null)

  const activePkg = PACKAGES.find((p) => p.id === selectedId)
  const currentMeta = STEP_META[step - 1]
  const showForm = selectedId !== null

  // Auto-focus the input on each slide
  useEffect(() => {
    if (showForm && step !== 4) {
      const t = setTimeout(() => inputRef.current?.focus(), 420)
      return () => clearTimeout(t)
    }
  }, [step, showForm])

  function handleSelectPackage(id: string) {
    setSelectedId(id)
    setStep(1)
    setDir(1)
    setForm({ name: '', email: '', phone: '' })
    setError('')
    setTimeout(() => {
      document.getElementById('pkg-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  function handleBackToCards() {
    setSelectedId(null)
    setStep(1)
    setError('')
  }

  function handleChange(value: string) {
    const field = currentMeta.field
    const next = field === 'phone' ? formatPhone(value) : value
    setForm((f) => ({ ...f, [field]: next }))
    if (error) setError('')
  }

  async function handleNext(e?: React.FormEvent) {
    e?.preventDefault()
    const meta = STEP_META[step - 1]
    const value = form[meta.field]
    if (!meta.validate(value)) {
      setError(meta.error)
      return
    }
    setError('')

    if (step === 3) {
      setSubmitting(true)
      try {
        await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            package_name: activePkg?.name,
            package_price: activePkg?.price,
            package_features: activePkg?.features.join(', '),
          }),
        })
        // Fire Facebook Lead conversion event
        if (typeof window !== 'undefined' && (window as any).fbq) {
          ;(window as any).fbq('track', 'Lead', {
            content_name: activePkg?.name,
            value: parseFloat((activePkg?.price ?? '').replace(/[^0-9.]/g, '')),
            currency: 'USD',
          })
        }
      } catch (_) {
        // silently continue — don't block the success screen on network errors
      } finally {
        setSubmitting(false)
      }
    }

    setDir(1)
    setStep((s) => (s + 1) as Step)
  }

  function handleBack() {
    setError('')
    if (step === 1) {
      handleBackToCards()
    } else {
      setDir(-1)
      setStep((s) => (s - 1) as Step)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing && !(e.keyCode === 229)) {
      handleNext()
    }
  }

  return (
    <section
      id="packages"
      className="relative flex flex-col items-center overflow-hidden bg-background px-4 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="mb-3 text-lg font-semibold uppercase tracking-[0.25em] text-primary">
              Choose from our packages
            </p>
          </Reveal>
          <h2 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-balance">
            <RevealWords text="Pick what fits." />{' '}
            <span className="text-primary">
              <RevealWords text="We'll handle the rest!" delay={0.12} />
            </span>
          </h2>
        </div>

        {/* Main content */}
        <div id="pkg-form" className="mt-14 scroll-mt-10">
          <AnimatePresence mode="wait" initial={false}>

            {/* ─── ACCORDION PILLS ─── */}
            {!showForm && (
              <motion.div
                key="cards"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto flex w-full max-w-lg flex-col gap-3"
              >
                {PACKAGES.map((pkg, i) => {
                  const open = openAccordions[pkg.id] ?? false
                  return (
                    <Reveal key={pkg.id} delay={i * 0.08}>
                      <div
                        className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                          pkg.featured
                            ? 'border-primary/30 bg-primary text-primary-foreground shadow-[0_12px_40px_-12px_var(--color-primary)]'
                            : 'border-border bg-card text-card-foreground'
                        }`}
                      >
                        {/* Pill header — always visible */}
                        <button
                          type="button"
                          onClick={() => setOpenAccordions((prev) => ({ ...prev, [pkg.id]: !prev[pkg.id] }))}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5"
                        >
                          <div className="flex items-center gap-3">
                            <h3 className="font-display text-xl font-bold text-left">{pkg.name}</h3>
                            {pkg.featured && (
                              <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                                Popular
                              </span>
                            )}
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <span className="font-display text-2xl font-extrabold tracking-tight">
                              {pkg.price}
                            </span>
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180' : ''} ${pkg.featured ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}
                            />
                          </div>
                        </button>

                        {/* Expandable body */}
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              key="body"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className={`border-t px-6 pb-6 pt-5 ${pkg.featured ? 'border-primary-foreground/20' : 'border-border'}`}>
                                <ul className="flex flex-col gap-3">
                                  {pkg.features.map((f) => (
                                    <li key={f} className="flex items-start gap-3 text-base">
                                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${pkg.featured ? 'bg-primary-foreground/20' : 'bg-primary/10'}`}>
                                        <Check className={`h-3.5 w-3.5 ${pkg.featured ? 'text-primary-foreground' : 'text-primary'}`} />
                                      </span>
                                      <span className={pkg.featured ? 'text-primary-foreground/90' : 'text-foreground/80'}>{f}</span>
                                    </li>
                                  ))}
                                </ul>
                                <button
                                  type="button"
                                  onClick={() => handleSelectPackage(pkg.id)}
                                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                                    pkg.featured ? 'bg-background text-foreground' : 'bg-foreground text-background'
                                  }`}
                                >
                                  Get this package
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </Reveal>
                  )
                })}
              </motion.div>
            )}

            {/* ─── FORM SHELL ─── */}
            {showForm && (
              <motion.div
                key="form-shell"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_30px_80px_-20px_rgb(0_0_0/0.18)]"
              >
                {/* Package name + price header */}
                <div className="flex items-center justify-between border-b border-border bg-primary px-8 py-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                      Selected package
                    </p>
                    <p className="mt-0.5 font-display text-xl font-extrabold text-primary-foreground">
                      {activePkg?.name}
                    </p>
                  </div>
                  <p className="font-display text-2xl font-extrabold text-primary-foreground">
                    {activePkg?.price}
                  </p>
                </div>

                {/* Form body */}
                <div className="p-8 sm:p-10">

                  {/* Progress bar */}
                  {step !== 4 && (
                    <div className="mb-8 flex items-center gap-2">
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

                  <AnimatePresence mode="wait" custom={dir}>

                    {/* SLIDES 1–3 */}
                    {(step === 1 || step === 2 || step === 3) && (() => {
                      const meta = STEP_META[step - 1]
                      const value = form[meta.field]
                      return (
                        <motion.div
                          key={`step-${step}`}
                          custom={dir}
                          variants={SLIDE}
                          initial="initial"
                          animate="animate"
                          exit="exit"
                          transition={SLIDE.transition}
                          className="flex flex-col gap-6"
                        >
                          {/* Question */}
                          <h3 className="font-display text-2xl font-bold leading-tight text-foreground">
                            {meta.question}
                          </h3>

                          {/* Input */}
                          <div className="flex flex-col gap-1.5">
                            <input
                              ref={inputRef}
                              id={`pkg-${meta.field}`}
                              name={meta.field}
                              type={meta.inputType}
                              autoComplete={meta.autoComplete}
                              required
                              placeholder={meta.placeholder}
                              value={value}
                              onChange={(e) => handleChange(e.target.value)}
                              onKeyDown={handleKeyDown}
                              className={`rounded-xl border bg-background px-4 py-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:ring-2 ${
                                error
                                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                                  : 'border-border focus:border-primary focus:ring-primary/20'
                              }`}
                            />
                            <AnimatePresence>
                              {error && (
                                <motion.p
                                  key="err"
                                  initial={{ opacity: 0, y: -4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0 }}
                                  className="text-xs text-red-500"
                                >
                                  {error}
                                </motion.p>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Navigation */}
                          <div className="flex gap-3">
                            <button
                              type="button"
                              onClick={handleBack}
                              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                            >
                              <ArrowLeft className="h-4 w-4" />
                              {step === 1 ? 'Packages' : 'Back'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleNext()}
                              disabled={submitting}
                              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
                            >
                              {submitting ? 'Sending…' : step === 3 ? 'Submit' : 'Continue'}
                              {!submitting && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />}
                            </button>
                          </div>
                        </motion.div>
                      )
                    })()}

                    {/* STEP 4 — success */}
                    {step === 4 && (
                      <motion.div
                        key="step4"
                        custom={dir}
                        variants={SLIDE}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={SLIDE.transition}
                        className="flex flex-col items-center py-8 text-center"
                      >
                        <span className="grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_-8px_var(--color-primary)]">
                          <Check className="h-8 w-8" />
                        </span>
                        <h3 className="mt-6 font-display text-2xl font-bold text-foreground">
                          {"You're all set!"}
                        </h3>
                        <p className="mt-3 max-w-xs text-pretty text-lg text-muted-foreground">
                          Thank you, {form.name.split(' ')[0]}! You&apos;ll get a text from us in a couple mins! Look out for that!
                        </p>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
