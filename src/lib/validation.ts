import { packages } from '@/content/packages'
import { contactServiceOptions } from '@/content/services'

export const contactPackageOptions = packages.map((item) => ({
  value: item.slug,
  label: item.name,
}))

export const languageOptions = [
  'English',
  'Telugu',
  'Tamil',
  'Hindi',
  'Marathi',
  'Bengali',
  'Multiple / Not sure',
] as const

export const budgetOptions = [
  'Not specified',
  'Under ₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000–₹2,50,000',
  '₹2,50,000+',
] as const

export type ContactInput = {
  fullName: string
  brandName: string
  email: string
  phone: string
  productUrl: string
  service: string
  packageSlug: string
  targetMarket: string
  language: string
  budget: string
  objective: string
  additional: string
  consent: boolean
  website?: string
  startedAt?: number
}

export type ContactField = Exclude<keyof ContactInput, 'website' | 'startedAt'>
export type ContactErrors = Partial<Record<ContactField, string>>

export const emptyContactValues: ContactInput = {
  fullName: '',
  brandName: '',
  email: '',
  phone: '',
  productUrl: '',
  service: '',
  packageSlug: '',
  targetMarket: '',
  language: '',
  budget: '',
  objective: '',
  additional: '',
  consent: false,
}

export const contactFieldLabels: Record<ContactField, string> = {
  fullName: 'Full name',
  brandName: 'Brand or business name',
  email: 'Business email',
  phone: 'Phone or WhatsApp number',
  productUrl: 'Product or website URL',
  service: 'Service required',
  packageSlug: 'Preferred package',
  targetMarket: 'Target city, state or market',
  language: 'Preferred language',
  budget: 'Estimated budget',
  objective: 'Campaign objective',
  additional: 'Additional requirements',
  consent: 'Consent',
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function isValidPhone(value: string): boolean {
  if (!/^[+\d][\d\s().-]{7,20}$/.test(value)) return false
  return value.replace(/\D/g, '').length >= 8
}

function isValidProductOrUrl(value: string): boolean {
  const looksLikeUrl =
    /^(https?:\/\/|www\.)/i.test(value) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(value)

  if (!looksLikeUrl) return true

  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    return Boolean(url.hostname.includes('.'))
  } catch {
    return false
  }
}

export function validateContact(input: Partial<ContactInput>): ContactErrors {
  const errors: ContactErrors = {}

  const fullName = text(input.fullName)
  if (fullName.length < 2) errors.fullName = 'Please enter your full name.'

  const brandName = text(input.brandName)
  if (brandName.length < 2) errors.brandName = 'Please enter your brand or business name.'

  const email = text(input.email)
  if (!email) {
    errors.email = 'Please enter your business email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Enter a valid business email address.'
  }

  const phone = text(input.phone)
  if (!phone) {
    errors.phone = 'Please enter your phone or WhatsApp number.'
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Enter a valid phone or WhatsApp number with at least 8 digits.'
  }

  const productUrl = text(input.productUrl)
  if (!productUrl) {
    errors.productUrl = 'Add your product or website. If it is not live yet, write “Not live yet”.'
  } else if (!isValidProductOrUrl(productUrl)) {
    errors.productUrl = 'Enter a valid product or website URL.'
  }

  const service = text(input.service)
  if (!service || !contactServiceOptions.includes(service as (typeof contactServiceOptions)[number])) {
    errors.service = 'Select the service you need.'
  }

  const packageSlug = text(input.packageSlug)
  if (!packageSlug || !packages.some((item) => item.slug === packageSlug)) {
    errors.packageSlug = 'Select a preferred package.'
  }

  const targetMarket = text(input.targetMarket)
  if (targetMarket.length < 2) {
    errors.targetMarket = 'Tell us the city, state or market you want to target.'
  }

  const language = text(input.language)
  if (!language || !languageOptions.includes(language as (typeof languageOptions)[number])) {
    errors.language = 'Select a preferred language.'
  }

  const budget = text(input.budget)
  if (budget && !budgetOptions.includes(budget as (typeof budgetOptions)[number])) {
    errors.budget = 'Select a valid budget option.'
  }

  const objective = text(input.objective)
  if (objective.length < 15) {
    errors.objective = 'Describe your campaign objective in at least 15 characters.'
  } else if (objective.length > 2000) {
    errors.objective = 'Keep the campaign objective under 2000 characters.'
  }

  if (text(input.additional).length > 2000) {
    errors.additional = 'Keep additional requirements under 2000 characters.'
  }

  if (input.consent !== true) {
    errors.consent = 'Please agree to the privacy policy so we can respond to your enquiry.'
  }

  return errors
}

export function coerceContactInput(raw: unknown): Partial<ContactInput> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const data = raw as Record<string, unknown>

  const stringField = (key: string, maxLength: number): string => text(data[key]).slice(0, maxLength)

  return {
    fullName: stringField('fullName', 160),
    brandName: stringField('brandName', 200),
    email: stringField('email', 320),
    phone: stringField('phone', 40),
    productUrl: stringField('productUrl', 500),
    service: stringField('service', 120),
    packageSlug: stringField('packageSlug', 120),
    targetMarket: stringField('targetMarket', 240),
    language: stringField('language', 80),
    budget: stringField('budget', 80),
    objective: stringField('objective', 2500),
    additional: stringField('additional', 2500),
    consent: data.consent === true,
    website: stringField('website', 200),
    startedAt:
      typeof data.startedAt === 'number' && Number.isFinite(data.startedAt)
        ? data.startedAt
        : undefined,
  }
}

export function packageName(slug: string): string {
  return packages.find((item) => item.slug === slug)?.name ?? slug
}
