import { cn } from '@/lib/utils'

const sizeClasses = {
  sm: 'text-[18px]',
  md: 'text-[21px]',
  lg: 'text-[34px]',
  xl: 'text-[44px] sm:text-[62px]',
} as const

type LogoProps = {
  size?: keyof typeof sizeClasses
  className?: string
}

/**
 * Shows the official GLM logo when public/logo/glm-logo.png exists at build time.
 * Otherwise it shows a clearly temporary typographic wordmark.
 */
export function Logo({ size = 'md', className }: LogoProps) {
  const hasOfficialLogo = process.env.NEXT_PUBLIC_OFFICIAL_LOGO === '1'

  return (
    <span className={cn('inline-flex shrink-0 items-center', sizeClasses[size], className)}>
      {hasOfficialLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo/glm-logo.png"
          alt="Grow Local Media"
          width={420}
          height={180}
          className="block h-[2.15em] w-auto max-w-full object-contain object-left"
        />
      ) : (
        <span
          role="img"
          aria-label="Grow Local Media"
          className="inline-flex flex-col leading-none text-ink"
        >
          <span className="font-display text-[1em] font-extrabold leading-[0.82] tracking-[-0.075em]">
            GLM
          </span>
          <span className="mt-[0.3em] font-display text-[0.36em] font-bold uppercase leading-none tracking-[0.185em]">
            Grow Local Media
          </span>
        </span>
      )}
    </span>
  )
}
