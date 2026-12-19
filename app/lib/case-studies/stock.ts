import type { CaseStudyData } from './types'

export const stock: CaseStudyData = {
  slug: 'stock',
  title: 'MWS',
  subtitle: 'Private Subscriber FinTech Platform',
  summary:
    'For MWS (My Weekly Stock), Adnan Studios designed and implemented a subscriber-only FinTech product that now supports 142+ paid users, a 1,000+ Stack Overflow subscriber increase, and $10k+ in revenue.',
  glance: {
    client: 'MWS / My Weekly Stock',
    industry: 'FinTech',
    location: 'United States (remote delivery)',
    role: 'Product Designer & Developer',
    services: 'End-to-end product design and implementation',
    stack: 'Figma, Next.js, subscriber-gated web app',
    timeline: 'Ongoing product partnership',
    platform: 'Private subscriber web app',
  },
  challenge:
    'MWS needed a product experience that was explicitly available only to subscribers. That constraint shaped every surface: login, onboarding, dashboards, and ticker workflows had to communicate restricted access without feeling broken or incomplete to unauthorized visitors.\n\nMembers are active traders and subscribers who expect clarity around what they can see, when data refreshes, and how Pulse Check, portfolio, and Ask MWS connect. In a private release environment, the design also had to ship under fixed timelines while access for review and testing remained constrained.',
  approach: {
    discovery:
      'Discovery focused on the subscriber boundary—what must stay private, what a logged-in member needs first, and how to avoid leaking sensitive market tooling through public paths. Stakeholder reviews ran with the MWS product owner against live market workflows rather than abstract personas.',
    ux:
      'UX structured a restricted-access journey from authentication into subscriber workflows. Information architecture kept tickers, dashboards, and member tools reachable without exposing them behind soft gates that could confuse legitimate users.',
    ui:
      'UI work emphasized a dense but readable FinTech visual language: clear hierarchy for numbers, calm empty states for gated content, and consistent patterns across Pulse Check, ticker detail, and portfolio views. Designs lived in Figma so the same person could implement them.',
    engineering:
      'Zero Handoff meant Adnan designed in Figma and built the product experience directly. That collapsed the usual designer-to-developer translation risk on a timeline-sensitive private release.',
    launch:
      'MWS shipped as a private subscriber web product with Momentum Pulse Check, portfolio performance, and Ask MWS live for paying members. The case study intentionally omits a public live link because access stays gated.',
  },
  features: [
    {
      title: 'Momentum Pulse Check',
      body: 'The member dashboard opens on Momentum Pulse Check—segment, sector, and large-cap ticker chips with one-month returns, plus search, screener, and quadrant analysis entry points.',
      image: '/stock/dashboard.webp',
      imageAlt: 'MWS Momentum Pulse Check dashboard with segment, sector, and large-cap ticker chips',
    },
    {
      title: 'Ticker Pulse detail',
      body: 'Selecting a ticker opens a Quick Read, performance vs benchmarks, trend signals, key levels, and weekly chart trend—dense FinTech UI without losing scanability.',
      image: '/stock/ticker.webp',
      imageAlt: 'MWS S&P 500 Pulse Check detail with Quick Read, performance, and trend signals',
    },
    {
      title: 'Portfolio Performance',
      body: 'Portfolio views surface avg return, CAGR, and hit rate across weekly momentum picks and ETF sleeves so subscribers can judge strategy performance at a glance.',
      image: '/stock/portfolio.webp',
      imageAlt: 'MWS Portfolio Performance with avg return, CAGR, and strategy tables',
    },
    {
      title: 'Ask MWS',
      body: 'An in-product AI assistant answers chart and quadrant questions in conversation—keeping analysis inside the subscriber workflow instead of bouncing members out to other tools.',
      image: '/stock/ask-mws.webp',
      imageAlt: 'Ask MWS AI chat showing SPY chart and pullback analysis inside the portfolio',
    },
  ],
  results: [
    '142+ paid users on the subscriber platform',
    '1,000+ Stack Overflow subscriber increase',
    '$10k+ in revenue',
    'Shipped Pulse Check, portfolio performance, and Ask MWS for paying members',
  ],
  testimonial: {
    quote:
      "I'm glad I am working with you — will keep doing business.",
    author: 'Client',
    role: 'MWS',
  },
  stack: [
    'Figma',
    'Next.js web app',
    'Subscriber-gated product surfaces',
    'In-product AI chat (Ask MWS)',
  ],
  faqs: [
    {
      question: 'What is MWS?',
      answer:
        'MWS (My Weekly Stock) is a private subscriber FinTech product for momentum analysis, portfolio tracking, and in-app AI chart guidance.',
    },
    {
      question: 'What did Adnan Studios deliver?',
      answer:
        'End-to-end product design and implementation under a Zero Handoff model—Figma through production—within a constrained, subscriber-only access environment.',
    },
    {
      question: 'What results did the product achieve?',
      answer:
        '142+ paid users, a 1,000+ Stack Overflow subscriber increase, and $10k+ in revenue.',
    },
    {
      question: 'Is there a public live demo?',
      answer:
        'No. MWS is a private subscriber product, so this case study does not link a public live demo.',
    },
  ],
  relatedSlugs: ['quizwiz', 'pencils-before-pixels', 'dubdubai'],
  relatedServices: [
    { label: 'SaaS landing page design', href: '/saas-landing-page-design' },
    { label: 'Landing page design services', href: '/landing-page-design' },
  ],
  liveUrl: undefined,
  appStoreUrl: undefined,
  coverImage: '/stock/cover.webp',
  coverImageAlt: 'MWS Momentum Pulse Check subscriber dashboard',
  brandBg: '#f4f4f5',
  metaTitle: 'MWS Case Study — Private Subscriber FinTech Platform | Adnan Studios',
  metaDescription:
    'Case study: MWS private subscriber FinTech — 142+ paid users, 1,000+ Stack Overflow subscriber increase, $10k+ revenue. Zero Handoff design and build.',
  keywords: [
    'MWS',
    'My Weekly Stock',
    'FinTech design',
    'subscriber product',
    'Zero Handoff',
    'Momentum Pulse Check',
  ],
  publishedAt: '2025-03-01',
  updatedAt: '2026-11-03',
  metrics: [
    { value: '142+', label: 'Paid users' },
    { value: '1,000+', label: 'Stack Overflow subscriber increase' },
    { value: '$10k+', label: 'Revenue' },
  ],
}
