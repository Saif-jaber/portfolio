import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useSectionNav } from '../lib/nav';
import { startScroll, stopScroll } from '../lib/smooth';
import './Nav.css';

const NAV_ITEMS = [
  { name: 'Work', id: 'work' },
  { name: 'About', id: 'about' },
  { name: 'Contact', id: 'contact' }
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const goToSection = useSectionNav();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') return;

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let next: string | null = null;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          next = item.id;
          break;
        }
      }

      setActiveSection(next);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const focusable = navRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', trapFocus);
    return () => document.removeEventListener('keydown', trapFocus);
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)');
    const onChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleSectionClick = (id: string) => {
    setMenuOpen(false);
    startScroll();
    requestAnimationFrame(() => goToSection(id));
  };

  const currentSection = location.pathname === '/' ? activeSection : null;

  return (
    <nav ref={navRef} className={`nav ${scrolled || menuOpen ? 'nav-scrolled' : ''}`}>
      <div className="nav-container">
        <RouterLink to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <span className="nav-logo-text">Saif Gaber</span>
        </RouterLink>

        <button
          ref={menuBtnRef}
          className={`nav-menu-btn ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span className="nav-menu-line"></span>
          <span className="nav-menu-line"></span>
        </button>

        <div id="primary-navigation" className={`nav-menu ${menuOpen ? 'nav-menu-open' : ''}`}>
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.name} className="nav-item">
                <button
                  className={`nav-link ${currentSection === item.id ? 'is-active' : ''}`}
                  onClick={() => handleSectionClick(item.id)}
                  aria-current={currentSection === item.id ? 'location' : undefined}
                >
                  <span className="nav-link-text">{item.name}</span>
                </button>
              </li>
            ))}
            <li className="nav-item nav-item-cta">
              <a href="mailto:saif.jaber.abed@gmail.com" className="nav-cta" onClick={() => setMenuOpen(false)}>
                <span>Get in Touch</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
