import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { CampaignPackages } from '@/components/sections/CampaignPackages'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMetadata({
  title: 'Campaign Packages',
  description:
    'Compare GLM campaign structures: Balanced Growth, Medium Reach, Maximum Reach, Premium Reach and Custom Campaign. Every package is quoted on request.',
  path: '/packages',
})

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Campaign Packages"
        title="Campaign Packages Built Around Your Growth Goals."
        description="Choose a campaign structure that matches your reach objectives, audience and market. Every package is customizable based on creator availability and campaign requirements."
      />
      <CampaignPackages showHeader={false} />
      <ContactCTA />
    </>
  )
}
