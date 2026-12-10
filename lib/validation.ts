export const REQUIRED = 'This field is required'

const BLOCKED_EMAIL_DOMAINS = ['test.com', 'example.com', 'abc.com']
const BLOCKED_EMAIL_LOCALS = ['asdf', 'asdfasdf', 'test', 'testing', 'tester', '123']

export function digitsOnly(v: string) {
  return v.replace(/\D/g, '')
}

export function formatPhone(raw: string) {
  const d = digitsOnly(raw).slice(0, 10)
  if (d.length <= 3) return d
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

export function getNameError(v: string) {
  const t = v.trim()
  if (!t) return REQUIRED
  if (t.length < 2 || !/^[a-zA-ZÀ-ÿ\s'’-]+$/.test(t)) return 'Please enter a valid name'
  return ''
}

export function getPhoneError(v: string) {
  const d = digitsOnly(v)
  if (!d) return REQUIRED
  if (
    d.length !== 10 ||
    /^[01]/.test(d) ||
    /^(\d)\1{9}$/.test(d) ||
    ['1234567890', '0987654321'].includes(d)
  ) {
    return 'Please enter a valid 10-digit phone number'
  }
  return ''
}

export function getEmailError(v: string) {
  const t = v.trim().toLowerCase()
  if (!t) return REQUIRED
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)) return 'Please enter a valid email'
  const [local, domain] = t.split('@')
  if (BLOCKED_EMAIL_DOMAINS.includes(domain) || BLOCKED_EMAIL_LOCALS.includes(local)) {
    return 'Please enter a valid email'
  }
  return ''
}

export function getZipError(v: string) {
  const t = v.trim()
  if (!t) return REQUIRED
  if (!/^\d{5}$/.test(t)) return 'Please enter a valid 5-digit zip code'
  return ''
}
