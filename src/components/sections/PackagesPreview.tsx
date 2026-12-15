import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { packages } from '@/content/packages'
import { CtaLink } from '@/components/ui/CtaLink'

export function PackagesPreview() {
  return (
    <section id="packages-preview" className="section-pad border-y border-line bg-white">
      <div className="container-glm">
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
          <div className="lg:col-span-4 lg:justify-self-end" data-reveal>
            <p className="max-w-md text-[15.5px] leading-[1.75] text-body">
              Choose a structure that matches your reach goals. Every package is quoted on request
              and can be customized around creator availability.
            </p>
            <div className="mt-5">
              <CtaLink
                href="/packages"
                variant="outline"
                size="sm"
                event="packages_view_all"
                eventLocation="packages-preview"
              >
                Compare All Packages
              </CtaLink>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.12em] text-body/60 sm:hidden">
          Swipe to explore packages →
        </p>

        <div className="no-scrollbar -mx-5 mt-4 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 xl:grid-cols-5">
          {packages.map((item) => (
            <article
              key={item.slug}
              className="flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col border border-line bg-cream/40 p-5 transition-colors hover:border-forest/35 sm:w-auto sm:max-w-none"
              data-reveal
            >
              <p className="eyebrow text-[9px] text-body/60">Package {item.number}</p>
              <h3 className="mt-2 font-display text-[1.08rem] font-extrabold uppercase leading-[1.08] tracking-[-0.03em] text-ink">
                {item.name}
              </h3>
              <p className="mt-3 text-[13px] font-semibold leading-snug text-ink">
                {item.creatorSummary}
              </p>
              <p className="mt-1 text-[11.5px] text-body">{item.mixNote}</p>
              <p className="mt-4 text-[12px] leading-[1.65] text-body">{item.objective}</p>
              <div className="mt-auto pt-5">
                <Link
                  href={`/contact?package=${item.slug}#enquiry-form`}
                  data-glm-event="package_quote_click"
                  data-glm-location={`packages-preview-${item.slug}`}
                  data-glm-package={item.slug}
                  className="link-underline inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-forest transition-colors hover:text-forest-dark"
                >
                  Request a Quote
                  <ArrowUpRight aria-hidden="true" size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-body/70">
          Prices are quoted on request. Quotations separate GLM service fees, creator fees, content
          production, usage rights and paid-media budgets.
        </p>
      </div>
    </section>
  )
}
