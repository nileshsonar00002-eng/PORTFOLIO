import React, { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'
import { useTheme } from '../context/useTheme'

interface NavbarProps {
  onOpenContact: () => void
  onOpenVisitingCard?: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onOpenVisitingCard }) => {
  const { theme, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('work')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['work', 'services', 'tools', 'contact']
      const scrollPos = window.scrollY + 180

      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false)
    if (href === '#contact' && onOpenVisitingCard) {
      onOpenVisitingCard()
      return
    }
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-[#0B1020] border-b border-[#1E2942] transition-colors duration-200">
      {/* Subtle dotted texture + animated electric-blue radial glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="navbar-dots absolute inset-0" />
        <div className="navbar-blue-glow absolute -top-12 right-[4%] sm:right-[10%] w-[320px] sm:w-[460px] h-[150px]" />
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#245BFF]/45 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F2F0EA] py-2"
          >
            <span>
              {personalInfo.name}
              <span className="text-[#5278FF]">.</span>
            </span>
            <svg
              viewBox="0 0 24 16"
              width="28"
              height="19"
              aria-hidden="true"
              className="rounded-[2px] border border-white/25 flex-shrink-0"
            >
              <rect width="24" height="5.33" y="0" fill="#FF9933" />
              <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
              <rect width="24" height="5.33" y="10.67" fill="#138808" />
              <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.7" />
              <circle cx="12" cy="8" r="0.45" fill="#000080" />
            </svg>
          </a>

          {/* Desktop Navigation & Actions */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <nav aria-label="Primary" className="flex items-center gap-6">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '')
                const isActive = activeSection === sectionId
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className={`editorial-link py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-[#5278FF]' : 'text-[#D1D5E1] hover:text-[#5278FF]'
                    }`}
                  >
                    {link.name}
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#26314D] bg-white/[0.04] text-[#D1D5E1] hover:border-[#5278FF]/70 hover:text-white hover:bg-[#245BFF]/15 transition-colors duration-200"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#245BFF] hover:bg-[#3B6DFF] text-white border border-[#5278FF]/60 shadow-[0_0_16px_rgba(36,91,255,0.28)] hover:shadow-[0_0_20px_rgba(82,120,255,0.42)] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                Let&apos;s talk
              </button>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#26314D] bg-white/[0.04] text-[#D1D5E1] hover:border-[#5278FF]/70 hover:text-white transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#26314D] bg-white/[0.04] text-[#D1D5E1] hover:border-[#5278FF]/70 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="relative z-10 md:hidden border-t border-[#1E2942] bg-[#0B1020] px-4 py-6 space-y-3">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '')
              const isActive = activeSection === sectionId
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className={`min-h-[44px] flex items-center px-3 rounded-[4px] text-base font-medium border border-transparent transition-colors ${
                    isActive
                      ? 'bg-[#245BFF]/20 text-[#5278FF] border-[#5278FF]/40'
                      : 'text-[#D1D5E1] hover:text-[#5278FF] hover:bg-white/[0.04]'
                  }`}
                >
                  {link.name}
                </a>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false)
              onOpenContact()
            }}
            className="w-full min-h-[44px] px-5 py-3 rounded-[4px] bg-[#245BFF] hover:bg-[#3B6DFF] text-white border border-[#5278FF]/60 shadow-[0_0_16px_rgba(36,91,255,0.28)] text-sm font-medium transition-colors"
          >
            Let&apos;s talk
          </button>
        </div>
      )}
    </header>
  )
}
