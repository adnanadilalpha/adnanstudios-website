import { CaseStudyPage, caseStudyMetadata } from '@/app/components/CaseStudyPage'
import { caseStudies } from '@/app/lib/case-studies'

const data = caseStudies['pencils-before-pixels']

export const metadata = caseStudyMetadata(data)

export default function Page() {
  return <CaseStudyPage data={data} />
}
