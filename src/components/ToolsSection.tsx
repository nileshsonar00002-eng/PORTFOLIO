import React from 'react'
import { useReducedMotion } from 'motion/react'
import { toolTiles } from '../data/portfolioData'
import { Reveal } from './motion/Reveal'

export const ToolsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="py-20 sm:py-24 lg:py-28 border-t-[1.5px] border-[var(--ink)] bg-[var(--paper)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <div className="font-mono-label text-[var(--muted)] mb-2">Stack</div>
            <h2
              id="tools-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ink)]"
            >
              Tools I build with
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {toolTiles.map((tool, index) => (
            <Reveal key={tool.name} delay={index * 0.05}>
              <div
                className={`group p-6 rounded-[6px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] transition-all duration-200 ${
                  shouldReduceMotion ? '' : 'hover:-translate-y-1.5 hover:-rotate-1'
                }`}
              >
                <div className="w-[38px] h-[38px] rounded-[4px] bg-[var(--ink)] text-[var(--paper)] group-hover:bg-white group-hover:text-[#111111] flex items-center justify-center font-mono text-xs font-bold tracking-wider mb-5 transition-colors duration-200">
                  {tool.monogram}
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight mb-1">
                  {tool.name}
                </h3>
                <p className="text-sm text-[var(--muted)] group-hover:text-white/90 transition-colors duration-200">
                  {tool.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="font-mono-label text-[var(--muted)] mt-8">
            Also: Open-Meteo, data.gov.in (CPCB), Firestore security rules
          </p>
        </Reveal>
      </div>
    </section>
  )
}
