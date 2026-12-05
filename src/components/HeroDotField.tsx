import React, { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { useTheme } from '../context/useTheme'

interface DotSpec {
  x: number
  y: number
  phase: number
  isCobalt: boolean
  baseAlpha: number
}

export const HeroDotField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const heroSection = container?.parentElement
    if (!canvas || !container || !heroSection) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isTouchDevice =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(pointer: fine)').matches

    let width = 0
    let height = 0
    let dpr = 1
    let dots: DotSpec[] = []
    let animId = 0
    let isVisible = true
    let isTabActive = !document.hidden
    const startTime = performance.now()

    // Mutable cursor state (zero React re-renders on mousemove)
    const targetMouse = { x: 0, y: 0, active: false }
    const smoothMouse = { x: 0, y: 0, strength: 0, initialized: false }

    const buildGrid = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      if (width === 0 || height === 0) return

      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      const spacing = width < 640 ? 22 : 24
      const cols = Math.ceil(width / spacing) + 2
      const rows = Math.ceil(height / spacing) + 2

      const nextDots: DotSpec[] = []
      for (let r = -1; r < rows; r++) {
        for (let c = -1; c < cols; c++) {
          const x = c * spacing
          const y = r * spacing
          const hash = Math.abs(Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1
          nextDots.push({
            x,
            y,
            phase: hash * Math.PI * 2,
            isCobalt: hash > 0.84,
            baseAlpha: 0.08 + hash * 0.1,
          })
        }
      }
      dots = nextDots
    }

    const drawFrame = (now: number) => {
      if (width === 0 || height === 0) return

      const t = shouldReduceMotion ? 0 : (now - startTime) * 0.001

      // Smoothly interpolate spotlight position & visibility
      if (!isTouchDevice && !shouldReduceMotion) {
        const targetStrength = targetMouse.active ? 1 : 0
        smoothMouse.strength += (targetStrength - smoothMouse.strength) * 0.08
        if (targetMouse.active) {
          if (!smoothMouse.initialized) {
            smoothMouse.x = targetMouse.x
            smoothMouse.y = targetMouse.y
            smoothMouse.initialized = true
          } else {
            smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.14
            smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.14
          }
        }
      } else {
        smoothMouse.strength = 0
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const neutralRgb = theme === 'dark' ? '242, 240, 234' : '24, 24, 27'
      const cobaltRgb = theme === 'dark' ? '107, 128, 255' : '36, 91, 255'

      // Subtle traveling blue ambient band following the primary wave
      const bandCenterX = shouldReduceMotion
        ? width * 0.55
        : ((t * 0.065) % 1.4 - 0.2) * width
      const bandGrad = ctx.createRadialGradient(
        bandCenterX,
        height * 0.45,
        0,
        bandCenterX,
        height * 0.45,
        width * 0.42
      )
      if (theme === 'dark') {
        bandGrad.addColorStop(0, 'rgba(107, 128, 255, 0.09)')
        bandGrad.addColorStop(1, 'rgba(36, 91, 255, 0)')
      } else {
        bandGrad.addColorStop(0, 'rgba(36, 91, 255, 0.055)')
        bandGrad.addColorStop(1, 'rgba(36, 91, 255, 0)')
      }
      ctx.fillStyle = bandGrad
      ctx.fillRect(0, 0, width, height)

      // Subtle mouse-following surface spotlight
      const spotlightActive = smoothMouse.strength > 0.01
      const spotlightRadius = 175
      if (spotlightActive) {
        const spotAlpha = (theme === 'dark' ? 0.1 : 0.06) * smoothMouse.strength
        const spotGrad = ctx.createRadialGradient(
          smoothMouse.x,
          smoothMouse.y,
          0,
          smoothMouse.x,
          smoothMouse.y,
          spotlightRadius
        )
        spotGrad.addColorStop(0, `rgba(${cobaltRgb}, ${spotAlpha.toFixed(3)})`)
        spotGrad.addColorStop(0.55, `rgba(${cobaltRgb}, ${(spotAlpha * 0.35).toFixed(3)})`)
        spotGrad.addColorStop(1, `rgba(${cobaltRgb}, 0)`)
        ctx.fillStyle = spotGrad
        ctx.fillRect(0, 0, width, height)
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]

        // Horizontal wave (left -> right, ~15s cycle)
        const waveH = shouldReduceMotion
          ? 0
          : Math.sin(d.x * 0.0085 - t * 0.42 + d.phase * 0.28)
        // Diagonal wave (top-left -> bottom-right, ~18s cycle)
        const waveD = shouldReduceMotion
          ? 0
          : Math.sin((d.x * 0.65 + d.y * 0.75) * 0.007 - t * 0.35 + d.phase * 0.4)
        // Secondary cross-swell
        const waveS = shouldReduceMotion
          ? 0
          : Math.cos(d.y * 0.011 - d.x * 0.003 - t * 0.28)

        const px = d.x + waveD * 3.4 + waveS * 2.0
        const py = d.y + waveH * 5.2 + waveD * 2.8

        if (px < -8 || px > width + 8 || py < -8 || py > height + 8) continue

        // Normalized wave crest energy (0..1)
        const waveEnergy = shouldReduceMotion ? 0.35 : (waveH * 0.55 + waveD * 0.45 + 1) * 0.5
        const crestHighlight = Math.max(0, (waveEnergy - 0.52) / 0.48)

        // Smooth radial falloff from cursor spotlight
        let mouseBoost = 0
        if (spotlightActive) {
          const dist = Math.hypot(px - smoothMouse.x, py - smoothMouse.y)
          if (dist < spotlightRadius) {
            const norm = 1 - dist / spotlightRadius
            mouseBoost = norm * norm * smoothMouse.strength
          }
        }

        const alpha = Math.min(0.78, d.baseAlpha + crestHighlight * 0.24 + mouseBoost * 0.46)
        const dotRadius = 1.15 + crestHighlight * 0.55 + mouseBoost * 1.05
        const useCobalt = d.isCobalt || crestHighlight > 0.58 || mouseBoost > 0.18

        ctx.beginPath()
        ctx.arc(px, py, dotRadius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${useCobalt ? cobaltRgb : neutralRgb}, ${alpha.toFixed(3)})`
        ctx.fill()
      }
    }

    const tick = (now: number) => {
      if (!isVisible || !isTabActive || shouldReduceMotion) return
      drawFrame(now)
      animId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      window.cancelAnimationFrame(animId)
      if (isVisible && isTabActive && !shouldReduceMotion) {
        animId = window.requestAnimationFrame(tick)
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      targetMouse.x = e.clientX - rect.left
      targetMouse.y = e.clientY - rect.top
      targetMouse.active = true
    }

    const handleMouseLeave = () => {
      targetMouse.active = false
    }

    buildGrid()
    drawFrame(performance.now())

    const resizeObserver = new ResizeObserver(() => {
      buildGrid()
      drawFrame(performance.now())
    })
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting)
        startLoop()
      },
      { threshold: 0.01 }
    )
    intersectionObserver.observe(container)

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden
      startLoop()
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    if (!isTouchDevice && !shouldReduceMotion) {
      heroSection.addEventListener('mousemove', handleMouseMove, { passive: true })
      heroSection.addEventListener('mouseleave', handleMouseLeave, { passive: true })
    }

    startLoop()

    return () => {
      window.cancelAnimationFrame(animId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (!isTouchDevice && !shouldReduceMotion) {
        heroSection.removeEventListener('mousemove', handleMouseMove)
        heroSection.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [shouldReduceMotion, theme])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  )
}
