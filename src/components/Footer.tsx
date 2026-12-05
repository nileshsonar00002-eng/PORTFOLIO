import React, { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { personalInfo, socialLinks } from '../data/portfolioData'
import { LegalModal } from './LegalModal'
import { SocialIcon } from './SocialIcons'

export const Footer: React.FC = () => {
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)] border-t border-[var(--paper)]/20 py-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="text-sm text-[var(--paper)]/85">
            © 2026 {personalInfo.name}. {personalInfo.location}.
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[var(--paper)]/30 text-[var(--paper)] hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)] hover:text-white transition-colors"
                >
                  <SocialIcon type={social.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLegalType('privacy')}
              className="editorial-link min-h-[44px] px-1 text-xs font-mono-label text-[var(--paper)]/75 hover:text-[var(--paper)]"
            >
              Privacy
            </button>

            <button
              type="button"
              onClick={() => setLegalType('terms')}
              className="editorial-link min-h-[44px] px-1 text-xs font-mono-label text-[var(--paper)]/75 hover:text-[var(--paper)]"
            >
              Terms
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[4px] border border-[var(--paper)]/30 text-xs font-mono-label text-[var(--paper)] hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)] hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </footer>
  )
}
