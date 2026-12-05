import React from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import type { Project } from '../types/portfolio'
import { SocialIcon } from './SocialIcons'

interface ProjectCardProps {
  project: Project
  onSelect: (project: Project) => void
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <article
      id={`project-${project.id}`}
      className="group flex flex-col bg-[var(--paper)] border-[1.5px] border-[var(--ink)] rounded-[6px] overflow-hidden transition-colors duration-200"
    >
      {/* Top Screenshot Area (WebP, explicit width/height, lazy-loaded) */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--paper2)] border-b-[1.5px] border-[var(--ink)]">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6 justify-between">
        <div>
          <div className="font-mono-label text-[var(--muted)] mb-3">
            {project.category}
          </div>

          <div className="flex items-center gap-3 mb-3">
            {project.logo && (
              <img
                src={project.logo}
                alt={project.logoAlt || `${project.title} logo`}
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                className="w-9 h-9 rounded-[4px] object-contain border border-[var(--line)] bg-[var(--paper2)] p-0.5 flex-shrink-0"
              />
            )}
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
              {project.title}
            </h3>
          </div>

          <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-label px-2.5 py-1 rounded-[4px] border border-[var(--line)] bg-[var(--paper2)] text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="editorial-link inline-flex items-center gap-1.5 min-h-[44px] py-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--cobalt)]"
          >
            <span>Details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository (opens in new tab)`}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[var(--muted)] hover:text-[var(--cobalt)] transition-colors"
              >
                <SocialIcon type="github" className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live site for ${project.title} (opens in new tab)`}
                className="editorial-link inline-flex items-center gap-1 min-h-[44px] py-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--cobalt)]"
              >
                <span>Live site</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
