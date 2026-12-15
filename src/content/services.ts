export type ServiceIconKey = 'users' | 'clapperboard' | 'megaphone' | 'languages' | 'sparkles'

export type Service = {
  slug: string
  number: string
  title: string
  navTitle: string
  description: string
  longDescription: string
  deliverables: string[]
  goodFor: string
  image: string
  imageAlt: string
  icon: ServiceIconKey
  contactService: string
}

export const contactServiceOptions = [
  'Influencer Marketing',
  'UGC Video Production',
  'Paid Social Advertising',
  'Regional Marketing',
  'Social Media Marketing',
  'Complete Campaign Management',
] as const

export const services: Service[] = [
  {
    slug: 'influencer-marketing',
    number: '01',
    title: 'Influencer & Creator Marketing',
    navTitle: 'Influencer Marketing',
    description:
      'Creator discovery, creator shortlisting, campaign strategy, outreach, negotiation and coordination, creator briefs, content approvals and deliverable management.',
    longDescription:
      'We find creators who fit your product, audience and market, then run the campaign from the first message to the final deliverable. You get one coordinated process instead of chasing many separate creator conversations.',
    deliverables: [
      'Creator discovery and shortlisting',
      'Campaign strategy and creator briefs',
      'Outreach, negotiation and coordination',
      'Content approvals and deliverable management',
    ],
    goodFor: 'Product launches, category awareness and always-on creator partnerships.',
    image: '/images/service-influencer.webp',
    imageAlt: 'Illustrative image of three Indian creators planning a campaign around a table in a bright studio',
    icon: 'users',
    contactService: 'Influencer Marketing',
  },
  {
    slug: 'ugc-video-production',
    number: '02',
    title: 'Performance UGC & Video Production',
    navTitle: 'UGC Video Production',
    description:
      'Product demonstrations, direct-to-camera videos, unboxing, customer-style reviews, outdoor wear-tests and problem-solution hooks.',
    longDescription:
      'We shape short-form ideas that feel native to the feed. Each video opens with a clear hook, shows the product in use and gives the viewer a reason to keep watching, save or buy.',
    deliverables: [
      'Direct-to-camera product demonstrations',
      'Unboxing and customer-style reviews',
      'Outdoor wear-tests and problem-solution videos',
      'Vertical-first edits and paid-ready formats',
    ],
    goodFor: 'D2C launches, product discovery, retargeting creative and paid social testing.',
    image: '/images/service-ugc.webp',
    imageAlt: 'Illustrative image of an Indian creator filming a product demonstration at home with a phone on a tripod',
    icon: 'clapperboard',
    contactService: 'UGC Video Production',
  },
  {
    slug: 'paid-social-advertising',
    number: '03',
    title: 'Paid Social & Partnership Advertising',
    navTitle: 'Paid Social Advertising',
    description:
      'Instagram and Facebook advertising, Meta Partnership Ads, creator-whitelisted advertising where authorized, YouTube video campaigns and paid creative amplification.',
    longDescription:
      'Strong creator content can do more than live on a profile. With the right permissions in place, we amplify it through paid social so it reaches people who are likely to care about your product.',
    deliverables: [
      'Instagram and Facebook advertising',
      'Meta Partnership Ads and creator-whitelisted ads where authorized',
      'YouTube video campaigns',
      'Paid creative amplification and testing',
    ],
    goodFor: 'Scaling proven creator creative, launches and time-bound promotional pushes.',
    image: '/images/service-paid.webp',
    imageAlt: 'Illustrative image of a smartphone on a tripod with a ring light recording a green skincare jar',
    icon: 'megaphone',
    contactService: 'Paid Social Advertising',
  },
  {
    slug: 'regional-vernacular-marketing',
    number: '04',
    title: 'Regional & Vernacular Marketing',
    navTitle: 'Regional Marketing',
    description:
      'Regional-language creator collaborations and campaigns targeting audiences across different Indian states and markets.',
    longDescription:
      'India is many markets, not one. We connect your brand with creators who understand the language, culture and buying behaviour of their communities, so the message lands as a native part of the feed.',
    deliverables: [
      'Regional-language creator collaborations',
      'State-wise and city-specific campaigns',
      'Localized scripting and on-camera delivery',
      'Tier-2 and Tier-3 market targeting',
    ],
    goodFor: 'Expanding beyond metro audiences, local launches and multi-state campaigns.',
    image: '/images/service-regional.webp',
    imageAlt: 'Illustrative image of an Indian creator filming at a colourful local market with a smartphone on a tripod',
    icon: 'languages',
    contactService: 'Regional Marketing',
  },
  {
    slug: 'social-brand-promotion',
    number: '05',
    title: 'Social Media & Brand Promotion',
    navTitle: 'Social Media Marketing',
    description:
      'Product launches, campaign rollouts, social media presence, creator collaborations, content planning and brand storytelling.',
    longDescription:
      'We help you plan what goes out, who makes it and how it comes together. From a single product moment to an ongoing content calendar, the work stays connected to your brand and your goals.',
    deliverables: [
      'Product launches and campaign rollouts',
      'Social media content planning',
      'Creator collaborations and brand storytelling',
      'Campaign coordination across formats',
    ],
    goodFor: 'New product launches, festive moments and brands building a consistent social presence.',
    image: '/images/service-social.webp',
    imageAlt: 'Illustrative flat-lay of a cream launch box, green tissue paper, a glass bottle and a smartphone on a table',
    icon: 'sparkles',
    contactService: 'Social Media Marketing',
  },
]

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]))
