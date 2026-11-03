import type { CaseStudyData } from './types'

export const moodia: CaseStudyData = {
  slug: 'moodia',
  title: 'Moodia',
  subtitle: 'Mental Health Platform',
  summary:
    'For Moodia, a UK mental-health product, Adnan served as CTO and Product Designer and took the platform experience to beta quickly through Zero Handoff design and Flutter web build.',
  glance: {
    client: 'Moodia',
    industry: 'Mental health / HealthTech',
    location: 'United Kingdom',
    role: 'CTO and Product Designer',
    services: 'Information architecture, UX/UI design, Flutter web build, technical leadership',
    stack: 'Figma, Flutter web',
    timeline: '6 weeks to beta / [TODO: confirm exact dates from Adnan]',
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
      'The engagement took Moodia to beta quickly so the team could validate the multi-audience experience in market. [TODO: beta launch date and distribution channel from Adnan].',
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
      imageAlt:
        'Placeholder graphic for Moodia multi-audience information architecture — [TODO: Adnan to supply images for Moodia]',
    },
    {
      title: 'Privacy and consent flows',
      body: 'Consent and privacy messaging sit in the product structure so trust is demonstrated in interaction design, not only in a policy footer.',
      image: '/moodia/placeholder-privacy.webp',
      imageAlt:
        'Placeholder graphic for Moodia privacy and consent flows — [TODO: Adnan to supply images for Moodia]',
    },
    {
      title: 'Flutter web product surfaces',
      body: 'Responsive Flutter web pages carried the designed system into production under the same ownership as the Figma source of truth.',
      image: '/moodia/placeholder-product.webp',
      imageAlt:
        'Placeholder graphic for Moodia Flutter web product UI — [TODO: Adnan to supply images for Moodia]',
    },
  ],
  results: [
    'Moodia is a UK mental-health app for which Adnan served as CTO and Product Designer.',
    'Adnan took the platform experience to beta quickly through Zero Handoff design and Flutter web build.',
    '[TODO: confirm whether 98% user trust score may be republished]',
    '[TODO: confirm whether 5.2 min average session time may be republished]',
  ],
  testimonial: {
    quote:
      'The platform finally feels like one product, not three websites stitched together.',
    author: 'Product Team',
    role: 'Moodia',
  },
  stack: ['Figma', 'Flutter web', '[TODO: backend / hosting details from Adnan]'],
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
      question: 'Why are some screens placeholders?',
      answer:
        'The previously linked Moodia marketing URL no longer serves the product site reliably. Placeholder graphics mark where Adnan should supply current screenshots.',
    },
    {
      question: 'What stack was used?',
      answer:
        'Design in Figma and production UI in Flutter web. Additional backend details are marked TODO until confirmed.',
    },
  ],
  relatedSlugs: ['deaftawk', 'hourcess', 'quizwiz'],
  liveUrl: undefined,
  coverImage: '/images/moodia.webp',
  coverImageAlt: 'Moodia mental health platform case study cover',
  brandBg: '#0b1f1a',
  metaTitle: 'Moodia Case Study — UK Mental Health Platform | Adnan Studios',
  metaDescription:
    'Case study: Moodia UK mental-health platform. Adnan as CTO and Product Designer shipped a Zero Handoff Figma-to-Flutter web experience to beta.',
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
    { value: 'CTO + Design', label: 'Adnan’s role' },
    { value: 'UK', label: 'Market' },
    { value: 'Beta', label: 'Shipped quickly' },
  ],
}
