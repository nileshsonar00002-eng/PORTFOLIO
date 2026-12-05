import React from 'react'
import { Counter } from './motion/Counter'
import { Reveal } from './motion/Reveal'

export const StatsSection: React.FC = () => {
  return (
    <section
      aria-label="Key metrics"
      className="bg-[var(--paper2)] border-y-[1.5px] border-[var(--ink)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--line)]">
          <Reveal delay={0} className="py-8 sm:py-10 pr-4 lg:pr-8">
            <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
              <Counter to={3} suffix="+" />
            </div>
            <div className="font-mono-label text-[var(--muted)] mt-2">
              Projects shipped
            </div>
          </Reveal>

          <Reveal delay={0.08} className="py-8 sm:py-10 pl-4 lg:px-8">
            <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
              <Counter to={577} />
            </div>
            <div className="font-mono-label text-[var(--muted)] mt-2">
              Live CPCB stations
            </div>
          </Reveal>

          <Reveal delay={0.16} className="py-8 sm:py-10 pr-4 lg:px-8">
            <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--ink)]">
              <Counter to={2} />
            </div>
            <div className="font-mono-label text-[var(--muted)] mt-2">
              Cloud stacks: Firebase, Vercel
            </div>
          </Reveal>

          <Reveal delay={0.24} className="py-8 sm:py-10 pl-4 lg:pl-8">
            <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--cobalt)]">
              AI
            </div>
            <div className="font-mono-label text-[var(--muted)] mt-2">
              Assisted, human-checked
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
