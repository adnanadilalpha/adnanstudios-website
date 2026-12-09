import type { CaseStudyData } from './types'

export const deaftawk: CaseStudyData = {
  slug: 'deaftawk',
  title: 'DeafTawk',
  subtitle: 'Enterprise Accessibility Platform',
  summary:
    'For DeafTawk, Adnan Studios led product design for a real-time sign language interpretation platform that cut interpreter wait time from about 60 minutes to under 30 seconds while supporting 68,000+ users and 3,200+ interpreters.',
  glance: {
    client: 'DeafTawk',
    industry: 'Accessibility / Enterprise communications',
    location: 'United Arab Emirates',
    role: 'Lead Product Designer',
    services: 'Product UX, system design, enterprise dashboard, rollout support',
    stack: 'Figma, enterprise web dashboard',
    timeline: '3 months',
    platform: 'Web / enterprise B2B',
  },
  challenge:
    'DeafTawk helps deaf and hard-of-hearing people connect with sign language interpreters in real time. Before the redesign, the interpretation workflow could not reliably meet enterprise and institutional demand. Connection times stretched toward an hour, which eroded trust in accessibility services. Institutions also lacked visibility into usage and performance, and there was no structured way to scale interpretation beyond ad-hoc sessions. That limited DeafTawk’s leverage for long-term enterprise contracts in telecom, government, and retail.\n\nUsers on one side need fast, trustworthy access to an interpreter. Operators and enterprise buyers on the other side need dashboards, reliability, and proof that the service works at scale. The product had to serve both without turning the experience into a generic call-center tool.',
  approach: {
    discovery:
      'Discovery focused on the end-to-end interpretation journey: request, match, connect, and session quality. We mapped failure points where wait time and opacity hurt both users and institutional buyers. Enterprise stakeholders clarified what “ready for contract” meant—visibility, language coverage, and predictable connection performance.',
    ux:
      'UX work reframed the product from appointment-style access toward on-demand infrastructure. Flows prioritized status clarity, interpreter availability, and reduced decision load at the moment of need. Enterprise views were designed so operators could see performance without burying the primary user journey.',
    ui:
      'UI systems emphasized calm trust signals, high-contrast readability for mixed environments, and a dashboard language that felt operational rather than consumer-chatty. Components were specified in Figma so the same designer could carry decisions into production without a handoff gap.',
    engineering:
      'Zero Handoff meant the same studio that framed the UX stayed close to implementation decisions—states, empty views, and edge cases—so the shipped product matched the designed intent. Rollout support covered how enterprises adopted the new experience across channels.',
    launch:
      'Launch work supported enterprise adoption across telecom, government, and retail partnerships. The redesign positioned DeafTawk as scalable accessibility infrastructure rather than a one-off session tool.',
  },
  features: [
    {
      title: 'Real-time interpretation session',
      body: 'The session experience centers on getting a user to a live interpreter quickly, with clear status while matching happens. Reducing ambiguity during the wait is as important as the eventual connection.',
      image: '/deaftawk/video.png',
      imageAlt:
        'DeafTawk real-time video sign language interpretation session interface',
    },
    {
      title: 'Enterprise dashboard',
      body: 'Institutional buyers needed visibility into usage and performance. The dashboard surfaces operational signals so accessibility programs can be managed like infrastructure, not tickets.',
      image: '/deaftawk/dashboard-deaf.png',
      imageAlt: 'DeafTawk enterprise accessibility dashboard overview',
    },
    {
      title: 'Language and interpreter coverage',
      body: 'Scaling beyond ad-hoc sessions required clear representation of language coverage and interpreter availability across the network.',
      image: '/deaftawk/language.png',
      imageAlt: 'DeafTawk language and interpreter coverage interface',
    },
    {
      title: 'Enterprise rollout support',
      body: 'Rollout views and flows supported how partners brought DeafTawk into telecom, government, and retail environments without losing the core user promise of speed.',
      image: '/deaftawk/rollout.png',
      imageAlt: 'DeafTawk enterprise rollout and adoption interface',
    },
  ],
  results: [
    'DeafTawk now serves 68,000+ users through its accessibility platform.',
    'The network includes 3,200+ interpreters across multiple languages.',
    'Interpreter connection time dropped from about 60 minutes to under 30 seconds.',
    'DeafTawk reported US$1.5M in FY23 revenue.',
    'Platform usage grew about 25% month on month after the redesign.',
  ],
  testimonial: {
    quote:
      'We initially made sure you get the interpreter in a maximum of 60 minutes. But now just 30 seconds.',
    author: 'Ali Shabbar',
    role: 'CEO, DeafTawk',
  },
  stack: [
    'Figma product system',
    'Enterprise web dashboard',
    'Real-time video session UI',
    'Institutional rollout flows',
  ],
  faqs: [
    {
      question: 'What problem did DeafTawk need solved?',
      answer:
        'Enterprise and institutional demand required faster interpreter connections and clearer operational visibility. Long waits reduced trust, and ad-hoc sessions did not scale into reliable contracts.',
    },
    {
      question: 'What was Adnan Studios’ role?',
      answer:
        'Adnan led product design across the user journey and enterprise dashboard, with system design and rollout support so the experience could ship as one coherent product.',
    },
    {
      question: 'How does Zero Handoff apply here?',
      answer:
        'The same studio owned Figma decisions through production-facing detail—states, dashboards, and rollout flows—so design intent did not get lost between teams.',
    },
    {
      question: 'What outcomes can be stated publicly?',
      answer:
        'Public outcomes include 68,000+ users, 3,200+ interpreters, US$1.5M FY23 revenue, ~25% month-on-month growth, and interpreter wait time reduced from about 60 minutes to under 30 seconds.',
    },
  ],
  relatedSlugs: ['quizwiz', 'moodia', 'pencils-before-pixels'],
  relatedServices: [
    { label: 'SaaS landing page design', href: '/saas-landing-page-design' },
    { label: 'Landing page design services', href: '/landing-page-design' },
  ],
  liveUrl: 'https://b2b.deaftawk.com/signup',
  coverImage: '/images/deaftawk.webp',
  coverImageAlt:
    'DeafTawk case study cover showing the enterprise accessibility product experience',
  brandBg: '#0f172a',
  metaTitle: 'DeafTawk Case Study — Enterprise Accessibility Platform | Adnan Studios',
  metaDescription:
    'Case study: DeafTawk real-time sign language interpretation. Product design that cut wait time from ~60 minutes to under 30 seconds for 68K+ users and 3,200+ interpreters.',
  keywords: [
    'DeafTawk',
    'accessibility design',
    'sign language interpretation',
    'enterprise dashboard',
    'B2B product design',
    'Zero Handoff',
  ],
  publishedAt: '2024-01-15',
  updatedAt: '2026-11-03',
  metrics: [
    { value: '~60 min → <30 sec', label: 'Interpreter connection time' },
    { value: '68,000+', label: 'Users served' },
    { value: 'US$1.5M', label: 'FY23 revenue' },
  ],
}
