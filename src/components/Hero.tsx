import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, focusTargetHeading, scrollToTarget } from '../lib/smooth';
import { useSectionNav } from '../lib/nav';
import { PROFILE, STATS } from '../content';
import './Hero.css';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const goToSection = useSectionNav();
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const id = state.scrollTo;
      const timer = setTimeout(() => {
        scrollToTarget(`#${id}`);
        focusTargetHeading(`#${id}`);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.from('.hero-line-inner', {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.07,
        ease: 'expo.out'
      })
        .from('.hero-meta', {
          y: 18,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'expo.out'
        }, '-=0.55')
        .from('.hero-description', {
          y: 18,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'expo.out'
        }, '-=0.6')
        .from('.hero-cta', {
          y: 18,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'expo.out'
        }, '-=0.6')
        .from('.hero-stat', {
          y: 18,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'expo.out'
        }, '-=0.6');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title" aria-label="Saif Gaber, Full-Stack Web Developer">
              <span className="hero-line"><span className="hero-line-inner" aria-hidden="true">Saif Gaber</span></span>
              <span className="hero-line hero-line-accent"><span className="hero-line-inner" aria-hidden="true">Full-Stack Web</span></span>
              <span className="hero-line"><span className="hero-line-inner" aria-hidden="true">Developer</span></span>
            </h1>
            <p className="hero-description">
              I design, build, and deploy complete applications with React, Next.js, Node.js,
              Express, TypeScript, and PostgreSQL. Focused on clean architecture, AI integrations,
              and shipping products that solve real problems.
            </p>
            <div className="hero-meta">
              <span>{PROFILE.location}</span>
              <span className="hero-meta-dot">•</span>
              <span className="hero-status"><span className="hero-status-dot" aria-hidden="true" />Available for opportunities</span>
            </div>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={() => goToSection('work')}>
                <span>View Work</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <a href={`mailto:${PROFILE.email}`} className="btn">
                <span>Get in Touch</span>
              </a>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          {STATS.map((stat, index) => (
            <div key={index} className="hero-stat">
              <div className="hero-stat-value">{stat.value}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
