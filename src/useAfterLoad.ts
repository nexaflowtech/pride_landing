import { useEffect, useState } from 'react';

/**
 * False on the server and on first render, true once the page has finished loading.
 * Use it to hold back images that would otherwise compete with the first paint.
 */
export function useAfterLoad(): boolean {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const done = () => setLoaded(true);
    if (document.readyState === 'complete') {
      done();
      return;
    }
    window.addEventListener('load', done, { once: true });
    return () => window.removeEventListener('load', done);
  }, []);
  return loaded;
}
