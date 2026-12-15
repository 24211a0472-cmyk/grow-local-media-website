import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow: string
  title: string
  description?: string
  children?: ReactNode
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-cream pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-6 h-80 w-80 rounded-full border border-forest/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-24 h-52 w-52 rounded-full border border-forest/10"
      />
      <div className="container-glm relative">
        <p className="eyebrow flex items-center gap-2.5 text-forest">
          <span className="h-1.5 w-1.5 rounded-full bg-forest" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-[17ch] font-display text-[clamp(2.55rem,6.1vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.055em] text-ink">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.75] text-body sm:text-[17px]">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  )
}
