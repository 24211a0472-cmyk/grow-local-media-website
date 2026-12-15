'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { navItems } from '@/content/site'
import { cn } from '@/lib/utils'
import { CtaLink } from '@/components/ui/CtaLink'
import { Logo } from '@/components/ui/Logo'
import { MobileMenu } from '@/components/layout/MobileMenu'

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur-md supports-[backdrop-filter]:bg-cream/85">
      <div className="container-glm flex h-[72px] items-center justify-between gap-6 lg:h-[80px]">
        <Link
          href="/"
          aria-label="Grow Local Media — home"
          className="relative z-10 shrink-0"
        >
          <Logo size="sm" />
        </Link>

        <nav aria-label="Primary" className="hidden xl:flex xl:flex-1 xl:justify-center">
          <ul className="flex items-center gap-x-5 2xl:gap-x-7">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative block py-2 text-[13px] font-medium tracking-[0.005em] transition-colors hover:text-forest',
                      active ? 'text-ink' : 'text-body',
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-forest"
                      />
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden md:block">
            <CtaLink
              href="/contact"
              size="sm"
              event="campaign_cta_click"
              eventLocation="header"
            >
              Plan a Campaign
            </CtaLink>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-forest hover:text-forest xl:hidden"
          >
            <Menu aria-hidden="true" size={20} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </header>
  )
}
