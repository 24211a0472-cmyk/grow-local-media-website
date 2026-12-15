import Image from 'next/image'
import {
  Check,
  Clapperboard,
  Globe,
  HeartHandshake,
  Languages,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react'
import {
  creatorTiers,
  illustrativeProfiles,
  shortlistPreview,
  vettingCriteria,
  type VettingIconKey,
} from '@/content/creators'
import { regionalLanguages } from '@/content/regions'
import { cn } from '@/lib/utils'

const vettingIcons = {
  audience: Users,
  engagement: HeartHandshake,
  clarity: Clapperboard,
  geography: MapPin,
  language: Languages,
  safety: ShieldCheck,
} satisfies Record<VettingIconKey, typeof Users>

type CreatorNetworkProps = {
  showHeader?: boolean
}

export function CreatorNetwork({ showHeader = true }: CreatorNetworkProps) {
  return (
    <section id="creators" className="section-pad bg-mist">
      <div className="container-glm">
        {!showHeader ? <h2 className="sr-only">Creator Network</h2> : null}
        {showHeader ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <p className="eyebrow flex items-center gap-2.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                Creator network
              </p>
              <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                Creator Reach, Matched to Your Market.
              </h2>
            </div>
            <p
              className="max-w-md text-[16px] leading-[1.75] text-body lg:col-span-5 lg:justify-self-end"
              data-reveal
            >
              Every creator is evaluated before a campaign brief goes out. GLM focuses on audience
              quality and market relevance rather than follower count alone.
            </p>
          </div>
        ) : null}

        {/* Creator tiers */}
        <div className={cn('grid gap-5 md:grid-cols-2', showHeader && 'mt-12')}>
          {creatorTiers.map((tier) => {
            const rangeParts = tier.followers.split(' ')
            const range = rangeParts.slice(0, -1).join(' ')
            const suffix = rangeParts[rangeParts.length - 1]
            return (
              <article
                key={tier.key}
                className="border border-forest/10 bg-white p-6 sm:p-8"
                data-reveal
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-forest">{tier.label}</p>
                    <p className="mt-2.5 font-display text-[clamp(2rem,4.2vw,3rem)] font-extrabold leading-none tracking-[-0.055em] text-ink">
                      {range}
                    </p>
                    <p className="mt-1.5 text-sm text-body">{suffix}</p>
                  </div>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest font-display text-xl font-extrabold text-white">
                    {tier.key === 'medium' ? 'M' : 'L'}
                  </span>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-body">{tier.summary}</p>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="eyebrow text-[9px] text-body/65">Ideal for</p>
                  <ul className="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                    {tier.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink">
                        <Check
                          aria-hidden="true"
                          size={14}
                          strokeWidth={2.3}
                          className="mt-0.5 shrink-0 text-forest"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>

        {/* Discovery preview and vetting criteria */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div
            className="border border-forest/10 bg-white p-6 sm:p-8 lg:col-span-5"
            data-reveal
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="font-display text-[1.2rem] font-extrabold tracking-[-0.03em] text-ink">
                  Creator shortlist
                </p>
                <p className="mt-1 text-xs text-body">Before a campaign brief goes out</p>
              </div>
              <span className="shrink-0 rounded-full bg-mist px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.09em] text-forest">
                Illustrative preview
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {shortlistPreview.map((row, index) => (
                <li
                  key={row.role}
                  className="flex items-center justify-between gap-3 border border-line bg-cream/70 px-3.5 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-[10px] font-bold text-forest">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold leading-tight text-ink">{row.role}</p>
                      <p className="mt-0.5 text-[11px] text-body">
                        {row.language} · {row.fit}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.07em]',
                      row.status === 'Shortlisted'
                        ? 'bg-mist text-forest'
                        : 'border border-line bg-white text-body',
                    )}
                  >
                    {row.status}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-body">
              <ShieldCheck
                aria-hidden="true"
                size={14}
                className="mt-0.5 shrink-0 text-forest"
              />
              Example screen only. No real creator data is shown. Selection weighs audience
              quality, not follower count alone.
            </p>
          </div>

          <div
            className="border border-forest/10 bg-white/55 p-6 sm:p-8 lg:col-span-7"
            data-reveal
          >
            <p className="eyebrow text-forest">Creator vetting criteria</p>
            <h3 className="mt-3 max-w-[24ch] font-display text-[1.75rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink sm:text-[2rem]">
              Six checks before outreach begins.
            </h3>
            <div className="mt-7 grid gap-x-7 gap-y-6 sm:grid-cols-2">
              {vettingCriteria.map((criterion) => {
                const Icon = vettingIcons[criterion.icon]
                return (
                  <div key={criterion.title} className="flex gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-forest">
                      <Icon aria-hidden="true" size={16} strokeWidth={1.9} />
                    </span>
                    <div>
                      <h4 className="font-display text-[15px] font-bold leading-snug tracking-[-0.02em] text-ink">
                        {criterion.title}
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-[1.65] text-body">
                        {criterion.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Illustrative profile cards */}
        <div className="mt-14" data-reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-forest">Profile-style casting cards</p>
              <h3 className="mt-3 font-display text-[1.85rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[2.2rem]">
                Creator fit, presented clearly.
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-body sm:text-right">
              Illustrative profile formats only. They do not represent real creators, bookings or
              audience numbers.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-4">
            {illustrativeProfiles.map((profile) => (
              <article
                key={profile.role}
                className="group border border-forest/10 bg-white"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <Image
                    src={profile.image}
                    alt={profile.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 24vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.09em] text-ink">
                    Illustrative profile
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="eyebrow text-[8px] text-forest sm:text-[9px]">{profile.tier}</p>
                  <h4 className="mt-2 font-display text-[0.95rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[1.08rem]">
                    {profile.role}
                  </h4>
                  <dl className="mt-3.5 space-y-1.5 text-[10.5px] leading-snug sm:text-[12px]">
                    <div className="flex gap-1.5">
                      <dt className="shrink-0 text-body/65">Reach:</dt>
                      <dd className="text-ink">{profile.followers}</dd>
                    </div>
                    <div className="flex gap-1.5">
                      <dt className="shrink-0 text-body/65">Language:</dt>
                      <dd className="text-ink">{profile.language}</dd>
                    </div>
                    <div className="flex gap-1.5">
                      <dt className="shrink-0 text-body/65">Focus:</dt>
                      <dd className="text-ink">{profile.focus}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Regional campaign structure graphic */}
        <div
          className="relative mt-8 overflow-hidden bg-forest p-6 text-white sm:p-8 lg:p-10"
          data-reveal
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full border border-white/10"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow inline-flex items-center gap-2 text-[10px] text-white/55">
                <Globe aria-hidden="true" size={13} />
                Regional campaign graphic
              </p>
              <h3 className="mt-4 max-w-[15ch] font-display text-[1.9rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-[2.35rem]">
                Language-first creator campaigns.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-[1.75] text-white/75">
                A simple structure for planning state-wise and language-led rollouts. Creator
                availability and audience fit decide the final mix.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute left-6 right-6 top-6 hidden h-px bg-white/25 sm:block"
                />
                <ol className="relative grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-5">
                  {regionalLanguages.map((language, index) => (
                    <li key={language.id}>
                      <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-forest text-[11px] font-semibold tracking-[0.04em] text-white">
                        0{index + 1}
                      </span>
                      <p
                        className={cn(
                          'mt-3 text-[1.35rem] font-semibold leading-none text-white',
                          language.scriptClass,
                        )}
                      >
                        {language.nativeName}
                      </p>
                      <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.13em] text-white/55">
                        {language.name}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="mt-6 text-[11px] leading-relaxed text-white/50">
                Illustrative structure only. This graphic is not coverage data or a claim of
                verified audiences in any state.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
