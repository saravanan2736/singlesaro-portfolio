import { portfolioData } from '../data/portfolio';
import { SparkMark } from './SparkMark';

export function TopBar() {
  const { meta } = portfolioData;

  return (
    <header className="top-bar">
      <div className="top-bar__role">
        <span className="top-bar__role-primary">{meta.topRolePrimary}</span>
        <span className="top-bar__role-secondary">{meta.topRoleSecondary}</span>
      </div>
      <a href="#contact" className="top-bar__status">
        <span className="status-dot" aria-hidden="true" />
        <span>{meta.availability}</span>
        <SparkMark size={12} className="top-bar__spark" />
      </a>
    </header>
  );
}
