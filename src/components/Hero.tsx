import React, { useEffect, useState } from 'react'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { personalInfo, selectedWorkIndex } from '../data/portfolioData'
import { HeroDotField } from './HeroDotField'
import { ToolsMarquee } from './ToolsMarquee'

const heroLines = [
  { text: 'Turning Ideas Into', accent: false },
  { text: 'Real-World Digital Products', accent: false },
  { text: 'with AI & Technology.', accent: true },
]

const liveFocusItems = [
  'Live-data dashboards',
  'AI-assisted web apps',
  'Firebase & Vercel cloud',
  'Automated CI pipelines',
]

function getIndiaTimeLabel(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date())
  } catch {
    return ''
  }
}

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const [focusIndex, setFocusIndex] = useState(0)
  const [istTime, setIstTime] = useState(getIndiaTimeLabel)

  useEffect(() => {
    const timeTimer = window.setInterval(() => {
      setIstTime(getIndiaTimeLabel())
    }, 1000)

    const focusTimer = shouldReduceMotion
      ? undefined
      : window.setInterval(() => {
          setFocusIndex((prev) => (prev + 1) % liveFocusItems.length)
        }, 2800)

    return () => {
      window.clearInterval(timeTimer)
      if (focusTimer !== undefined) {
        window.clearInterval(focusTimer)
      }
    }
  }, [shouldReduceMotion])

  const whatsappMessage = encodeURIComponent(
    'Hi Nilesh, I visited your portfolio and would like to connect with you.'
  )
  const whatsappHref = personalInfo.whatsappNumber
    ? `https://wa.me/${personalInfo.whatsappNumber}?text=${whatsappMessage}`
    : '#contact'

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-8 lg:pb-24 bg-[var(--paper)] transition-colors duration-200"
    >
      <HeroDotField />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Unique Live Editorial Status & Signal Bar directly below Navbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-10 sm:mb-12 border-b border-[var(--line)]">
          <div className="flex items-center gap-3 min-w-0">
            {/* Animated Signal Waveform */}
            <div className="flex items-end gap-[3px] h-3.5" aria-hidden="true">
              {[0.55, 1, 0.7, 0.9, 0.45].map((heightRatio, idx) => (
                <m.span
                  key={idx}
                  className="w-[2px] h-full bg-[var(--cobalt)] origin-bottom"
                  animate={
                    shouldReduceMotion
                      ? { scaleY: heightRatio }
                      : { scaleY: [heightRatio, 0.25, 1, heightRatio] }
                  }
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : {
                          duration: 1.4,
                          repeat: Infinity,
                          delay: idx * 0.14,
                          ease: 'easeInOut',
                        }
                  }
                />
              ))}
            </div>

            <span className="font-mono-label text-[var(--muted)]">Focus:</span>

            <div className="relative h-5 overflow-hidden flex items-center min-w-[180px]">
              {shouldReduceMotion ? (
                <span className="font-mono-label text-[var(--ink)] font-bold">
                  {liveFocusItems[0]}
                </span>
              ) : (
                <AnimatePresence mode="wait">
                  <m.span
                    key={liveFocusItems[focusIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono-label text-[var(--cobalt)] font-bold whitespace-nowrap"
                  >
                    {liveFocusItems[focusIndex]}
                  </m.span>
                </AnimatePresence>
              )}
            </div>
          </div>

          <div className="font-mono-label text-[var(--ink)]">
            <span>{istTime}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div>
            {/* Availability Pill */}
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 mb-8"
            >
              <span
                className="w-2.5 h-2.5 rounded-full bg-emerald-600 availability-dot-pulse flex-shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono-label text-[var(--muted)]">
                {personalInfo.availability}
              </span>
            </m.div>

            {/* 3-line Editorial H1 */}
            <h1
              id="hero-heading"
              className="font-display font-bold text-4xl sm:text-5xl lg:text-[66px] leading-[1.05] tracking-[-0.03em] text-[var(--ink)] mb-7"
            >
              {heroLines.map((line, index) => (
                <span key={line.text} className="block overflow-hidden">
                  <m.span
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: shouldReduceMotion ? 0 : index * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${line.accent ? 'text-[var(--cobalt)]' : ''}`}
                  >
                    {line.text}
                  </m.span>
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <m.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base sm:text-lg text-[var(--muted)] max-w-2xl leading-relaxed mb-9"
            >
              I build practical web applications and AI-powered experiences, combining modern
              technologies, thoughtful design and reliable deployment.
            </m.p>

            {/* Primary & Secondary CTAs */}
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--cobalt)] hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>See my work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target={personalInfo.whatsappNumber ? '_blank' : undefined}
                rel={personalInfo.whatsappNumber ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-transparent text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </m.div>

            {/* Mobile Marquee directly below hero CTAs */}
            <div className="mt-8 -mx-4 sm:-mx-6 lg:hidden">
              <ToolsMarquee className="border-b-[1.5px]" />
            </div>
          </div>

          {/* Right Column: Selected Work Typographic Index */}
          <m.aside
            aria-label="Selected work index"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: shouldReduceMotion ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:pt-2"
          >
            <div className="font-mono-label text-[var(--muted)] pb-3 border-b-[1.5px] border-[var(--ink)]">
              Selected work
            </div>

            <ul className="divide-y divide-[var(--line)] border-b-[1.5px] border-[var(--ink)]">
              {selectedWorkIndex.map((item) => (
                <li key={item.number}>
                  <a
                    href={item.href}
                    className={`group flex items-center justify-between gap-4 py-4 px-3 min-h-[56px] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white transition-all duration-200 ${
                      shouldReduceMotion ? '' : 'hover:translate-x-[14px]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-label text-[var(--muted)] group-hover:text-white/80">
                        {item.number}
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight">
                        {item.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono-label text-[var(--muted)] group-hover:text-white/90">
                        {item.category}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </m.aside>
        </div>
      </div>
    </section>
  )
}
