export const siteConfig = {
  name: 'Grow Local Media',
  shortName: 'GLM',
  tagline: 'Turn creator content into customer growth.',
  supportingTagline: 'Creators. Content. Growth.',
  description:
    'Grow Local Media helps Indian D2C brands and businesses grow through influencer marketing, UGC video production, regional creator campaigns and paid social amplification across India.',
  credit: 'Powered by Gadadas.Tech',
  serviceArea: 'Pan-India',
  email: 'gadadas.tech@gmail.com',
  phoneDisplay: '+91 8522023421',
  phoneHref: 'tel:+918522023421',
  whatsappHref:
    'https://wa.me/918522023421?text=Hello%20Grow%20Local%20Media%2C%20I%20would%20like%20to%20plan%20a%20creator-led%20campaign.',
  social: {
    instagram: '',
    youtube: '',
    facebook: '',
    linkedin: '',
  },
} as const

export type NavItem = {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Creator Network', href: '/creators' },
  { label: 'Campaign Packages', href: '/packages' },
  { label: 'Our Process', href: '/process' },
  { label: 'Our Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerQuickLinks = navItems

export const footerServices = [
  { label: 'Influencer Marketing', href: '/services#influencer-marketing' },
  { label: 'UGC Production', href: '/services#ugc-video-production' },
  { label: 'Paid Social Advertising', href: '/services#paid-social-advertising' },
  { label: 'Regional Marketing', href: '/services#regional-vernacular-marketing' },
  { label: 'Social Media Marketing', href: '/services#social-brand-promotion' },
]

export const socialLinks = [
  { key: 'instagram', label: 'Instagram', href: siteConfig.social.instagram },
  { key: 'youtube', label: 'YouTube', href: siteConfig.social.youtube },
  { key: 'facebook', label: 'Facebook', href: siteConfig.social.facebook },
  { key: 'linkedin', label: 'LinkedIn', href: siteConfig.social.linkedin },
] as const
