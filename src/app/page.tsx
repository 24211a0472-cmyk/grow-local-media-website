import { Hero } from '@/components/sections/Hero'
import { GrowthBottleneck } from '@/components/sections/GrowthBottleneck'
import { GrowthEngines } from '@/components/sections/GrowthEngines'
import { Services } from '@/components/sections/Services'
import { CreatorNetwork } from '@/components/sections/CreatorNetwork'
import { VideoFormats } from '@/components/sections/VideoFormats'
import { RegionalMarketing } from '@/components/sections/RegionalMarketing'
import { PackagesPreview } from '@/components/sections/PackagesPreview'
import { Process } from '@/components/sections/Process'
import { Industries } from '@/components/sections/Industries'
import { Portfolio } from '@/components/sections/Portfolio'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { FAQ } from '@/components/sections/FAQ'
import { ContactCTA } from '@/components/sections/ContactCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <GrowthBottleneck />
      <GrowthEngines />
      <Services />
      <CreatorNetwork />
      <VideoFormats />
      <RegionalMarketing />
      <PackagesPreview />
      <Process />
      <Industries compact />
      <Portfolio limit={3} />
      <AboutPreview />
      <FAQ />
      <ContactCTA />
    </>
  )
}
