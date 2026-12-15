import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { Process } from '@/components/sections/Process'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMetadata({
  title: 'Our Process',
  description:
    'See how Grow Local Media moves from brand brief to live creator campaign in five clear steps, with structured coordination and reporting.',
  path: '/process',
})

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="From Brief to Live Campaign in Five Steps."
        description="A clear path from your first brief to creator content going live, with one team coordinating the work and a summary at the end."
      />
      <Process showHeader={false} />
      <ContactCTA />
    </>
  )
}
