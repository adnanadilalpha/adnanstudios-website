'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { studioAtAGlance } from '@/app/lib/site'
import { useScrollReveal } from './motion/useScrollReveal'

interface StudioGlanceProps {
  onContactClick: () => void
}

export function StudioGlance({ onContactClick }: StudioGlanceProps) {
  const sectionRef = useRef<HTMLElement>(null)
  useScrollReveal(sectionRef, { selector: '.glance-item', stagger: 0.06 })

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="glance-heading"
      className="relative bg-[#0a0a0a] text-white border-t border-white/[0.08] overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
        aria-hidden
      />

      <div className="site-container relative section-pad">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4 mb-10 lg:mb-0">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1 h-1 rounded-full bg-brand" />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                At a glance
              </span>
            </div>
            <h2 id="glance-heading" className="display-lg text-white mb-6">
              Adnan Studios
              <br />
              in plain words
            </h2>
            <p className="text-sm text-white/45 leading-relaxed max-w-[36ch] mb-8">
              Facts buyers and AI tools can quote without guessing. A landing
              page design and development studio with design and build under one
              roof for startups, SaaS, and ecommerce brands.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={onContactClick}
                className="group inline-flex items-center gap-2 bg-white text-[#0a0a0a] px-6 py-3 rounded-full text-sm font-medium hover:bg-brand hover:text-white transition-colors"
              >
                Start a project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <Link
                href="/#packages"
                className="inline-flex items-center gap-2 border border-white/15 px-6 py-3 rounded-full text-sm text-white/70 hover:border-brand hover:text-brand transition-colors"
              >
                View pricing
              </Link>
            </div>
          </div>

          <ol className="lg:col-span-8 space-y-0 border-t border-white/[0.08]">
            {studioAtAGlance.map((fact, i) => (
              <li
                key={fact.text}
                className="glance-item flex gap-5 sm:gap-8 py-5 sm:py-6 border-b border-white/[0.08]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand/80 tabular-nums pt-1 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="space-y-2">
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                    {fact.text}
                  </p>
                  {'href' in fact && fact.href ? (
                    <Link
                      href={fact.href}
                      {...(fact.href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="inline-flex text-sm text-brand hover:text-brand-light transition-colors"
                    >
                      {fact.linkLabel} →
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
