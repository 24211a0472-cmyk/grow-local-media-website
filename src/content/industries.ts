export type Industry = {
  slug: string
  name: string
  description: string
  image: string
  imageAlt: string
}

export const industries: Industry[] = [
  {
    slug: 'd2c-ecommerce',
    name: 'D2C & E-commerce',
    description: 'Product discovery through unboxing, demos and everyday-use stories.',
    image: '/images/industry-d2c.webp',
    imageAlt: 'Illustrative image of hands opening an unbranded delivery box with home products',
  },
  {
    slug: 'food-restaurants',
    name: 'Food & Restaurants',
    description: 'Appetite-led Reels, menu launches and creator visits that make local audiences want to try.',
    image: '/images/industry-food.webp',
    imageAlt: 'Illustrative image of an Indian restaurant table with colourful dishes being filmed on a phone',
  },
  {
    slug: 'beauty-personal-care',
    name: 'Beauty & Personal Care',
    description: 'Routine-led demonstrations, ingredient explainers and trusted reviews.',
    image: '/images/industry-beauty.webp',
    imageAlt: 'Illustrative still life of unbranded skincare bottles and a jar on a sage green pedestal',
  },
  {
    slug: 'fashion-lifestyle',
    name: 'Fashion & Lifestyle',
    description: 'Try-on hauls, styling stories and outdoor wear-tests built for short-form video.',
    image: '/images/industry-fashion.webp',
    imageAlt: 'Illustrative image of two stylish Indian friends walking through a sunlit urban lane',
  },
  {
    slug: 'electronics-accessories',
    name: 'Consumer Electronics & Accessories',
    description: 'Clear feature demos, comparison videos and real-world use cases.',
    image: '/images/industry-electronics.webp',
    imageAlt: 'Illustrative image of hands holding unbranded wireless headphones above a minimal desk',
  },
  {
    slug: 'local-retail-services',
    name: 'Local Retail & Services',
    description: 'Neighbourhood storytelling and creator visits that turn local attention into footfall.',
    image: '/images/industry-retail.webp',
    imageAlt: 'Illustrative image of an Indian shop owner showing a homeware product while a creator films',
  },
  {
    slug: 'startups-emerging-brands',
    name: 'Startups & Emerging Brands',
    description: 'Founder-friendly creator campaigns that introduce a new product to the right communities.',
    image: '/images/industry-startup.webp',
    imageAlt: 'Illustrative image of three young Indian startup team members packing products in a bright studio',
  },
]
