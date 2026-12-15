import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const engines = [
  {
    number: '01',
    kicker: 'Creators',
    title: 'Vetted Influencer Collaborations',
    description:
      'Connect with creators selected for audience relevance, engagement quality, content clarity and geographic alignment.',
    image: '/images/service-influencer.webp',
    imageAlt: 'Illustrative image of three Indian creators collaborating around a table in a bright studio',
    href: '/services#influencer-marketing',
  },
  {
    number: '02',
    kicker: 'Content',
    title: 'Performance-Driven UGC',
    description:
      'Produce authentic product demos, unboxing reviews, direct-to-camera videos and outdoor wear-tests designed for short-form platforms.',
    image: '/images/service-ugc.webp',
    imageAlt: 'Illustrative image of an Indian creator filming a product demonstration at home',
    href: '/services#ugc-video-production',
  },
  {
    number: '03',
    kicker: 'Amplification',
    title: 'Paid and Regional Reach',
    description:
      'Amplify suitable creator content through paid social advertising, authorized creator whitelisting and vernacular storytelling.',
    image: '/images/service-paid.webp',
    imageAlt: 'Illustrative image of a phone on a tripod recording a product under a ring light',
    href: '/services#paid-social-advertising',
  },
]

export function GrowthEngines() {
  return (
    <section id="growth-engines" className="section-pad bg-cream">
      <div className="container-glm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow flex items-center gap-2.5 text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              Three growth engines
            </p>
            <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              One Partner. Three Growth Engines.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end" data-reveal>
            <p className="max-w-md text-[16px] leading-[1.75] text-body">
              Creator sourcing, content production and paid amplification, run by one team. One
              strategy from brief to live campaign.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-7">
          {engines.map((engine, index) => (
            <article
              key={engine.number}
              className={cn(
                'group',
                index === 1 && 'md:mt-10',
                index === 2 && 'md:mt-20',
              )}
              data-reveal
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={engine.image}
                  alt={engine.imageAlt}
                  fill
                  sizes="(min-width: 768px) 32vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 bg-cream/95 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-ink">
                  Engine {engine.number} · {engine.kicker}
                </span>
              </div>

              <div className="pt-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="max-w-[16ch] font-display text-[1.55rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink sm:text-[1.7rem]">
                    {engine.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-white"
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] leading-[1.72] text-body">{engine.description}</p>
                <Link
                  href={engine.href}
                  data-glm-event="engine_link_click"
                  data-glm-location={`engine-${engine.number}`}
                  className="link-underline mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest transition-colors hover:text-forest-dark"
                >
                  Explore this engine
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
