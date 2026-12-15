import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { CreatorNetwork } from '@/components/sections/CreatorNetwork'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMetadata({
  title: 'Creator Network',
  description:
    'See how GLM evaluates creators for audience relevance, engagement quality, content clarity, geographic alignment, language suitability and brand safety.',
  path: '/creators',
})

export default function CreatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Creator Network"
        title="Creator Reach, Matched to Your Market."
        description="Every creator is evaluated before a campaign brief goes out. GLM focuses on audience quality and market relevance rather than follower count alone."
      />
      <CreatorNetwork showHeader={false} />
      <ContactCTA />
    </>
  )
}
