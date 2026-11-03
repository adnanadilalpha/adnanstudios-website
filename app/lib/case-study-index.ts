import { caseStudyList } from './case-studies'

export type CaseStudyIndexItem = {
  slug: string
  title: string
  subtitle: string
  summary: string
  image: string
  imageAlt: string
  year: string
  updatedAt: string
}

/** Canonical list used by /case-studies, sitemap-adjacent UI, and JSON-LD. */
export const caseStudyIndex: CaseStudyIndexItem[] = caseStudyList.map((study) => ({
  slug: study.slug,
  title: study.title,
  subtitle: study.subtitle,
  summary: study.summary,
  image: study.coverImage,
  imageAlt: study.coverImageAlt,
  year: study.publishedAt.slice(0, 4),
  updatedAt: study.updatedAt,
}))
