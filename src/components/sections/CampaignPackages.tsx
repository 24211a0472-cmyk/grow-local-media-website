import { Check, Settings2, SlidersHorizontal, Users } from 'lucide-react'
import {
  packageInclusions,
  packages,
  quotationComponents,
  type CampaignPackage,
} from '@/content/packages'
import { cn } from '@/lib/utils'
import { CtaLink } from '@/components/ui/CtaLink'

function MixDots({ item }: { item: CampaignPackage }) {
  if (item.isCustom) {
    return (
      <span className="shrink-0 rounded-full border border-forest/20 bg-mist px-2.5 py-1 text-[10px] font-semibold text-forest">
        Flexible
      </span>
    )
  }

  return (
    <div className="flex shrink-0 items-end gap-1" aria-hidden="true">
      {Array.from({ length: item.medium ?? 0 }).map((_, index) => (
        <span
          key={`medium-${index}`}
          className="h-4 w-4 rounded-full border border-forest/40 bg-mist"
        />
      ))}
      {Array.from({ length: item.large ?? 0 }).map((_, index) => (
        <span key={`large-${index}`} className="h-6 w-6 rounded-full bg-forest" />
      ))}
    </div>
  )
}

function StandardPackageCard({ item }: { item: CampaignPackage }) {
  return (
    <article
      className="flex h-full flex-col border border-line bg-white p-6 transition-colors hover:border-forest/35"
      data-reveal
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-[10px] text-body/60">Package {item.number}</p>
          <h3 className="mt-2.5 font-display text-[1.45rem] font-extrabold uppercase leading-[1.05] tracking-[-0.035em] text-ink">
            {item.name}
          </h3>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mist text-forest">
          <Users aria-hidden="true" size={17} strokeWidth={1.9} />
        </span>
      </div>

      <div className="mt-5 border-t border-line pt-5">
        <div className="flex items-end justify-between gap-3">
          <p className="text-sm font-semibold leading-snug text-ink">{item.creatorSummary}</p>
          <MixDots item={item} />
        </div>
        <p className="mt-1.5 text-xs text-body">{item.mixNote}</p>
      </div>

      <div className="mt-5">
        <p className="eyebrow text-[9px] text-forest">Ideal objective</p>
        <p className="mt-2 text-[14px] font-medium leading-snug text-ink">{item.objective}</p>
      </div>

      <p className="mt-3 text-sm leading-[1.7] text-body">{item.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="border border-line bg-cream px-2 py-1 text-[10px] font-medium text-body"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-body">
        <span>Investment</span>
        <span className="font-semibold text-ink">Request a Quote</span>
      </div>
      <p className="mt-3 flex items-start gap-2 text-[12px] leading-snug text-body">
        <Settings2 aria-hidden="true" size={13} className="mt-0.5 shrink-0 text-forest" />
        <span>{item.customization}</span>
      </p>

      <div className="mt-auto pt-5">
        <CtaLink
          href={`/contact?package=${item.slug}#enquiry-form`}
          variant="outline"
          size="md"
          className="w-full"
          event="package_quote_click"
          eventLocation={`packages-${item.slug}`}
          eventPackage={item.slug}
        >
          Request a Quote
        </CtaLink>
      </div>
    </article>
  )
}

type CampaignPackagesProps = {
  showHeader?: boolean
}

export function CampaignPackages({ showHeader = true }: CampaignPackagesProps) {
  const standardPackages = packages.filter((item) => !item.isCustom)
  const customPackage = packages.find((item) => item.isCustom)

  return (
    <section id="packages" className="section-pad border-y border-line bg-white">
      <div className="container-glm">
        {!showHeader ? <h2 className="sr-only">Campaign packages</h2> : null}
        {showHeader ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8" data-reveal>
              <p className="eyebrow flex items-center gap-2.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                Campaign packages
              </p>
              <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                Campaign Packages Built Around Your Growth Goals.
              </h2>
            </div>
            <p
              className="max-w-md text-[16px] leading-[1.75] text-body lg:col-span-4 lg:justify-self-end"
              data-reveal
            >
              Choose a campaign structure that matches your reach objectives, audience and market.
              Every package is customizable based on creator availability and campaign
              requirements.
            </p>
          </div>
        ) : null}

        <div
          className={cn(
            'grid gap-5 md:grid-cols-2 xl:grid-cols-4',
            showHeader && 'mt-12',
          )}
        >
          {standardPackages.map((item) => (
            <StandardPackageCard key={item.slug} item={item} />
          ))}
        </div>

        {customPackage ? (
          <article
            className="mt-5 grid gap-6 border border-forest/20 bg-mist/70 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
            data-reveal
          >
            <div className="lg:col-span-4">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                  <SlidersHorizontal aria-hidden="true" size={18} strokeWidth={1.9} />
                </span>
                <div>
                  <p className="eyebrow text-[10px] text-forest">
                    Package {customPackage.number} · Built around you
                  </p>
                  <h3 className="mt-2 font-display text-[1.55rem] font-extrabold uppercase leading-[1.05] tracking-[-0.035em] text-ink">
                    {customPackage.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-ink">
                    {customPackage.creatorSummary}
                  </p>
                  <p className="mt-1 text-xs text-body">{customPackage.mixNote}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="eyebrow text-[9px] text-forest">Ideal objective</p>
              <p className="mt-2 text-[14.5px] font-medium leading-snug text-ink">
                {customPackage.objective}
              </p>
              <p className="mt-2.5 text-sm leading-[1.7] text-body">{customPackage.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {customPackage.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-forest/15 bg-white px-2 py-1 text-[10px] font-medium text-body"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <p className="flex items-start gap-2 text-[12px] leading-snug text-body">
                <Settings2 aria-hidden="true" size={13} className="mt-0.5 shrink-0 text-forest" />
                <span>{customPackage.customization}</span>
              </p>
              <p className="mt-3 text-xs text-body">
                Investment: <span className="font-semibold text-ink">Request a Quote</span>
              </p>
              <div className="mt-4">
                <CtaLink
                  href={`/contact?package=${customPackage.slug}#enquiry-form`}
                  size="md"
                  className="w-full"
                  event="package_quote_click"
                  eventLocation={`packages-${customPackage.slug}`}
                  eventPackage={customPackage.slug}
                >
                  Request a Quote
                </CtaLink>
              </div>
            </div>
          </article>
        ) : null}

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="bg-forest p-7 text-white sm:p-9 lg:col-span-5" data-reveal>
            <p className="eyebrow text-[10px] text-white/55">Every package includes</p>
            <h3 className="mt-3 max-w-[16ch] font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-white sm:text-[2.2rem]">
              One coordinated team, from shortlist to report.
            </h3>
            <ul className="mt-7 space-y-3.5">
              {packageInclusions.map((inclusion) => (
                <li key={inclusion} className="flex items-start gap-3 text-[15px] text-white/90">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/12 text-white">
                    <Check aria-hidden="true" size={12} strokeWidth={2.4} />
                  </span>
                  <span>{inclusion}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="border border-line bg-cream/50 p-7 sm:p-9 lg:col-span-7"
            data-reveal
          >
            <p className="eyebrow text-[10px] text-forest">How quotations are structured</p>
            <h3 className="mt-3 max-w-[20ch] font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[2.2rem]">
              Clear costs, kept separate.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-body">
              Every campaign is quoted on request. Your proposal shows each cost clearly, so you
              can see what goes to creators, what goes to production and what goes to advertising.
            </p>

            <div className="mt-7 grid gap-x-7 gap-y-5 sm:grid-cols-2">
              {quotationComponents.map((component) => (
                <div key={component.title} className="border-t border-line pt-3.5">
                  <h4 className="font-display text-[15px] font-bold tracking-[-0.02em] text-ink">
                    {component.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-[1.65] text-body">
                    {component.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-body/75">
              Final pricing depends on creator availability, deliverables, usage rights and campaign
              scope. No fixed price is shown because every creator mix is different.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
