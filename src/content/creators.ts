export const creatorTiers = [
  {
    key: 'medium',
    label: 'Medium creators',
    followers: '10K–100K followers',
    summary: 'Close-knit communities with focused attention.',
    idealFor: [
      'Niche audience engagement',
      'Regional communities',
      'Product discovery',
      'Targeted promotions',
      'Interest-based communities',
    ],
  },
  {
    key: 'large',
    label: 'Large creators',
    followers: '100K–1M followers',
    summary: 'Wider category visibility and larger reach.',
    idealFor: [
      'Broader category visibility',
      'Brand awareness',
      'Product launches',
      'High-visibility promotions',
      'Larger audience reach',
    ],
  },
] as const

export type VettingIconKey = 'audience' | 'engagement' | 'clarity' | 'geography' | 'language' | 'safety'

export const vettingCriteria: Array<{ title: string; description: string; icon: VettingIconKey }> = [
  {
    title: 'Audience relevance',
    description: 'The creator’s community matches your category, buying intent and market.',
    icon: 'audience',
  },
  {
    title: 'Engagement quality',
    description: 'Comments, saves and shares matter more than a follower number alone.',
    icon: 'engagement',
  },
  {
    title: 'Content clarity and quality',
    description: 'Clear demonstrations, strong hooks and production that fits the platform.',
    icon: 'clarity',
  },
  {
    title: 'Geographic alignment',
    description: 'Reach and relevance in the cities, states or regions you want to grow.',
    icon: 'geography',
  },
  {
    title: 'Language suitability',
    description: 'Comfort and consistency in the language your audience uses.',
    icon: 'language',
  },
  {
    title: 'Brand safety',
    description: 'Content history and tone are reviewed before a brief goes out.',
    icon: 'safety',
  },
]

export const illustrativeProfiles = [
  {
    role: 'Beauty & skincare educator',
    tier: 'Medium creator profile',
    followers: '10K–100K followers',
    language: 'Telugu · English',
    focus: 'Routine-led demos',
    image: '/images/creator-beauty.webp',
    imageAlt: 'Illustrative profile of an Indian beauty creator filming a skincare demonstration',
  },
  {
    role: 'Fashion & streetwear creator',
    tier: 'Medium creator profile',
    followers: '10K–100K followers',
    language: 'Hindi · English',
    focus: 'Wear-tests & styling',
    image: '/images/creator-fashion.webp',
    imageAlt: 'Illustrative profile of an Indian fashion creator filming on a rooftop at golden hour',
  },
  {
    role: 'Food & local discovery creator',
    tier: 'Large creator profile',
    followers: '100K–1M followers',
    language: 'Tamil · English',
    focus: 'Restaurant & pack reviews',
    image: '/images/creator-food.webp',
    imageAlt: 'Illustrative profile of an Indian food creator filming a dish in a cafe kitchen',
  },
  {
    role: 'Everyday tech reviewer',
    tier: 'Large creator profile',
    followers: '100K–1M followers',
    language: 'Marathi · Hindi · English',
    focus: 'Demos & comparisons',
    image: '/images/creator-tech.webp',
    imageAlt: 'Illustrative profile of an Indian tech creator holding headphones in a bright home studio',
  },
]

export const shortlistPreview = [
  { role: 'Beauty educator', language: 'Telugu', fit: 'Audience match', status: 'Shortlisted' },
  { role: 'Lifestyle creator', language: 'Hindi', fit: 'Language match', status: 'Reviewing' },
  { role: 'Food storyteller', language: 'Tamil', fit: 'Regional fit', status: 'Shortlisted' },
]
