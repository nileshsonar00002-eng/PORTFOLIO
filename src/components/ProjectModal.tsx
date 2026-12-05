import React, { useEffect } from 'react'
import { CheckCircle2, ExternalLink, X } from 'lucide-react'
import type { Project } from '../types/portfolio'
import { SocialIcon } from './SocialIcons'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return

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
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--modal-overlay)]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[var(--paper)] border-[1.5px] border-[var(--ink)] rounded-[6px] p-6 sm:p-8 text-[var(--ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-[4px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] transition-colors"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="font-mono-label text-[var(--cobalt)] mb-2">{project.category}</div>

        <div className="flex items-center gap-3.5 mb-5 pr-12">
          {project.logo && (
            <img
              src={project.logo}
              alt={project.logoAlt || `${project.title} logo`}
              width={44}
              height={44}
              className="w-11 h-11 rounded-[4px] object-contain border border-[var(--line)] bg-[var(--paper2)] p-1 flex-shrink-0"
            />
          )}
          <h2 id="modal-project-title" className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {project.title}
          </h2>
        </div>

        <div className="w-full aspect-[16/10] rounded-[4px] overflow-hidden border-[1.5px] border-[var(--ink)] mb-6 bg-[var(--paper2)]">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="space-y-2 mb-6">
          <h3 className="font-mono-label text-[var(--muted)]">Overview &amp; purpose</h3>
          <p className="text-base text-[var(--ink)] leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-6">
            <h3 className="font-mono-label text-[var(--muted)] mb-3">Key technical features</h3>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--cobalt)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-8">
          <div className="font-mono-label text-[var(--muted)] mb-3">Technologies</div>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-label px-3 py-1.5 rounded-[4px] border border-[var(--line)] bg-[var(--paper2)] text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-[var(--line)]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--cobalt)] hover:text-white text-sm font-medium transition-colors"
            >
              <span>Live site</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] border-[1.5px] border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--cobalt)] hover:text-white hover:border-[var(--cobalt)] text-sm font-medium transition-colors"
            >
              <SocialIcon type="github" className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
