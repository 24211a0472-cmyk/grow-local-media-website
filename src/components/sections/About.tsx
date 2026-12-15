import { Check } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'

const focusAreas = [
  {
    title: 'Creator-first approach',
    description: 'Creator fit comes before outreach.',
  },
  {
    title: 'Performance-focused creative',
    description: 'Content built to earn attention and action.',
  },
  {
    title: 'Regional market understanding',
    description: 'Language, culture and local buying habits.',
  },
  {
    title: 'Structured campaign execution',
    description: 'One team, clear steps, tracked deliverables.',
  },
  {
    title: 'Pan-India service coverage',
    description: 'Campaign planning across Indian markets.',
  },
]

const aboutParagraphs = [
  'Grow Local Media is a B2B creator-led digital marketing and influencer agency built around a simple idea: connect brands with the creators and communities that matter to their growth.',
  'By bringing together influencer sourcing, performance-focused UGC, regional storytelling and paid advertising, GLM helps brands plan and coordinate campaigns across India’s diverse markets.',
  'From D2C product promotions to local business visibility and state-wise creator rollouts, our approach combines creative execution with structured campaign management.',
  'Our focus is simple: relevant creators, compelling content and meaningful audience connections.',
]

type AboutProps = {
  showHeading?: boolean
}

export function About({ showHeading = true }: AboutProps) {
  return (
    <section id="about" className="section-pad bg-mist">
      <div className="container-glm">
        {!showHeading ? <h2 className="sr-only">About Grow Local Media</h2> : null}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5" data-reveal>
            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-forest/10 bg-white p-7 sm:p-9 lg:min-h-[460px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-forest/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full border border-forest/10"
              />

              <div className="relative flex items-center justify-between">
                <span className="eyebrow text-[10px] text-forest">About GLM</span>
                <span className="h-2 w-2 rounded-full bg-forest" />
              </div>

              <div className="relative py-10">
                <Logo size="xl" />
              </div>

              <div className="relative">
                <p className="font-display text-[1.35rem] font-bold leading-tight tracking-[-0.03em] text-ink">
                  Creators. Content. Growth.
                </p>
                <p className="mt-2 text-sm text-body">Turn creator content into customer growth.</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                  <span className="text-xs text-body">Grow Local Media</span>
                  <span className="text-[11px] font-semibold text-ink">
                    Powered by Gadadas.Tech
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {showHeading ? (
              <div data-reveal>
                <p className="eyebrow flex items-center gap-2.5 text-forest">
                  <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                  About GLM
                </p>
                <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                  Making Creator-Led Marketing More Accessible Across India.
                </h2>
              </div>
            ) : null}

            <div className="mt-6 space-y-4" data-reveal>
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-[15.5px] leading-[1.8] text-body">
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2" data-reveal>
              {focusAreas.map((area) => (
                <li key={area.title} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-forest">
                    <Check aria-hidden="true" size={12} strokeWidth={2.5} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-snug text-ink">{area.title}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-body">{area.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
