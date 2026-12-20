import { useEffect, useRef } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { ProjectThumb } from './ProjectThumb';

interface ProjectModalProps {
  selectedProject: ProjectItem | null;
  showAll: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  selectedProject,
  showAll,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const isOpen = Boolean(selectedProject || showAll);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus management: move focus in on open, trap Tab, restore on close.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => opener?.focus?.();
  }, [isOpen]);

  // Re-focus and scroll to top when switching between list and detail views.
  useEffect(() => {
    if (!isOpen) return;
    panelRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus();
  }, [isOpen, selectedProject]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={selectedProject ? selectedProject.title : 'All Projects'}
      onClick={onClose}
    >
      <div className="modal-panel" ref={panelRef} onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="modal-panel__close"
          ref={closeRef}
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={16} />
        </button>

        {selectedProject ? (
          <>
            <p className="modal-panel__eyebrow">
              Project {selectedProject.index} · {selectedProject.category}
            </p>
            <h2 className="modal-panel__title">{selectedProject.title}</h2>

            <div className="modal-panel__preview">
              <ProjectThumb project={selectedProject} eager />
            </div>

            <p className="modal-panel__body">{selectedProject.summary}</p>
            <p className="modal-panel__body">{selectedProject.details}</p>

            {selectedProject.tech.length > 0 && (
              <>
                <p className="modal-panel__section-label">Tech Stack</p>
                <p className="modal-tech-line">{selectedProject.tech.join(' · ')}</p>
              </>
            )}

            <div className="modal-panel__actions">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="modal-btn modal-btn--primary"
                >
                  <span>Live Preview</span>
                  <ExternalLink size={13} />
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="modal-btn"
                >
                  <span>Source Code</span>
                  <ExternalLink size={13} />
                </a>
              )}
              <button type="button" className="modal-btn" onClick={onClose}>
                Close
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="modal-panel__eyebrow">Complete Index</p>
            <h2 className="modal-panel__title">All Projects ({portfolioData.projects.length})</h2>

            <div className="all-projects-list">
              {portfolioData.projects.map((project) => (
                <button
                  type="button"
                  key={project.id}
                  className="all-projects-row"
                  onClick={() => onSelectProject(project)}
                >
                  <span className="all-projects-row__num">{project.index}</span>
                  <div>
                    <div className="all-projects-row__title">{project.title}</div>
                    <p className="all-projects-row__desc">{project.summary}</p>
                  </div>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
