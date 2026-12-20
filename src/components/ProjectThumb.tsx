import type { ProjectItem } from '../data/portfolio';

interface ProjectThumbProps {
  project: ProjectItem;
  eager?: boolean;
}

export function ProjectThumb({ project, eager = false }: ProjectThumbProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="project-card__img"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        width={1344}
        height={756}
      />
    );
  }

  return (
    <div className={`thumb thumb--${project.thumbVariant}`}>
      <div className="thumb__top">
        <span>{project.thumbEyebrow}</span>
        <span>{project.index}</span>
      </div>
      <div className="thumb__headline">{project.thumbHeadline}</div>
      <div className="thumb__footer">
        <span>{project.thumbTag}</span>
      </div>
    </div>
  );
}
