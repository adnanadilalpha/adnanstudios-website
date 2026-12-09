export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://adnanstudios.com'

export const deliveryStack = 'Next.js, Flutter, and WordPress'
export const deliveryStackOr = 'Next.js, Flutter, or WordPress'

export const siteConfig = {
  name: 'Adnan Studios',
  owner: 'Adnan Adil',
  title: 'Landing Page Design & Development Studio | Adnan Studios',
  description:
    'Adnan Studios designs and develops high-converting landing pages for startups, SaaS and ecommerce brands. From conversion-focused UX and Figma to a fully built Next.js or WordPress page.',
  gaId: 'G-Q8QVJBXH5Z',
  /** Microsoft Clarity project ID (Settings → Overview). Empty disables Clarity. */
  clarityId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '',
  calendlyUrl: 'https://calendly.com/adnanstudios',
  contactEmail: process.env.CONTACT_EMAIL || 'hello@adnanstudios.com',
  adminEmail: process.env.CONTACT_ADMIN_EMAIL || 'hello@adnanstudios.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/adnan-adil-syed/',
    upwork: 'https://www.upwork.com/freelancers/adnanux?mp_source=share',
    contra: 'https://contra.com/adnanadiil?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=adnanadiil',
    github: 'https://github.com/adnanadilalpha',
  },
  partners: {
    hostinger: 'https://www.hostinger.com?REFERRALCODE=1SYEDADNANA80',
    wdAwards: 'https://wdawards.com/',
    orpetron: 'https://orpetron.com/account/',
  },
} as const

/** Plain-language facts for AI crawlers and the homepage glance block. */
export const studioAtAGlance = [
  'Adnan Studios is a conversion-focused landing page design and development studio for startups, run by Adnan Adil.',
  'Zero Handoff means the same person designs landing pages in Figma and ships production pages in Next.js, Flutter, or WordPress.',
  'More than 50 projects have been delivered with a 100% Upwork job success score and Top Rated status.',
  'DeafTawk now serves over 68,000 users and 3,200 interpreters, cutting interpreter wait time from about 60 minutes to under 30 seconds.',
  'QuizWiz receives about 60,000 monthly visits and holds a 4.7-star review rating.',
  'Landing page packages start at $1,000 for Starter and $3,000 for Pro. Custom engagements are scoped per project.',
  'Adnan is a multiple WD Awards nominee and an official Orpetron web design award judge, and an official Hostinger Partner.',
] as const

export const caseStudySlugs = [
  'deaftawk',
  'quizwiz',
  'stock',
  'moodia',
  'pencils-before-pixels',
  'dubdubai',
  'hourcess',
] as const
