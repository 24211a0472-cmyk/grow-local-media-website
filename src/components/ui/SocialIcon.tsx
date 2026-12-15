type SocialIconProps = {
  name: 'instagram' | 'youtube' | 'facebook' | 'linkedin'
  size?: number
  className?: string
}

export function SocialIcon({ name, size = 15, className }: SocialIconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className,
  }

  if (name === 'instagram') {
    return (
      <svg {...shared}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'youtube') {
    return (
      <svg {...shared}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10 9.4L15 12L10 14.6Z" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'facebook') {
    return (
      <svg {...shared}>
        <path d="M14.5 21v-7h2.6l.4-3h-3V9.2c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8.5v3h2.8v7" />
      </svg>
    )
  }

  return (
    <svg {...shared}>
      <rect x="3" y="9" width="4" height="12" />
      <circle cx="5" cy="5" r="2" />
      <path d="M11 21V9h4v1.8c.7-1.2 2-2.1 3.8-2.1 3 0 4.2 1.9 4.2 5.2V21h-4v-6.3c0-1.7-.6-2.8-2.1-2.8-1.5 0-2.1 1.1-2.1 2.8V21" />
    </svg>
  )
}
