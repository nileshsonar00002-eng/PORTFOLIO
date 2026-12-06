import React from 'react'
import { Mail, MessageSquare } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { Reveal } from './motion/Reveal'

interface ContactSectionProps {
  onOpenContact: () => void
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenContact }) => {
  const emailHref = personalInfo.email ? `mailto:${personalInfo.email}` : undefined
  const whatsappMessage = encodeURIComponent(
    'Hi Nilesh, I visited your portfolio and would like to discuss a project.'
  )
  const whatsappHref = personalInfo.whatsappNumber
    ? `https://wa.me/${personalInfo.whatsappNumber}?text=${whatsappMessage}`
    : undefined

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[var(--ink)] text-[var(--paper)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="font-mono-label text-[var(--paper)]/70 mb-4">Contact</div>
            <h2
              id="contact-heading"
              className="font-display font-bold text-4xl sm:text-5xl lg:text-[64px] leading-[1.06] tracking-[-0.03em] text-[var(--paper)] mb-10"
            >
              Have an idea? Let&apos;s build it.
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              {emailHref ? (
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email me</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email me</span>
                </button>
              )}

              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] border-[1.5px] border-[var(--paper)] text-[var(--paper)] hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)] hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] border-[1.5px] border-[var(--paper)] text-[var(--paper)] hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)] hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
