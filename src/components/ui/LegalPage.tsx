import { PageHero } from '@/components/ui/PageHero'

export type LegalSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

type LegalPageProps = {
  title: string
  description: string
  sections: LegalSection[]
}

export function LegalPage({ title, description, sections }: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={description} />

      <section className="section-pad bg-white">
        <div className="container-glm">
          <div className="max-w-3xl">
            {sections.map((section) => (
              <div key={section.heading} className="mb-10 last:mb-0">
                <h2 className="font-display text-[1.45rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.65rem]">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-[15px] leading-[1.8] text-body"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.75] text-body marker:text-forest">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="pl-1">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            <p className="mt-12 border-t border-line pt-6 text-xs text-body/70">
              Last updated: 15 December 2026
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
