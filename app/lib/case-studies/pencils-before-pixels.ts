import type { CaseStudyData } from './types'

export const pencilsBeforePixels: CaseStudyData = {
  slug: 'pencils-before-pixels',
  title: 'Pencils Before Pixels',
  subtitle: 'Parent Advocacy Site — WD Awards Nominee',
  summary:
    'For Pencils Before Pixels, Adnan Studios designed and shipped a research-driven site for parents in Omaha’s Westside school district about how screens affect how kids learn—later recognized as a WD Awards nominee.',
  glance: {
    client: 'Pencils Before Pixels',
    industry: 'Education advocacy / Nonprofit-style campaign site',
    location: 'Omaha, Nebraska (Westside Community Schools parents)',
    role: '[TODO: exact role title from Adnan]',
    services: 'Web design, UX/UI, [TODO: development scope from Adnan]',
    stack: '[TODO: stack from Adnan — e.g. Figma, Next.js]',
    timeline: '[TODO: project timeline from Adnan]',
    platform: 'Marketing / advocacy website',
  },
  challenge:
    'Parents in Omaha’s Westside school district wanted clear, research-based information about how classroom screens affect learning—and practical next steps such as device opt-out guidance. The story is emotional and political; the site had to stay credible, calm, and evidence-led rather than sensational.\n\nVisitors include parents evaluating whether to act, plus educators and community members looking for data. The content spans research summaries, Nebraska/Westside data, resources, and opt-out information. Design needed to make long research readable on mobile while keeping primary actions (learn, opt out, help) obvious.',
  approach: {
    discovery:
      'Discovery organized parent concerns into a journey: understand the issue, review research and local data, then take a concrete action. Content types—mission timeline, expert voices, resource library, opt-out—were mapped before visual design so the IA matched advocacy goals.',
    ux:
      'UX prioritized scannable sections with deep research available on dedicated routes. Anchors on the homepage let parents jump to mission, findings, resources, opt-out, and ways to help without drowning in a single infinite scroll of statistics.',
    ui:
      'UI used a clear typographic hierarchy for data-heavy pages, restrained color, and strong sectioning so charts and findings feel authoritative. The visual system was built to earn trust with school-board-adjacent audiences.',
    engineering:
      'Zero Handoff kept design decisions aligned with what shipped on pencilsbeforepixels.org. [TODO: confirm Adnan’s build vs design-only split from Adnan]. The live site is a research and advocacy web property with multiple content routes.',
    launch:
      'The site launched as the public home for Pencils Before Pixels. It was later listed as a WD Awards nominee (nominated for Website of the Day recognition on WD Awards—not described here as a win).',
  },
  features: [
    {
      title: 'Advocacy homepage',
      body: 'The homepage introduces the parent-led mission and routes visitors into research, local data, and action without requiring them to know the jargon first.',
      image: '/pencils-before-pixels/cover.webp',
      imageAlt:
        'Pencils Before Pixels homepage for Omaha Westside parents on classroom screen time',
    },
    {
      title: 'Research and findings',
      body: 'Research sections translate dense education-technology findings into parent-readable structure while preserving enough rigor to remain citable.',
      image: '/pencils-before-pixels/detail-1.webp',
      imageAlt: 'Pencils Before Pixels research findings section for parents',
    },
    {
      title: 'Local data and resources',
      body: 'Nebraska and Westside-oriented data and a resource library help parents move from national talking points to local context.',
      image: '/pencils-before-pixels/detail-2.webp',
      imageAlt: 'Pencils Before Pixels local data and resource library UI',
    },
    {
      title: 'Opt-out and action paths',
      body: 'Clear paths for device opt-out information and ways parents can help keep the site oriented toward action, not only awareness.',
      image: '/pencils-before-pixels/detail-3.webp',
      imageAlt: 'Pencils Before Pixels opt-out and parent action section',
    },
  ],
  results: [
    'Pencils Before Pixels published a parent-facing site about how screens affect how kids learn, focused on Omaha’s Westside school district community.',
    'The website was recognized as a WD Awards nominee (Website of the Day nomination listing)—not described as a winner.',
    '[TODO: traffic, conversion, or advocacy outcome metrics from Adnan]',
    '[TODO: engagement timeline dates from Adnan]',
  ],
  testimonialTodo: '[TODO: client quote from Adnan / Pencils Before Pixels]',
  stack: [
    '[TODO: Figma from Adnan]',
    '[TODO: web framework from Adnan]',
    'Live site: pencilsbeforepixels.org',
  ],
  faqs: [
    {
      question: 'Was this a WD Awards winner?',
      answer:
        'No. Pencils Before Pixels is described here only as a WD Awards nominee. It should not be called a winner or “Website of the Day” recipient.',
    },
    {
      question: 'Who is the audience?',
      answer:
        'Primarily parents in Omaha’s Westside school district community, plus others seeking research-based information on classroom screen time and device opt-out options.',
    },
    {
      question: 'What was built?',
      answer:
        'A research-driven advocacy website covering mission, findings, Nebraska/Westside data, resources, privacy/terms, and parent action paths.',
    },
    {
      question: 'Where is the live site?',
      answer: 'https://www.pencilsbeforepixels.org/',
    },
  ],
  relatedSlugs: ['quizwiz', 'onescreen', 'deaftawk'],
  liveUrl: 'https://www.pencilsbeforepixels.org/',
  coverImage: '/pencils-before-pixels/cover.webp',
  coverImageAlt:
    'Pencils Before Pixels case study cover — WD Awards nominee advocacy website',
  brandBg: '#1a1510',
  metaTitle:
    'Pencils Before Pixels Case Study — WD Awards Nominee | Adnan Studios',
  metaDescription:
    'Case study: Pencils Before Pixels site for Omaha Westside parents on classroom screens and learning. Research-driven advocacy web design; WD Awards nominee.',
  keywords: [
    'Pencils Before Pixels',
    'WD Awards nominee',
    'education advocacy website',
    'Westside Omaha',
    'screen time',
    'Zero Handoff',
  ],
  publishedAt: '2026-07-01',
  updatedAt: '2026-11-03',
  metrics: [
    { value: 'Nominee', label: 'WD Awards' },
    { value: 'Westside', label: 'Omaha parents' },
    { value: 'Research', label: 'Advocacy site' },
  ],
}
