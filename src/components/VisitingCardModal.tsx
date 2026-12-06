import React, { useEffect, useState } from 'react'
import { Download, Share2, X } from 'lucide-react'

interface VisitingCardModalProps {
  isOpen: boolean
  onClose: () => void
}

const SITE_URL = 'https://nileshbagul.vercel.app/'
const CARD_IMAGE_PATH = '/images/visiting-card.png'
const CARD_DOWNLOAD_NAME = 'Nilesh-Bagul-Visiting-Card.png'

export const VisitingCardModal: React.FC<VisitingCardModalProps> = ({ isOpen, onClose }) => {
  const [sharing, setSharing] = useState(false)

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

  const handleShareOnWhatsApp = async () => {
    setSharing(true)
    const shareText = `Nilesh Bagul — AI & Web Developer\nCloud · Web Products · DevOps\n\nExplore my portfolio & projects:\n${SITE_URL}`

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        try {
          const response = await fetch(CARD_IMAGE_PATH)
          const blob = await response.blob()
          const file = new File([blob], CARD_DOWNLOAD_NAME, { type: blob.type || 'image/png' })

          if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: 'Nilesh Bagul — Visiting Card',
              text: shareText,
              files: [file],
            })
            setSharing(false)
            return
          }
        } catch {
          // Fall back to WhatsApp share URL if file sharing is unavailable or cancelled
        }
      }

      const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`
      window.open(whatsappShareUrl, '_blank', 'noopener,noreferrer')
    } finally {
      setSharing(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="visiting-card-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--modal-overlay)]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[var(--paper)] border-[1.5px] border-[var(--ink)] rounded-[6px] p-5 sm:p-8 text-[var(--ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 inline-flex items-center justify-center w-11 h-11 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] transition-colors"
          aria-label="Close visiting card"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="font-mono-label text-[var(--cobalt)] mb-1.5">Contact &amp; visiting card</div>
        <h2
          id="visiting-card-modal-title"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-5 pr-12"
        >
          Nilesh Bagul
        </h2>

        {/* Visiting Card Image */}
        <div className="w-full overflow-hidden rounded-[6px] border-[1.5px] border-[var(--ink)] bg-[var(--paper2)] mb-6">
          <img
            src={CARD_IMAGE_PATH}
            alt="Nilesh Bagul digital visiting card with email, WhatsApp, portfolio link, and QR code"
            width={977}
            height={540}
            className="w-full h-auto block"
          />
        </div>

        {/* Download & Share Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={CARD_IMAGE_PATH}
            download={CARD_DOWNLOAD_NAME}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[4px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--cobalt)] hover:text-white text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download</span>
          </a>

          <button
            type="button"
            onClick={handleShareOnWhatsApp}
            disabled={sharing}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] disabled:opacity-60 text-sm font-medium transition-colors"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>{sharing ? 'Sharing...' : 'Share on WhatsApp'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
