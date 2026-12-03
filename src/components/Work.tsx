import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../lib/smooth';
import { FLAGSHIPS } from '../content';
import './Work.css';

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.work-header', { y: 24, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-header',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      gsap.fromTo('.work-item', { y: 28, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-list',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section work" id="work" ref={sectionRef}>
      <div className="container">
        <div className="work-header section-header">
          <span className="section-label">(01) Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Four live products, shipped end to end</p>
        </div>
        
        <div className="work-list">
          {FLAGSHIPS.map((project) => (
            <article
              key={project.slug}
              className="work-item"
              aria-labelledby={`work-title-${project.slug}`}
            >
              <div className="work-item-inner">
                <div className="work-item-header">
                  <div className="work-item-number">{project.index}</div>
                </div>
                <div className="work-item-content">
                  <div className="work-item-meta">
                    <span className="work-item-kicker">{project.kicker}</span>
                    <span className="work-item-year">{project.year}</span>
                  </div>
                  <h3 className="work-item-title" id={`work-title-${project.slug}`}>
                    <Link
                      to={project.path}
                      className="work-item-link"
                      aria-label={`${project.name}, view case study`}
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="work-item-tagline">{project.tagline}</p>
                  <div className="work-item-actions">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-item-action work-item-action-primary"
                      aria-label={`Visit ${project.name} live site (opens in a new tab)`}
                    >
                      <span>Visit live site</span>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M6 3H3C2.44772 3 2 3.44772 2 4V13C2 13.5523 2.44772 14 3 14H12C12.5523 14 13 13.5523 13 13V10M10 2H14M14 2V6M14 2L6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                    <Link
                      to={project.path}
                      className="work-item-action"
                      aria-label={`View ${project.name} case study`}
                    >
                      <span>View case study</span>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-item-action"
                        aria-label={`View ${project.name} source code (opens in a new tab)`}
                      >
                        <span>Source code</span>
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M5 4L1 8L5 12M11 4L15 8L11 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    )}
                  </div>
                  <p className="work-item-summary">
                    {project.summary} {project.description}
                  </p>
                  <div className="work-item-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="work-item-tech">{tech}</span>
                    ))}
                  </div>
                </div>
                <Link
                  to={project.path}
                  className="work-item-arrow"
                  aria-label={`View ${project.name} case study`}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
