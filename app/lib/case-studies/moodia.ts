import type { CaseStudyData } from './types'

export const moodia: CaseStudyData = {
  slug: 'moodia',
  title: 'Moodia',
  subtitle: 'Mental Health Platform',
  summary:
    'For Moodia, a UK mental-health product, Adnan served as CTO and Product Designer and took the platform experience to beta in six weeks through Zero Handoff design and Flutter web build—reaching a 98% user trust score and 5.2-minute average sessions.',
  glance: {
    client: 'Moodia',
    industry: 'Mental health / HealthTech',
    location: 'United Kingdom',
    role: 'CTO and Product Designer',
    services: 'Information architecture, UX/UI design, Flutter web build, technical leadership',
    stack: 'Figma, Flutter web',
    timeline: '6 weeks to beta',
    platform: 'Web (Flutter)',
  },
  challenge:
    'Moodia needed a platform that could speak to patients, clinicians, and partners without compromising privacy or clinical credibility. Generic health templates failed to communicate a differentiated mental-health approach. The product had to feel trustworthy on first visit while remaining practical for people who would return across different roles.\n\nAs CTO and Product Designer, Adnan owned both the product narrative and the technical path to beta. Speed mattered: the team needed a coherent experience shipped quickly enough to learn from real users, not a prolonged design-only phase.',
  approach: {
    discovery:
      'Discovery mapped journeys for patients, clinicians, and institutional partners. Privacy, consent, and tone were treated as product requirements, not copy polish after the fact.',
    ux:
      'UX established a privacy-first information architecture with clear consent flows and role-aware navigation so each audience could find the right depth without colliding into clinical jargon or marketing fluff.',
    ui:
      'UI emphasized calm trust signals, readable typography, and consistent components across marketing and product surfaces so the platform felt like one system.',
    engineering:
      'Zero Handoff meant Adnan designed in Figma and built responsive Flutter web pages directly. Owning CTO-level technical decisions removed the designer-to-developer gap that usually slows health products.',
    launch:
      'The engagement took Moodia to beta in six weeks so the team could validate the multi-audience experience with real users instead of extending a pre-launch brand phase.',
  },
  features: [
    {
      title: 'Trust-focused homepage',
      body: 'The homepage had to communicate purpose and privacy before asking for deeper engagement—especially important for mental-health audiences evaluating credibility.',
      image: '/images/moodia.webp',
      imageAlt:
        'Moodia mental health platform homepage with trust-focused layout and privacy messaging',
    },
    {
      title: 'Multi-audience structure',
      body: 'Patients, clinicians, and partners need different paths. The information architecture keeps those journeys distinct without fracturing the brand.',
      image: '/moodia/placeholder-audience.webp',
      imageAlt: 'Moodia multi-audience information architecture for patients, clinicians, and partners',
    },
    {
      title: 'Privacy and consent flows',
      body: 'Consent and privacy messaging sit in the product structure so trust is demonstrated in interaction design, not only in a policy footer.',
      image: '/moodia/placeholder-privacy.webp',
      imageAlt: 'Moodia privacy and consent flows in the product experience',
    },
    {
      title: 'Flutter web product surfaces',
      body: 'Responsive Flutter web pages carried the designed system into production under the same ownership as the Figma source of truth.',
      image: '/moodia/placeholder-product.webp',
      imageAlt: 'Moodia Flutter web product UI surfaces',
    },
  ],
  results: [
    'Moodia is a UK mental-health app for which Adnan served as CTO and Product Designer.',
    'Adnan took the platform experience to beta in six weeks through Zero Handoff design and Flutter web build.',
    'User trust score reached 98%.',
    'Average session time reached 5.2 minutes.',
  ],
  testimonial: {
    quote:
      'The platform finally feels like one product, not three websites stitched together.',
    author: 'Product Team',
    role: 'Moodia',
  },
  stack: ['Figma', 'Flutter web', 'Privacy-first information architecture'],
  faqs: [
    {
      question: 'What was Adnan’s role on Moodia?',
      answer:
        'Adnan was CTO and Product Designer—owning product design, technical leadership, and the Flutter web build under a Zero Handoff model.',
    },
    {
      question: 'Who is Moodia for?',
      answer:
        'Moodia serves a UK mental-health ecosystem spanning patients, clinicians, and partners, which required a multi-audience information architecture.',
    },
    {
      question: 'What results did beta show?',
      answer:
        'A 98% user trust score and 5.2-minute average sessions, alongside a coherent multi-audience platform shipped in six weeks.',
    },
    {
      question: 'What stack was used?',
      answer:
        'Design in Figma and production UI in Flutter web, with Adnan owning both as CTO and Product Designer.',
    },
  ],
  relatedSlugs: ['deaftawk', 'hourcess', 'quizwiz'],
  relatedServices: [
    { label: 'Landing page redesign', href: '/landing-page-redesign' },
    { label: 'SaaS landing page design', href: '/saas-landing-page-design' },
  ],
  liveUrl: undefined,
  coverImage: '/images/moodia.webp',
  coverImageAlt: 'Moodia mental health platform case study cover',
  brandBg: '#0b1f1a',
  metaTitle: 'Moodia Case Study — UK Mental Health Platform | Adnan Studios',
  metaDescription:
    'Case study: Moodia UK mental-health platform. Adnan as CTO and Product Designer shipped a Zero Handoff Figma-to-Flutter web experience to beta in six weeks.',
  keywords: [
    'Moodia',
    'mental health design',
    'healthcare UX',
    'Flutter web',
    'CTO product designer',
    'Zero Handoff',
  ],
  publishedAt: '2025-06-01',
  updatedAt: '2026-11-03',
  metrics: [
    { value: '98%', label: 'User trust score' },
    { value: '5.2 min', label: 'Avg session time' },
    { value: '6 weeks', label: 'Design to beta' },
  ],
}
