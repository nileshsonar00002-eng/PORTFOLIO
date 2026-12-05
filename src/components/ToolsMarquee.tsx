import React from 'react'
import { marqueeTools } from '../data/portfolioData'

interface ToolsMarqueeProps {
  className?: string
}

export const ToolsMarquee: React.FC<ToolsMarqueeProps> = ({ className = '' }) => {
  return (
    <div
      aria-label="Core stack marquee"
      className={`marquee-wrapper overflow-hidden border-t-[1.5px] border-[var(--ink)] bg-[var(--paper)] py-4 transition-colors duration-200 ${className}`}
    >
      <div className="marquee-track">
        {/* Primary list */}
        <ul className="flex items-center gap-10 pr-10">
          {marqueeTools.map((tool) => (
            <li
              key={`primary-${tool}`}
              className="font-mono-label text-[var(--ink)] flex items-center gap-10 whitespace-nowrap"
            >
              <span>{tool}</span>
              <span className="text-[var(--cobalt)]" aria-hidden="true">
                /
              </span>
            </li>
          ))}
        </ul>

        {/* Duplicate list for seamless loop */}
        <ul className="flex items-center gap-10 pr-10" aria-hidden="true">
          {marqueeTools.map((tool) => (
            <li
              key={`duplicate-${tool}`}
              className="font-mono-label text-[var(--ink)] flex items-center gap-10 whitespace-nowrap"
            >
              <span>{tool}</span>
              <span className="text-[var(--cobalt)]">/</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
