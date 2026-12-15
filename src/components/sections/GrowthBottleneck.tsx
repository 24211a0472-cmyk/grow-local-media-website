import { ArrowDownRight, RefreshCw } from 'lucide-react'

function FatigueVisual() {
  return (
    <div className="relative h-[152px] overflow-hidden border-b border-line bg-mist/70">
      <div className="absolute left-5 top-6 h-24 w-16 -rotate-6 border border-forest/15 bg-white/50" />
      <div className="absolute left-14 top-4 h-28 w-20 rotate-3 border border-forest/20 bg-white/75" />
      <div className="absolute left-24 top-8 h-28 w-20 border border-forest/25 bg-white p-2.5 shadow-card">
        <div className="h-1.5 w-8 bg-forest" />
        <div className="mt-2 h-10 w-full bg-mist" />
        <div className="mt-2 h-1 w-full bg-line" />
        <div className="mt-1.5 h-1 w-2/3 bg-line" />
      </div>
      <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-line bg-white px-2 py-1 text-[9px] font-semibold text-body">
        <RefreshCw aria-hidden="true" size={10} />
        Same format
      </span>
      <span className="eyebrow absolute bottom-3 left-4 text-[9px] text-forest">
        Creative fatigue
      </span>
    </div>
  )
}

function MetroVisual() {
  return (
    <div className="relative h-[152px] overflow-hidden border-b border-line bg-mist/70">
      <div className="absolute left-[68%] top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-forest/15" />
      <div className="absolute left-[68%] top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-forest/20 bg-white/45" />
      <div className="absolute left-[68%] top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-forest text-[9px] font-semibold text-white">
        Metro
      </div>
      <span className="absolute left-[78%] top-7 h-2 w-2 rounded-full border border-forest/35 bg-white" />
      <span className="absolute left-[84%] top-[58%] h-2 w-2 rounded-full border border-forest/35 bg-white" />
      <span className="absolute left-[70%] bottom-6 h-2 w-2 rounded-full border border-forest/35 bg-white" />
      <span className="absolute left-[57%] top-[20%] h-2 w-2 rounded-full border border-forest/35 bg-white" />
      <span className="eyebrow absolute left-4 top-4 text-[9px] text-forest">Market map</span>
      <span className="absolute bottom-3 left-4 inline-flex items-center rounded-full border border-line bg-white px-2.5 py-1 text-[10px] font-medium text-body">
        Tier 2 &amp; Tier 3 →
      </span>
    </div>
  )
}

function ComplexityVisual() {
  const rows = [
    { label: 'Find creators', offset: 'ml-0' },
    { label: 'Collect briefs', offset: 'ml-2' },
    { label: 'Track deliverables', offset: 'ml-1' },
  ]

  return (
    <div className="relative h-[152px] overflow-hidden border-b border-line bg-mist/70 p-4">
      <span className="eyebrow text-[9px] text-forest">Many moving parts</span>
      <div className="mt-3 space-y-2">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-2 border border-line bg-white px-3 py-2 text-[10px] font-medium text-ink shadow-[0_8px_20px_-16px_rgba(17,17,17,0.45)] ${row.offset}`}
          >
            <span className="flex items-center gap-2">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-forest/35" />
              {row.label}
            </span>
            <span className="flex -space-x-1.5" aria-hidden="true">
              {Array.from({ length: index + 1 }).map((_, dotIndex) => (
                <span
                  key={dotIndex}
                  className="h-3.5 w-3.5 rounded-full border border-white bg-forest/25"
                />
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const bottlenecks = [
  {
    number: '01',
    title: 'Ad Creative Fatigue',
    description:
      'Repetitive studio advertisements gradually lose attention on Reels and Shorts. Brands need fresh, relatable creative formats that give audiences a reason to engage.',
    visual: <FatigueVisual />,
  },
  {
    number: '02',
    title: 'Metro Market Saturation',
    description:
      'Focusing only on English-speaking Tier-1 audiences can limit expansion. Regional creators help brands connect with Tier-2 and Tier-3 customer communities.',
    visual: <MetroVisual />,
  },
  {
    number: '03',
    title: 'Creator Management Complexity',
    description:
      'Finding, contacting, briefing, coordinating and tracking multiple creators requires time and operational bandwidth.',
    visual: <ComplexityVisual />,
  },
]

export function GrowthBottleneck() {
  return (
    <section id="growth-bottleneck" className="section-pad border-y border-line bg-white">
      <div className="container-glm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow flex items-center gap-2.5 text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              The growth bottleneck
            </p>
            <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              Growing a D2C Brand Is Not Just About Running Ads.
            </h2>
          </div>
          <p
            className="max-w-md text-[16px] leading-[1.75] text-body lg:col-span-5 lg:justify-self-end"
            data-reveal
          >
            Brands trying to scale across India frequently face three major marketing challenges.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {bottlenecks.map((item) => (
            <article
              key={item.number}
              className="group flex flex-col border border-line bg-white transition-colors hover:border-forest/35"
              data-reveal
            >
              {item.visual}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.08em] text-forest">
                    {item.number}
                  </span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-[1.35rem] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.72] text-body">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-8 flex flex-col gap-4 bg-forest px-6 py-6 text-white sm:flex-row sm:items-center sm:gap-6 sm:px-8"
          data-reveal
        >
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"
          >
            <ArrowDownRight size={18} />
          </span>
          <p className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[1.3rem]">
            GLM brings creator sourcing, content production and paid amplification together under
            one campaign strategy.
          </p>
        </div>
      </div>
    </section>
  )
}
