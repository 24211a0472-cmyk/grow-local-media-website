import type { Metadata } from 'next'
import { CtaLink } from '@/components/ui/CtaLink'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-glm">
        <p className="eyebrow flex items-center gap-2.5 text-forest">
          <span className="h-1.5 w-1.5 rounded-full bg-forest" />
          Error 404
        </p>
        <h1 className="mt-5 max-w-[15ch] font-display text-[clamp(2.7rem,6vw,5.2rem)] font-extrabold leading-[0.95] tracking-[-0.055em] text-ink">
          This page could not be found.
        </h1>
        <p className="mt-5 max-w-xl text-[16px] leading-[1.75] text-body">
          The link may be incomplete, or the page may have moved. Go back to the homepage or send
          us your campaign brief.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CtaLink href="/" size="lg">
            Back to Home
          </CtaLink>
          <CtaLink href="/contact" variant="outline" size="lg">
            Plan a Campaign
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
