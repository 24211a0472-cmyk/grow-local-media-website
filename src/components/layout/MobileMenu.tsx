'use client'

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from 'lucide-react'
import { navItems, siteConfig } from '@/content/site'
import { cn } from '@/lib/utils'
import { CtaLink } from '@/components/ui/CtaLink'
import { Logo } from '@/components/ui/Logo'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
  pathname: string
}

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div id="mobile-menu" className="fixed inset-0 z-[80] xl:hidden">
      <button
        type="button"
        aria-label="Close navigation menu"
        tabIndex={-1}
        onClick={onClose}
        className="menu-backdrop absolute inset-0 h-full w-full cursor-default bg-ink/40"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="menu-panel absolute inset-y-0 right-0 flex w-[min(92vw,430px)] flex-col overflow-y-auto bg-cream shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <Link href="/" onClick={onClose} aria-label="Grow Local Media — home">
            <Logo size="sm" />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-forest hover:text-forest"
          >
            <X aria-hidden="true" size={20} strokeWidth={1.8} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 px-3 py-4">
          <ol className="divide-y divide-line border-b border-line">
            {navItems.map((item, index) => {
              const active = isActivePath(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className="group flex items-center justify-between px-3 py-3.5"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-body/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={cn(
                          'font-display text-[1.3rem] font-bold leading-tight tracking-[-0.035em] transition-colors group-hover:text-forest',
                          active ? 'text-forest' : 'text-ink',
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={18}
                      className="text-body/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                    />
                  </Link>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="border-t border-line px-6 pb-8 pt-6">
          <CtaLink
            href="/contact"
            onClick={onClose}
            className="w-full"
            event="campaign_cta_click"
            eventLocation="mobile-menu"
          >
            Plan a Campaign
          </CtaLink>
          <div className="mt-5 space-y-2.5 text-sm text-body">
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={onClose}
              data-glm-event="email_click"
              data-glm-location="mobile-menu"
              className="flex items-center gap-2.5 transition-colors hover:text-forest"
            >
              <Mail aria-hidden="true" size={15} />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              onClick={onClose}
              data-glm-event="phone_click"
              data-glm-location="mobile-menu"
              className="flex items-center gap-2.5 transition-colors hover:text-forest"
            >
              <Phone aria-hidden="true" size={15} />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              data-glm-event="whatsapp_click"
              data-glm-location="mobile-menu"
              className="flex items-center gap-2.5 transition-colors hover:text-forest"
            >
              <MessageCircle aria-hidden="true" size={15} />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
