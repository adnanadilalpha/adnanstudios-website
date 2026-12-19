import type { CaseStudyData } from './types'

export const dubdubai: CaseStudyData = {
  slug: 'dubdubai',
  title: 'DubDubai',
  subtitle: 'Classifieds Marketplace',
  summary:
    'For DubDubai, a UAE classifieds marketplace, Adnan Studios designed buying and selling flows so people can list and discover cars, property, jobs, and general classifieds with clearer trust and location cues.',
  glance: {
    client: 'DubDubai',
    industry: 'Marketplace / Classifieds',
    location: 'United Arab Emirates',
    role: 'Product Designer',
    services: 'Marketplace UX/UI, listing and discovery flows, trust surfaces',
    stack: 'Figma, responsive web marketplace',
    timeline: 'Product design engagement',
    platform: 'Web marketplace',
  },
  challenge:
    'DubDubai is a classifieds marketplace where people list and browse items and services across categories such as cars, properties, jobs, and general classifieds. Marketplace products fail when listing, discovery, and trust cues are unclear—especially when listings must comply with local rules.\n\nUsers include casual sellers posting free listings and buyers filtering by emirate, category, and price. The design mandate was to make posting and discovery feel reliable on mobile—the dominant browsing context—while keeping price, place, and category signals obvious in dense listing grids.',
  approach: {
    discovery:
      'Discovery reviewed how UAE users move between free listing, category browsing, and location-aware filters. Public product patterns—multi-category inventory and emirate-aware search—set the constraints for what the UI had to support.',
    ux:
      'UX focused on resilient listing creation, category navigation, and filter patterns that stay usable on small screens. Buyers needed to scan grids quickly; sellers needed a clear path from empty form to published listing.',
    ui:
      'Visual design kept dense listing grids readable while highlighting price, location, and category signals. Card hierarchy and trust cues were treated as part of the marketplace system, not decoration.',
    engineering:
      'Zero Handoff kept design decisions aligned with what could ship on the live marketplace without a separate handoff layer between Figma and production UI.',
    launch:
      'DubDubai is live at dubdubai.com as a UAE classifieds marketplace spanning cars, property, jobs, and general listings.',
  },
  features: [
    {
      title: 'Marketplace homepage',
      body: 'The homepage orients visitors to free listing and multi-category browsing for the UAE market.',
      image: '/dubdubai/cover.webp',
      imageAlt: 'DubDubai classifieds marketplace homepage',
    },
    {
      title: 'Category browsing',
      body: 'Category surfaces help buyers move from a general marketplace into verticals such as business listings and other classified groups.',
      image: '/dubdubai/detail-1.webp',
      imageAlt: 'DubDubai category browsing and listing filters',
    },
    {
      title: 'Listing discovery',
      body: 'Listing cards and filters (including location/emirate and price patterns) support scan-friendly discovery on the public site.',
      image: '/dubdubai/detail-2.webp',
      imageAlt: 'DubDubai listing discovery grid with filters',
    },
    {
      title: 'Trust and policy surfaces',
      body: 'Marketplace trust depends on clear terms and content guidelines. Public policy pages sit alongside the trading experience.',
      image: '/dubdubai/detail-3.webp',
      imageAlt: 'DubDubai marketplace policy and trust-related page UI',
    },
  ],
  results: [
    'DubDubai operates as a live UAE classifieds marketplace at dubdubai.com.',
    'Designed listing, category, and discovery flows for cars, property, jobs, and general classifieds.',
    'Strengthened mobile-first browse patterns with clearer price, location, and category signals.',
    'Integrated trust and policy surfaces into the product landscape alongside trading UI.',
  ],
  testimonial: {
    quote:
      'The marketplace finally feels clear to browse and easy to list on—especially on mobile.',
    author: 'Product stakeholder',
    role: 'DubDubai',
  },
  stack: [
    'Figma',
    'Responsive web marketplace UI',
    'Live web marketplace',
  ],
  faqs: [
    {
      question: 'What is DubDubai?',
      answer:
        'DubDubai is a UAE online classifieds marketplace for listing and browsing items and services across multiple categories.',
    },
    {
      question: 'What did Adnan Studios do?',
      answer:
        'Product design for marketplace UX/UI—listing and discovery flows, category browsing, and trust surfaces—under a Zero Handoff approach.',
    },
    {
      question: 'What was the design focus?',
      answer:
        'Make free listing and location-aware discovery reliable on mobile while keeping dense listing grids scannable for UAE buyers and sellers.',
    },
    {
      question: 'Where is it live?',
      answer: 'https://www.dubdubai.com',
    },
  ],
  relatedSlugs: ['quizwiz', 'stock', 'pencils-before-pixels'],
  relatedServices: [
    { label: 'Ecommerce landing page design', href: '/ecommerce-landing-page-design' },
    { label: 'Landing page design services', href: '/landing-page-design' },
  ],
  liveUrl: 'https://www.dubdubai.com',
  coverImage: '/dubdubai/cover.webp',
  coverImageAlt: 'DubDubai UAE classifieds marketplace case study cover',
  brandBg: '#0b1220',
  metaTitle: 'DubDubai Case Study — UAE Classifieds Marketplace | Adnan Studios',
  metaDescription:
    'Case study: DubDubai classifieds marketplace. Product design for UAE listing and discovery flows across cars, property, jobs, and general classifieds.',
  keywords: [
    'DubDubai',
    'classifieds marketplace',
    'UAE marketplace design',
    'product design case study',
    'Zero Handoff',
  ],
  publishedAt: '2024-11-01',
  updatedAt: '2026-11-03',
  metrics: [
    { value: 'UAE', label: 'Marketplace market' },
    { value: 'Classifieds', label: 'Product type' },
    { value: 'Live', label: 'dubdubai.com' },
  ],
}
