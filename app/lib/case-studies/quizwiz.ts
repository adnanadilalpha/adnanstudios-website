import type { CaseStudyData } from './types'

export const quizwiz: CaseStudyData = {
  slug: 'quizwiz',
  title: 'QuizWiz',
  subtitle: 'AI-Powered Quiz Generator',
  summary:
    'For OneScreen’s QuizWiz product, Adnan Studios designed an AI quiz generator that turns text, a URL, or a PDF into an editable quiz educators can export to Google Forms or Classroom. Conversion rose from 17% to 54%, alongside about 60,000 monthly visits, 1,000+ active users, and a 4.7 rating.',
  glance: {
    client: 'OneScreen (QuizWiz)',
    industry: 'EdTech',
    location: 'United States (OneScreen) / remote delivery',
    role: 'Lead Designer',
    services: 'Product UX, prototyping, feature prioritisation',
    stack: 'Figma, web app, Google Forms / Classroom export',
    timeline: '1 month',
    platform: 'Web app',
  },
  challenge:
    'Educators waste time rebuilding assessments when source material already exists as notes, articles, or PDFs. QuizWiz needed to turn those inputs into classroom-ready quizzes without feeling like a black-box AI toy. Teachers still need to edit questions, choose formats, and export into tools they already use—especially Google Forms and Google Classroom.\n\nThe product sits inside OneScreen’s broader education software suite. Users are teachers and instructional staff who care about accuracy, editability, and a short path from source content to something they can assign. Trust breaks if generation is slow, opaque, or hard to fix.',
  approach: {
    discovery:
      'Discovery clarified the input types that mattered most—plain text, URLs, and PDFs—and the export destinations teachers already lived in. We prioritized an editable middle step so AI output never felt final or unreviewable.',
    ux:
      'UX centered on a linear path: ingest content, generate, review/edit, then share or export. Empty states and error recovery were treated as first-class so failed parses or weak source pages did not strand the user.',
    ui:
      'The interface keeps generation controls close to the editable quiz output so teachers can correct AI mistakes without hunting through menus. Visual hierarchy favors the quiz itself over decorative chrome.',
    engineering:
      'Zero Handoff kept design and production decisions aligned on how formats, library views, and Google export paths should behave. Prototypes informed what shipped rather than a separate handoff document.',
    launch:
      'The product launched as part of OneScreen’s education offering, with the classroom export path as a primary proof point that QuizWiz fits existing teaching workflows.',
  },
  features: [
    {
      title: 'Sign-in and entry',
      body: 'The entry experience sets expectations for a teaching tool: get in quickly and reach generation without a marketing detour.',
      image: '/quizwiz/login-quiz.png',
      imageAlt: 'QuizWiz login screen for educators',
    },
    {
      title: 'Quiz library',
      body: 'Teachers need a place to return to prior quizzes. The library supports reuse and iteration instead of one-off generations.',
      image: '/quizwiz/library.png',
      imageAlt: 'QuizWiz quiz library listing saved assessments',
    },
    {
      title: 'Formats and question types',
      body: 'Format choices let educators match assessment style to classroom needs while keeping the AI output editable.',
      image: '/quizwiz/formats.png',
      imageAlt: 'QuizWiz quiz format and question type options',
    },
    {
      title: 'Generated output review',
      body: 'The review step is where trust is won: teachers can fix wording, remove weak items, and confirm the quiz before export.',
      image: '/quizwiz/output.png',
      imageAlt: 'QuizWiz generated quiz output ready for editing',
    },
    {
      title: 'Export to Google Forms',
      body: 'Export into Google Forms and Classroom closes the loop with tools schools already use, rather than forcing a new assignment silo.',
      image: '/quizwiz/share-forms.png',
      imageAlt: 'QuizWiz share and Google Forms export flow',
    },
  ],
  results: [
    'QuizWiz turns text, a URL, or a PDF into an editable quiz that can export to Google Forms or Google Classroom.',
    'QuizWiz conversion rose from 17% to 54%.',
    'QuizWiz receives about 60,000 monthly visits.',
    'QuizWiz holds a 4.7 star average rating.',
    'QuizWiz supports 1,000+ active users.',
  ],
  testimonial: {
    quote:
      'Adnan transformed our quiz app into a smart AI quiz generator, scalable, and well-executed.',
    author: 'Muhammad Ashar',
    role: 'CTO, OneScreen',
  },
  stack: [
    'Figma',
    'Web product UI',
    'Google Forms / Classroom export integration',
  ],
  faqs: [
    {
      question: 'What does QuizWiz do?',
      answer:
        'QuizWiz generates quizzes from text, a URL, or a PDF. Educators can edit the output and export to Google Forms or Google Classroom.',
    },
    {
      question: 'Who is the client?',
      answer:
        'QuizWiz is part of OneScreen’s education software suite. OneScreen is an edtech and display company; Muhammad Ashar, CTO of OneScreen, provided the client quote used on this page.',
    },
    {
      question: 'What results are public?',
      answer:
        'Conversion rose from 17% to 54%, alongside about 60,000 monthly visits, 1,000+ active users, a 4.7 average rating, and the text/URL/PDF to editable quiz workflow with Google export.',
    },
    {
      question: 'How long did the engagement take?',
      answer:
        'The scoped design engagement for this case study ran for one month, focused on the ingest–edit–export loop.',
    },
  ],
  relatedSlugs: ['stock', 'pencils-before-pixels', 'dubdubai'],
  relatedServices: [
    { label: 'SaaS landing page design', href: '/saas-landing-page-design' },
    { label: 'Landing page design services', href: '/landing-page-design' },
  ],
  liveUrl: 'https://quizwiz2.onescreensolutions.com/',
  coverImage: '/quizwiz/cover.webp',
  coverImageAlt: 'QuizWiz AI quiz generator product cover with desktop and mobile frames',
  brandBg: '#0c1a2e',
  metaTitle: 'QuizWiz Case Study — AI Quiz Generator for Educators | Adnan Studios',
  metaDescription:
    'Case study: QuizWiz AI quiz generator for OneScreen. Conversion rose from 17% to 54%, with about 60K monthly visits and a 4.7 rating.',
  keywords: [
    'QuizWiz',
    'OneScreen',
    'EdTech design',
    'AI quiz generator',
    'Google Classroom',
    'Zero Handoff',
  ],
  publishedAt: '2025-02-01',
  updatedAt: '2026-11-03',
  metrics: [
    { value: '17→54%', label: 'Conversion' },
    { value: '60k+', label: 'Monthly visits' },
    { value: '4.7★', label: 'Average rating' },
  ],
}
