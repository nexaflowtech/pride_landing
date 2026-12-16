import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import { loadLegal } from './legal';
import { legalRouteFor } from './routes';
import './index.css';

// The page arrives fully rendered (scripts/prerender.mjs). Hydrate it so React keeps
// that HTML instead of drawing it again, which would delay the largest paint.
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
);
const start = () => {
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
};
if (legalRouteFor(window.location.pathname)) loadLegal().then(start, start);
else start();
