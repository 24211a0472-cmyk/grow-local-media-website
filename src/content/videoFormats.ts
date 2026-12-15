export type VideoFormat = {
  number: string
  title: string
  shortTitle: string
  description: string
  image: string
  imageAlt: string
}

export const videoFormats: VideoFormat[] = [
  {
    number: '01',
    title: 'Direct-to-camera product demonstrations',
    shortTitle: 'Direct-to-camera demo',
    description: 'A creator speaks to the viewer and shows how the product fits into a real routine.',
    image: '/images/creator-beauty.webp',
    imageAlt: 'Illustrative concept frame of an Indian beauty creator filming a direct-to-camera product demo',
  },
  {
    number: '02',
    title: 'Unboxing reviews',
    shortTitle: 'Unboxing review',
    description: 'The first look, the reveal and the honest first impression, cut for vertical viewing.',
    image: '/images/video-unboxing.webp',
    imageAlt: 'Illustrative concept frame of hands unboxing white sneakers from a kraft box',
  },
  {
    number: '03',
    title: 'Outdoor product wear-tests',
    shortTitle: 'Outdoor wear-test',
    description: 'Fit, movement and styling shown in the real world, not just in a studio.',
    image: '/images/creator-fashion.webp',
    imageAlt: 'Illustrative concept frame of an Indian fashion creator filming an outdoor wear-test',
  },
  {
    number: '04',
    title: 'Problem-solution videos',
    shortTitle: 'Problem-solution hook',
    description: 'Open with a familiar problem, then show the product as a simple, clear answer.',
    image: '/images/video-problem.webp',
    imageAlt: 'Illustrative concept frame of an Indian creator explaining a quick product solution to her phone',
  },
  {
    number: '05',
    title: 'Creator testimonials and reviews',
    shortTitle: 'Creator review',
    description: 'A trusted creator shares a clear opinion after using the product.',
    image: '/images/creator-tech.webp',
    imageAlt: 'Illustrative concept frame of an Indian tech creator reviewing headphones',
  },
  {
    number: '06',
    title: 'Product comparisons',
    shortTitle: 'Product comparison',
    description: 'Two options side by side, with the difference made easy to understand.',
    image: '/images/video-comparison.webp',
    imageAlt: 'Illustrative concept frame of two unbranded cosmetic bottles held side by side for comparison',
  },
  {
    number: '07',
    title: 'Product launch videos',
    shortTitle: 'Launch reveal',
    description: 'A focused reveal that builds anticipation and shows the product in its best light.',
    image: '/images/service-social.webp',
    imageAlt: 'Illustrative concept frame of a cream launch box with green tissue and a smartphone',
  },
]

export const primaryPlatforms = ['Instagram Reels', 'YouTube Shorts', 'Facebook feeds']

export const contentApproach = [
  'Strong opening hook',
  'Clear product demonstration',
  'Relatable storytelling',
  'Vertical-first production',
  'Platform-native creative',
  'Paid-media usage rights agreed before campaign launch',
]
