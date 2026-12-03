import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/smooth';
import { CAPABILITIES, PATH } from '../content';
import './About.css';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-header', { y: 24, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-header',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      gsap.fromTo('.about-text', { y: 24, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      gsap.fromTo('.path-item', { y: 20, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.path',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      gsap.fromTo('.capability-group', { y: 24, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.capabilities',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-header section-header">
          <span className="section-label">(02) About</span>
          <h2 className="section-title">End to end, by default</h2>
          <p className="section-subtitle">From schema to shipped interface</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-lead">
              Full-stack web developer who designs, builds, and deploys complete applications 
              with React, Next.js, Node.js, Express, TypeScript, and PostgreSQL.
            </p>
            <p className="about-body">
              I specialize in building end-to-end products: from Retrieval-Augmented Generation engines 
              to AI-powered resume builders. Experienced in REST API design, authentication, file uploads, 
              and integrating LLM APIs with validated structured output. I bring both frontend polish and 
              backend robustness to every project.
            </p>
            <p className="about-body">
              Beyond traditional web development, I have experience with AI/ML integrations, n8n automation, 
              and building production-ready applications with proper security, scalability, and user experience in mind.
            </p>
          </div>
        </div>
        
        <div className="path">
          <h3 className="capabilities-title">Experience</h3>
          <div className="path-list">
            {PATH.map((item) => (
              <div key={item.when} className="path-item">
                <span className="path-when">{item.when}</span>
                <div className="path-body">
                  <h4 className="path-what">{item.what}</h4>
                  <p className="path-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="capabilities">
          <h3 className="capabilities-title">Technical Skills</h3>
          <div className="capabilities-grid">
            {CAPABILITIES.map((group) => (
              <div key={group.title} className="capability-group">
                <h4 className="capability-group-title">{group.title}</h4>
                <ul className="capability-list">
                  {group.items.map((item) => (
                    <li key={item} className="capability-item">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
