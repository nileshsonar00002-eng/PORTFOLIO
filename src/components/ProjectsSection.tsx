import React, { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { featuredCaseStudy, projects } from '../data/portfolioData'
import type { Project } from '../types/portfolio'
import { Reveal } from './motion/Reveal'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { SocialIcon } from './SocialIcons'

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[var(--paper)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8">
            <div className="font-mono-label text-[var(--muted)] mb-2">
              {featuredCaseStudy.label}
            </div>
            <h2
              id="work-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]"
            >
              Selected Work &amp; Case Study
            </h2>
          </div>
        </Reveal>

        {/* Featured Case Study Cobalt Block */}
        <Reveal>
          <article
            id="featured-case-study"
            className="bg-[var(--cobalt)] text-white rounded-[6px] p-6 sm:p-10 lg:p-12 mb-12 border-[1.5px] border-[var(--ink)]"
          >
            <div className="font-mono-label text-white/80 mb-3">
              {featuredCaseStudy.label}
            </div>

            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-10 max-w-4xl leading-[1.08]">
              {featuredCaseStudy.title}
            </h3>

            {/* 3 Columns separated by a top hairline */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/30 mb-10">
              <div>
                <div className="font-mono-label text-white/75 mb-2">Problem</div>
                <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                  {featuredCaseStudy.problem}
                </p>
              </div>

              <div>
                <div className="font-mono-label text-white/75 mb-2">Solution</div>
                <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                  {featuredCaseStudy.solution}
                </p>
              </div>

              <div>
                <div className="font-mono-label text-white/75 mb-2">Result</div>
                <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                  {featuredCaseStudy.result}
                </p>
              </div>
            </div>

            {/* Footer Row: Tech Tags + Buttons */}
            <div className="pt-8 border-t border-white/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {featuredCaseStudy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-label px-3 py-1.5 rounded-[4px] border border-white/35 bg-white/10 text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={featuredCaseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] bg-white text-[#111111] hover:bg-[#111111] hover:text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Live site</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={featuredCaseStudy.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] border-[1.5px] border-white text-white hover:bg-white hover:text-[#111111] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <SocialIcon type="github" className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Other Projects 3-Column Card Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="flex">
              <ProjectCard project={project} onSelect={setSelectedProject} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
