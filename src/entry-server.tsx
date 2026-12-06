import { renderToString } from 'react-dom/server';
import App from './App';

/** Renders a route to HTML for scripts/prerender.mjs. */
export function render(path: string): string {
  return renderToString(<App initialPath={path} />);
}

export { HOME_META, LEGAL_ROUTES } from './routes';
