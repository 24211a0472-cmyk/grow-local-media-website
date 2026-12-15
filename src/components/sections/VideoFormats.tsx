import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check, Play } from 'lucide-react'
import {
  contentApproach,
  primaryPlatforms,
  videoFormats,
} from '@/content/videoFormats'

export function VideoFormats() {
  return (
    <section id="video-formats" className="section-pad bg-white">
      <div className="container-glm">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow flex items-center gap-2.5 text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              Short-form content
            </p>
            <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4.6vw,4.05rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              Short-Form Content Built for Attention.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end" data-reveal>
            <p className="max-w-md text-[16px] leading-[1.75] text-body">
              Make your product part of content that audiences naturally want to watch.
            </p>
            <div className="mt-4">
              <p className="eyebrow text-[9px] text-body/65">Primary platforms</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {primaryPlatforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-full border border-line bg-cream px-3 py-1.5 text-[11px] font-medium text-ink"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
          {videoFormats.map((format) => (
            <article key={format.number} className="group" data-reveal>
              <div className="relative aspect-[9/14] overflow-hidden bg-mist">
                <Image
                  src={format.image}
                  alt={format.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 30vw, 46vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/20"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-full bg-white/92 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink">
                    {format.number}
                  </span>
                  <span className="rounded-full bg-black/30 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
                    Concept
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/20 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12"
                >
                  <Play size={17} fill="currentColor" className="ml-0.5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                  <p className="text-[9px] font-medium uppercase tracking-[0.13em] text-white/65">
                    Short-form video
                  </p>
                  <h3 className="mt-1.5 font-display text-[14px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[16px]">
                    {format.shortTitle}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-[1.65] text-body">{format.description}</p>
            </article>
          ))}

          <article
            className="relative flex aspect-[9/14] flex-col justify-between overflow-hidden bg-forest p-4 text-white sm:p-6"
            data-reveal
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 200 260"
              fill="none"
              className="pointer-events-none absolute -bottom-10 -right-10 h-[78%] w-auto opacity-15"
            >
              <path
                d="M30 200C10 120 50 40 150 24"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="5 8"
              />
              <path
                d="M128 12L152 23L138 46"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="relative">
              <p className="eyebrow text-[9px] text-white/55">Your product, in motion</p>
              <h3 className="mt-3 font-display text-[1.25rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[1.75rem]">
                Have a format in mind?
              </h3>
              <p className="mt-3 hidden text-[13px] leading-relaxed text-white/75 sm:block">
                Bring the goal. We will shape the format, creator and distribution.
              </p>
            </div>
            <Link
              href="/contact?service=UGC%20Video%20Production#enquiry-form"
              data-glm-event="campaign_cta_click"
              data-glm-location="video-formats-cta"
              className="relative inline-flex items-center gap-1.5 text-[12px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white sm:text-[13px]"
            >
              Plan a video campaign
              <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </article>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-body/70">
          Visuals are sample content concepts. Real campaign videos and links can be added as they
          become available.
        </p>

        <div className="mt-12 grid gap-8 border-t border-line pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow text-forest">Content approach</p>
            <h3 className="mt-3 max-w-[14ch] font-display text-[1.9rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[2.25rem]">
              Built for attention. Ready for paid.
            </h3>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {contentApproach.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-ink">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-forest">
                    <Check aria-hidden="true" size={12} strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
