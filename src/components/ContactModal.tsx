import React, { useEffect, useState } from 'react'
import { Check, Copy, Mail, MessageSquare, Send, X } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const hasEmail = Boolean(personalInfo.email)
  const hasWhatsapp = Boolean(personalInfo.whatsappNumber)
  const whatsappMessage = encodeURIComponent(
    message.trim() || 'Hi Nilesh, I visited your portfolio and would like to discuss a project.'
  )
  const whatsappHref = hasWhatsapp
    ? `https://wa.me/${personalInfo.whatsappNumber}?text=${whatsappMessage}`
    : undefined

  const handleCopyEmail = async () => {
    if (!hasEmail) return
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault()
    if (!hasEmail) return
    const encodedSubject = encodeURIComponent(subject || 'Project inquiry')
    const encodedBody = encodeURIComponent(message || 'Hi Nilesh,')
    window.location.href = `mailto:${personalInfo.email}?subject=${encodedSubject}&body=${encodedBody}`
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--modal-overlay)]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[var(--paper)] border-[1.5px] border-[var(--ink)] rounded-[6px] p-6 sm:p-8 text-[var(--ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] transition-colors"
          aria-label="Close contact dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="font-mono-label text-[var(--cobalt)] mb-2">Direct contact</div>
        <h2 id="contact-modal-title" className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-2 pr-12">
          Let&apos;s build something.
        </h2>
        <p className="text-sm text-[var(--muted)] mb-6">
          Share a quick brief about your dashboard, web app or deployment needs.
        </p>

        {hasEmail ? (
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper2)] mb-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-[var(--cobalt)] flex-shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs sm:text-sm truncate">{personalInfo.email}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-[4px] border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] font-mono-label transition-colors flex-shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        ) : !hasWhatsapp ? (
          <div className="p-3.5 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper2)] mb-6 text-sm text-[var(--muted)]">
            Direct contact links are being configured. Please check back shortly or reach out via GitHub / LinkedIn.
          </div>
        ) : null}

        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 mb-6 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] text-sm font-medium transition-colors"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        )}

        <form onSubmit={handleSendEmail} className="space-y-4">
          <div>
            <label htmlFor="contact-subject" className="block font-mono-label text-[var(--muted)] mb-1.5">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Web app, dashboard or deployment inquiry"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-sm text-[var(--ink)] placeholder:text-[var(--muted)]"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono-label text-[var(--muted)] mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me what you want to build..."
              className="w-full px-3.5 py-2.5 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-sm text-[var(--ink)] placeholder:text-[var(--muted)] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={!hasEmail}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[4px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--cobalt)] hover:text-white disabled:opacity-50 text-sm font-medium transition-colors"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Open in email app</span>
          </button>
        </form>
      </div>
    </div>
  )
}
