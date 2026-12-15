import type { Metadata } from 'next'
import Image from 'next/image'
import {
  Check,
  Clapperboard,
  Languages,
  Megaphone,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { services, type ServiceIconKey } from '@/content/services'
import { pageMetadata } from '@/lib/seo'
import { cn } from '@/lib/utils'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { Industries } from '@/components/sections/Industries'
import { Services } from '@/components/sections/Services'
import { CtaLink } from '@/components/ui/CtaLink'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMetadata({
  title: 'Services',
  description:
    'Explore GLM services: influencer marketing, performance UGC and video production, paid social advertising, regional creator campaigns and social media marketing.',
  path: '/services',
})

const serviceIcons: Record<ServiceIconKey, LucideIcon> = {
  users: Users,
  clapperboard: Clapperboard,
  megaphone: Megaphone,
  languages: Languages,
  sparkles: Sparkles,
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything Your Brand Needs to Grow Through Creators."
        description="Five connected services. Use one, or bring creator sourcing, content production and paid amplification together into one campaign."
      />

      <Services showHeader={false} />

      <section className="section-pad border-t border-line bg-cream">
        <div className="container-glm">
          <div className="grid gap-6 border-b border-line pb-9 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <p className="eyebrow flex items-center gap-2.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                In detail
              </p>
              <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold leading-[1] tracking-[-0.05em] text-ink">
                Choose the support that fits your next stage.
              </h2>
            </div>
            <p
              className="max-w-md text-[15.5px] leading-[1.75] text-body lg:col-span-5 lg:justify-self-end"
              data-reveal
            >
              Each service can run on its own. Most brands get the strongest result when creator
              content and paid amplification are planned together.
            </p>
          </div>

          <div>
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon]
              const isReversed = index % 2 === 1
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="grid gap-8 border-b border-line py-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-center lg:gap-12"
                  data-reveal
                >
                  <div
                    className={cn(
                      'relative aspect-[4/3] overflow-hidden bg-mist lg:col-span-5',
                      isReversed && 'lg:order-2',
                    )}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 bg-cream/95 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                      Service {service.number}
                    </span>
                  </div>

                  <div className={cn('lg:col-span-7', isReversed && 'lg:order-1')}>
                    <div className="flex items-center gap-3 text-forest">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white">
                        <Icon aria-hidden="true" size={18} strokeWidth={1.9} />
                      </span>
                      <span className="eyebrow text-[10px]">What GLM handles</span>
                    </div>

                    <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.03] tracking-[-0.045em] text-ink">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.8] text-body">
                      {service.longDescription}
                    </p>

                    <div className="mt-7 grid gap-7 sm:grid-cols-2">
                      <div>
                        <p className="eyebrow text-[9px] text-body/65">Key deliverables</p>
                        <ul className="mt-3 space-y-2.5">
                          {service.deliverables.map((deliverable) => (
                            <li
                              key={deliverable}
                              className="flex items-start gap-2 text-sm leading-snug text-ink"
                            >
                              <Check
                                aria-hidden="true"
                                size={14}
                                strokeWidth={2.3}
                                className="mt-0.5 shrink-0 text-forest"
                              />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="eyebrow text-[9px] text-body/65">Good for</p>
                        <p className="mt-3 text-sm leading-[1.75] text-ink">{service.goodFor}</p>
                      </div>
                    </div>

                    <div className="mt-8">
                      <CtaLink
                        href={`/contact?service=${encodeURIComponent(service.contactService)}#enquiry-form`}
                        event="campaign_cta_click"
                        eventLocation={`service-detail-${service.slug}`}
                      >
                        Discuss this service
                      </CtaLink>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <Industries />
      <ContactCTA />
    </>
  )
}
