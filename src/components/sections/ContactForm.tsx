'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import type { FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { siteConfig } from '@/content/site'
import { contactServiceOptions } from '@/content/services'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'
import {
  budgetOptions,
  contactPackageOptions,
  emptyContactValues,
  languageOptions,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from '@/lib/validation'

type ContactFormProps = {
  emailConfigured: boolean
  initialService?: string
  initialPackageSlug?: string
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const fieldOrder: ContactField[] = [
  'fullName',
  'brandName',
  'email',
  'phone',
  'productUrl',
  'service',
  'packageSlug',
  'targetMarket',
  'language',
  'budget',
  'objective',
  'additional',
  'consent',
]

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-[12px] leading-snug text-[#b42318]">
      {message}
    </p>
  )
}

function buildFallbackMailto(values: ContactInput): string {
  const subject = `Campaign enquiry — ${values.brandName.trim() || 'New brand'}`
  const lines = [
    ['Full name', values.fullName],
    ['Brand / business', values.brandName],
    ['Business email', values.email],
    ['Phone / WhatsApp', values.phone],
    ['Product or website', values.productUrl],
    ['Service required', values.service],
    [
      'Preferred package',
      contactPackageOptions.find((item) => item.value === values.packageSlug)?.label ?? '',
    ],
    ['Target city / state / market', values.targetMarket],
    ['Preferred language', values.language],
    ['Estimated budget', values.budget || 'Not specified'],
    ['Campaign objective', values.objective],
    ['Additional requirements', values.additional || 'None provided'],
  ]
    .filter(([, value]) => value && value.trim())
    .map(([label, value]) => `${label}: ${value}`)

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

export function ContactForm({
  emailConfigured,
  initialService = '',
  initialPackageSlug = '',
}: ContactFormProps) {
  const initialValues = useMemo<ContactInput>(
    () => ({
      ...emptyContactValues,
      service: initialService,
      packageSlug: initialPackageSlug,
    }),
    [initialService, initialPackageSlug],
  )

  const [values, setValues] = useState<ContactInput>(initialValues)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formError, setFormError] = useState<string | null>(null)
  const [submittedName, setSubmittedName] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const startedAtRef = useRef<number>(Date.now())

  const fallbackMailto = useMemo(() => buildFallbackMailto(values), [values])

  function updateField(field: ContactField, value: string | boolean) {
    setValues((previous) => ({ ...previous, [field]: value }) as ContactInput)
    setErrors((previous) => {
      if (!previous[field]) return previous
      const next = { ...previous }
      delete next[field]
      return next
    })
  }

  function handleBlur(field: ContactField) {
    const nextErrors = validateContact(values)
    if (nextErrors[field]) {
      setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }))
    }
  }

  function focusFirstError(nextErrors: ContactErrors) {
    const firstField = fieldOrder.find((field) => nextErrors[field])
    if (!firstField) return
    window.requestAnimationFrame(() => {
      document.getElementById(`contact-${firstField}`)?.focus()
    })
  }

  function resetForm() {
    setValues(initialValues)
    setErrors({})
    setFormError(null)
    setHoneypot('')
    setSubmittedName('')
    setStatus('idle')
    startedAtRef.current = Date.now()
    window.requestAnimationFrame(() => {
      document.getElementById('contact-fullName')?.focus()
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validateContact(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('error')
      setFormError('Please fix the highlighted fields and try again.')
      focusFirstError(nextErrors)
      trackEvent('contact_form_error', { reason: 'validation' })
      return
    }

    setStatus('submitting')
    setFormError(null)
    setErrors({})
    trackEvent('contact_form_submit', {
      service: values.service,
      package: values.packageSlug,
    })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          website: honeypot,
          startedAt: startedAtRef.current,
        }),
      })

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean
            code?: string
            message?: string
            fields?: ContactErrors
          }
        | null

      if (response.ok && data?.ok) {
        setSubmittedName(values.fullName.trim().split(/\s+/)[0] || 'there')
        setStatus('success')
        trackEvent('contact_form_success', {
          service: values.service,
          package: values.packageSlug,
        })
        return
      }

      setStatus('error')
      if (data?.fields) {
        setErrors(data.fields)
        focusFirstError(data.fields)
      }

      if (response.status === 503 || data?.code === 'EMAIL_NOT_CONFIGURED') {
        setFormError(
          'Email delivery is not configured yet, so your message was not sent. Please email or WhatsApp us using the links here or beside this form.',
        )
      } else if (response.status === 429) {
        setFormError(
          data?.message ||
            'Too many enquiries from this connection. Please wait a few minutes or contact us directly.',
        )
      } else {
        setFormError(
          data?.message ||
            'The server could not send your enquiry right now. Please try again or contact us directly.',
        )
      }

      trackEvent('contact_form_error', {
        reason: data?.code || `http_${response.status}`,
      })
    } catch {
      setStatus('error')
      setFormError(
        'We could not reach the server. Check your connection and try again, or contact us directly.',
      )
      trackEvent('contact_form_error', { reason: 'network' })
    }
  }

  if (status === 'success') {
    return (
      <div
        id="enquiry-form"
        className="border border-forest/15 bg-white p-7 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mist text-forest">
          <Check aria-hidden="true" size={22} strokeWidth={2.4} />
        </span>
        <p className="eyebrow mt-6 text-forest">Enquiry received</p>
        <h2 className="mt-3 font-display text-[clamp(2rem,4vw,2.8rem)] font-extrabold leading-[1] tracking-[-0.05em] text-ink">
          Thank you, {submittedName}.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-body">
          Your campaign brief has reached the GLM team. We will review your product, audience and
          goals, then reply with a tailored creator shortlist and quotation within 24 hours.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex h-12 items-center justify-center rounded-full border border-forest/35 px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-forest hover:bg-cream"
          >
            Send another enquiry
          </button>
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-glm-event="whatsapp_click"
            data-glm-location="contact-success"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
          >
            WhatsApp us
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
      </div>
    )
  }

  return (
    <div id="enquiry-form" className="border border-line bg-white p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="eyebrow text-forest">Campaign enquiry</p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink">
            Tell us about your next campaign.
          </h2>
        </div>
        <span className="hidden shrink-0 rounded-full border border-line bg-cream px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-body sm:inline-flex">
          No fixed packages
        </span>
      </div>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-body">
        Share a few details and we will build a tailored creator shortlist and quotation around
        your goals. Fields marked <span className="text-forest">*</span> are required.
      </p>

      {!emailConfigured ? (
        <div className="mt-5 border border-forest/20 bg-mist/60 p-4 text-[13px] leading-relaxed text-body">
          <p className="font-semibold text-ink">Online email delivery is not configured yet.</p>
          <p className="mt-1">
            The form will not send until the server email settings are added. You can{' '}
            <a
              href={fallbackMailto}
              data-glm-event="email_click"
              data-glm-location="contact-config-notice"
              className="font-semibold text-forest underline underline-offset-2"
            >
              email your brief
            </a>{' '}
            or{' '}
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-glm-event="whatsapp_click"
              data-glm-location="contact-config-notice"
              className="font-semibold text-forest underline underline-offset-2"
            >
              WhatsApp us
            </a>{' '}
            directly.
          </p>
        </div>
      ) : null}

      {formError ? (
        <div
          role="alert"
          className="mt-5 border border-[#b42318]/25 bg-[#fdf3f2] p-4 text-[13px] leading-relaxed text-[#7a1c14]"
        >
          <p className="font-semibold">Your enquiry was not sent.</p>
          <p className="mt-1">{formError}</p>
          <p className="mt-2">
            Try again, or{' '}
            <a
              href={fallbackMailto}
              data-glm-event="email_click"
              data-glm-location="contact-error"
              className="font-semibold underline underline-offset-2"
            >
              email us directly
            </a>{' '}
            or{' '}
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-glm-event="whatsapp_click"
              data-glm-location="contact-error"
              className="font-semibold underline underline-offset-2"
            >
              message us on WhatsApp
            </a>
            .
          </p>
        </div>
      ) : null}

      <form noValidate onSubmit={handleSubmit} className="mt-7">
        <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-fullName"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Full name <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              className="field"
              placeholder="Your name"
              value={values.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              onBlur={() => handleBlur('fullName')}
              aria-required="true"
              aria-invalid={errors.fullName ? true : undefined}
              aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
            />
            <FieldError id="contact-fullName-error" message={errors.fullName} />
          </div>

          <div>
            <label
              htmlFor="contact-brandName"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Brand / business name <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <input
              id="contact-brandName"
              name="brandName"
              type="text"
              autoComplete="organization"
              className="field"
              placeholder="Your brand or business"
              value={values.brandName}
              onChange={(event) => updateField('brandName', event.target.value)}
              onBlur={() => handleBlur('brandName')}
              aria-required="true"
              aria-invalid={errors.brandName ? true : undefined}
              aria-describedby={errors.brandName ? 'contact-brandName-error' : undefined}
            />
            <FieldError id="contact-brandName-error" message={errors.brandName} />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Business email <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              className="field"
              placeholder="you@brand.com"
              value={values.email}
              onChange={(event) => updateField('email', event.target.value)}
              onBlur={() => handleBlur('email')}
              aria-required="true"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Phone / WhatsApp number <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className="field"
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              onBlur={() => handleBlur('phone')}
              aria-required="true"
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            />
            <FieldError id="contact-phone-error" message={errors.phone} />
          </div>

          <div>
            <label
              htmlFor="contact-productUrl"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Product or website URL <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <input
              id="contact-productUrl"
              name="productUrl"
              type="text"
              inputMode="url"
              autoComplete="url"
              className="field"
              placeholder="https://yourbrand.com/product"
              value={values.productUrl}
              onChange={(event) => updateField('productUrl', event.target.value)}
              onBlur={() => handleBlur('productUrl')}
              aria-required="true"
              aria-invalid={errors.productUrl ? true : undefined}
              aria-describedby={
                errors.productUrl
                  ? 'contact-productUrl-hint contact-productUrl-error'
                  : 'contact-productUrl-hint'
              }
            />
            <p id="contact-productUrl-hint" className="mt-1.5 text-[11.5px] leading-snug text-body/70">
              Not live yet? Write “Not live yet” and tell us about the product.
            </p>
            <FieldError id="contact-productUrl-error" message={errors.productUrl} />
          </div>

          <div>
            <label
              htmlFor="contact-targetMarket"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Target city / state / market <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <input
              id="contact-targetMarket"
              name="targetMarket"
              type="text"
              className="field"
              placeholder="e.g. Hyderabad, Telangana or Pan-India"
              value={values.targetMarket}
              onChange={(event) => updateField('targetMarket', event.target.value)}
              onBlur={() => handleBlur('targetMarket')}
              aria-required="true"
              aria-invalid={errors.targetMarket ? true : undefined}
              aria-describedby={errors.targetMarket ? 'contact-targetMarket-error' : undefined}
            />
            <FieldError id="contact-targetMarket-error" message={errors.targetMarket} />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Service required <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-service"
                name="service"
                className="field"
                value={values.service}
                onChange={(event) => updateField('service', event.target.value)}
                onBlur={() => handleBlur('service')}
                aria-required="true"
                aria-invalid={errors.service ? true : undefined}
                aria-describedby={errors.service ? 'contact-service-error' : undefined}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {contactServiceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-body/60"
              />
            </div>
            <FieldError id="contact-service-error" message={errors.service} />
          </div>

          <div>
            <label
              htmlFor="contact-packageSlug"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Preferred package <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-packageSlug"
                name="packageSlug"
                className="field"
                value={values.packageSlug}
                onChange={(event) => updateField('packageSlug', event.target.value)}
                onBlur={() => handleBlur('packageSlug')}
                aria-required="true"
                aria-invalid={errors.packageSlug ? true : undefined}
                aria-describedby={errors.packageSlug ? 'contact-packageSlug-error' : undefined}
              >
                <option value="" disabled>
                  Select a package
                </option>
                {contactPackageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-body/60"
              />
            </div>
            <FieldError id="contact-packageSlug-error" message={errors.packageSlug} />
          </div>

          <div>
            <label
              htmlFor="contact-language"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Preferred language <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-language"
                name="language"
                className="field"
                value={values.language}
                onChange={(event) => updateField('language', event.target.value)}
                onBlur={() => handleBlur('language')}
                aria-required="true"
                aria-invalid={errors.language ? true : undefined}
                aria-describedby={errors.language ? 'contact-language-error' : undefined}
              >
                <option value="" disabled>
                  Select a language
                </option>
                {languageOptions.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-body/60"
              />
            </div>
            <FieldError id="contact-language-error" message={errors.language} />
          </div>

          <div>
            <label
              htmlFor="contact-budget"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Estimated budget{' '}
              <span className="font-normal text-body/65">(optional)</span>
            </label>
            <div className="relative">
              <select
                id="contact-budget"
                name="budget"
                className="field"
                value={values.budget}
                onChange={(event) => updateField('budget', event.target.value)}
                aria-invalid={errors.budget ? true : undefined}
                aria-describedby={errors.budget ? 'contact-budget-error' : undefined}
              >
                {budgetOptions.map((option) => (
                  <option key={option} value={option === 'Not specified' ? '' : option}>
                    {option === 'Not specified' ? 'Not specified' : option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-body/60"
              />
            </div>
            <FieldError id="contact-budget-error" message={errors.budget} />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-objective"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Campaign objective <span aria-hidden="true" className="text-forest">*</span>
            </label>
            <textarea
              id="contact-objective"
              name="objective"
              className="field"
              rows={4}
              placeholder="What do you want this campaign to achieve? Tell us about the product, audience and outcome you have in mind."
              value={values.objective}
              onChange={(event) => updateField('objective', event.target.value)}
              onBlur={() => handleBlur('objective')}
              aria-required="true"
              aria-invalid={errors.objective ? true : undefined}
              aria-describedby={errors.objective ? 'contact-objective-error' : undefined}
            />
            <FieldError id="contact-objective-error" message={errors.objective} />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-additional"
              className="mb-2 block text-[12.5px] font-semibold text-ink"
            >
              Additional requirements{' '}
              <span className="font-normal text-body/65">(optional)</span>
            </label>
            <textarea
              id="contact-additional"
              name="additional"
              className="field"
              rows={3}
              placeholder="Launch dates, creator preferences, platforms, usage rights or anything else we should know."
              value={values.additional}
              onChange={(event) => updateField('additional', event.target.value)}
              aria-invalid={errors.additional ? true : undefined}
              aria-describedby={errors.additional ? 'contact-additional-error' : undefined}
            />
            <FieldError id="contact-additional-error" message={errors.additional} />
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="contact-consent" className="flex items-start gap-3 text-[13px] leading-relaxed text-body">
            <input
              id="contact-consent"
              name="consent"
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#286747]"
              checked={values.consent}
              onChange={(event) => updateField('consent', event.target.checked)}
              aria-required="true"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            />
            <span>
              I agree that Grow Local Media may contact me about this enquiry. I have read the{' '}
              <Link
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              . <span aria-hidden="true" className="text-forest">*</span>
            </span>
          </label>
          <FieldError id="contact-consent-error" message={errors.consent} />
        </div>

        <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="order-2 max-w-xs text-[11.5px] leading-relaxed text-body/70 sm:order-1">
            We use your details only to respond to this enquiry and prepare your proposal.
          </p>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className={cn(
              'group order-1 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-70 sm:order-2 sm:w-auto',
            )}
          >
            {status === 'submitting' ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white"
                />
                Sending your brief…
              </>
            ) : (
              <>
                Request My Campaign Proposal
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
