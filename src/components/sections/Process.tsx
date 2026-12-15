import {
  ChartLine,
  LayoutGrid,
  Search,
  UserCheck,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { processSteps, type ProcessIconKey } from '@/content/process'
import { cn } from '@/lib/utils'

const processIcons: Record<ProcessIconKey, LucideIcon> = {
  search: Search,
  layout: LayoutGrid,
  'user-check': UserCheck,
  video: Video,
  chart: ChartLine,
}

type ProcessProps = {
  showHeader?: boolean
}

export function Process({ showHeader = true }: ProcessProps) {
  return (
    <section id="process" className="section-pad bg-cream">
      <div className="container-glm">
        {!showHeader ? <h2 className="sr-only">Our process</h2> : null}
        {showHeader ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <p className="eyebrow flex items-center gap-2.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                How we work
              </p>
              <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                From Brief to Live Campaign in Five Steps.
              </h2>
            </div>
            <p
              className="max-w-md text-[16px] leading-[1.75] text-body lg:col-span-5 lg:justify-self-end"
              data-reveal
            >
              A structured path from the first conversation to live creator content and a clear
              summary of what ran.
            </p>
          </div>
        ) : null}

        <ol className={cn('relative grid gap-8 lg:grid-cols-5 lg:gap-5', showHeader && 'mt-14')}>
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-forest/25 lg:block"
          />
          {processSteps.map((step, index) => {
            const Icon = processIcons[step.icon]
            return (
              <li key={step.number} className="relative flex gap-5 lg:block" data-reveal>
                {index < processSteps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-7 top-14 h-[calc(100%-2rem)] w-px bg-forest/20 lg:hidden"
                  />
                ) : null}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest font-display text-[13px] font-extrabold tracking-[0.04em] text-white ring-8 ring-cream">
                  {step.number}
                </div>
                <div className="pb-2 lg:pt-7">
                  <div className="flex items-center gap-2 text-forest">
                    <Icon aria-hidden="true" size={16} strokeWidth={1.9} />
                    <span className="eyebrow text-[9px]">Step {step.number}</span>
                  </div>
                  <h3 className="mt-2.5 max-w-[15ch] font-display text-[1.15rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-[30ch] text-sm leading-[1.7] text-body">
                    {step.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
