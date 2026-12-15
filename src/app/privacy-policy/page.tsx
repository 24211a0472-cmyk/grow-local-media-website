import type { Metadata } from 'next'
import { siteConfig } from '@/content/site'
import { pageMetadata } from '@/lib/seo'
import { LegalPage, type LegalSection } from '@/components/ui/LegalPage'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'How Grow Local Media handles the information you share through this website and campaign enquiry form.',
  path: '/privacy-policy',
})

const sections: LegalSection[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      'This website is operated by Grow Local Media, a B2B creator-led digital marketing and influencer agency based in India. In this policy, “GLM”, “we”, “us” and “our” refer to Grow Local Media.',
      `For any question about this policy or your information, contact us at ${siteConfig.email} or ${siteConfig.phoneDisplay}.`,
    ],
  },
  {
    heading: 'Information you share with us',
    paragraphs: [
      'When you send a campaign enquiry, you may share your full name, brand or business name, business email, phone or WhatsApp number, product or website details, service required, preferred package, target market, preferred language, estimated budget, campaign objective, additional requirements and your consent to be contacted.',
      'You choose what to share. Some fields are required so we can understand and respond to your enquiry. Optional fields, such as estimated budget and additional requirements, can be left empty.',
    ],
  },
  {
    heading: 'How we use your information',
    bullets: [
      'To respond to your enquiry and communicate about your campaign goals.',
      'To prepare a creator shortlist, campaign plan and quotation.',
      'To coordinate a campaign if you choose to work with us.',
      'To keep appropriate business records and improve how we respond to enquiries.',
      'To meet legal or accounting obligations where they apply.',
    ],
  },
  {
    heading: 'Consent and your choices',
    paragraphs: [
      'We rely on the consent you give when you submit the enquiry form, and on our legitimate business needs to respond to you and manage our work. You can withdraw your consent at any time by contacting us.',
      'You can ask us to access, correct or delete the personal information you shared, or ask us to stop contacting you. We will respond within a reasonable time, subject to any records we must keep by law.',
    ],
  },
  {
    heading: 'Email delivery and service providers',
    paragraphs: [
      'Enquiry forms are delivered by email using a transactional email provider, Resend, to our business inbox. Hosting and infrastructure providers may process basic technical data such as IP address, browser type and request time to deliver and protect this website.',
      'We do not sell or rent your personal information. We share it only with service providers who help us run the website and respond to your enquiry, or where the law requires it.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    paragraphs: [
      'This website does not load third-party advertising or analytics trackers by default. It uses lightweight event hooks for actions such as clicking a campaign button or submitting an enquiry. These events stay in the browser unless a configured analytics tool is added later.',
      'If we add analytics tools in the future, we will update this policy and add consent controls where required.',
    ],
  },
  {
    heading: 'How long we keep information',
    paragraphs: [
      'We keep enquiry details for as long as needed to respond to you, manage any campaign discussion and maintain reasonable business records. After that, we delete or anonymise the information unless we need to keep it for a legal or accounting reason.',
    ],
  },
  {
    heading: 'Security',
    paragraphs: [
      'We use reasonable technical and organisational measures to protect the information you share. No method of transmission over the internet is completely secure, so please avoid sending sensitive financial or identity documents through the enquiry form.',
    ],
  },
  {
    heading: 'Changes to this policy',
    paragraphs: [
      'We may update this policy as our services or legal requirements change. The “last updated” date on this page shows when the latest version was published.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How Grow Local Media handles the information you share through this website and campaign enquiry form."
      sections={sections}
    />
  )
}
