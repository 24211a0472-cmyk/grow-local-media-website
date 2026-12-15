export type ProcessIconKey = 'search' | 'layout' | 'user-check' | 'video' | 'chart'

export const processSteps: Array<{
  number: string
  title: string
  description: string
  icon: ProcessIconKey
}> = [
  {
    number: '01',
    title: 'Understand Your Brand',
    description: 'Audit flagship SKUs, target customer profiles and campaign goals.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Select Campaign Structure',
    description: 'Choose a predefined package or configure a customized state-by-state plan.',
    icon: 'layout',
  },
  {
    number: '03',
    title: 'Match Vetted Creators',
    description:
      'Review a curated creator shortlist evaluated for audience authenticity, geography and niche relevance.',
    icon: 'user-check',
  },
  {
    number: '04',
    title: 'Produce and Launch',
    description:
      'Develop content hooks, coordinate production, review deliverables and launch the campaign across selected platforms.',
    icon: 'video',
  },
  {
    number: '05',
    title: 'Report and Optimize',
    description:
      'Track live content links and provide campaign performance summaries to guide future decisions.',
    icon: 'chart',
  },
]
