/**
 * ProjectsPage.jsx  — Route: /projects
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { TagPill } from '../../components/UI/TagPill.jsx';
import { SECTIONS } from '../../data/sections.js';
import { PROJECTS } from '../../data/projects.js';
import { Github, ExternalLink } from '../../utils/icons.jsx';

const section = SECTIONS.find((s) => s.id === 'projects');

export default function ProjectsPage() {
  return (
    <PageShell section={section}>
      <StaggerList style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
        {PROJECTS.map((project) => (
          <article key={project.id} className="project-card">
            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.375rem' }}>
              <div style={{ minWidth: 0 }}>
                <h4 className="project-card__title">{project.title}</h4>
                <p className="project-card__subtitle">{project.subtitle}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
                <span
                  className={`project-status project-status--${project.status}`}
                >
                  {project.status === 'active' ? '● Active' : '✓ Done'}
                </span>
                <span
                  className="text-label"
                  style={{ color: 'var(--ink-faint)' }}
                >
                  {project.year}
                </span>
              </div>
            </div>

            {/* Colour accent line */}
            <div
              style={{
                height: 2,
                borderRadius: 1,
                background: project.color,
                opacity: 0.55,
                marginBottom: '0.625rem',
              }}
            />

            <p className="project-card__desc">{project.description}</p>

            {/* Highlights */}
            {project.highlights?.length > 0 && (
              <ul style={{ marginTop: '0.625rem', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '0.5rem',
                      fontSize: '0.8rem',
                      color: 'var(--ink-muted)',
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color: project.color, flexShrink: 0, fontSize: '0.65rem' }}>◆</span>
                    {h}
                  </li>
                ))}
              </ul>
            )}

            {/* Stack pills */}
            <div className="project-card__stack">
              {project.stack.map((t) => <TagPill key={t}>{t}</TagPill>)}
            </div>

            {/* Links */}
            <div className="project-card__links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={12} aria-hidden="true" /> GitHub
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                  <ExternalLink size={12} aria-hidden="true" /> Live
                </a>
              )}
            </div>
          </article>
        ))}
      </StaggerList>
    </PageShell>
  );
}
