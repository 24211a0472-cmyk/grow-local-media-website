import type { Metadata } from 'next'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { packages } from '@/content/packages'
import { contactServiceOptions } from '@/content/services'
import { siteConfig } from '@/content/site'
import { isEmailConfigured } from '@/lib/email'
import { pageMetadata } from '@/lib/seo'
import { ContactForm } from '@/components/sections/ContactForm'
import { CtaLink } from '@/components/ui/CtaLink'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Plan a creator-led campaign with Grow Local Media. Share your product, audience and goals for a tailored creator shortlist and quotation.',
  path: '/contact',
})

type ContactPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function singleValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? ''
  return value ?? ''
}

function isContactService(value: string): value is (typeof contactServiceOptions)[number] {
  return contactServiceOptions.includes(value as (typeof contactServiceOptions)[number])
}

const nextSteps = [
  {
    title: 'We review your brief',
    description: 'We look at your product, audience, market and campaign goal.',
  },
  {
    title: 'We match creators',
    description: 'We evaluate creator fit, language, geography and brand safety.',
  },
  {
    title: 'You receive a proposal',
    description: 'A tailored creator shortlist, campaign plan and clear quotation.',
  },
]

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams
  const serviceParam = singleValue(params.service)
  const packageParam = singleValue(params.package)

  const initialService = isContactService(serviceParam) ? serviceParam : ''
  const initialPackageSlug = packages.some((item) => item.slug === packageParam)
    ? packageParam
    : ''
  const emailConfigured = isEmailConfigured()

  const formKey = `${initialService}|${initialPackageSlug}`

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Ready to Grow Local?"
        description="Tell us about your product, your audience and your campaign goals. Let’s build a creator-led campaign around your next growth opportunity."
      />

      <section className="section-pad border-b border-line bg-white">
        <div className="container-glm">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-5">
              <div className="border border-line bg-cream/60 p-6 sm:p-8" data-reveal>
                <p className="eyebrow text-forest">Contact details</p>
                <h2 className="mt-3 font-display text-[1.9rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-ink sm:text-[2.25rem]">
                  Talk to our team.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-[1.75] text-body">
                  Prefer to write directly? Use any of these. We reply with clear next steps, not a
                  generic sales deck.
                </p>

                <ul className="mt-6 divide-y divide-line border-y border-line">
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      data-glm-event="email_click"
                      data-glm-location="contact-page"
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-forest">
                          <Mail aria-hidden="true" size={17} strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0">
                          <span className="eyebrow block text-[9px] text-body/60">Email</span>
                          <span className="mt-1 block break-all text-sm font-semibold text-ink transition-colors group-hover:text-forest">
                            {siteConfig.email}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={16}
                        className="shrink-0 text-forest/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.phoneHref}
                      data-glm-event="phone_click"
                      data-glm-location="contact-page"
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-forest">
                          <Phone aria-hidden="true" size={17} strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0">
                          <span className="eyebrow block text-[9px] text-body/60">
                            Phone / WhatsApp
                          </span>
                          <span className="mt-1 block text-sm font-semibold text-ink transition-colors group-hover:text-forest">
                            {siteConfig.phoneDisplay}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={16}
                        className="shrink-0 text-forest/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-glm-event="whatsapp_click"
                      data-glm-location="contact-page"
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-forest">
                          <MessageCircle aria-hidden="true" size={17} strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0">
                          <span className="eyebrow block text-[9px] text-body/60">WhatsApp</span>
                          <span className="mt-1 block text-sm font-semibold text-ink transition-colors group-hover:text-forest">
                            Message our team
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={16}
                        className="shrink-0 text-forest/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                      />
                    </a>
                  </li>
                </ul>

                <p className="mt-5 flex items-center gap-2 text-sm text-body">
                  <MapPin aria-hidden="true" size={15} className="shrink-0 text-forest" />
                  Service coverage: {siteConfig.serviceArea}
                </p>
              </div>

              <div className="mt-5 bg-forest p-6 text-white sm:p-8" data-reveal>
                <p className="eyebrow text-[10px] text-white/55">What happens next</p>
                <h2 className="mt-3 max-w-[16ch] font-display text-[1.9rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-[2.2rem]">
                  From brief to shortlist.
                </h2>

                <ol className="mt-6 space-y-5">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 text-[10px] font-semibold text-white/80">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="font-display text-[15px] font-bold leading-snug tracking-[-0.015em] text-white">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-white/70">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="mt-6 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/65">
                  Your tailored creator shortlist and quotation are offered within 24 hours.
                  Quotations separate GLM service fees, creator fees, content production, usage
                  rights and paid-media budgets.
                </p>
              </div>
            </aside>

            <div className="lg:col-span-7">
              <ContactForm
                key={formKey}
                emailConfigured={emailConfigured}
                initialService={initialService}
                initialPackageSlug={initialPackageSlug}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream py-10">
        <div className="container-glm flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="max-w-2xl font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-extrabold leading-tight tracking-[-0.035em] text-ink">
            Your next growth opportunity could start with one creator collaboration.
          </p>
          <CtaLink
            href="#enquiry-form"
            size="lg"
            event="campaign_cta_click"
            eventLocation="contact-closing"
            className="shrink-0"
          >
            Let’s Plan Your Campaign
          </CtaLink>
        </div>
      </section>
    </>
  )
}
