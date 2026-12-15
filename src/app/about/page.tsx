import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { About } from '@/components/sections/About'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Grow Local Media is a B2B creator-led digital marketing and influencer agency helping brands plan and coordinate creator campaigns across India.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About GLM"
        title="Making Creator-Led Marketing More Accessible Across India."
        description="Grow Local Media helps brands acquire customers through the power of creators, short-form video content, regional storytelling and paid social amplification."
      />
      <About showHeading={false} />
      <ContactCTA />
    </>
  )
}
