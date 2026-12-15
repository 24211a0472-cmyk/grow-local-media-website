import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { industries } from '@/content/industries'
import { cn } from '@/lib/utils'

const spanClasses = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-6',
  'md:col-span-2 lg:col-span-6',
]

type IndustriesProps = {
  compact?: boolean
}

export function Industries({ compact = false }: IndustriesProps) {
  return (
    <section id="industries" className="section-pad border-y border-line bg-white">
      <div className="container-glm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow flex items-center gap-2.5 text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              Industries we support
            </p>
            <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              Creator-Led Growth Across Industries.
            </h2>
          </div>
          <p
            className="max-w-md text-[16px] leading-[1.75] text-body lg:col-span-5 lg:justify-self-end"
            data-reveal
          >
            Different categories need different stories. These are the ways creator content can
            help your brand show up in the feed.
          </p>
        </div>

        {compact ? (
          <div className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {industries.map((industry, index) => (
              <article key={industry.slug} data-reveal>
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex h-7 min-w-[28px] items-center justify-center bg-white/95 px-2 font-display text-[11px] font-extrabold tracking-[0.04em] text-ink">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="pt-3.5">
                  <h3 className="font-display text-[1.15rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink">
                    {industry.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.65] text-body">{industry.description}</p>
                </div>
              </article>
            ))}

            <article
              className="relative flex flex-col justify-between overflow-hidden bg-forest p-5 text-white sm:p-6"
              data-reveal
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10"
              />
              <div className="relative">
                <p className="eyebrow text-[9px] text-white/55">Your category</p>
                <h3 className="mt-3 max-w-[14ch] font-display text-[1.45rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                  Not listed? Tell us what you sell.
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-white/70">
                  If your customer is on Reels, Shorts or Facebook, creator content can help.
                </p>
              </div>
              <Link
                href="/contact?service=Complete%20Campaign%20Management#enquiry-form"
                data-glm-event="campaign_cta_click"
                data-glm-location="industries-cta"
                className="relative mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                Plan a campaign
                <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
            </article>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-5 gap-y-9 md:grid-cols-2 lg:grid-cols-12">
            {industries.map((industry, index) => (
              <article key={industry.slug} className={cn(spanClasses[index])} data-reveal>
                <div className="relative aspect-[16/10] overflow-hidden bg-mist">
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex h-7 min-w-[28px] items-center justify-center bg-white/95 px-2 font-display text-[11px] font-extrabold tracking-[0.04em] text-ink">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="pt-4">
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"
                    />
                    <h3 className="font-display text-[1.25rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink sm:text-[1.4rem]">
                      {industry.name}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-md pl-[18px] text-sm leading-[1.7] text-body">
                    {industry.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-body/70" data-reveal>
          These are areas where creator-led campaigns can help. They are not claims of completed
          client work or prior experience in a category.
        </p>
      </div>
    </section>
  )
}
