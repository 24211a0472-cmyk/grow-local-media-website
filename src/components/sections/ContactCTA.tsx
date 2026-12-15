import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '@/content/site'
import { CtaLink } from '@/components/ui/CtaLink'

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-forest text-white" data-reveal>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-[26rem] w-[26rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-[17rem] w-[17rem] rounded-full border border-white/10"
      />

      <div className="container-glm section-pad-sm relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow flex items-center gap-2.5 text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              Start a conversation
            </p>
            <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(2.5rem,5.6vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.055em] text-white">
              PLAN YOUR CAMPAIGN.
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-white/80 sm:text-[17px]">
              Tell us about your product, your audience and your campaign goals. Let’s build a
              creator-led campaign around your next growth opportunity.
            </p>
            <p className="mt-6 max-w-xl font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.015em] text-white/90">
              Your next growth opportunity could start with one creator collaboration.
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <CtaLink
              href="/contact"
              variant="light"
              size="lg"
              event="campaign_cta_click"
              eventLocation="closing-cta"
              className="w-full sm:w-auto"
            >
              Plan Your Campaign
            </CtaLink>
            <p className="mt-4 text-center text-xs leading-relaxed text-white/55 sm:text-left">
              Tailored creator shortlist and quotation within 24 hours.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/85 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
          <a
            href={`mailto:${siteConfig.email}`}
            data-glm-event="email_click"
            data-glm-location="closing-cta"
            className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
          >
            <Mail aria-hidden="true" size={15} className="shrink-0" />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.phoneHref}
            data-glm-event="phone_click"
            data-glm-location="closing-cta"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Phone aria-hidden="true" size={15} className="shrink-0" />
            {siteConfig.phoneDisplay}
          </a>
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-glm-event="whatsapp_click"
            data-glm-location="closing-cta"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <MessageCircle aria-hidden="true" size={15} className="shrink-0" />
            WhatsApp
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden="true" size={15} className="shrink-0" />
            {siteConfig.serviceArea}
          </span>
        </div>
      </div>
    </section>
  )
}
