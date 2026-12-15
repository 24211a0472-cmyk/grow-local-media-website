import Link from 'next/link'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import {
  footerQuickLinks,
  footerServices,
  siteConfig,
  socialLinks,
} from '@/content/site'
import { Logo } from '@/components/ui/Logo'
import { SocialIcon } from '@/components/ui/SocialIcon'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-forest/10 bg-mist">
      <div className="container-glm">
        <div className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Grow Local Media — home" className="inline-flex">
              <Logo size="md" />
            </Link>
            <p className="mt-5 font-display text-[1.15rem] font-bold tracking-[-0.025em] text-ink">
              Grow Local Media
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-body">
              Creator-led marketing. Regional reach. Business growth.
            </p>
            <p className="eyebrow mt-6 inline-flex items-center gap-2 text-[10px] text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              Pan-India service coverage
            </p>
          </div>

          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <h2 className="eyebrow text-forest">Quick links</h2>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline inline-block text-sm text-body transition-colors hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services" className="lg:col-span-3">
            <h2 className="eyebrow text-forest">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline inline-block text-sm text-body transition-colors hover:text-forest"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-forest">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  data-glm-event="email_click"
                  data-glm-location="footer"
                  className="inline-flex items-start gap-2.5 text-body transition-colors hover:text-forest"
                >
                  <Mail aria-hidden="true" size={15} className="mt-0.5 shrink-0" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  data-glm-event="phone_click"
                  data-glm-location="footer"
                  className="inline-flex items-center gap-2.5 text-body transition-colors hover:text-forest"
                >
                  <Phone aria-hidden="true" size={15} className="shrink-0" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-glm-event="whatsapp_click"
                  data-glm-location="footer"
                  className="inline-flex items-center gap-2.5 text-body transition-colors hover:text-forest"
                >
                  <MessageCircle aria-hidden="true" size={15} className="shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-body">
                <MapPin aria-hidden="true" size={15} className="shrink-0" />
                {siteConfig.serviceArea}
              </li>
            </ul>

            <h2 className="eyebrow mt-8 text-forest">Social platforms</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {socialLinks.map((item) => {
                return (
                  <li key={item.key}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-glm-event="social_click"
                        data-glm-location={`footer-${item.key}`}
                        className="group inline-flex items-center gap-2 text-body transition-colors hover:text-forest"
                      >
                        <SocialIcon name={item.key} size={15} />
                        {item.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={12}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-2 text-body/70"
                        title="Official profile link not added yet"
                      >
                        <SocialIcon name={item.key} size={15} />
                        {item.label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-forest/10 py-6 text-xs text-body sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© {year} Grow Local Media. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="link-underline transition-colors hover:text-forest"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="link-underline transition-colors hover:text-forest">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="font-semibold text-ink">Powered by Gadadas.Tech</p>
        </div>

        <p className="pb-7 text-[11px] leading-relaxed text-body/70">
          Creator, product and campaign imagery on this site is illustrative and does not depict
          real GLM clients, creators or completed campaign results.
        </p>
      </div>
    </footer>
  )
}
