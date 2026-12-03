import { Link } from 'react-router-dom';
import { useMeta } from '../lib/useMeta';
import './NotFound.css';

export default function NotFound() {
  useMeta({
    title: 'Page not found | Saif Gaber',
    description: 'The page you are looking for does not exist.'
  });

  return (
    <section className="not-found">
      <div className="container">
        <div className="not-found-content">
          <h1 className="not-found-title">404</h1>
          <p className="not-found-subtitle">Page not found</p>
          <p className="not-found-text">The page you're looking for doesn't exist or has been moved.</p>
          <Link to="/" className="btn btn-primary">
            <span>Back to Home</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
