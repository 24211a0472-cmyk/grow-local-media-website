import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { portfolioItems } from '@/content/portfolio'
import { cn } from '@/lib/utils'
import { CtaLink } from '@/components/ui/CtaLink'

const spanClasses = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-6',
  'lg:col-span-6',
]

type PortfolioProps = {
  showHeader?: boolean
  limit?: number
}

export function Portfolio({ showHeader = true, limit }: PortfolioProps) {
  const isPreview = typeof limit === 'number'
  const items = isPreview ? portfolioItems.slice(0, limit) : portfolioItems

  return (
    <section id="work" className="section-pad bg-cream">
      <div className="container-glm">
        {!showHeader ? <h2 className="sr-only">Our work</h2> : null}
        {showHeader ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <p className="eyebrow flex items-center gap-2.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                Our work
              </p>
              <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                Creative Campaigns That Bring Products Closer to People.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end" data-reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                Sample Campaign Concepts
              </span>
              <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-body">
                These concepts show how creator-led campaigns can take shape. Every card is a
                sample concept, not a completed client campaign.
              </p>
            </div>
          </div>
        ) : (
          <div
            className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            data-reveal
          >
            <p className="max-w-2xl text-sm leading-relaxed text-body">
              Every card below is a sample campaign concept. Real campaign images, video links and
              verified results can be added here as assets and permissions become available.
            </p>
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-forest/20 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              Sample concepts only
            </span>
          </div>
        )}

        <div
          className={cn(
            isPreview
              ? 'grid gap-x-6 gap-y-12 md:grid-cols-3'
              : 'grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12',
            showHeader && 'mt-12',
          )}
        >
          {items.map((item, index) => (
            <article
              key={item.slug}
              className={isPreview ? '' : spanClasses[index]}
              data-reveal
            >
              <Link
                href={`/work/${item.slug}`}
                data-glm-event="portfolio_open"
                data-glm-location={`portfolio-${item.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes={
                      isPreview
                        ? '(min-width: 768px) 33vw, 100vw'
                        : '(min-width: 1024px) 55vw, (min-width: 768px) 50vw, 100vw'
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-white/40 bg-cream/95 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                    Sample Campaign Concept
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.11em] text-body/65">
                    <span>{item.industry}</span>
                    <span className="text-forest">·</span>
                    <span>{item.platforms[0]}</span>
                    <span className="text-forest">·</span>
                    <span>{item.contentType}</span>
                  </div>
                  <div className="mt-2.5 flex items-start justify-between gap-5">
                    <h3 className="max-w-[24ch] font-display text-[1.45rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink transition-colors group-hover:text-forest sm:text-[1.65rem]">
                      {item.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-white"
                    >
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-xl text-sm leading-[1.7] text-body">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest">
                    View campaign concept
                    <ArrowUpRight
                      aria-hidden="true"
                      size={14}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {isPreview ? (
          <div className="mt-10" data-reveal>
            <CtaLink
              href="/work"
              variant="outline"
              event="work_view_all"
              eventLocation="portfolio-preview"
            >
              Explore All Campaign Concepts
            </CtaLink>
          </div>
        ) : null}
      </div>
    </section>
  )
}
