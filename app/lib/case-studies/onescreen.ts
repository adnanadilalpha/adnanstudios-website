import type { CaseStudyData } from './types'

export const onescreen: CaseStudyData = {
  slug: 'onescreen',
  title: 'OneScreen',
  subtitle: 'EdTech & Display Platform',
  summary:
    'For OneScreen, an edtech and display company and the client behind QuizWiz, Adnan Studios contributed product design across education software experiences—[TODO: outcome beyond QuizWiz from Adnan].',
  glance: {
    client: 'OneScreen Solutions',
    industry: 'EdTech / Interactive displays',
    location: 'San Diego, CA (US) / [TODO: confirm engagement geography from Adnan]',
    role: '[TODO: exact role title from Adnan]',
    services: '[TODO: services beyond QuizWiz from Adnan]',
    stack: '[TODO: stack from Adnan]',
    timeline: '[TODO: engagement timeline from Adnan]',
    platform: 'Web / education software suite',
  },
  challenge:
    'OneScreen builds interactive screens and classroom software for schools and businesses. Educators need tools that shorten prep time—quizzes, lessons, transcription, and sharing—without fighting the hardware. QuizWiz is the publicly documented product Adnan Studios designed in depth; broader OneScreen scope beyond QuizWiz is not confirmed for this write-up.\n\nBuyers evaluate both the physical display and the software that makes it useful. Product design has to feel credible next to enterprise education procurement while remaining usable for teachers under time pressure. [TODO: primary business problem and non-QuizWiz product scope from Adnan].',
  approach: {
    discovery:
      'For the QuizWiz track, discovery centered on how teachers turn existing materials into assessments. [TODO: discovery notes for other OneScreen products from Adnan]. Broader suite context came from OneScreen’s public education software positioning—tools meant to work with or without their touchscreens.',
    ux:
      'UX for QuizWiz prioritized ingest → generate → edit → export. [TODO: UX approach for additional OneScreen surfaces from Adnan]. Cross-product consistency matters so teachers do not relearn patterns when moving between suite apps.',
    ui:
      'UI aimed for classroom clarity: readable controls, obvious primary actions, and export paths into Google tools teachers already trust. [TODO: design system notes for OneScreen brand from Adnan].',
    engineering:
      'Zero Handoff kept Figma decisions close to what shipped for QuizWiz. [TODO: engineering involvement beyond QuizWiz from Adnan].',
    launch:
      'QuizWiz launched within OneScreen’s education software suite. [TODO: launch details for other OneScreen work from Adnan].',
  },
  features: [
    {
      title: 'OneScreen education platform',
      body: 'OneScreen’s public education site presents interactive boards and classroom software as one offering. Design work on suite apps has to respect that hardware-plus-software story.',
      image: '/onescreen/cover.webp',
      imageAlt:
        'OneScreen Solutions education homepage showing interactive displays and classroom software',
    },
    {
      title: 'Software suite context',
      body: 'QuizWiz sits alongside other classroom tools such as lesson and transcription products. This case study focuses on confirmed QuizWiz work while leaving room for Adnan to document additional scope.',
      image: '/onescreen/detail-1.webp',
      imageAlt: 'OneScreen software suite marketing detail on the education site',
    },
    {
      title: 'Classroom-ready product framing',
      body: 'Messaging and product framing emphasize prep time savings and classroom workflows—the same jobs QuizWiz was designed to serve.',
      image: '/onescreen/detail-2.webp',
      imageAlt: 'OneScreen education product messaging and feature framing',
    },
    {
      title: 'Related: QuizWiz',
      body: 'The deepest documented engagement under OneScreen is QuizWiz—the AI quiz generator with Google Forms and Classroom export. See the dedicated QuizWiz case study for metrics and the CTO quote.',
      image: '/onescreen/detail-3.webp',
      imageAlt: 'OneScreen site detail highlighting classroom software including QuizWiz',
    },
  ],
  results: [
    'OneScreen is the edtech and display company behind QuizWiz.',
    'Through the QuizWiz engagement, the product turns text, a URL, or a PDF into an editable quiz with Google Forms/Classroom export, about 60,000 monthly visits, and a 4.7 rating—details covered in the QuizWiz case study.',
    '[TODO: metrics and outcomes for OneScreen work beyond QuizWiz from Adnan]',
    '[TODO: list of OneScreen products Adnan designed from Adnan]',
  ],
  testimonialTodo:
    '[TODO: OneScreen quote beyond Muhammad Ashar’s QuizWiz quote, or confirm reusing that quote here]',
  stack: [
    '[TODO: design tools from Adnan]',
    '[TODO: implementation stack from Adnan]',
    'OneScreen education software suite (public context)',
  ],
  faqs: [
    {
      question: 'How is this different from the QuizWiz case study?',
      answer:
        'QuizWiz is the product-level case study with confirmed metrics and a CTO quote. This OneScreen page frames the parent company relationship and leaves non-QuizWiz scope as TODOs until Adnan confirms it.',
    },
    {
      question: 'What is OneScreen?',
      answer:
        'OneScreen Solutions offers interactive displays and classroom software for education and business. Public materials describe tools such as QuizWiz, lesson creation, and transcription apps.',
    },
    {
      question: 'What can be claimed today?',
      answer:
        'Confirmed public claims on this site relate to QuizWiz outcomes. Additional OneScreen outcomes remain TODO until Adnan supplies them.',
    },
    {
      question: 'Where can I see QuizWiz?',
      answer:
        'Live QuizWiz: https://quizwiz2.onescreensolutions.com/ — and the full QuizWiz case study on this site.',
    },
  ],
  relatedSlugs: ['quizwiz', 'pencils-before-pixels', 'deaftawk'],
  liveUrl: 'https://www.onescreensolutions.com/en/',
  coverImage: '/onescreen/cover.webp',
  coverImageAlt: 'OneScreen Solutions education and display platform cover',
  brandBg: '#0a1628',
  metaTitle: 'OneScreen Case Study — EdTech & Display Platform | Adnan Studios',
  metaDescription:
    'Case study: OneScreen, the edtech and display company behind QuizWiz. Product design context for classroom software; extended scope marked for client confirmation.',
  keywords: [
    'OneScreen',
    'EdTech design',
    'interactive displays',
    'QuizWiz',
    'classroom software',
    'Zero Handoff',
  ],
  publishedAt: '2025-02-01',
  updatedAt: '2026-11-03',
  metrics: [
    { value: 'QuizWiz', label: 'Documented product' },
    { value: '60k+', label: 'QuizWiz monthly visits' },
    { value: '[TODO]', label: 'Broader OneScreen metrics' },
  ],
}
