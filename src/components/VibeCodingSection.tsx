import React, { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { vibeIndexItems, vibeSteps } from '../data/portfolioData'
import { Reveal } from './motion/Reveal'

export const VibeCodingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end center'],
  })

  return (
    <section
      ref={sectionRef}
      id="vibe"
      aria-labelledby="vibe-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[var(--paper2)] border-y-[1.5px] border-[var(--ink)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start mb-16">
          <Reveal>
            <div>
              <div className="font-mono-label text-[var(--cobalt)] mb-3">
                Vibe coding
              </div>
              <h2
                id="vibe-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ink)] mb-5"
              >
                AI speed, human quality.
              </h2>
              <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-xl">
                I describe what the product should do, AI drafts the code, and I review, test and
                ship it. The speed comes from AI. The quality comes from checks I run myself.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div>
              <div className="font-mono-label text-[var(--muted)] pb-3 border-b-[1.5px] border-[var(--ink)]">
                AI workflow stack
              </div>
              <ul className="divide-y divide-[var(--line)] border-b-[1.5px] border-[var(--ink)]">
                {vibeIndexItems.map((item) => (
                  <li
                    key={item.number}
                    className={`group flex items-center justify-between gap-4 py-4 px-3 min-h-[56px] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white transition-all duration-200 ${
                      shouldReduceMotion ? '' : 'hover:translate-x-[14px]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-label text-[var(--muted)] group-hover:text-white/80">
                        {item.number}
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono-label text-[var(--muted)] group-hover:text-white/90">
                        {item.role}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* 4 Steps with top hairline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-8">
          {vibeSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <div className="pt-6 border-t-[1.5px] border-[var(--ink)]">
                <div className="font-mono-label text-[var(--cobalt)] mb-3">
                  {step.number}
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Scroll-linked cobalt progress line under the steps */}
        <div className="w-full h-[3px] bg-[var(--line)] overflow-hidden" aria-hidden="true">
          {shouldReduceMotion ? (
            <div className="w-full h-full bg-[var(--cobalt)]" />
          ) : (
            <motion.div
              className="w-full h-full bg-[var(--cobalt)] origin-left"
              style={{ scaleX: scrollYProgress }}
            />
          )}
        </div>
      </div>
    </section>
  )
}
