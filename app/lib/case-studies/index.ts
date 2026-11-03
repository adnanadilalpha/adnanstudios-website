import type { CaseStudyData } from './types'
import { deaftawk } from './deaftawk'
import { quizwiz } from './quizwiz'
import { stock } from './stock'
import { moodia } from './moodia'
import { onescreen } from './onescreen'
import { pencilsBeforePixels } from './pencils-before-pixels'
import { dubdubai } from './dubdubai'
import { hourcess } from './hourcess'

export type { CaseStudyData } from './types'
export type {
  CaseStudyGlance,
  CaseStudyApproach,
  CaseStudyFeature,
  CaseStudyFaq,
  CaseStudyTestimonial,
} from './types'

export const caseStudies: Record<string, CaseStudyData> = {
  deaftawk,
  quizwiz,
  stock,
  moodia,
  onescreen,
  'pencils-before-pixels': pencilsBeforePixels,
  dubdubai,
  hourcess,
}

export const caseStudyList: CaseStudyData[] = [
  deaftawk,
  quizwiz,
  stock,
  moodia,
  onescreen,
  pencilsBeforePixels,
  dubdubai,
  hourcess,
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
