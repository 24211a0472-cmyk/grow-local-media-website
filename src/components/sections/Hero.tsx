import Image from 'next/image'
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clapperboard,
  MapPin,
  Megaphone,
  Volume2,
} from 'lucide-react'
import { CtaLink } from '@/components/ui/CtaLink'

const trustIndicators = [
  { icon: MapPin, label: 'Pan-India Campaign Coverage' },
  { icon: BadgeCheck, label: 'Vetted Creator Collaborations' },
  { icon: Clapperboard, label: 'Short-Form Video Production' },
  { icon: Megaphone, label: 'Paid Social Amplification' },
]

const briefLines = [
  'Medium + Large creator mix',
  'Product demo hook',
  'Paid usage approved',
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pb-16 pt-9 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-[4.25rem]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-24 h-[34rem] w-[34rem] rounded-full bg-mist/75"
      />

      <div className="container-glm relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-white/75 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
              </span>
              <span className="eyebrow text-[10px] text-ink">
                Creator-led growth · Pan-India
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.75rem,7.1vw,5rem)] font-extrabold leading-[0.93] tracking-[-0.058em] text-ink lg:text-[clamp(3.3rem,4.9vw,5rem)]">
              Turn Creator
              <span className="block">Content Into</span>
              <span className="relative inline-block">
                <span className="relative z-10">Customer Growth</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-[0.08em] left-0 right-0 z-0 h-[0.2em] -rotate-[0.8deg] bg-forest/20"
                />
                <span className="text-forest">.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-[34rem] text-[16px] leading-[1.75] text-body sm:text-[17px]">
              From influencer collaborations and performance-driven UGC to regional storytelling
              and paid social amplification, Grow Local Media helps Indian brands connect with the
              right audiences and scale beyond traditional marketing.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CtaLink
                href="/contact"
                size="lg"
                event="campaign_cta_click"
                eventLocation="hero"
              >
                Plan a Campaign
              </CtaLink>
              <CtaLink
                href="/services"
                variant="outline"
                size="lg"
                event="services_explore_click"
                eventLocation="hero"
              >
                Explore Our Services
              </CtaLink>
            </div>

            <ul className="mt-9 grid max-w-lg grid-cols-1 gap-x-6 gap-y-3 border-t border-line pt-6 sm:grid-cols-2">
              {trustIndicators.map((item) => {
                const Icon = item.icon
                return (
                  <li
                    key={item.label}
                    className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-ink"
                  >
                    <Icon
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.9}
                      className="mt-0.5 shrink-0 text-forest"
                    />
                    <span>{item.label}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto h-[480px] w-full max-w-[560px] sm:h-[580px] lg:h-[620px] lg:max-w-[590px]">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-square w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-forest/10"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mist"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 600 560"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M44 152C140 68 310 34 504 98"
                  stroke="#286747"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                  strokeDasharray="4 8"
                  strokeLinecap="round"
                />
                <path
                  d="M480 79L505 99L478 114"
                  stroke="#286747"
                  strokeOpacity="0.42"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="absolute left-[44%] top-[1.5%] z-30 hidden items-center gap-2 rounded-full border border-forest/15 bg-white px-3 py-2 text-[10px] font-semibold text-forest shadow-card sm:inline-flex">
                <span>Hook</span>
                <span className="text-forest/35">→</span>
                <span>Demo</span>
                <span className="text-forest/35">→</span>
                <span>CTA</span>
              </div>

              {/* Main vertical video frame */}
              <div className="absolute right-[3%] top-0 z-20 aspect-[9/16] w-[48%] max-w-[265px] rotate-[2deg] overflow-hidden rounded-[26px] border-[5px] border-ink bg-ink shadow-[0_30px_70px_-20px_rgba(17,17,17,0.45)] sm:rounded-[32px]">
                <Image
                  src="/images/creator-beauty.webp"
                  alt="Illustrative Indian beauty creator filming a skincare product demonstration on a smartphone"
                  fill
                  priority
                  sizes="(min-width: 1024px) 265px, 46vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/25"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5 text-white">
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] backdrop-blur-sm">
                    Reel
                  </span>
                  <Volume2 aria-hidden="true" size={14} />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3.5 text-white sm:p-4">
                  <p className="font-display text-[13px] font-bold leading-snug tracking-[-0.015em] sm:text-[15px]">
                    Product demo, filmed at home
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium backdrop-blur-sm">
                      Telugu
                    </span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium backdrop-blur-sm">
                      Sample frame
                    </span>
                  </div>
                </div>
              </div>

              {/* Small profile-style frame */}
              <div className="absolute left-0 top-[5%] z-10 aspect-[4/5] w-[35%] max-w-[185px] -rotate-[3deg] overflow-hidden rounded-[18px] border-4 border-white bg-white shadow-[0_22px_50px_-22px_rgba(17,17,17,0.4)]">
                <Image
                  src="/images/creator-food.webp"
                  alt="Illustrative Indian food creator filming a dish in a cafe kitchen"
                  fill
                  sizes="(min-width: 1024px) 185px, 34vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-ink">
                  Food · Regional
                </span>
              </div>

              {/* Secondary vertical frame */}
              <div className="absolute bottom-[1%] left-[10%] z-30 aspect-[9/15] w-[35%] max-w-[198px] -rotate-[2deg] overflow-hidden rounded-[24px] border-4 border-white bg-ink shadow-[0_28px_60px_-24px_rgba(17,17,17,0.5)]">
                <Image
                  src="/images/creator-fashion.webp"
                  alt="Illustrative Indian fashion creator filming an outdoor wear-test on a rooftop"
                  fill
                  sizes="(min-width: 1024px) 198px, 34vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/70">
                    Reel · Concept
                  </p>
                  <p className="mt-1 font-display text-[12px] font-bold leading-tight sm:text-[14px]">
                    Wear-test, outdoors
                  </p>
                  <span className="mt-1.5 inline-block rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium">
                    Hindi
                  </span>
                </div>
              </div>

              {/* Floating campaign brief card */}
              <div className="absolute bottom-[6%] right-0 z-40 w-[49%] max-w-[272px] border border-line bg-white p-3.5 shadow-soft sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow text-[9px] text-forest">Campaign brief</span>
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                    <ArrowUpRight aria-hidden="true" size={12} strokeWidth={2.2} />
                  </span>
                </div>
                <p className="mt-2.5 font-display text-[13px] font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-[15px]">
                  Skincare launch in Telugu
                </p>
                <ul className="mt-3 space-y-1.5 text-[10px] leading-snug text-body sm:text-[11px]">
                  {briefLines.map((line) => (
                    <li key={line} className="flex items-start gap-1.5">
                      <Check
                        aria-hidden="true"
                        size={11}
                        strokeWidth={2.4}
                        className="mt-0.5 shrink-0 text-forest"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-forest sm:text-[10px]">
                  <span>Shortlist ready</span>
                  <span className="text-body/55">Illustrative</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
