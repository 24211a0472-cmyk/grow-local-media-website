import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { Portfolio } from '@/components/sections/Portfolio'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMetadata({
  title: 'Our Work',
  description:
    'Explore sample creator campaign concepts from Grow Local Media, including unboxing, regional launches, fashion wear-tests, food, beauty and multi-creator promotions.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Creative Campaigns That Bring Products Closer to People."
        description="A look at the formats and campaign ideas GLM can build. Every concept below is clearly marked as a sample and does not represent a completed client campaign."
      />
      <Portfolio showHeader={false} />
      <ContactCTA />
    </>
  )
}
