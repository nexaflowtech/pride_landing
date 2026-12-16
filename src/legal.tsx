import { lazy, type ComponentType } from 'react';

// The legal pages (about 60 KB of text plus the animation library) load as their own
// file, so the home page doesn't download them.
type LegalProps = { initialPath: string };
const importLegal = () => import('./components/LegalPages');

let loaded: ComponentType<LegalProps> | null = null;

/** Load the legal pages before rendering or hydrating one, so the HTML matches. */
export function loadLegal(): Promise<void> {
  return importLegal().then((m) => {
    loaded = m.default;
  });
}

const LazyLegal = lazy(importLegal);

/** The loaded component if it is ready (server render, hydration), else a lazy one (client navigation). */
export function legalComponent(): ComponentType<LegalProps> {
  return loaded ?? LazyLegal;
}
