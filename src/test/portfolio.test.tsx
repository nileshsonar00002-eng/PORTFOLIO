import { describe, expect, it, vi, beforeEach } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Reveal } from '../components/motion/Reveal'
import { Counter } from '../components/motion/Counter'
import { Navbar } from '../components/Navbar'
import { VisitingCardModal } from '../components/VisitingCardModal'
import { ThemeProvider } from '../context/ThemeContext'

function mockReducedMotion(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)' ? matches : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  })
}

describe('Reveal', () => {
  beforeEach(() => {
    mockReducedMotion(false)
  })

  it('renders children', () => {
    render(
      <Reveal>
        <p>Editorial section content</p>
      </Reveal>
    )
    expect(screen.getByText('Editorial section content')).toBeInTheDocument()
  })

  it('renders children when reduced motion is enabled', () => {
    mockReducedMotion(true)
    render(
      <Reveal>
        <p>Static content</p>
      </Reveal>
    )
    expect(screen.getByText('Static content')).toBeInTheDocument()
  })
})

describe('Counter', () => {
  it('renders the final value in the DOM for screen readers', () => {
    mockReducedMotion(false)
    render(<Counter to={577} />)
    expect(screen.getByText('577')).toBeInTheDocument()
  })

  it('shows the final value immediately when prefers-reduced-motion is enabled', () => {
    mockReducedMotion(true)
    render(<Counter to={3} suffix="+" />)
    const matches = screen.getAllByText('3+')
    expect(matches.length).toBeGreaterThanOrEqual(1)
  })
})

describe('Navbar and ThemeProvider', () => {
  beforeEach(() => {
    mockReducedMotion(false)
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    document.documentElement.setAttribute('data-theme', 'light')
  })

  it('renders navigation items and toggles between light and dark themes', () => {
    const onOpenContact = vi.fn()
    render(
      <ThemeProvider>
        <Navbar onOpenContact={onOpenContact} />
      </ThemeProvider>
    )

    expect(screen.getByText('Work')).toBeInTheDocument()
    expect(screen.getByText('Services')).toBeInTheDocument()
    expect(screen.getByText('Tools')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()

    const toggleButtons = screen.getAllByRole('button', { name: /switch to dark theme/i })
    fireEvent.click(toggleButtons[0])

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('portfolio-theme')).toBe('dark')

    const lightToggleButtons = screen.getAllByRole('button', { name: /switch to light theme/i })
    fireEvent.click(lightToggleButtons[0])

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('portfolio-theme')).toBe('light')
  })

  it('opens visiting card modal when Contact link is clicked', () => {
    const onOpenContact = vi.fn()
    const onOpenVisitingCard = vi.fn()

    render(
      <ThemeProvider>
        <Navbar onOpenContact={onOpenContact} onOpenVisitingCard={onOpenVisitingCard} />
      </ThemeProvider>
    )

    fireEvent.click(screen.getByText('Contact'))
    expect(onOpenVisitingCard).toHaveBeenCalledTimes(1)
  })
})

describe('VisitingCardModal', () => {
  it('renders visiting card image with Download and Share on WhatsApp options', () => {
    render(<VisitingCardModal isOpen={true} onClose={vi.fn()} />)

    const img = screen.getByRole('img', { name: /nilesh bagul digital visiting card/i })
    expect(img).toHaveAttribute('src', '/images/visiting-card.png')

    const downloadLink = screen.getByRole('link', { name: /download/i })
    expect(downloadLink).toHaveAttribute('download', 'Nilesh-Bagul-Visiting-Card.png')

    const shareLink = screen.getByRole('link', { name: /share on whatsapp/i })
    expect(shareLink.getAttribute('href')).toContain('https://wa.me/?text=')
  })
})
