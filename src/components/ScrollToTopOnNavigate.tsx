import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { focusTargetHeading, scrollToTop } from '../lib/smooth';

export default function ScrollToTopOnNavigate() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  useLayoutEffect(() => {
    const pathChanged = previousPath.current !== location.pathname;
    previousPath.current = location.pathname;

    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) return;

    scrollToTop();
    const timer = setTimeout(() => {
      if (pathChanged) focusTargetHeading('main');
    }, 250);

    return () => clearTimeout(timer);
  }, [location.pathname, location.state]);

  return null;
}
