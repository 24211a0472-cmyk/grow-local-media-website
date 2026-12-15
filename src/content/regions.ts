export type RegionalLanguage = {
  id: string
  name: string
  nativeName: string
  scriptClass: string
  summary: string
  approach: string[]
}

export const regionalLanguages: RegionalLanguage[] = [
  {
    id: 'telugu',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    scriptClass: 'script-telugu',
    summary:
      'Creator briefs, scripts and on-camera delivery shaped for Telugu-speaking communities.',
    approach: ['Native-language script', 'Local references', 'Creator-led delivery'],
  },
  {
    id: 'tamil',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    scriptClass: 'script-tamil',
    summary:
      'Campaign storytelling built for Tamil-speaking audiences with a creator’s own voice.',
    approach: ['Native-language script', 'Cultural context', 'Creator-led delivery'],
  },
  {
    id: 'hindi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    scriptClass: 'script-hindi',
    summary:
      'Hindi-first creator content for brands speaking to audiences across North and Central India.',
    approach: ['Native-language script', 'Everyday tone', 'Creator-led delivery'],
  },
  {
    id: 'marathi',
    name: 'Marathi',
    nativeName: 'मराठी',
    scriptClass: 'script-marathi',
    summary:
      'Warm, local Marathi storytelling that fits the creator’s community and the product’s use case.',
    approach: ['Native-language script', 'Local references', 'Creator-led delivery'],
  },
  {
    id: 'bengali',
    name: 'Bengali',
    nativeName: 'বাংলা',
    scriptClass: 'script-bengali',
    summary:
      'Bengali creator campaigns shaped around local tone, culture and buying habits.',
    approach: ['Native-language script', 'Cultural context', 'Creator-led delivery'],
  },
]

export const regionalServices = [
  'State-wise creator campaigns',
  'Regional-language scripting',
  'City-specific promotions',
  'Tier-2 and Tier-3 market targeting',
  'Multi-state product launches',
  'Localized content strategies',
]

export const regionalNote =
  'Select a language to explore the creative approach. This is not a claim of verified audience coverage in any state. Campaign reach depends on creator availability and the brief.'
