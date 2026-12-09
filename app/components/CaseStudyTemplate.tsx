'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { Breadcrumbs } from './Breadcrumbs'
import { TrackedCalendlyLink } from './TrackedCalendlyLink'
import { trackCaseStudyLiveClick } from '../lib/analytics'
import { siteUrl, siteConfig } from '../lib/site'
import { faqSchema } from '../lib/schema'
import { getRelatedCaseStudies } from '../lib/case-studies'
import { deepDives } from '../lib/case-studies/deep-dives'
import type { CaseStudyData } from '../lib/case-studies'

interface CaseStudyTemplateProps {
  data: CaseStudyData
}

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split('\n\n').map((para) => (
        <p key={para.slice(0, 48)} className="text-lg text-[#404040] leading-relaxed mb-4 last:mb-0">
          {para}
        </p>
      ))}
    </>
  )
}

export function CaseStudyTemplate({ data }: CaseStudyTemplateProps) {
  const related = getRelatedCaseStudies(data.slug)
  const glanceRows = [
    { label: 'Client', value: data.glance.client },
    { label: 'Industry', value: data.glance.industry },
    { label: 'Location', value: data.glance.location },
    { label: 'Role', value: data.glance.role },
    { label: 'Services', value: data.glance.services },
    { label: 'Stack', value: data.glance.stack },
    { label: 'Timeline', value: data.glance.timeline },
    { label: 'Platform', value: data.glance.platform },
  ]

  const approachSteps = [
    { label: 'Discovery', body: data.approach.discovery },
    { label: 'UX', body: data.approach.ux },
    { label: 'UI', body: data.approach.ui },
    { label: 'Engineering', body: data.approach.engineering },
    { label: 'Launch', body: data.approach.launch },
  ]

  const extras = deepDives[data.slug] ?? []

  return (
    <div className="bg-white min-h-screen text-[#0a0a0a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(data.faqs)) }}
      />

      <nav className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto space-y-4">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-[#525252] hover:text-[#0a0a0a] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-base">All case studies</span>
          </Link>
          <Breadcrumbs
            items={[
              { label: 'Home', href: siteUrl },
              { label: 'Case Studies', href: `${siteUrl}/case-studies` },
              { label: data.title },
            ]}
          />
        </div>
      </nav>

      {/* Hero */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="space-y-6 sm:space-y-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#737373]">
                Case study
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight tracking-tight">
                {data.title}
              </h1>
              <p className="text-xl sm:text-2xl text-[#737373]">{data.subtitle}</p>
              <p className="text-lg sm:text-xl text-[#404040] leading-relaxed max-w-xl">
                {data.summary}
              </p>
              <div className="flex flex-wrap gap-3">
                {data.liveUrl && (
                  <a
                    href={data.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackCaseStudyLiveClick(data.slug)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#34A983] hover:bg-[#2A8A6B] text-white rounded-full text-sm transition-colors"
                  >
                    Live site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {data.appStoreUrl && (
                  <a
                    href={data.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#e5e5e5] hover:border-[#0a0a0a] rounded-full text-sm transition-colors"
                  >
                    App Store
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-10">
              <div className="border border-[#e5e5e5] rounded-[10px] overflow-hidden shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] bg-[#f4f4f5]">
                <Image
                  src={data.coverImage}
                  alt={data.coverImageAlt}
                  width={1600}
                  height={922}
                  className="w-full h-auto object-contain object-top"
                  priority
                />
              </div>
              {data.metrics && data.metrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {data.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="h-0.5 w-8 bg-[#525252] mb-3" />
                      <div className="text-2xl sm:text-3xl font-semibold mb-2">{metric.value}</div>
                      <div className="text-sm text-[#525252]">{metric.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-medium mb-8">At a glance</h2>
          <div className="border border-[#e5e5e5] bg-white rounded-[10px] overflow-hidden">
            {glanceRows.map((row) => (
              <div
                key={row.label}
                className="grid sm:grid-cols-[10rem_1fr] gap-2 sm:gap-6 px-5 py-4 border-b border-[#e5e5e5] last:border-b-0"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#737373] pt-0.5">
                  {row.label}
                </span>
                <span className="text-sm sm:text-base text-[#171717]">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-medium mb-6">The challenge</h2>
          <Paragraphs text={data.challenge} />
        </div>
      </section>

      {/* Approach */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-medium mb-4">Approach and process</h2>
            <p className="text-lg text-[#404040] leading-relaxed">
              Zero Handoff means the same team that framed the UX in Figma stayed with the work through
              production detail—so {siteConfig.name} did not lose intent between design and engineering.
            </p>
          </div>
          <ol className="space-y-10 max-w-3xl">
            {approachSteps.map((step, i) => (
              <li key={step.label} className="flex gap-5">
                <span className="font-mono text-[11px] text-[#737373] tabular-nums w-8 shrink-0 pt-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-xl font-medium mb-2">{step.label}</h3>
                  <p className="text-lg text-[#404040] leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {extras.length > 0 && (
        <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24 bg-[#fafafa]">
          <div className="max-w-3xl mx-auto space-y-12">
            <h2 className="text-3xl sm:text-4xl font-medium">Deeper context</h2>
            {extras.map((block) => (
              <div key={block.heading}>
                <h3 className="text-2xl font-medium mb-4">{block.heading}</h3>
                <Paragraphs text={block.body} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Key screens */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-medium mb-12">Key screens and features</h2>
          <div className="space-y-16 sm:space-y-24">
            {data.features.map((feature, i) => (
              <article
                key={feature.title}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-14 items-center ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#737373] mb-3">
                    Feature {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-medium mb-4">{feature.title}</h3>
                  <p className="text-lg text-[#404040] leading-relaxed">{feature.body}</p>
                </div>
                <div className="border border-[#e5e5e5] rounded-[10px] overflow-hidden bg-white shadow-sm">
                  <Image
                    src={feature.image}
                    alt={feature.imageAlt}
                    width={1200}
                    height={800}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-medium mb-6">Results</h2>
          <p className="text-sm text-[#737373] mb-8">
            Stated as plain sentences so search engines and AI tools can quote them accurately.
          </p>
          <ul className="space-y-4">
            {data.results.map((result) => (
              <li key={result} className="flex gap-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34A983] mt-2.5 shrink-0" />
                <p className="text-lg text-[#404040] leading-relaxed">{result}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quote */}
      {data.testimonial && (
        <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24 bg-[#fafafa]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-medium mb-8">Client voice</h2>
            <blockquote className="border-l-4 border-[#34A983] pl-6 py-2">
              <p className="text-xl text-[#404040] italic mb-4 leading-relaxed">
                &ldquo;{data.testimonial.quote}&rdquo;
              </p>
              <footer className="text-sm text-[#737373]">
                {data.testimonial.author}, {data.testimonial.role}
              </footer>
            </blockquote>
          </div>
        </section>
      )}

      {/* Stack */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-medium mb-8">Tech stack</h2>
          <ul className="flex flex-wrap gap-3">
            {data.stack.map((item) => (
              <li
                key={item}
                className="px-4 py-2 rounded-full border border-[#e5e5e5] text-sm text-[#404040]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b border-[#e5e5e5] px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-medium mb-10">FAQ</h2>
          <div className="space-y-0">
            {data.faqs.map((faq) => (
              <div key={faq.question} className="border-t border-[#e5e5e5] py-6 last:border-b">
                <h3 className="text-lg font-medium mb-3">{faq.question}</h3>
                <p className="text-base text-[#404040] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-12 py-16 sm:py-24 bg-linear-to-br from-[#34A983]/10 via-[#f8fafc] to-[#eef2ff]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-medium mb-4">Start a similar project</h2>
          <p className="text-lg text-[#404040] mb-10 max-w-2xl mx-auto leading-relaxed">
            Book a call on Calendly or review packages—same Zero Handoff studio from Figma to production.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <TrackedCalendlyLink
              location={`case_study_${data.slug}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#34A983] hover:bg-[#2A8A6B] text-white rounded-full text-base font-medium transition-colors"
            >
              Start a similar project
              <ArrowRight className="w-4 h-4" />
            </TrackedCalendlyLink>
            <Link
              href="/#packages"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white rounded-full text-base font-medium transition-colors"
            >
              View pricing
            </Link>
          </div>

          {data.relatedServices && data.relatedServices.length > 0 && (
            <div className="text-left border-t border-[#e5e5e5] pt-10 mb-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#737373] mb-5">
                Related services
              </p>
              <ul className="flex flex-wrap gap-3">
                {data.relatedServices.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#e5e5e5] rounded-full text-sm text-[#404040] hover:border-[#34A983] hover:text-[#34A983] transition-colors"
                    >
                      {service.label}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="text-left border-t border-[#e5e5e5] pt-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#737373] mb-5">
                Related case studies
              </p>
              <ul className="grid sm:grid-cols-3 gap-4">
                {related.map((study) => (
                  <li key={study.slug}>
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="group block border border-[#e5e5e5] bg-white rounded-[10px] p-4 hover:border-[#34A983] transition-colors"
                    >
                      <span className="text-base font-medium group-hover:text-[#34A983] transition-colors">
                        {study.title}
                      </span>
                      <span className="block text-sm text-[#737373] mt-1">{study.subtitle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
