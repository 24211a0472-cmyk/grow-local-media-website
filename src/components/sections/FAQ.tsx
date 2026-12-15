'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { faqs } from '@/content/faqs'
import { siteConfig } from '@/content/site'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'
import { CtaLink } from '@/components/ui/CtaLink'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-pad border-y border-line bg-white">
      <div className="container-glm">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4" data-reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow flex items-center gap-2.5 text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                FAQ
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
                Questions, Answered.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.75] text-body">
                The practical details on creator selection, packages, usage rights and timelines.
              </p>

              <div className="mt-7 border border-line bg-cream/60 p-5">
                <p className="font-display text-[15px] font-bold tracking-[-0.02em] text-ink">
                  Still have a question?
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-body">
                  Send your brief and we will answer it in your proposal.
                </p>
                <div className="mt-4">
                  <CtaLink
                    href={`mailto:${siteConfig.email}`}
                    variant="outline"
                    size="sm"
                    event="email_click"
                    eventLocation="faq"
                  >
                    Email your question
                  </CtaLink>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8" data-reveal>
            <ul className="border-t border-line">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index
                return (
                  <li key={faq.question} className="border-b border-line">
                    <h3>
                      <button
                        id={`faq-button-${index}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => {
                          const next = isOpen ? null : index
                          setOpenIndex(next)
                          trackEvent('faq_toggle', { question: faq.question, open: next !== null })
                        }}
                        className="flex w-full items-start justify-between gap-6 py-5 text-left"
                      >
                        <span className="font-display text-[1.05rem] font-bold leading-snug tracking-[-0.02em] text-ink sm:text-[1.15rem]">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200',
                            isOpen
                              ? 'border-forest bg-forest text-white'
                              : 'border-line bg-white text-forest',
                          )}
                        >
                          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </button>
                    </h3>
                    {isOpen ? (
                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        className="faq-answer pb-5 pr-8 text-[14.5px] leading-[1.78] text-body sm:pr-14"
                      >
                        <p>{faq.answer}</p>
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
