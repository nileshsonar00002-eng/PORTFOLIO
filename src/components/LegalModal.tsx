import React, { useEffect } from 'react'
import { ShieldCheck, X } from 'lucide-react'

interface LegalModalProps {
  type: 'privacy' | 'terms' | null
  onClose: () => void
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [type, onClose])

  if (!type) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--modal-overlay)]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[var(--paper)] border-[1.5px] border-[var(--ink)] rounded-[6px] p-6 sm:p-8 text-[var(--ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 font-mono-label text-[var(--cobalt)] mb-2">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>Information &amp; disclosures</span>
        </div>

        <h2 id="legal-modal-title" className="font-display text-2xl font-bold tracking-tight mb-4 pr-12">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
        </h2>

        <div className="space-y-4 text-sm text-[var(--muted)] leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
          {type === 'privacy' ? (
            <>
              <p>
                This portfolio website is a personal presentation of projects and technical work created by Nilesh Bagul.
              </p>
              <p>
                We do not collect personal data, track cookies across third-party networks, or sell information to external vendors. Any communication initiated via email or WhatsApp is used solely to respond to project inquiries.
              </p>
              <p className="font-mono-label text-[var(--muted)]">
                Last reviewed: 2026. Static architecture.
              </p>
            </>
          ) : (
            <>
              <p>
                All visual artifacts, code implementations, and project designs shown on this portfolio are the work of Nilesh Bagul unless otherwise credited.
              </p>
              <p>
                Code samples, open-source repositories, and demonstrations are provided for informational and showcase purposes under relevant open-source licensing.
              </p>
              <p className="font-mono-label text-[var(--muted)]">
                © 2026 Nilesh Bagul. All rights reserved.
              </p>
            </>
          )}
        </div>

        <div className="pt-5 mt-6 border-t border-[var(--line)] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper2)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] font-mono-label text-[var(--ink)] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
