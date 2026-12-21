export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://adnanstudios.com'

export const deliveryStack = 'Next.js, Flutter, WordPress, and Framer'
export const deliveryStackOr = 'Next.js, Flutter, WordPress, or Framer'

/** Shared social preview image — include on every page metadata openGraph/twitter. */
export const socialShareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Adnan Studios — product and conversion design and development studio',
} as const


export const siteConfig = {
  name: 'Adnan Studios',
  owner: 'Adnan Adil',
  title: 'Product & Conversion Studio | Adnan Studios',
  description:
    'Founder-led Product & Conversion Design + Development studio for startups and SaaS. Strategy, UX/UI, and production engineering under one roof. From $5,000.',
  gaId: 'G-Q8QVJBXH5Z',
  /** Microsoft Clarity project ID (Settings → Overview). Empty disables Clarity. */
  clarityId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '',
  /** Apollo.io website tracker app ID. Empty disables Apollo. */
  apolloAppId: process.env.NEXT_PUBLIC_APOLLO_APP_ID || '',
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

/** Plain-language facts for the homepage glance block and llms.txt. */
export const studioAtAGlance = [
  {
    text: 'Adnan Studios is a founder-led Product & Conversion Design + Development studio for founder-led startups and SaaS teams, run by Adnan Adil.',
  },
  {
    text: 'Zero Handoff means strategy, conversion and onboarding UX/UI, and production engineering in Next.js, Flutter, WordPress, or Framer stay with the same studio.',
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
    text: 'QuizWiz conversion rose from 17% to 54%, alongside about 60,000 monthly visits and a 4.7-star rating.',
    href: '/case-studies/quizwiz',
    linkLabel: 'QuizWiz case study',
  },
  {
    text: 'MWS, a subscriber FinTech product, supports 142+ paid users.',
    href: '/case-studies/stock',
    linkLabel: 'MWS case study',
  },
  {
    text: 'Starter is $5,000 over 4–6 weeks. Professional is $15,000 over 6–8 weeks. Enterprise is custom, scoped as an embedded product partner.',
    href: '/#packages',
    linkLabel: 'View packages',
  },
  {
    text: 'Adnan is a multiple WD Awards nominee and an official Orpetron web design award judge, and an official Hostinger Partner. Pencils Before Pixels, a studio project, is a WD Awards nominee.',
    href: '/case-studies/pencils-before-pixels',
    linkLabel: 'Pencils Before Pixels',
  },
] as const

export const caseStudySlugs = [
  'deaftawk',
  'quizwiz',
  'stock',
  'pencils-before-pixels',
  'dubdubai',
  'hourcess',
] as const
