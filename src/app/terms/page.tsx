import type { Metadata } from 'next'
import { siteConfig } from '@/content/site'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/ui/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Terms & Conditions',
  description:
    'Terms for using the Grow Local Media website, requesting a campaign quotation and working with our team.',
  path: '/terms',
})

const sections: LegalSection[] = [
  {
    heading: 'Using this website',
    paragraphs: [
      'This website is operated by Grow Local Media. By using it, you agree to these terms. If you do not agree, please do not use the website.',
      'The content on this website is for general information about our services. We may update, change or remove content at any time without notice.',
    ],
  },
  {
    heading: 'Campaign packages and quotations',
    paragraphs: [
      'Campaign packages describe possible campaign structures. They are starting points, not fixed offers. All packages are quoted on request and can be customized based on creator availability, deliverables and campaign requirements.',
      'A quotation may separate GLM service fees, creator fees, content production, usage rights and paid-media budgets. A quotation is valid for the period stated in it. No campaign is confirmed until both sides accept a written scope and quotation.',
    ],
  },
  {
    heading: 'No guaranteed results',
    paragraphs: [
      'Creator-led marketing depends on many factors, including the product, offer, audience, platform, timing and creator performance. We do not guarantee any specific reach, engagement, leads, sales or return on investment unless a separate written agreement says otherwise.',
    ],
  },
  {
    heading: 'Creator content and usage rights',
    paragraphs: [
      'Ownership and licence rights for creator content are set out in the applicable creator agreement and campaign scope. Paid-media usage and creator whitelisting permissions must be agreed and authorized before activation.',
    ],
  },
  {
    heading: 'Illustrative content',
    paragraphs: [
      'Images, creator profiles and campaign cards on this website are illustrative unless labelled as verified client work. “Sample Campaign Concept” labels mean the idea is a demonstration and does not represent a completed client campaign or performance result.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'The Grow Local Media name, logo, website design, text and original graphics belong to Grow Local Media or are used with permission. You may not copy or reuse them for commercial purposes without written permission. Third-party names and marks remain the property of their owners.',
    ],
  },
  {
    heading: 'Third-party links',
    paragraphs: [
      'This website may link to third-party pages or services, such as WhatsApp or social platforms. We do not control those services and are not responsible for their content, terms or privacy practices.',
    ],
  },
  {
    heading: 'Limitation of liability',
    paragraphs: [
      'To the extent permitted by law, Grow Local Media is not liable for indirect or consequential loss arising from use of this website or reliance on its general content. Nothing in these terms limits liability that cannot be limited by applicable law.',
    ],
  },
  {
    heading: 'Governing law',
    paragraphs: [
      'These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of the competent courts in India.',
      `If you have a question about these terms, contact us at ${siteConfig.email} or ${siteConfig.phoneDisplay}.`,
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The terms for using this website, requesting a campaign quotation and working with Grow Local Media."
      sections={sections}
    />
  )
}
