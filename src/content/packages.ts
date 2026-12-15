export type CampaignPackage = {
  slug: string
  number: string
  name: string
  creatorSummary: string
  mixNote: string
  medium: number | null
  large: number | null
  objective: string
  description: string
  customization: string
  isCustom: boolean
  tags: string[]
}

export const packages: CampaignPackage[] = [
  {
    slug: 'balanced-growth',
    number: '01',
    name: 'Balanced Growth',
    creatorSummary: '3 Medium + 2 Large creators',
    mixNote: 'Balanced mix for trust and reach',
    medium: 3,
    large: 2,
    objective: 'High-trust niche engagement combined with broader category reach.',
    description:
      'Combine targeted creator communities with wider audience exposure through a balanced multi-creator campaign.',
    customization: 'Customizable based on creator availability and campaign requirements.',
    isCustom: false,
    tags: ['Niche trust', 'Category reach', 'Multi-creator'],
  },
  {
    slug: 'medium-reach',
    number: '02',
    name: 'Medium Reach',
    creatorSummary: '5 Medium creators',
    mixNote: '10K–100K follower creators',
    medium: 5,
    large: 0,
    objective: 'Introducing products to targeted regional or interest-based communities.',
    description:
      'Build product discovery through relevant creators and focused audience communities.',
    customization: 'Customizable based on creator availability and campaign requirements.',
    isCustom: false,
    tags: ['Community discovery', 'Regional focus', 'Niche relevance'],
  },
  {
    slug: 'maximum-reach',
    number: '03',
    name: 'Maximum Reach',
    creatorSummary: '5 Large creators',
    mixNote: '100K–1M follower creators',
    medium: 0,
    large: 5,
    objective: 'High-visibility launches and mass brand-awareness campaigns.',
    description:
      'Build wider brand visibility through collaborations with large-reach creators.',
    customization: 'Customizable based on creator availability and campaign requirements.',
    isCustom: false,
    tags: ['Mass awareness', 'Launch visibility', 'Large reach'],
  },
  {
    slug: 'premium-reach',
    number: '04',
    name: 'Premium Reach',
    creatorSummary: '2 Medium + 3 Large creators',
    mixNote: 'Relatable demos plus broad scale',
    medium: 2,
    large: 3,
    objective: 'Broad promotional scale supported by relatable creator demonstrations.',
    description:
      'Combine niche audience relevance with larger creator exposure for a broad promotional campaign.',
    customization: 'Customizable based on creator availability and campaign requirements.',
    isCustom: false,
    tags: ['Promotional scale', 'Creator demos', 'Broad exposure'],
  },
  {
    slug: 'custom-campaign',
    number: '05',
    name: 'Custom Campaign',
    creatorSummary: 'Flexible creator mix',
    mixNote: 'State-specific or platform-specific',
    medium: null,
    large: null,
    objective: 'Multi-state rollouts, single-SKU pushes, city-specific campaigns or custom budgets.',
    description:
      'Build a campaign around your exact business requirements, preferred geography and marketing objectives.',
    customization: 'Fully customized to your geography, platform, SKU and budget.',
    isCustom: true,
    tags: ['Multi-state', 'Single-SKU push', 'City-specific', 'Custom budget'],
  },
]

export const packageInclusions = [
  'Creator shortlisting',
  'Creator briefing',
  'Content coordination',
  'Deliverable reporting',
  'End-to-end creator campaign coordination',
]

export const quotationComponents = [
  {
    title: 'GLM service fees',
    description: 'Planning, sourcing, coordination and campaign management.',
  },
  {
    title: 'Creator fees',
    description: 'Charges from the selected creators for agreed deliverables.',
  },
  {
    title: 'Content production',
    description: 'Any planned production support, editing or shoot costs.',
  },
  {
    title: 'Usage rights',
    description: 'Paid-media usage and whitelisting permissions where required.',
  },
  {
    title: 'Paid-media budgets',
    description: 'Advertising spend, kept separate from agency and creator costs.',
  },
]

export const packageBySlug = Object.fromEntries(packages.map((item) => [item.slug, item]))
