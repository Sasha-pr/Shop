import { useCallback, useEffect, useRef, useState } from 'react';

// Hash routing: #/  #/category  #/product/9  #/cart  #/checkout.
// The browser Back/Forward buttons and page reloads work without a router library.
const readPath = () => window.location.hash.replace(/^#/, '') || '/';

export function useRoute() {
  const [path, setPath] = useState(readPath);
  const anchor = useRef(null);

  const scrollToTarget = useCallback(() => {
    const el = anchor.current && document.getElementById(anchor.current);
    anchor.current = null;
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onChange = () => setPath(readPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // Scroll after every route change (the new page is already rendered at this point).
  useEffect(() => {
    scrollToTarget();
  }, [path, scrollToTarget]);

  const navigate = useCallback(
    (next, targetId = null) => {
      anchor.current = targetId;
      if (readPath() === next) scrollToTarget();
      else window.location.hash = next;
    },
    [scrollToTarget],
  );

  const [, page = 'home', param] = path.split('/');
  return { page: page || 'home', param, navigate };
}
