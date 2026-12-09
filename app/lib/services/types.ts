export interface ServicePageData {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  eyebrow: string
  h1: string
  h1Accent?: string
  summary: string
  primaryCta: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  includes: Array<{ title: string; body: string }>
  process: Array<{ title: string; body: string }>
  proof: Array<{
    title: string
    body: string
    href: string
    industry: string
  }>
  capabilities: string[]
  faqs: Array<{ question: string; answer: string }>
  relatedServices: Array<{ label: string; href: string }>
}
