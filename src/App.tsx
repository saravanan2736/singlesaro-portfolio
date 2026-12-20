import { useState } from 'react';
import { useScrollMotion } from './hooks/useScrollMotion';
import type { ProjectItem } from './data/portfolio';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsGrid } from './components/CredentialsGrid';
import { FooterCTA } from './components/FooterCTA';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  useScrollMotion();


  const handleSelectProject = (project: ProjectItem) => {
    setShowAllProjects(false);
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setShowAllProjects(false);
  };

  return (
    <div className="poster-shell">
      <TopBar />
      <main>
        <Hero />
        <ProjectsSection
          onSelectProject={handleSelectProject}
          onViewAll={() => {
            setSelectedProject(null);
            setShowAllProjects(true);
          }}
        />
        <CredentialsGrid />
      </main>
      <FooterCTA />

      <ProjectModal
        selectedProject={selectedProject}
        showAll={showAllProjects}
        onClose={handleCloseModal}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}
