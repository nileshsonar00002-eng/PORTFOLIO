import React from 'react'
import { servicesList } from '../data/portfolioData'
import { Reveal } from './motion/Reveal'

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-24 lg:py-28 border-t-[1.5px] border-[var(--ink)] bg-[var(--paper)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <div className="font-mono-label text-[var(--muted)] mb-2">Services</div>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ink)]"
            >
              What I build
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {servicesList.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.08}>
              <div className="pt-6 border-t-[1.5px] border-[var(--ink)]">
                <div className="font-mono-label text-[var(--cobalt)] mb-3">
                  {service.number}
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
