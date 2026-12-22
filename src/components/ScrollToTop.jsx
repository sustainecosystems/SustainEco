import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * React Router keeps the window scroll position across client-side
 * navigations, so moving from a scrolled-down page to another route lands
 * you in the middle of it. This resets the scroll on every route change,
 * and honours a #hash target when one is present.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  // Stop the browser from restoring the old scroll offset on reload.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
