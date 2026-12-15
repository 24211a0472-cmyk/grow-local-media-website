import { siteConfig } from '@/content/site'
import type { ContactInput } from '@/lib/validation'
import { packageName } from '@/lib/validation'

const RESEND_ENDPOINT = 'https://api.resend.com/emails'

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim())
}

function toEmail(): string {
  return process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

type EmailPayload = Omit<ContactInput, 'website' | 'startedAt'> & { consent: true }

export async function sendEnquiryEmail(
  data: EmailPayload,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const from = process.env.CONTACT_FROM_EMAIL?.trim()

  if (!apiKey || !from) {
    return { ok: false, error: 'Email delivery is not configured.' }
  }

  const rows: Array<[string, string]> = [
    ['Full name', data.fullName],
    ['Brand / business', data.brandName],
    ['Business email', data.email],
    ['Phone / WhatsApp', data.phone],
    ['Product or website', data.productUrl],
    ['Service required', data.service],
    ['Preferred package', packageName(data.packageSlug)],
    ['Target city / state / market', data.targetMarket],
    ['Preferred language', data.language],
    ['Estimated budget', data.budget || 'Not specified'],
    ['Campaign objective', data.objective],
    ['Additional requirements', data.additional || 'None provided'],
  ]

  const textBody = rows.map(([label, value]) => `${label}: ${value}`).join('\n')
  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px 8px 0;vertical-align:top;color:#555b57;font-size:13px;white-space:nowrap;">${escapeHtml(label)}</td><td style="padding:8px 0;vertical-align:top;color:#111111;font-size:14px;">${escapeHtml(value).replace(/\n/g, '<br />')}</td></tr>`,
    )
    .join('')

  const html = `<div style="background:#f7f8f4;padding:28px;font-family:Arial,Helvetica,sans-serif;"><div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e1e6e0;"><div style="background:#286747;padding:22px 28px;color:#ffffff;"><p style="margin:0;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;">Grow Local Media</p><h1 style="margin:8px 0 0;font-size:24px;line-height:1.2;">New campaign enquiry</h1></div><div style="padding:24px 28px;"><table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">${htmlRows}</table><p style="margin:22px 0 0;color:#555b57;font-size:12px;line-height:1.6;">Sent from the Grow Local Media website enquiry form. Reply directly to this email to contact ${escapeHtml(data.fullName)}.</p></div></div></div>`

  const subject = `New campaign enquiry — ${oneLine(data.brandName)}`

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [toEmail()],
        reply_to: data.email,
        subject,
        text: `New campaign enquiry\n\n${textBody}\n\nSent from the Grow Local Media website.`,
        html,
      }),
    })

    const body = (await response.json().catch(() => null)) as { id?: string; message?: string } | null

    if (!response.ok || !body?.id) {
      console.error('Resend email failed:', response.status, body?.message || 'Unknown error')
      return { ok: false, error: 'The email provider did not accept the message.' }
    }

    return { ok: true, id: body.id }
  } catch (error) {
    console.error('Resend request error:', error instanceof Error ? error.message : 'Unknown error')
    return { ok: false, error: 'The email provider could not be reached.' }
  }
}
