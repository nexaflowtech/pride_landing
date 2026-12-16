// Writes static HTML for the home page and each legal page after `vite build`,
// so crawlers and AI assistants get the real title, canonical and content
// without running JavaScript. React replaces the markup on load (createRoot).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const SITE = 'https://mypride.app';

const { render, ready, HOME_META, LEGAL_ROUTES } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
await ready;
// Inline the app stylesheet (about 8 KB gzipped) so it doesn't block the first paint.
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (tag, href) => {
    const css = fs.readFileSync(path.join(dist, href), 'utf8');
    return `<style>${css}</style>`;
  });

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function swap(html, re, value, label) {
  if (!re.test(html)) throw new Error(`prerender: could not find ${label}`);
  return html.replace(re, value);
}

function pageHtml(meta, isHome) {
  const url = SITE + meta.path;
  // Motion renders its start state (opacity 0) on the server; show content without JS.
  const body = render(meta.path).replace(/ style="opacity:0;transform:[^"]*"/g, '');
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`, 'title');
  html = swap(html, /(<meta name="description" content=")[^"]*/, `$1${esc(meta.description)}`, 'description');
  html = swap(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`, 'canonical');
  html = swap(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`, 'og:url');
  html = swap(html, /(<meta property="og:title" content=")[^"]*/, `$1${esc(meta.title)}`, 'og:title');
  html = swap(html, /(<meta property="og:description" content=")[^"]*/, `$1${esc(meta.description)}`, 'og:description');
  html = swap(html, /(<meta name="twitter:title" content=")[^"]*/, `$1${esc(meta.title)}`, 'twitter:title');
  html = swap(html, /(<meta name="twitter:description" content=")[^"]*/, `$1${esc(meta.description)}`, 'twitter:description');
  if (!isHome) {
    // The home graph (apps, FAQ) belongs to the home page only.
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${url}#page`,
          url,
          name: meta.title,
          description: meta.description,
          inLanguage: 'en',
          isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Pride', url: `${SITE}/` },
          publisher: { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Pride', url: `${SITE}/` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Pride', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: meta.breadcrumb, item: url },
          ],
        },
      ],
    };
    html = swap(
      html,
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n    </script>`,
      'JSON-LD',
    );
  }
  html = swap(html, /<!--app-->[\s\S]*?<!--\/app-->/, `<!--app-->${body}<!--/app-->`, 'app markers');
  return html;
}

fs.writeFileSync(path.join(dist, 'index.html'), pageHtml(HOME_META, true));
console.log('prerendered /');
for (const meta of LEGAL_ROUTES) {
  fs.writeFileSync(path.join(dist, `${meta.path.slice(1)}.html`), pageHtml(meta, false));
  console.log('prerendered', meta.path);
}
fs.rmSync(ssrDir, { recursive: true, force: true });
