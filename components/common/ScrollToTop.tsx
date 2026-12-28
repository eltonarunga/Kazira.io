import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { isValidSectionId } from '../../utils/security';

const ScrollToTop = () => {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const candidate =
      typeof state === 'object' && state !== null && 'scrollTo' in state
        ? (state as { scrollTo?: unknown }).scrollTo
        : undefined;

    if (isValidSectionId(candidate)) {
      document.getElementById(candidate)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, state]);

  return null;
};

export default ScrollToTop;
