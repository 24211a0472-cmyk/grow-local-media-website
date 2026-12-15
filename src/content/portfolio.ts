export type PortfolioItem = {
  slug: string
  number: string
  title: string
  industry: string
  platforms: string[]
  contentType: string
  objective: string
  description: string
  image: string
  imageAlt: string
  sample: true
  videoUrl?: string
  results?: string[]
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'product-unboxing-campaign',
    number: '01',
    title: 'Product Unboxing Campaign',
    industry: 'D2C & E-commerce',
    platforms: ['Instagram Reels'],
    contentType: 'Unboxing review',
    objective: 'Build product discovery through a relatable first-look experience.',
    description:
      'A creator opens the product on camera and shows the first-use moment in a vertical Reel built for discovery. The concept puts the product, not a script, at the centre of the story.',
    image: '/images/portfolio-unboxing.webp',
    imageAlt: 'Sample campaign concept of an Indian creator unboxing white sneakers while filming on a phone',
    sample: true,
  },
  {
    slug: 'regional-creator-launch-campaign',
    number: '02',
    title: 'Regional Creator Launch Campaign',
    industry: 'D2C & E-commerce',
    platforms: ['Instagram Reels', 'Facebook feeds'],
    contentType: 'Regional-language launch video',
    objective: 'Introduce a new product to a regional audience through a creator they already recognise.',
    description:
      'A launch concept built around a familiar local creator, native-language delivery and a setting that feels close to the audience. The language and creative treatment are chosen for the market, not translated as an afterthought.',
    image: '/images/portfolio-regional-launch.webp',
    imageAlt: 'Sample campaign concept of an Indian creator in green traditional wear filming at a flower market',
    sample: true,
  },
  {
    slug: 'fashion-wear-test-campaign',
    number: '03',
    title: 'Fashion Wear-Test Campaign',
    industry: 'Fashion & Lifestyle',
    platforms: ['Instagram Reels', 'YouTube Shorts'],
    contentType: 'Outdoor wear-test',
    objective: 'Show fit, movement and everyday styling in a real-world setting.',
    description:
      'A creator takes the product outside for a movement-led wear-test. The short-form edit focuses on how the product looks, feels and fits through a normal day.',
    image: '/images/portfolio-fashion-weartest.webp',
    imageAlt: 'Sample campaign concept of an Indian fashion creator walking across sunlit urban steps while filming',
    sample: true,
  },
  {
    slug: 'food-beverage-creator-campaign',
    number: '04',
    title: 'Food & Beverage Creator Campaign',
    industry: 'Food & Restaurants',
    platforms: ['Instagram Reels'],
    contentType: 'Creator review and tasting',
    objective: 'Turn a menu or pack into content audiences want to watch.',
    description:
      'A creator-led tasting concept that uses close-up food shots, an honest first reaction and a clear reason to visit or try. The format works for restaurant menus, packaged foods and new launches.',
    image: '/images/portfolio-food.webp',
    imageAlt: 'Sample campaign concept of an Indian food creator filming a spread of dishes in a bright cafe',
    sample: true,
  },
  {
    slug: 'beauty-product-demonstration',
    number: '05',
    title: 'Beauty Product Demonstration',
    industry: 'Beauty & Personal Care',
    platforms: ['Instagram Reels'],
    contentType: 'Direct-to-camera demonstration',
    objective: 'Explain a routine and product benefit with a clear, trust-building demonstration.',
    description:
      'A routine-first demonstration concept that keeps the product in frame and explains the benefit in simple language. The creator shows the texture, application and result without over-produce.',
    image: '/images/portfolio-beauty.webp',
    imageAlt: 'Sample campaign concept of an Indian beauty creator applying serum while filming a demonstration',
    sample: true,
  },
  {
    slug: 'multi-creator-product-promotion',
    number: '06',
    title: 'Multi-Creator Product Promotion',
    industry: 'D2C & E-commerce',
    platforms: ['Instagram Reels', 'YouTube Shorts', 'Facebook feeds'],
    contentType: 'Multi-creator campaign',
    objective: 'Combine several creator voices around one product moment.',
    description:
      'A coordinated campaign concept where multiple creators show the same product from different perspectives. Shared hooks keep the message consistent while each creator keeps their own voice.',
    image: '/images/portfolio-multi-creator.webp',
    imageAlt: 'Sample campaign concept of three Indian creators planning content around a table of plain boxes',
    sample: true,
  },
]

export const portfolioBySlug = Object.fromEntries(
  portfolioItems.map((item) => [item.slug, item]),
)
