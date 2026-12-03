import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { FLAGSHIPS } from '../content';
import { useMeta } from '../lib/useMeta';
import './CaseStudy.css';

type NextProject = {
  path: string;
  label: string;
};

export default function CaseStudy({ slug, next }: { slug: string; next: NextProject }) {
  const project = FLAGSHIPS.find((p) => p.slug === slug);

  useMeta({
    title: project ? `${project.name} | ${project.kicker} | Saif Gaber` : 'Project | Saif Gaber',
    description: project?.summary ?? 'Full-stack project case study by Saif Gaber.',
    path: project?.path ?? '/'
  });

  if (!project) return null;

  return (
    <article className="case-study">
      <header
        className="case-hero"
        style={{ '--case-bg': project.bg } as CSSProperties}
      >
        <div className="container">
          <Link to="/" className="case-back" state={{ scrollTo: 'work' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M15 8H1M1 8L8 15M1 8L8 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Back to Work</span>
          </Link>
          <div className="case-hero-content">
            <div className="case-meta">
              <span className="case-index">{project.index} / 04</span>
              <span className="case-kicker">{project.kicker}</span>
            </div>
            <h1 className="case-title">{project.name}</h1>
            <p className="case-tagline">{project.tagline}</p>
            <div className="case-actions">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label={`Visit ${project.name} live site (opens in a new tab)`}
              >
                <span>Visit live site</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 3H3C2.44772 3 2 3.44772 2 4V13C2 13.5523 2.44772 14 3 14H12C12.5523 14 13 13.5523 13 13V10M10 2H14M14 2V6M14 2L6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  aria-label={`View ${project.name} source code (opens in a new tab)`}
                >
                  <span>Source code</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 4L1 8L5 12M11 4L15 8L11 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              )}
            </div>
            <div className="case-details">
              <div className="case-detail">
                <span className="case-detail-label">Role</span>
                <span className="case-detail-value">{project.role}</span>
              </div>
              <div className="case-detail">
                <span className="case-detail-label">Year</span>
                <span className="case-detail-value">{project.year}</span>
              </div>
            </div>
            <div className="case-stack">
              {project.stack.map((tech) => (
                <span key={tech} className="case-tech">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="case-section">
        <div className="container">
          <div className="case-grid">
            <div className="case-main">
              <h2 className="case-section-title">Overview</h2>
              <p className="case-text case-text-large">{project.description}</p>

              <h2 className="case-section-title">The challenge</h2>
              <p className="case-text">{project.challenge}</p>

              <h2 className="case-section-title">What I built</h2>
              <p className="case-text">{project.solution}</p>

              <h2 className="case-section-title">Key features</h2>
              <ul className="case-list">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="case-list-item">{highlight}</li>
                ))}
              </ul>
            </div>
            <aside className="case-sidebar">
              <div className="case-sidebar-card">
                <h3 className="case-sidebar-title">At a glance</h3>
                <div className="case-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="case-metric">
                      <div className="case-metric-value">{metric.value}</div>
                      <div className="case-metric-label">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="case-next">
        <div className="container">
          <Link to={next.path} className="case-next-link">
            <span className="case-next-label">Next Project</span>
            <span className="case-next-title">
              {next.label}
              <svg
                className="case-next-arrow"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
}
