import React from 'react'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { personalInfo, selectedWorkIndex } from '../data/portfolioData'
import { ToolsMarquee } from './ToolsMarquee'

const heroLines = [
  { text: 'I build fast, reliable', accent: false },
  { text: 'web apps and dashboards', accent: false },
  { text: 'people actually use.', accent: true },
]

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const whatsappHref = personalInfo.whatsappNumber
    ? `https://wa.me/${personalInfo.whatsappNumber}`
    : '#contact'

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-10 pb-14 sm:py-16 lg:py-28 bg-[var(--paper)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div>
            {/* Availability Pill */}
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 mb-8"
            >
              <span
                className="w-2.5 h-2.5 rounded-full bg-emerald-600 availability-dot-pulse flex-shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono-label text-[var(--muted)]">
                {personalInfo.availability}
              </span>
            </m.div>

            {/* 3-line Editorial H1 */}
            <h1
              id="hero-heading"
              className="font-display font-bold text-4xl sm:text-5xl lg:text-[66px] leading-[1.05] tracking-[-0.03em] text-[var(--ink)] mb-7"
            >
              {heroLines.map((line, index) => (
                <span key={line.text} className="block overflow-hidden">
                  <m.span
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: shouldReduceMotion ? 0 : index * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${line.accent ? 'text-[var(--cobalt)]' : ''}`}
                  >
                    {line.text}
                  </m.span>
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <m.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base sm:text-lg text-[var(--muted)] max-w-2xl leading-relaxed mb-9"
            >
              Live-data dashboards, web apps and cloud deployments for businesses and communities.
              Built with React, Firebase and Vercel, with AI to move faster and a human check on
              every release.
            </m.p>

            {/* Primary & Secondary CTAs */}
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--cobalt)] hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>See my work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target={personalInfo.whatsappNumber ? '_blank' : undefined}
                rel={personalInfo.whatsappNumber ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-transparent text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </m.div>

            {/* Mobile Marquee directly below hero CTAs */}
            <div className="mt-8 -mx-4 sm:-mx-6 lg:hidden">
              <ToolsMarquee className="border-b-[1.5px]" />
            </div>
          </div>

          {/* Right Column: Selected Work Typographic Index */}
          <m.aside
            aria-label="Selected work index"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: shouldReduceMotion ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:pt-2"
          >
            <div className="font-mono-label text-[var(--muted)] pb-3 border-b-[1.5px] border-[var(--ink)]">
              Selected work
            </div>

            <ul className="divide-y divide-[var(--line)] border-b-[1.5px] border-[var(--ink)]">
              {selectedWorkIndex.map((item) => (
                <li key={item.number}>
                  <a
                    href={item.href}
                    className={`group flex items-center justify-between gap-4 py-4 px-3 min-h-[56px] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white transition-all duration-200 ${
                      shouldReduceMotion ? '' : 'hover:translate-x-[14px]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-label text-[var(--muted)] group-hover:text-white/80">
                        {item.number}
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight">
                        {item.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono-label text-[var(--muted)] group-hover:text-white/90">
                        {item.category}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </m.aside>
        </div>
      </div>
    </section>
  )
}
