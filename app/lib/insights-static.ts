import { siteConfig } from './site'

export type StaticInsightPost = {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  author: string
  readTime: string
  contentHtml: string
}

function article(
  partial: Omit<StaticInsightPost, 'author' | 'contentHtml' | 'readTime'> & {
    paragraphs: string[]
    ctaHref: string
    ctaLabel: string
  }
): StaticInsightPost {
  const body = partial.paragraphs.map((p) => `<p>${p}</p>`).join('')
  const cta = `<p><a href="${partial.ctaHref}">${partial.ctaLabel}</a></p>`
  const contentHtml = `${body}${cta}`
  const words = contentHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / 200))

  return {
    slug: partial.slug,
    title: partial.title,
    description: partial.description,
    publishedAt: partial.publishedAt,
    updatedAt: partial.updatedAt,
    author: siteConfig.owner,
    readTime: `${minutes} min read`,
    contentHtml,
  }
}

/** Fallback + SEO content plan articles. CMS posts with the same slug win. */
export const staticInsightPosts: StaticInsightPost[] = [
  article({
    slug: 'how-much-does-landing-page-design-cost',
    title: 'How Much Does Landing Page Design Cost?',
    description:
      'A practical breakdown of product and conversion pricing — what the $5,000 and $15,000 packages include, and when Enterprise is custom.',
    publishedAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/landing-page-design',
    ctaLabel: 'See landing page design services →',
    paragraphs: [
      'Design and development cost depends on scope: a focused sprint, a full product rebuild, or an ongoing embedded partnership.',
      'At Adnan Studios, Starter is $5,000 over 4–6 weeks: a Product Sprint, a Conversion & Onboarding Redesign, or a focused MVP slice, with Figma UX/UI and a live production build. Professional is $15,000 over 6–8 weeks: a Full MVP Build or a Product Redesign & Rebuild, end to end. Enterprise is custom — an embedded product partner on a flexible or ongoing timeline.',
      'Design-only quotes look cheaper until someone else has to interpret the Figma file. Zero Handoff pricing includes the live build in Next.js, Flutter, WordPress, or Framer so you are not paying twice for the same intent.',
      'Ask any studio what is excluded: copywriting ownership, CMS setup, analytics events, revisions, and hosting. Those line items are where “cheap” landing pages get expensive.',
    ],
  }),
  article({
    slug: 'what-makes-a-high-converting-landing-page',
    title: 'What Makes a High-Converting Landing Page?',
    description:
      'The structural ingredients of a high-converting landing page — offer clarity, hierarchy, proof, and CTA — without fake lift percentages.',
    publishedAt: '2026-12-02T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/landing-page-design',
    ctaLabel: 'Explore conversion-focused landing page design →',
    paragraphs: [
      'A high-converting landing page is not a decoration contest. It is a clear path from attention to action.',
      'Start with one offer and one primary CTA. Visitors should understand who the page is for, what changes for them, and what to do next within a few seconds.',
      'Proof belongs near claims: logos, outcomes you can verify, screenshots, or testimonials. Trust placed after the fold often arrives too late.',
      'Mobile hierarchy matters as much as desktop beauty. Thumb reach, readable type, and a persistent path to enquire beat animated hero clutter.',
      'We design around conversion principles. We do not invent percentage lifts without measurement.',
    ],
  }),
  article({
    slug: 'landing-page-design-best-practices-for-saas-startups',
    title: 'Landing Page Design Best Practices for SaaS Startups',
    description:
      'SaaS landing page best practices for startups: product storytelling, demo CTAs, pricing clarity, and proof that buyers trust.',
    publishedAt: '2026-12-03T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/saas-landing-page-design',
    ctaLabel: 'See SaaS landing page design →',
    paragraphs: [
      'SaaS buyers scan for fit fast. Your landing page should answer: who it is for, what it replaces, and how to try it.',
      'Lead with outcomes, then show the product. Feature grids without screenshots force imagination — and imagination is where deals stall.',
      'Match CTA language to the sales motion. “Book a demo,” “Start free,” and “Join waitlist” are different promises. Do not mix them in one hero.',
      'Pricing and FAQ sections reduce sales friction for self-serve and sales-assisted motions alike. Hide them only when the offer is truly consultative.',
    ],
  }),
  article({
    slug: 'landing-page-vs-website',
    title: 'Landing Page vs Website: What’s the Difference?',
    description:
      'Landing pages focus on one conversion path. Websites support many jobs. Here is when startups need each — and when they need both.',
    publishedAt: '2026-12-04T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/landing-page-design',
    ctaLabel: 'Get a focused landing page →',
    paragraphs: [
      'A landing page has one job: move a visitor toward a single action. A website supports many jobs — product education, careers, blog, support, and brand.',
      'Campaign traffic usually converts better on a landing page because navigation and competing offers are removed.',
      'Early-stage startups often need a sharp landing page before a full multi-page marketing site. Later, the landing page can become the homepage or a dedicated campaign route.',
      'If your “website” is really five competing CTAs and a vague hero, you do not have a website problem — you have a landing page clarity problem.',
    ],
  }),
  article({
    slug: 'how-to-improve-landing-page-conversion-rate',
    title: 'How to Improve a Landing Page Conversion Rate',
    description:
      'Practical ways to improve landing page conversion rate: clarify the offer, fix mobile UX, strengthen proof, and simplify forms.',
    publishedAt: '2026-12-05T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/landing-page-redesign',
    ctaLabel: 'Explore landing page redesign →',
    paragraphs: [
      'Improving conversion starts with diagnosis. Is the offer unclear, the proof weak, the form heavy, or the mobile experience broken?',
      'Rewrite the hero until a stranger can repeat your promise. Then align every section to that promise.',
      'Cut form fields that are not required for the next step. Every extra input is a reason to leave.',
      'Speed and accessibility are conversion factors too. Slow images and tiny tap targets quietly tax mobile traffic.',
      'Use analytics to confirm what changed. Redesign without measurement is still guesswork — better guesswork, but guesswork.',
    ],
  }),
  article({
    slug: 'figma-to-nextjs-landing-page',
    title: 'Figma to Next.js: From Design to a Live Landing Page',
    description:
      'How Figma-to-Next.js landing page development works at Adnan Studios — states, responsive build, forms, and launch QA without a handoff gap.',
    publishedAt: '2026-12-06T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/landing-page-development',
    ctaLabel: 'See landing page development →',
    paragraphs: [
      'Figma to Next.js is how many modern marketing pages should ship: design systems that become real components, not screenshots in a slide deck.',
      'A complete Figma file includes mobile layouts, button states, form errors, and content length variations. Incomplete files force developers to invent — which is where fidelity dies.',
      'Zero Handoff means the designer who set the spacing also writes the production CSS and wires the form. Intent survives.',
      'WordPress remains a strong option when non-technical editors need to update sections. The principle is the same: design and build under one ownership.',
    ],
  }),
  article({
    slug: 'shopify-landing-page-design-what-matters',
    title: 'Shopify Landing Page Design: What Actually Matters?',
    description:
      'What matters in Shopify-related landing page design: product storytelling, mobile checkout paths, and trust — not theme decorations.',
    publishedAt: '2026-12-07T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/ecommerce-landing-page-design',
    ctaLabel: 'See ecommerce landing page design →',
    paragraphs: [
      'Shopify merchants often ask for a “better landing page” when ads send traffic to a generic collection template. The fix is usually a dedicated campaign or product page with one story.',
      'What matters: product-first hierarchy, benefit copy near the buy action, mobile speed, and reassurance around shipping and returns.',
      'Theme tweaks alone rarely fix weak positioning. If the offer is muddy, no app stack will save conversion.',
      'Adnan Studios designs ecommerce and campaign landing pages and implements them in Next.js, WordPress, or Framer. Shopify theme or app work is only included when explicitly scoped.',
    ],
  }),
  article({
    slug: 'landing-page-redesign-signs',
    title: 'Landing Page Redesign: Signs Your Page Needs One',
    description:
      'Signs your landing page needs a redesign — unclear offer, weak mobile UX, ignored CTAs, and traffic that never becomes enquiries.',
    publishedAt: '2026-12-08T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    ctaHref: '/landing-page-redesign',
    ctaLabel: 'Start a landing page redesign →',
    paragraphs: [
      'Traffic without enquiries is the loudest signal. If ads or SEO send visitors and nothing happens, the page is not doing its job.',
      'Other signs: visitors bounce on mobile, the hero takes too long to explain the offer, forms feel like interrogations, or the design still mirrors a 2019 template.',
      'A redesign is not a new logo pass. It is a structural rethink of message, hierarchy, proof, and action.',
      'If the business offer itself changed, do not force the old page to carry it. Build the new story cleanly, then retire the underperforming URL carefully.',
    ],
  }),
]
