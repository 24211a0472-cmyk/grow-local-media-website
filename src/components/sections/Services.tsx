import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  Check,
  Clapperboard,
  Languages,
  Megaphone,
  Sparkles,
  Users,
} from 'lucide-react'
import { services, type ServiceIconKey } from '@/content/services'
import { cn } from '@/lib/utils'

const serviceIcons = {
  users: Users,
  clapperboard: Clapperboard,
  megaphone: Megaphone,
  languages: Languages,
  sparkles: Sparkles,
} satisfies Record<ServiceIconKey, typeof Users>

type ServicesProps = {
  showHeader?: boolean
}

export function Services({ showHeader = true }: ServicesProps) {
  return (
    <section id="services" className="section-pad border-y border-line bg-white">
      <div className="container-glm">
        {!showHeader ? <h2 className="sr-only">Services overview</h2> : null}
        {showHeader ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8" data-reveal>
              <p className="eyebrow flex items-center gap-2.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                Services
              </p>
              <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                Everything Your Brand Needs to Grow Through Creators.
              </h2>
            </div>
            <p
              className="max-w-md text-[16px] leading-[1.75] text-body lg:col-span-4 lg:justify-self-end"
              data-reveal
            >
              Five connected services. Use one, or bring them together into a single creator-led
              campaign.
            </p>
          </div>
        ) : null}

        <div className={cn('grid gap-6 md:grid-cols-2 xl:grid-cols-6', showHeader && 'mt-12')}>
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon]
            const spanClass =
              index < 2
                ? 'xl:col-span-3'
                : index === services.length - 1
                  ? 'md:col-span-2 xl:col-span-2'
                  : 'xl:col-span-2'

            return (
              <article
                key={service.slug}
                className={cn(
                  'group flex flex-col border border-line bg-white transition-colors hover:border-forest/35',
                  spanClass,
                )}
                data-reveal
              >
                <div
                  className={cn(
                    'relative overflow-hidden bg-mist',
                    index < 2 || index === services.length - 1
                      ? 'aspect-[16/10]'
                      : 'aspect-[4/3]',
                  )}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 34vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-white/95 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-ink">
                    <Icon aria-hidden="true" size={12} className="text-forest" />
                    Service {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-[1.45rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink sm:text-[1.6rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-body">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-line pt-5">
                    <p className="eyebrow text-[9px] text-body/65">Key deliverables</p>
                    <ul className="mt-3 space-y-2">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2 text-[13px] leading-snug text-ink"
                        >
                          <Check
                            aria-hidden="true"
                            size={13}
                            strokeWidth={2.3}
                            className="mt-0.5 shrink-0 text-forest"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-7">
                    <Link
                      href={`/services#${service.slug}`}
                      data-glm-event="service_explore_click"
                      data-glm-location={`services-${service.slug}`}
                      className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-forest-dark"
                    >
                      Explore Service
                      <ArrowUpRight
                        aria-hidden="true"
                        size={15}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
