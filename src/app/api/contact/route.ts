import { NextResponse } from 'next/server'
import { isEmailConfigured, sendEnquiryEmail } from '@/lib/email'
import {
  coerceContactInput,
  validateContact,
  type ContactInput,
} from '@/lib/validation'

export const dynamic = 'force-dynamic'

const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT = 6
const MIN_FILL_MS = 1500
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000

type RateEntry = { count: number; resetAt: number }
const rateLimitStore = new Map<string, RateEntry>()

function getClientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown'
  return request.headers.get('x-real-ip')?.trim() || 'unknown'
}

function checkRateLimit(key: string): boolean {
  const now = Date.now()
  for (const [entryKey, entry] of rateLimitStore) {
    if (entry.resetAt <= now) rateLimitStore.delete(entryKey)
  }

  const existing = rateLimitStore.get(key)
  if (!existing) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return true
  }

  if (existing.count >= RATE_LIMIT) return false
  existing.count += 1
  return true
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return true

  // Browsers send Sec-Fetch-Site on same-origin fetches. This stays reliable
  // behind reverse proxies that rewrite the Host headers.
  if (request.headers.get('sec-fetch-site')?.trim().toLowerCase() === 'same-origin') {
    return true
  }

  try {
    const originHost = new URL(origin).host
    const allowedHosts = new Set<string>([new URL(request.url).host])

    const host = request.headers.get('host')?.trim()
    if (host) allowedHosts.add(host)

    const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim()
    if (forwardedHost) allowedHosts.add(forwardedHost)

    const configuredSite = process.env.NEXT_PUBLIC_SITE_URL
    if (configuredSite) {
      allowedHosts.add(new URL(configuredSite).host)
    }

    return allowedHosts.has(originHost)
  } catch {
    return false
  }
}

function errorResponse(
  status: number,
  message: string,
  extra: Record<string, unknown> = {},
) {
  return NextResponse.json({ ok: false, message, ...extra }, { status })
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return errorResponse(
      403,
      'This request could not be verified. Please refresh the page and try again.',
      { code: 'ORIGIN_REJECTED' },
    )
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return errorResponse(400, 'Invalid request. Please refresh the page and try again.')
  }

  const input = coerceContactInput(raw)

  // Honeypot: silently accept bots without sending an email.
  if (input.website) {
    return NextResponse.json({ ok: true })
  }

  const now = Date.now()
  if (typeof input.startedAt !== 'number') {
    return errorResponse(400, 'The form session is missing. Please refresh the page and try again.', {
      code: 'FORM_SESSION_MISSING',
    })
  }

  const elapsed = now - input.startedAt
  if (elapsed < MIN_FILL_MS || elapsed > MAX_FORM_AGE_MS) {
    return errorResponse(
      400,
      'The form was submitted too quickly or the page has been open too long. Please try again.',
      { code: 'FORM_TIMING' },
    )
  }

  if (!checkRateLimit(getClientKey(request))) {
    return errorResponse(
      429,
      'Too many enquiries from this connection. Please wait a few minutes or contact us by email or WhatsApp.',
      { code: 'RATE_LIMITED' },
    )
  }

  const fields = validateContact(input)
  if (Object.keys(fields).length > 0) {
    return errorResponse(400, 'Please check the highlighted fields and try again.', {
      code: 'VALIDATION_ERROR',
      fields,
    })
  }

  if (!isEmailConfigured()) {
    return errorResponse(
      503,
      'Email delivery is not configured yet. Please email or WhatsApp us directly.',
      { code: 'EMAIL_NOT_CONFIGURED' },
    )
  }

  const data = input as ContactInput
  const result = await sendEnquiryEmail({
    ...data,
    consent: true,
  })

  if (!result.ok) {
    return errorResponse(
      502,
      'The server could not send your enquiry right now. Please try again or contact us directly.',
      { code: 'EMAIL_SEND_FAILED' },
    )
  }

  return NextResponse.json({ ok: true })
}
