import { renderToString } from 'react-dom/server';
import App from './App';
import { loadLegal } from './legal';

/** Await before calling render, so legal pages render in full. */
export const ready = loadLegal();

/** Renders a route to HTML for scripts/prerender.mjs. */
export function render(path: string): string {
  return renderToString(<App initialPath={path} />);
}

export { HOME_META, LEGAL_ROUTES } from './routes';
