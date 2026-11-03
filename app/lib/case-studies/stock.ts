import type { CaseStudyData } from './types'

export const stock: CaseStudyData = {
  slug: 'stock',
  title: 'MWS',
  subtitle: 'Private Subscriber FinTech Platform',
  summary:
    'For MWS (My Weekly Stock), Adnan Studios designed and implemented a subscriber-only FinTech product experience under fixed timelines in a constrained access environment. [TODO: outcome metric from Adnan].',
  glance: {
    client: 'MWS / My Weekly Stock',
    industry: 'FinTech',
    location: '[TODO: client location from Adnan]',
    role: 'Product Designer & Developer',
    services: 'End-to-end product design and implementation',
    stack: '[TODO: design + engineering stack from Adnan]',
    timeline: 'Pre-launch / [TODO: exact timeline from Adnan]',
    platform: 'App Store app / [TODO: confirm platforms from Adnan]',
  },
  challenge:
    'MWS needed a product experience that was explicitly available only to subscribers. That constraint shaped every surface: login, onboarding, dashboards, and ticker workflows had to communicate restricted access without feeling broken or incomplete to unauthorized visitors.\n\nFinTech users expect clarity around what they can see, when data refreshes, and how workflows connect. In a private release environment, the design also had to ship under fixed timelines while access for review and testing remained constrained. [TODO: primary user persona and business problem detail from Adnan].',
  approach: {
    discovery:
      'Discovery focused on the subscriber boundary—what must stay private, what a logged-in member needs first, and how to avoid leaking sensitive market tooling through public paths. [TODO: discovery methods and stakeholders from Adnan].',
    ux:
      'UX structured a restricted-access journey from authentication into subscriber workflows. Information architecture kept tickers, dashboards, and member tools reachable without exposing them behind soft gates that could confuse legitimate users.',
    ui:
      'UI work emphasized a dense but readable FinTech visual language: clear hierarchy for numbers, calm empty states for gated content, and consistent patterns across login and authenticated views. Designs lived in Figma so the same person could implement them.',
    engineering:
      'Zero Handoff meant Adnan designed in Figma and built the product experience directly. That collapsed the usual designer-to-developer translation risk on a timeline-sensitive private release.',
    launch:
      'The product was prepared as a private / subscriber release. [TODO: launch date, App Store listing status, and distribution details from Adnan].',
  },
  features: [
    {
      title: 'Subscriber login',
      body: 'Authentication is the front door of a restricted product. The login experience sets the expectation that what follows is for members only.',
      image: '/stock/login.png',
      imageAlt: 'MWS subscriber login screen',
    },
    {
      title: 'Dashboard',
      body: 'The dashboard is the home base for subscribers once authenticated, organizing the product’s primary signals and next actions.',
      image: '/stock/dashboard.png',
      imageAlt: 'MWS private subscriber FinTech dashboard',
    },
    {
      title: 'Tickers',
      body: 'Ticker views support how subscribers track instruments inside the private product environment.',
      image: '/stock/tickers.png',
      imageAlt: 'MWS ticker tracking interface for subscribers',
    },
    {
      title: 'Subscriber workflow',
      body: 'Workflow screens connect individual tools into a coherent member experience rather than a pile of disconnected market widgets.',
      image: '/stock/workflow.png',
      imageAlt: 'MWS subscriber workflow interface',
    },
  ],
  results: [
    '[TODO: metric from Adnan — users, retention, or launch outcome]',
    '[TODO: metric from Adnan — App Store performance if public]',
    '[TODO: qualitative outcome from Adnan]',
    'MWS is positioned as an App Store app and a private subscriber product. [TODO: confirm public App Store URL from Adnan]',
  ],
  testimonialTodo: '[TODO: client quote from Adnan]',
  stack: [
    'Figma',
    '[TODO: iOS / web / backend stack from Adnan]',
    'Subscriber-gated product surfaces',
  ],
  faqs: [
    {
      question: 'What is MWS?',
      answer:
        'MWS (My Weekly Stock) is a private subscriber FinTech product. [TODO: one-sentence product definition from Adnan].',
    },
    {
      question: 'What did Adnan Studios deliver?',
      answer:
        'End-to-end product design and implementation under a Zero Handoff model—Figma through production—within a constrained, subscriber-only access environment.',
    },
    {
      question: 'Why are metrics missing?',
      answer:
        'Public metrics for MWS are not confirmed in this write-up. Placeholders mark what Adnan should supply before publishing numeric claims.',
    },
    {
      question: 'Is there a live demo?',
      answer:
        'A subscriber app surface is referenced at app.myweeklystock.com. Access is restricted. [TODO: confirm whether a public marketing URL exists].',
    },
  ],
  relatedSlugs: ['deaftawk', 'quizwiz', 'hourcess'],
  liveUrl: 'https://app.myweeklystock.com/',
  appStoreUrl: undefined,
  coverImage: '/images/stock.webp',
  coverImageAlt: 'MWS private subscriber FinTech product cover',
  brandBg: '#111827',
  metaTitle: 'MWS Case Study — Private Subscriber FinTech Platform | Adnan Studios',
  metaDescription:
    'Case study: MWS private subscriber FinTech product. Zero Handoff design and build for a restricted-access App Store experience. Metrics pending client confirmation.',
  keywords: [
    'MWS',
    'My Weekly Stock',
    'FinTech design',
    'subscriber product',
    'Zero Handoff',
    'App Store',
  ],
  publishedAt: '2025-03-01',
  updatedAt: '2026-11-03',
  metrics: [
    { value: 'Private', label: 'Subscriber-only access' },
    { value: '[TODO]', label: 'Primary metric from Adnan' },
    { value: 'Zero Handoff', label: 'Design + build' },
  ],
}
