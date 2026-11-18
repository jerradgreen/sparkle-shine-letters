import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash || hash === '#') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // Malformed URL escapes should not break navigation.
    }

    let frame = 0;
    let timeout = 0;
    const observer = new MutationObserver(scrollToAnchor);

    function scrollToAnchor() {
      const target = document.getElementById(id);
      if (!target) return;

      observer.disconnect();
      window.clearTimeout(timeout);
      // Lazy route content must be mounted and laid out before scrolling.
      frame = requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    }

    observer.observe(document.body, { childList: true, subtree: true });
    timeout = window.setTimeout(() => observer.disconnect(), 10000);
    scrollToAnchor();

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [pathname, hash]);

  return null;
};
