'use client'

import { useState } from 'react'
import { Check, Languages } from 'lucide-react'
import { regionalLanguages, regionalNote, regionalServices } from '@/content/regions'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'
import { CtaLink } from '@/components/ui/CtaLink'

export function RegionalMarketing() {
  const [activeId, setActiveId] = useState(regionalLanguages[0].id)
  const active = regionalLanguages.find((language) => language.id === activeId) ?? regionalLanguages[0]

  return (
    <section id="regional" className="section-pad bg-cream">
      <div className="container-glm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow flex items-center gap-2.5 text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              Regional reach
            </p>
            <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              India Is More Than the Metro Market.
            </h2>
          </div>
          <p
            className="max-w-md text-[16px] leading-[1.75] text-body lg:col-span-5 lg:justify-self-end"
            data-reveal
          >
            Connect your brand with regional audiences through creators who understand the
            language, culture and buying behaviour of their communities.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-4">
            <p className="eyebrow mb-3 text-[9px] text-body/65">Choose a language</p>
            <div
              role="group"
              aria-label="Choose a campaign language"
              className="flex flex-col gap-2"
            >
              {regionalLanguages.map((language, index) => {
                const isActive = language.id === active.id
                return (
                  <button
                    key={language.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveId(language.id)
                      trackEvent('regional_language_select', { language: language.name })
                    }}
                    className={cn(
                      'group flex w-full items-center justify-between gap-4 border px-5 py-3.5 text-left transition-colors duration-200',
                      isActive
                        ? 'border-forest bg-white'
                        : 'border-line bg-white/55 hover:border-forest/40 hover:bg-white',
                    )}
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-body/55">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[1.2rem] font-bold tracking-[-0.03em] text-ink">
                        {language.name}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'text-[1.15rem] leading-none',
                        language.scriptClass,
                        isActive ? 'text-forest' : 'text-body/55',
                      )}
                    >
                      {language.nativeName}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              aria-live="polite"
              className="relative flex h-full flex-col justify-between overflow-hidden bg-forest p-7 text-white sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-52 w-52 rounded-full border border-white/10"
              />

              <div className="relative">
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <div>
                    <p className="eyebrow text-[10px] text-white/55">
                      Language lens · {active.name}
                    </p>
                    <p
                      className={cn(
                        'mt-4 font-semibold leading-none text-white',
                        active.scriptClass,
                        'text-[clamp(3.3rem,8vw,6.5rem)]',
                      )}
                    >
                      {active.nativeName}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-medium text-white/80">
                    <Languages aria-hidden="true" size={13} />
                    {active.name} creator campaign
                  </span>
                </div>
                <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-white/80 sm:text-base">
                  {active.summary}
                </p>
              </div>

              <div className="relative mt-10">
                <p className="eyebrow text-[9px] text-white/50">Creative workstream</p>
                <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                  {active.approach.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 border-t border-white/20 pt-3"
                    >
                      <span className="text-[10px] font-semibold tracking-[0.08em] text-white/50">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium leading-snug text-white">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-body/75" data-reveal>
          {regionalNote}
        </p>

        <div className="mt-12 grid gap-8 border-t border-forest/10 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow text-forest">Regional services</p>
            <h3 className="mt-3 max-w-[14ch] font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[2.25rem]">
              Built for the market, not just translated.
            </h3>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {regionalServices.map((service) => (
                <li key={service} className="flex items-start gap-2.5 text-[14.5px] text-ink">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-forest">
                    <Check aria-hidden="true" size={12} strokeWidth={2.5} />
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaLink
                href="/contact?service=Regional%20Marketing#enquiry-form"
                event="campaign_cta_click"
                eventLocation="regional-section"
              >
                Discuss a regional campaign
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
