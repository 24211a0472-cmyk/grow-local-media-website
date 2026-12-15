import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { portfolioBySlug, portfolioItems } from '@/content/portfolio'
import { pageMetadata } from '@/lib/seo'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { CtaLink } from '@/components/ui/CtaLink'
import { PageHero } from '@/components/ui/PageHero'

type WorkDetailPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return portfolioItems.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const item = portfolioBySlug[slug]
  if (!item) {
    return { title: 'Campaign concept not found' }
  }

  return pageMetadata({
    title: item.title,
    description: `${item.description} Sample campaign concept from Grow Local Media.`,
    path: `/work/${item.slug}`,
  })
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params
  const item = portfolioBySlug[slug]
  if (!item) notFound()

  const noteLines = [
    'Built around a clear content hook and a native platform format.',
    'Designed to be adapted for creator availability, language and market.',
    'Can be paired with paid amplification once usage rights are agreed.',
  ]

  return (
    <>
      <div className="border-b border-line bg-cream">
        <div className="container-glm py-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-body">
            <Link href="/" className="transition-colors hover:text-forest">
              Home
            </Link>
            <span aria-hidden="true" className="text-body/40">
              /
            </span>
            <Link href="/work" className="transition-colors hover:text-forest">
              Our Work
            </Link>
            <span aria-hidden="true" className="text-body/40">
              /
            </span>
            <span aria-current="page" className="text-ink">
              {item.title}
            </span>
          </nav>
        </div>
      </div>

      <PageHero
        eyebrow="Our Work · Sample Campaign Concept"
        title={item.title}
        description={item.description}
      >
        <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-forest">
          <span className="h-1.5 w-1.5 rounded-full bg-forest" />
          Sample Campaign Concept
        </span>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-glm">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7" data-reveal>
              <div className="relative aspect-[3/2] overflow-hidden bg-mist">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-white/40 bg-cream/95 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                  Sample Campaign Concept
                </span>
              </div>

              <div className="mt-8 border border-line bg-cream/50 p-6 sm:p-8" data-reveal>
                <p className="eyebrow text-[10px] text-forest">What this concept shows</p>
                <h2 className="mt-3 max-w-[22ch] font-display text-[1.7rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2rem]">
                  A clear idea, built for a creator to make it their own.
                </h2>
                <ul className="mt-5 space-y-3">
                  {noteLines.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                      <Check
                        aria-hidden="true"
                        size={15}
                        strokeWidth={2.3}
                        className="mt-0.5 shrink-0 text-forest"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-body/75">
                  Real campaign images, video links and verified performance results can be added
                  to this page later. No results are shown here because none have been supplied.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5" data-reveal>
              <div className="border border-line bg-white p-6 sm:p-8 lg:sticky lg:top-28">
                <p className="eyebrow text-[10px] text-forest">Campaign details</p>
                <h2 className="mt-3 font-display text-[1.8rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-ink">
                  {item.title}
                </h2>

                <dl className="mt-6 space-y-4 border-t border-line pt-5">
                  <div>
                    <dt className="eyebrow text-[9px] text-body/60">Industry</dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">{item.industry}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-[9px] text-body/60">Platforms</dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">
                      {item.platforms.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-[9px] text-body/60">Content type</dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">{item.contentType}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-[9px] text-body/60">Campaign objective</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink">{item.objective}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-[9px] text-body/60">Campaign description</dt>
                    <dd className="mt-1.5 text-sm leading-[1.75] text-body">{item.description}</dd>
                  </div>
                </dl>

                {item.videoUrl ? (
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="eyebrow text-[9px] text-body/60">Campaign video</p>
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-glm-event="portfolio_video_click"
                      data-glm-location={`work-${item.slug}`}
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline underline-offset-4"
                    >
                      Watch the campaign video
                      <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  </div>
                ) : null}

                {item.results && item.results.length > 0 ? (
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="eyebrow text-[9px] text-body/60">Verified results</p>
                    <ul className="mt-2 space-y-1.5">
                      {item.results.map((result) => (
                        <li key={result} className="text-sm leading-relaxed text-ink">
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="mt-7 border-t border-line pt-6">
                  <CtaLink
                    href="/contact?service=Complete%20Campaign%20Management&package=custom-campaign#enquiry-form"
                    size="md"
                    className="w-full"
                    event="campaign_cta_click"
                    eventLocation={`work-detail-${item.slug}`}
                  >
                    Plan a Campaign Like This
                  </CtaLink>
                  <Link
                    href="/work"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-body transition-colors hover:text-forest"
                  >
                    <ArrowLeft aria-hidden="true" size={15} />
                    Back to Our Work
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
