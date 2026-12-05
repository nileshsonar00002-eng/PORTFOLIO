import React, { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import { Reveal } from './motion/Reveal'

export const AboutSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false)

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 border-t-[1.5px] border-[var(--ink)] bg-[var(--paper)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[0.35fr_0.65fr] gap-8 lg:gap-12">
            <div>
              <div className="font-mono-label text-[var(--muted)] mb-2">About</div>
              <h2
                id="about-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]"
              >
                Background &amp; focus
              </h2>
            </div>

            <div className="space-y-4">
              <p className="text-base sm:text-lg text-[var(--ink)] leading-relaxed">
                {personalInfo.aboutBio}
              </p>

              {expanded && (
                <div className="space-y-3 pt-2">
                  {personalInfo.aboutExtendedBio.map((paragraph) => (
                    <p key={paragraph} className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="editorial-link inline-flex items-center min-h-[44px] py-2 text-sm font-medium text-[var(--cobalt)]"
              >
                {expanded ? 'Show less' : 'Read full background'}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
