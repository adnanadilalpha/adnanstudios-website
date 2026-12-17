export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://adnanstudios.com'

export const deliveryStack = 'Next.js, Flutter, and WordPress'
export const deliveryStackOr = 'Next.js, Flutter, or WordPress'

/** Shared social preview image — include on every page metadata openGraph/twitter. */
export const socialShareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Adnan Studios — landing page design and development studio',
} as const


export const siteConfig = {
  name: 'Adnan Studios',
  owner: 'Adnan Adil',
  title: 'Landing Page Design Studio | Adnan Studios',
  description:
    'Landing page design services for startups and SaaS. Conversion-focused Figma UX plus a live Next.js or WordPress build — packages from $1K.',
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
  {
    text: 'Adnan Studios is a conversion-focused landing page design and development studio for startups, run by Adnan Adil.',
  },
  {
    text: 'Zero Handoff means the same person designs landing pages in Figma and ships production pages in Next.js, Flutter, or WordPress.',
  },
  {
    text: 'More than 50 projects have been delivered with a 100% Upwork job success score and Top Rated status.',
    href: 'https://www.upwork.com/freelancers/adnanux?mp_source=share',
    linkLabel: 'Upwork profile',
  },
  {
    text: 'DeafTawk now serves over 68,000 users and 3,200 interpreters, cutting interpreter wait time from about 60 minutes to under 30 seconds.',
    href: '/case-studies/deaftawk',
    linkLabel: 'DeafTawk case study',
  },
  {
    text: 'QuizWiz receives about 60,000 monthly visits and holds a 4.7-star review rating.',
    href: '/case-studies/quizwiz',
    linkLabel: 'QuizWiz case study',
  },
  {
    text: 'Landing page packages start at $1,000 for Starter and $3,000 for Pro. Custom engagements are scoped per project.',
    href: '/#packages',
    linkLabel: 'View packages',
  },
  {
    text: 'Adnan is a multiple WD Awards nominee and an official Orpetron web design award judge, and an official Hostinger Partner.',
    href: 'https://wdawards.com/',
    linkLabel: 'WD Awards',
  },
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
