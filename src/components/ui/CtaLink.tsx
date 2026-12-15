import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type CtaVariant = 'primary' | 'outline' | 'light'
type CtaSize = 'sm' | 'md' | 'lg'

type CtaLinkProps = {
  href: string
  children: ReactNode
  variant?: CtaVariant
  size?: CtaSize
  className?: string
  event?: string
  eventLocation?: string
  eventPackage?: string
  onClick?: () => void
}

const variantClasses: Record<CtaVariant, string> = {
  primary: 'bg-forest text-white hover:bg-forest-dark',
  outline:
    'border border-forest/35 bg-transparent text-ink hover:border-forest hover:bg-white',
  light: 'bg-white text-ink hover:bg-mist',
}

const sizeClasses: Record<CtaSize, string> = {
  sm: 'h-10 px-4 text-[12.5px]',
  md: 'h-12 px-5 text-[13.5px]',
  lg: 'h-[52px] px-6 text-sm',
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  event,
  eventLocation,
  eventPackage,
  onClick,
}: CtaLinkProps) {
  const isInternal = href.startsWith('/') || href.startsWith('#')
  const isExternalWeb = /^https?:\/\//i.test(href)

  const classes = cn(
    'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-semibold leading-none transition-colors duration-200',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )

  const content = (
    <>
      {children}
      <ArrowUpRight
        aria-hidden="true"
        size={size === 'lg' ? 17 : 15}
        strokeWidth={2}
        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </>
  )

  const dataAttributes = {
    'data-glm-event': event,
    'data-glm-location': eventLocation,
    'data-glm-package': eventPackage,
  }

  if (isInternal) {
    return (
      <Link href={href} className={classes} onClick={onClick} {...dataAttributes}>
        {content}
      </Link>
    )
  }

  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      {...dataAttributes}
      {...(isExternalWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  )
}
