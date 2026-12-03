import { useState } from 'react';
import { PROFILE } from '../content';
import './Footer.css';

const YEAR = new Date().getFullYear();

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <span className="footer-eyebrow">(03) Contact</span>
            <h2 className="footer-title">
              Let's build something <br />
              <span className="footer-title-accent">together</span>
            </h2>
            <p className="footer-subtitle">
              Open to full-stack roles and freelance work. Have a project or a role in mind? Send me a message.
            </p>
            <div className="footer-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <span>Say Hello</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
            <button className="footer-copy-email" onClick={copyEmail} aria-live="polite">
              <span className="footer-copy-label">Email</span>
              <span className="footer-copy-value">{PROFILE.email}</span>
              <span className="footer-copy-state">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h3 className="footer-section-title">Connect</h3>
              <ul className="footer-list">
                <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="GitHub (opens in a new tab)">GitHub</a></li>
                <li><a href={`mailto:${PROFILE.email}`} className="footer-link">Email</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3 className="footer-section-title">Info</h3>
              <ul className="footer-list">
                <li><span className="footer-info">{PROFILE.location}</span></li>
                <li><a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="footer-link">{PROFILE.phone}</a></li>
                <li><span className="footer-info">Available for work</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {YEAR} {PROFILE.name}. All rights reserved.</p>
          <p className="footer-credit">Built with React, TypeScript & care</p>
        </div>
      </div>
    </footer>
  );
}
