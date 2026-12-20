import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { ProjectThumb } from './ProjectThumb';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAll: () => void;
}

export function ProjectsSection({ onSelectProject, onViewAll }: ProjectsSectionProps) {
  const featured = portfolioData.projects.filter((project) => project.featured);

  return (
    <section className="projects-band" id="projects" aria-labelledby="projects-heading">
      <div className="section-header" data-reveal>
        <h2 className="section-title" id="projects-heading">
          Selected Projects
        </h2>
        <span className="section-header__rule" aria-hidden="true" />
        <button type="button" className="section-action" onClick={onViewAll}>
          <span>View All Projects</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="projects-grid">
        {featured.map((project, i) => (
          <button
            type="button"
            key={project.id}
            className="project-card"
            onClick={() => onSelectProject(project)}
            aria-label={`Open details for ${project.title}`}
            data-reveal
            style={{ '--i': i } as CSSProperties}
          >
            <div className="project-card__media">
              <div className="project-card__preview">
                <ProjectThumb project={project} />
              </div>
              <span className="project-card__view" aria-hidden="true">
                View Case <ArrowRight size={13} />
              </span>
            </div>

            <div className="project-card__meta">
              <span className="project-card__index">{project.index}</span>
              <div className="project-card__info">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__category">{project.category}</p>
              </div>
              <ArrowRight className="project-card__arrow" size={20} strokeWidth={1.25} aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
