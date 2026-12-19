'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Breadcrumbs } from './Breadcrumbs'
import { ContactModal } from './ContactModal'
import { TrackedCalendlyLink } from './TrackedCalendlyLink'
import { faqSchema, organizationId } from '../lib/schema'
import { siteUrl } from '../lib/site'
import type { ServicePageData } from '../lib/services'

export function ServicePage({ data }: { data: ServicePageData }) {
  const [contactOpen, setContactOpen] = useState(false)
  const url = `${siteUrl}/${data.slug}`

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.title,
    description: data.metaDescription,
    url,
    provider: {
      '@type': 'ProfessionalService',
      '@id': organizationId,
      name: 'Adnan Studios',
      url: siteUrl,
    },
    areaServed: 'Worldwide',
    serviceType: data.title,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(data.faqs)) }}
      />

      <div className="pt-24 sm:pt-28">
        <div className="site-container pb-6">
          <Breadcrumbs
            items={[
              { label: 'Home', href: siteUrl },
              { label: 'Services', href: `${siteUrl}/landing-page-design` },
              { label: data.title },
            ]}
          />
        </div>

        <section className="site-container pb-16 sm:pb-24 border-b border-white/[0.08]">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 mb-5">
            {data.eyebrow}
          </p>
          <h1 className="display-lg text-white max-w-[18ch] mb-4">
            {data.h1}
            {data.h1Accent ? (
              <>
                <br />
                <span className="text-brand">{data.h1Accent}</span>
              </>
            ) : null}
          </h1>
          <p className="text-base sm:text-lg text-white/55 max-w-[56ch] leading-relaxed mb-8">
            {data.summary}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="group inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-brand hover:text-white transition-colors"
            >
              {data.primaryCta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <Link
              href={data.secondaryCtaHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 text-sm font-medium text-white/70 hover:text-white hover:border-white/35 transition-colors"
            >
              {data.secondaryCtaLabel}
            </Link>
            <TrackedCalendlyLink
              location={`service_${data.slug}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 text-sm font-medium text-white/70 hover:text-brand hover:border-brand transition-colors"
            >
              Book a call
              <ArrowUpRight className="w-4 h-4" />
            </TrackedCalendlyLink>
          </div>
        </section>

        <section className="site-container section-pad border-b border-white/[0.08]">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1 h-1 rounded-full bg-brand" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Includes
            </span>
          </div>
          <h2 className="display-lg text-white mb-10 max-w-[16ch]">What you get</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08]">
            {data.includes.map((item, i) => (
              <div key={item.title} className="bg-[#0a0a0a] p-6 sm:p-7">
                <p className="font-mono text-[10px] text-brand/80 tabular-nums mb-3">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="site-container section-pad border-b border-white/[0.08]">
          <div className="lg:grid lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4 mb-10 lg:mb-0">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1 h-1 rounded-full bg-brand" />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                  Process
                </span>
              </div>
              <h2 className="display-lg text-white">How it ships</h2>
            </div>
            <ol className="lg:col-span-8 border-t border-white/[0.08]">
              {data.process.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-5 sm:gap-8 py-6 border-b border-white/[0.08]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand/80 tabular-nums pt-1 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="site-container section-pad border-b border-white/[0.08]">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1 h-1 rounded-full bg-brand" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Proof
            </span>
          </div>
          <h2 className="display-lg text-white mb-10">Relevant work</h2>
          <div className="grid md:grid-cols-3 border border-white/[0.08]">
            {data.proof.map((project, i) => (
              <Link
                key={project.href}
                href={project.href}
                className={`group p-6 sm:p-8 border-white/[0.08] hover:bg-white/[0.02] transition-colors ${
                  i > 0 ? 'max-md:border-t md:border-l' : ''
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35 mb-4">
                  {project.industry}
                </p>
                <h3 className="text-xl font-medium text-white group-hover:text-brand transition-colors mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-white/45 leading-relaxed mb-5">{project.body}</p>
                <span className="inline-flex items-center gap-1.5 text-sm text-white/55 group-hover:text-brand transition-colors">
                  View project
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="site-container section-pad border-b border-white/[0.08]">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1 h-1 rounded-full bg-brand" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Capabilities
            </span>
          </div>
          <h2 className="display-lg text-white mb-8">Designed around conversion principles</h2>
          <ul className="flex flex-wrap gap-2">
            {data.capabilities.map((item) => (
              <li
                key={item}
                className="px-4 py-2 rounded-full border border-white/10 text-sm text-white/60"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/40 max-w-[52ch] leading-relaxed">
            Pages are structured for clarity, trust, and action. We do not claim unverified
            conversion percentages.
          </p>
        </section>

        <section className="site-container section-pad border-b border-white/[0.08]">
          <div className="lg:grid lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4 mb-10 lg:mb-0">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1 h-1 rounded-full bg-brand" />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                  FAQ
                </span>
              </div>
              <h2 className="display-lg text-white">Questions</h2>
            </div>
            <div className="lg:col-span-8">
              {data.faqs.map((item, index) => (
                <div
                  key={item.question}
                  className="border-t border-white/[0.08] last:border-b py-6"
                >
                  <p className="font-mono text-[10px] text-white/30 tabular-nums mb-2">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-lg font-medium text-white mb-3">{item.question}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="site-container section-pad border-b border-white/[0.08]">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1 h-1 rounded-full bg-brand" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Related
            </span>
          </div>
          <h2 className="text-2xl font-medium text-white mb-6">Related services</h2>
          <div className="flex flex-wrap gap-3">
            {data.relatedServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-sm text-white/70 hover:border-brand hover:text-brand transition-colors"
              >
                {service.label}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </section>

        <section className="site-container section-pad">
          <div className="rounded-none border border-white/[0.08] bg-brand/5 p-8 sm:p-12 text-center">
            <h2 className="display-lg text-white mb-4">Ready to ship the product?</h2>
            <p className="text-sm sm:text-base text-white/50 max-w-[46ch] mx-auto mb-8 leading-relaxed">
              Packages start at $5,000. Tell us about the product, audience, and timeline — we will
              recommend Starter, Professional, or Enterprise.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="group inline-flex items-center gap-2.5 bg-white text-[#0a0a0a] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-brand hover:text-white transition-colors"
              >
                Start a project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <TrackedCalendlyLink
                location={`service_${data.slug}_footer`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 text-sm font-medium text-white/70 hover:text-white hover:border-white/35 transition-colors"
              >
                Book a call
              </TrackedCalendlyLink>
            </div>
          </div>
        </section>
      </div>

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}
