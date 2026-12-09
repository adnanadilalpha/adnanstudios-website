export type CaseStudyGlance = {
  client: string
  industry: string
  location: string
  role: string
  services: string
  stack: string
  timeline: string
  platform: string
}

export type CaseStudyApproach = {
  discovery: string
  ux: string
  ui: string
  engineering: string
  launch: string
}

export type CaseStudyFeature = {
  title: string
  body: string
  image: string
  imageAlt: string
}

export type CaseStudyFaq = {
  question: string
  answer: string
}

export type CaseStudyTestimonial = {
  quote: string
  author: string
  role: string
}

export type CaseStudyData = {
  slug: string
  title: string
  subtitle: string
  /** One sentence: client, what was built, outcome. */
  summary: string
  glance: CaseStudyGlance
  challenge: string
  approach: CaseStudyApproach
  features: CaseStudyFeature[]
  /** Plain result sentences. */
  results: string[]
  testimonial?: CaseStudyTestimonial
  stack: string[]
  faqs: CaseStudyFaq[]
  relatedSlugs: string[]
  /** Related commercial service pages for internal SEO linking. */
  relatedServices?: Array<{ label: string; href: string }>
  liveUrl?: string
  appStoreUrl?: string
  coverImage: string
  coverImageAlt: string
  brandBg: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  publishedAt: string
  updatedAt: string
  /** Optional short metrics for hero strip — known facts only. */
  metrics?: Array<{ value: string; label: string }>
}
