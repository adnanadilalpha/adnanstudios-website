import type { CaseStudyData } from './types'
import { quizwiz } from './quizwiz'
import { stock } from './stock'
import { pencilsBeforePixels } from './pencils-before-pixels'
import { dubdubai } from './dubdubai'

export type { CaseStudyData } from './types'
export type {
  CaseStudyGlance,
  CaseStudyApproach,
  CaseStudyFeature,
  CaseStudyFaq,
  CaseStudyTestimonial,
} from './types'

export const caseStudies: Record<string, CaseStudyData> = {
  quizwiz,
  stock,
  'pencils-before-pixels': pencilsBeforePixels,
  dubdubai,
}

export const caseStudyList: CaseStudyData[] = [
  quizwiz,
  stock,
  pencilsBeforePixels,
  dubdubai,
]

export function getCaseStudy(slug: string): CaseStudyData | undefined {
  return caseStudies[slug]
}

export function getRelatedCaseStudies(slug: string): CaseStudyData[] {
  const study = caseStudies[slug]
  if (!study) return []
  return study.relatedSlugs
    .map((s) => caseStudies[s])
    .filter((s): s is CaseStudyData => Boolean(s))
}
