import { Check } from 'lucide-react'
import { CtaLink } from '@/components/ui/CtaLink'
import { Logo } from '@/components/ui/Logo'

const focusPoints = [
  'Creator-first approach',
  'Performance-focused creative',
  'Regional market understanding',
  'Structured campaign execution',
  'Pan-India service coverage',
]

export function AboutPreview() {
  return (
    <section className="section-pad-sm border-t border-forest/10 bg-mist">
      <div className="container-glm">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-4" data-reveal>
            <div className="relative overflow-hidden border border-forest/10 bg-white p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-forest/10"
              />
              <div className="relative flex items-center justify-between">
                <span className="eyebrow text-[10px] text-forest">About GLM</span>
                <span className="h-2 w-2 rounded-full bg-forest" />
              </div>
              <div className="relative py-8">
                <Logo size="lg" />
              </div>
              <p className="relative font-display text-[1.15rem] font-bold leading-tight tracking-[-0.025em] text-ink">
                Creators. Content. Growth.
              </p>
              <p className="relative mt-2 text-xs text-body">Powered by Gadadas.Tech</p>
            </div>
          </div>

          <div className="lg:col-span-8" data-reveal>
            <p className="eyebrow flex items-center gap-2.5 text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              About GLM
            </p>
            <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              Making Creator-Led Marketing More Accessible Across India.
            </h2>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.8] text-body">
              Grow Local Media is a B2B creator-led digital marketing and influencer agency built
              around a simple idea: connect brands with the creators and communities that matter to
              their growth. We bring influencer sourcing, performance-focused UGC, regional
              storytelling and paid advertising together under one coordinated process.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5">
              {focusPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-[13px] font-medium text-ink">
                  <Check
                    aria-hidden="true"
                    size={13}
                    strokeWidth={2.4}
                    className="shrink-0 text-forest"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CtaLink
                href="/about"
                variant="outline"
                size="sm"
                event="about_view_more"
                eventLocation="about-preview"
              >
                More About GLM
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
