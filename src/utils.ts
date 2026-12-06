/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Navigation helper to perform zero-reload client-side navigation.
 * Updates history state and fires a popstate event so listeners are notified.
 */
export function navigateTo(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}



import type { RouteMeta } from './routes';

const SITE_URL = 'https://mypride.app';

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps the title, description, canonical and social tags in step with the current route. */
export function setPageMeta(meta: RouteMeta) {
  const url = SITE_URL + meta.path;
  document.title = meta.title;
  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
}
