import type { ServicePageData } from './types'

export const landingPageRedesign: ServicePageData = {
  slug: 'landing-page-redesign',
  title: 'Landing Page Redesign',
  metaTitle: 'Landing Page Redesign Services | Adnan Studios',
  metaDescription:
    'Landing page redesign services to improve clarity, mobile UX, CTAs, and performance. UX review plus Figma and development from Adnan Studios.',
  keywords: [
    'landing page redesign',
    'landing page redesign services',
    'improve landing page',
    'landing page UX redesign',
    'high converting landing page design',
  ],
  eyebrow: 'Landing page redesign',
  h1: 'Turn an underperforming landing page into a better experience.',
  summary:
    'For teams that already have a page — and know it is confusing, slow, or weak on mobile. Redesign focuses on hierarchy, messaging clarity, CTA paths, and a cleaner build.',
  primaryCta: 'Start a redesign',
  secondaryCtaLabel: 'Landing page design services',
  secondaryCtaHref: '/landing-page-design',
  includes: [
    {
      title: 'UX & messaging review',
      body: 'Audit of offer clarity, section order, and friction points that stop enquiries.',
    },
    {
      title: 'Visual hierarchy',
      body: 'Stronger typography, spacing, and focal points so the next action is obvious.',
    },
    {
      title: 'Mobile experience',
      body: 'Rebuild of tap targets, sticky CTAs when useful, and readable content blocks.',
    },
    {
      title: 'CTA & form improvements',
      body: 'Fewer fields where possible, clearer labels, and stronger primary actions.',
    },
    {
      title: 'Performance & accessibility checks',
      body: 'Image weight, heading structure, contrast, and keyboard paths cleaned up during implementation.',
    },
  ],
  process: [
    {
      title: 'Diagnostic',
      body: 'Review the live page, analytics if available, and competitor patterns. Define what “better” means without inventing metrics.',
    },
    {
      title: 'Redesign in Figma',
      body: 'New structure and UI for the critical path — hero through final CTA.',
    },
    {
      title: 'Rebuild & replace',
      body: 'Implement on Next.js or WordPress and swap the underperforming experience carefully.',
    },
  ],
  proof: [
    {
      title: 'Moodia',
      industry: 'Health product surfaces',
      body: 'Rebuilt trust-first homepage and multi-audience paths for a mental-health platform.',
      href: '/case-studies/moodia',
    },
    {
      title: 'DeafTawk',
      industry: 'Enterprise product',
      body: 'Clarified complex accessibility product flows into usable enterprise experiences.',
      href: '/case-studies/deaftawk',
    },
    {
      title: 'Pencils Before Pixels',
      industry: 'Content-heavy site',
      body: 'Made dense research actionable with clearer IA and CTAs for parents.',
      href: '/case-studies/pencils-before-pixels',
    },
  ],
  capabilities: [
    'Existing page UX audits',
    'Message and CTA redesign',
    'Mobile UX overhaul',
    'Performance cleanup',
    'Full redesign + rebuild',
  ],
  faqs: [
    {
      question: 'When do I need a landing page redesign vs a new page?',
      answer:
        'Choose redesign when the URL, brand, and traffic already exist but conversion or clarity is weak. Choose a new page when the offer, audience, or product has changed enough that the old structure cannot carry it.',
    },
    {
      question: 'Will you promise a higher conversion rate?',
      answer:
        'No unverified percentages. Redesigns target known friction — unclear offer, weak hierarchy, poor mobile UX, broken trust — which typically improve enquiry quality when fixed.',
    },
    {
      question: 'Can you redesign without rebuilding?',
      answer:
        'Sometimes. Lightweight visual and copy changes can help, but many underperforming pages need structural UX and a cleaner front-end. We recommend the minimum change that solves the real problem.',
    },
  ],
  relatedServices: [
    { label: 'Landing page design services', href: '/landing-page-design' },
    { label: 'Landing page development', href: '/landing-page-development' },
    { label: 'SaaS landing pages', href: '/saas-landing-page-design' },
  ],
}
