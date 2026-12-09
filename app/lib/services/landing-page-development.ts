import type { ServicePageData } from './types'

export const landingPageDevelopment: ServicePageData = {
  slug: 'landing-page-development',
  title: 'Landing Page Development',
  metaTitle: 'Landing Page Development From Figma to Live Website | Adnan Studios',
  metaDescription:
    'Landing page development from Figma to a live website. Next.js or WordPress builds by the same person who designed the page — Zero Handoff at Adnan Studios.',
  keywords: [
    'landing page development',
    'landing page developer',
    'Figma to Next.js',
    'landing page design and development',
    'Figma to WordPress',
  ],
  eyebrow: 'Landing page development',
  h1: 'From Figma design to a fully developed landing page.',
  summary:
    'Design-to-live implementation for marketing and product landing pages. If you already have Figma — or need both design and build — Adnan Studios ships production pages without a handoff gap.',
  primaryCta: 'Start development',
  secondaryCtaLabel: 'Landing page design services',
  secondaryCtaHref: '/landing-page-design',
  includes: [
    {
      title: 'Pixel-faithful build',
      body: 'Spacing, type, and interaction states matched to Figma — including hover, focus, and mobile breakpoints.',
    },
    {
      title: 'Next.js or WordPress',
      body: 'Choose the stack that fits your hosting and editing model. Flutter web when the page is part of a product shell.',
    },
    {
      title: 'Forms & integrations',
      body: 'Contact forms, Calendly, waitlists, and analytics events wired for real enquiries.',
    },
    {
      title: 'SEO foundations',
      body: 'Semantic headings, meta tags, Open Graph, sitemap inclusion, and performant images.',
    },
    {
      title: 'Deploy & QA',
      body: 'Cross-browser and mobile checks, Lighthouse-minded performance, and a stable production URL.',
    },
  ],
  process: [
    {
      title: 'Design intake',
      body: 'Figma audit for missing states, assets, and content. Gaps are resolved before coding begins.',
    },
    {
      title: 'Implementation',
      body: 'Componentized front-end build with responsive behavior and accessible controls.',
    },
    {
      title: 'Launch',
      body: 'DNS/hosting notes, form tests, and a short post-launch fix window when included in package.',
    },
  ],
  proof: [
    {
      title: 'Pencils Before Pixels',
      industry: 'Next.js marketing site',
      body: 'Designed and developed as a live advocacy site on Next.js.',
      href: '/case-studies/pencils-before-pixels',
    },
    {
      title: 'Moodia',
      industry: 'Flutter web',
      body: 'Figma-to-Flutter web product surfaces shipped to beta in six weeks.',
      href: '/case-studies/moodia',
    },
    {
      title: 'Hourcess',
      industry: 'Product + web',
      body: 'Studio-owned product with live web marketing experience.',
      href: '/case-studies/hourcess',
    },
  ],
  capabilities: [
    'Figma → Next.js',
    'Figma → WordPress',
    'Figma → Flutter web',
    'Form and CRM hooks',
    'Performance and accessibility QA',
  ],
  faqs: [
    {
      question: 'Do you offer Figma to Webflow?',
      answer:
        'Primary delivery is Next.js and WordPress (plus Flutter web when needed). Webflow is not a default stack here — ask on the brief if you require it specifically.',
    },
    {
      question: 'Can you develop a page designed by someone else?',
      answer:
        'Yes, when the Figma file is complete enough to build. Incomplete files get a short design-completion pass first so development does not guess.',
    },
    {
      question: 'How long does landing page development take?',
      answer:
        'A focused landing page often ships in 2–4 weeks depending on content readiness, integrations, and revision rounds.',
    },
  ],
  relatedServices: [
    { label: 'Landing page design services', href: '/landing-page-design' },
    { label: 'SaaS landing pages', href: '/saas-landing-page-design' },
    { label: 'Landing page redesign', href: '/landing-page-redesign' },
  ],
}
