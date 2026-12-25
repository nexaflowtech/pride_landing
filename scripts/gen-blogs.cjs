// Generates public/blog.html, public/blog/*.html, and public/blogs-index.json from data/blogs.json.
// Run: node scripts/gen-blogs.cjs
const fs = require('node:fs');
const path = require('node:path');
// Short summary box under the intro: 3-5 plain-text points that each stand on their own.
const takeawaysHtml = (post) =>
  post.takeaways && post.takeaways.length
    ? `      <aside class="takeaways" aria-label="Key takeaways">\n        <p class="takeaways-title">Key takeaways</p>\n        <ul>${post.takeaways.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>\n      </aside>\n`
    : "";

const { EDITORIAL_ID, EDITORIAL_SCHEMA, EDITORIAL_URL, EDITORIAL_NAME, authorBox } = require('./editorial.cjs');
// Inlined into every page: a 3 KB stylesheet is faster inline than as a render-blocking request.
const GUIDES_CSS = (fs.readFileSync(path.join(__dirname, '..', 'public', 'fonts', 'fonts.css'), 'utf8') + fs.readFileSync(path.join(__dirname, '..', 'public', 'guides.css'), 'utf8'))
  .replace(/\/\*[\s\S]*?\*\//g, '').trim();


const ROOT = path.join(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'data', 'blogs.json');
const OUT = path.join(ROOT, 'public');
const BLOG_OUT = path.join(OUT, 'blog');

const SITE = 'https://mypride.app';
const PLAY = 'https://play.google.com/store/apps/details?id=com.nexaflowtech.pride';
const IOS = 'https://apps.apple.com/app/id6840616021';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (d) => {
  const [y, m, day] = d.split('-').map(Number);
  return `${day} ${MONTHS[m - 1]} ${y}`;
};
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const GUIDE_LABELS = {
  '/gay-dating-app': 'Gay dating app',
  '/lgbtq-dating-app': 'LGBTQ+ dating app',
  '/gay-chat-app': 'Gay chat app',
  '/lesbian-dating-app': 'Lesbian dating',
  '/trans-dating-app': 'Trans and non-binary dating',
  '/lgbtq-community-app': 'LGBTQ+ community',
  '/gay-dating-app-india': 'Gay dating in India',
  '/gay-dating-safety-tips': 'Safety tips',
  '/gay-dating-conversation-starters': 'Conversation starters',
  '/bisexual-dating-app': 'Bisexual dating',
  '/private-lgbtq-dating-app': 'Private dating',
  '/lgbtq-travel-dating-app': 'Travel dating',
  '/grindr-alternative': 'Grindr alternative',
  '/is-gay-dating-legal-in-india': 'Is gay dating legal in India?',
  '/spot-fake-profiles-dating-scams': 'Fake profiles and scams',
  '/guides': 'All guides',
  '/about': 'About Pride',
  '/community-guidelines': 'Community guidelines',
  '/child-safety': 'Child safety standards',
  '/privacy': 'Privacy policy',
  '/delete-account': 'Delete account',
  '/contact': 'Contact Pride',
};

const NAV = [
  ['/lgbtq-dating-app', 'LGBTQ+ dating app'],
  ['/gay-dating-app', 'Gay dating app'],
  ['/gay-chat-app', 'Gay chat app'],
  ['/lesbian-dating-app', 'Lesbian dating'],
  ['/trans-dating-app', 'Trans and non-binary dating'],
  ['/lgbtq-community-app', 'LGBTQ+ community'],
  ['/gay-dating-app-india', 'Gay dating in India'],
  ['/gay-dating-safety-tips', 'Safety tips'],
  ['/gay-dating-conversation-starters', 'Conversation starters'],
  ['/bisexual-dating-app', 'Bisexual dating'],
  ['/private-lgbtq-dating-app', 'Private dating'],
  ['/lgbtq-travel-dating-app', 'Travel dating'],
  ['/grindr-alternative', 'Grindr alternative'],
  ['/is-gay-dating-legal-in-india', 'Is gay dating legal in India?'],
  ['/spot-fake-profiles-dating-scams', 'Fake profiles and scams'],
  ['/guides', 'All guides'],
  ['/blog', 'Pride blog'],
];

const APPLE_SVG = '<svg class="store-logo apple" viewBox="0 0 384 512" aria-hidden="true" fill="currentColor"><path d="M319.1 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7-55.8 .9-115.1 44.5-115.1 133.2 0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.5 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
const PLAY_SVG = '<svg class="store-logo" viewBox="0 0 512 512" aria-hidden="true"><path fill="#4285F4" d="M72 36c-6 6-9 15-9 27v386c0 12 3 21 9 27l2 2 216-216v-5L74 34z"/><path fill="#FBBC04" d="M362 330l-72-72v-5l72-72 2 1 85 49c24 14 24 36 0 50l-85 48z"/><path fill="#EA4335" d="M364 329l-74-74L72 476c8 9 22 10 37 1l255-148"/><path fill="#34A853" d="M364 182L109 36c-15-9-29-8-37 1l218 218z"/></svg>';
const SEARCH_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
const storeBtns = (cls = '') => `<div class="stores ${cls}"><a class="store" href="${PLAY}" rel="noopener" aria-label="Get it on Google Play">${PLAY_SVG}<span><small class="caps">Get it on</small><b>Google Play</b></span></a><a class="store" href="${IOS}" rel="noopener" aria-label="Download on the App Store">${APPLE_SVG}<span><small>Download on the</small><b>App Store</b></span></a></div>`;

function siteHeader(activeNav = '/blog') {
  return `  <header class="site-head">
    <div class="wrap head-row">
      <a class="brand" href="/"><img src="/pride-logo-96.webp" alt="" width="28" height="28" />Pride</a>
      <nav class="head-links" aria-label="Main">
        <a href="/#features">Features</a><a href="/#safety">Safety</a><a href="/#plans">Plans</a><a href="/guides"${activeNav === '/guides' ? ' aria-current="page"' : ''}>Guides</a><a href="/blog"${activeNav === '/blog' ? ' aria-current="page"' : ''}>Blog</a><a href="/#faq">FAQ</a>
      </nav>
      <div class="head-actions">
        <div class="head-search" data-blog-search>
          <button type="button" class="search-trigger" aria-label="Search Pride blog" aria-expanded="false" data-search-toggle>
            ${SEARCH_SVG}
            <span class="search-trigger-label">Search blog</span>
            <kbd class="search-kbd">/</kbd>
          </button>
          <div class="search-popover" hidden data-search-popover>
            <form class="search-form" role="search" action="/blog" method="get" data-search-form>
              ${SEARCH_SVG}
              <input type="search" name="q" placeholder="Search Pride blog topics..." aria-label="Search Pride blog" autocomplete="off" data-search-input />
              <button type="button" class="search-close" aria-label="Close blog search" data-search-close>&times;</button>
            </form>
            <div class="search-results" data-search-results role="region" aria-live="polite"></div>
          </div>
        </div>
        ${storeBtns('stores-sm head-stores')}
        <details class="menu">
          <summary aria-label="Open menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary>
          <div class="menu-panel">
            <div class="menu-search" data-blog-search-mobile>
              <form class="search-form" role="search" action="/blog" method="get" data-search-form-mobile>
                ${SEARCH_SVG}
                <input type="search" name="q" placeholder="Search Pride blog..." aria-label="Search Pride blog" autocomplete="off" data-search-input-mobile />
              </form>
              <div class="search-results" data-search-results-mobile role="region" aria-live="polite"></div>
            </div>
            <a href="/#features">Features</a><a href="/#safety">Safety</a><a href="/#plans">Plans</a><a href="/guides">Guides</a><a href="/blog">Blog</a><a href="/#faq">FAQ</a>
            ${storeBtns('menu-stores')}
          </div>
        </details>
      </div>
    </div>
  </header>`;
}

function siteFooter(currentPath) {
  return `  <footer class="site-foot">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <a class="brand" href="/"><img src="/pride-logo-96.webp" alt="" width="24" height="24" />Pride</a>
        <p>Gay dating and chat for adults 18 and over.</p>
        <a href="mailto:pride.helphub@gmail.com">pride.helphub@gmail.com</a>
        <a href="https://www.instagram.com/pride.chat/" rel="noopener me">Instagram @pride.chat</a>
      </div>
      <div>
        <p class="foot-title">Guides &amp; Blog</p>
        <ul>${NAV.map(([href, label]) => `<li><a href="${href}"${href === currentPath ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
      </div>
      <div>
        <p class="foot-title">Legal</p>
        <ul><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms of service</a></li><li><a href="/community-guidelines">Community guidelines</a></li><li><a href="/child-safety">Child safety</a></li><li><a href="/delete-account">Delete account</a></li><li><a href="/about">About Pride</a></li><li><a href="/editorial-standards">Editorial standards</a></li><li><a href="/contact">Contact</a></li></ul>
      </div>
    </div>
    <div class="foot-base"><p class="wrap">&copy; 2026 Pride</p></div>
  </footer>`;
}

function headBlock({ title, description, url, ogType, ogImage, graph }) {
  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <meta name="theme-color" content="#FAFAFC" />
  <meta name="apple-itunes-app" content="app-id=6840616021" />
  <meta property="og:site_name" content="Pride" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="675" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin />
  <style>${GUIDES_CSS}</style>
  <script defer src="/blog-search.js"></script>
  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}
  </script>
</head>`;
}

const orgSchema = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'Pride',
  alternateName: ['Pride app', 'Pride - Gay Dating & Chat', 'mypride.app'],
  disambiguatingDescription: 'Pride, the LGBTQ+ dating and chat app at mypride.app. Not connected to other apps called MyPride or Pride Chat, or to Pride Mobility.',
  url: `${SITE}/`,
  logo: `${SITE}/pride-logo.png`,
  sameAs: ['https://www.instagram.com/pride.chat/', 'https://x.com/mypride_app', 'https://bsky.app/profile/pridechat.bsky.social', 'https://www.pinterest.com/pridechat/', 'https://linktr.ee/pride.chat'],
};

const appSchemas = ['Android', 'iOS'].map((os) => ({
  '@type': 'MobileApplication',
  '@id': `${SITE}/#${os === 'Android' ? 'android' : 'ios'}`,
  name: 'Pride - Gay Dating & Chat',
  operatingSystem: os,
  applicationCategory: 'SocialNetworkingApplication',
  url: os === 'Android' ? PLAY : IOS,
  offers: [{ '@type': 'Offer', price: '0', priceCurrency: 'USD' }, { '@type': 'Offer', price: '0', priceCurrency: 'INR' }],
}));

function renderBlogPost(post, allPosts) {
  const url = `${SITE}/blog/${post.slug}`;
  const ogImage = `${SITE}${post.image.replace(/\.webp$/, '.jpg')}`;
  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#post`,
      url,
      mainEntityOfPage: url,
      headline: post.h1,
      name: post.title,
      description: post.description,
      image: ogImage,
      articleSection: post.category,
      keywords: post.keywords.join(', '),
      inLanguage: 'en',
      datePublished: post.published,
      dateModified: post.updated,
      isPartOf: { '@id': `${SITE}/blog#page` },
      publisher: { '@id': `${SITE}/#org` },
      author: { '@id': EDITORIAL_ID },
      about: [{ '@id': `${SITE}/#android` }, { '@id': `${SITE}/#ios` }],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Pride', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
        { '@type': 'ListItem', position: 3, name: post.breadcrumb, item: url },
      ],
    },
    orgSchema,
    EDITORIAL_SCHEMA,
    ...appSchemas,
    ...(post.faq && post.faq.length
      ? [
          {
            '@type': 'FAQPage',
            mainEntity: post.faq.map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          },
        ]
      : []),
  ];

  const sectionsHtml = post.sections
    .map((s) => `      <section>\n        <h2>${esc(s.heading)}</h2>\n        ${s.html}\n      </section>`)
    .join('\n');

  const faqHtml =
    post.faq && post.faq.length
      ? `      <section>\n        <h2>Questions</h2>\n${post.faq
          .map(([q, a]) => `        <h3>${esc(q)}</h3>\n        <p>${esc(a)}</p>`)
          .join('\n')}\n      </section>`
      : '';

  const relatedBlogCards = post.relatedBlogs
    .map((slug) => allPosts.find((p) => p.slug === slug))
    .filter(Boolean)
    .map(
      (rel) => `          <a class="blog-mini-card" href="/blog/${rel.slug}">
            <img src="${esc(rel.image)}" alt="${esc(rel.imageAlt)}" width="640" height="360" loading="lazy" />
            <div>
              <span class="blog-chip">${esc(rel.category)}</span>
              <strong>${esc(rel.h1)}</strong>
            </div>
          </a>`,
    )
    .join('\n');

  const relatedGuideLinks = post.relatedGuides
    .map((href) => `<li><a href="${href}">${esc(GUIDE_LABELS[href] || href)}</a></li>`)
    .join('');

  return `<!doctype html>
<html lang="en">
${headBlock({
  title: `${post.title} | Pride Blog`,
  description: post.description,
  url,
  ogType: 'article',
  ogImage,
  graph,
})}
<body>
${siteHeader('/blog')}
  <main class="guide">
    <article>
      <p class="crumbs"><a href="/">Pride</a> / <a href="/blog">Blog</a> / ${esc(post.breadcrumb)}</p>
      <div class="blog-meta">
        <span class="blog-chip">${esc(post.category)}</span>
        <span>${esc(post.readingTime)}</span>
        <span>By <a href="${EDITORIAL_URL}" rel="author">${EDITORIAL_NAME}</a></span>
        <span>Updated ${longDate(post.updated)}</span>
      </div>
      <h1>${esc(post.h1)}</h1>
      <p class="lead">${esc(post.intro)}</p>
${takeawaysHtml(post)}      <figure class="blog-cover">
        <img src="${esc(post.image)}" alt="${esc(post.imageAlt)}" width="1200" height="675" fetchpriority="high" />
      </figure>
      ${storeBtns()}
${sectionsHtml}
${faqHtml}
${authorBox()}
      <section class="cta">
        <h2>Try Pride — Gay Dating, Chat &amp; Community</h2>
        <p>Free on Android and iPhone for adults 18+. Swipe, match, chat free with matches, and join Town Square.</p>
        ${storeBtns()}
      </section>
      <section class="related">
        <h2>Keep reading on Pride Blog</h2>
        <div class="blog-mini-grid">
${relatedBlogCards}
        </div>
        <h3>Related Pride guides</h3>
        <ul>${relatedGuideLinks}</ul>
      </section>
    </article>
  </main>
${siteFooter(`/blog/${post.slug}`)}
</body>
</html>
`;
}

function renderBlogIndex(posts) {
  const url = `${SITE}/blog`;
  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];
  const graph = [
    {
      '@type': 'CollectionPage',
      '@id': `${url}#page`,
      url,
      name: 'Pride Blog: LGBTQ+ Dating, Coming Out, Safety and Community',
      description:
        'Articles from Pride on LGBTQ+ dating, chat, coming out, safety and community: first messages, profile tips, choosing an app, verification and more.',
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE}/#website` },
      publisher: { '@id': `${SITE}/#org` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Pride', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
      ],
    },
    orgSchema,
  ];

  const cardsHtml = posts
    .map(
      (post) => `      <article class="blog-card" data-blog-card data-category="${esc(post.category)}" data-search="${esc(
        [post.h1, post.title, post.description, post.category, ...post.tags, ...post.keywords].join(' ').toLowerCase(),
      )}">
        <a class="blog-card-media" href="/blog/${post.slug}">
          <img src="${esc(post.image)}" alt="${esc(post.imageAlt)}" width="800" height="450" loading="lazy" />
        </a>
        <div class="blog-card-body">
          <div class="blog-meta">
            <span class="blog-chip">${esc(post.category)}</span>
            <span>${esc(post.readingTime)}</span>
          </div>
          <h2><a href="/blog/${post.slug}">${esc(post.h1)}</a></h2>
          <p>${esc(post.description)}</p>
          <a class="blog-card-link" href="/blog/${post.slug}">Read article &rarr;</a>
        </div>
      </article>`,
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
${headBlock({
  title: 'Pride Blog: LGBTQ+ Dating, Coming Out, Safety and Community',
  description:
    `${posts.length} articles from Pride on LGBTQ+ dating, chat, coming out, safety and community: first messages, profile tips, choosing an app and more.`,
  url,
  ogType: 'website',
  ogImage: `${SITE}/og-image.png`,
  graph,
})}
<body>
${siteHeader('/blog')}
  <main class="guide blog-index">
    <header class="blog-hero">
      <p class="crumbs"><a href="/">Pride</a> / Blog</p>
      <h1>Pride Blog</h1>
      <p class="lead">Advice on dating, chat, coming out, staying safe and finding community as an LGBTQ+ adult, wherever you live.</p>
      <div class="blog-controls">
        <form class="blog-page-search" role="search" data-blog-page-search>
          ${SEARCH_SVG}
          <input type="search" id="blog-filter-input" placeholder="Search ${posts.length} articles (e.g. first date, coming out, verification)..." aria-label="Filter Pride blog posts" autocomplete="off" />
          <button type="button" class="blog-clear-btn" id="blog-filter-clear" hidden>Clear</button>
        </form>
        <div class="blog-chips" role="group" aria-label="Filter by topic">
          ${categories
            .map(
              (c, i) =>
                `<button type="button" class="filter-chip${i === 0 ? ' is-active' : ''}" data-category-btn="${esc(c)}">${esc(c)}</button>`,
            )
            .join('\n          ')}
        </div>
      </div>
      <p class="blog-count" id="blog-result-count" aria-live="polite">Showing ${posts.length} of ${posts.length} articles</p>
    </header>

    <section class="blog-grid" aria-label="Blog articles">
${cardsHtml}
    </section>

    <div class="blog-empty" id="blog-empty" hidden>
      <p>No articles matched your search. Try terms like <strong>first date</strong>, <strong>coming out</strong>, <strong>verification</strong> or <strong>pride march</strong>.</p>
      <button type="button" class="filter-chip is-active" id="blog-reset-all">Show all ${posts.length} articles</button>
    </div>

    <section class="cta">
      <h2>Explore all Pride guides or download the app</h2>
      <p>Looking for quick reference sheets? See all our <a href="/guides">guides</a> or install Pride free on Android and iPhone.</p>
      ${storeBtns()}
    </section>
  </main>
${siteFooter('/blog')}
</body>
</html>
`;
}

const posts = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
fs.mkdirSync(BLOG_OUT, { recursive: true });

// Every post should be linked from at least MIN_INBOUND other posts, not only from the blog
// index, so search engines find it and see what it is about. Hand-picked relatedBlogs come first.
// Posts with too few links are added to the "Keep reading" cards of the most similar posts
// (same category, shared tags), preferring posts that have the fewest cards.
const MIN_INBOUND = 3;
const MAX_CARDS = 4;
function ensureInboundLinks(list) {
  const bySlug = new Map(list.map((p) => [p.slug, p]));
  for (const p of list) p.relatedBlogs = (p.relatedBlogs || []).filter((s) => bySlug.has(s) && s !== p.slug);
  const linksFrom = (p) => {
    const inline = [p.intro, ...(p.sections || []).map((s) => s.html), ...(p.faq || []).flat()].join(' ');
    return new Set([...p.relatedBlogs, ...[...inline.matchAll(/href="\/blog\/([a-z0-9-]+)"/g)].map((m) => m[1])]);
  };
  const inbound = (slug) => list.filter((p) => p.slug !== slug && linksFrom(p).has(slug)).length;
  // Similarity: shared topic words (slug, tags, keywords) count most; generic words are ignored.
  const STOP = new Set('a an and app apps are as at be by dating date do for from gay guy guys how i in is it lgbtq lgbtq+ me my of on or queer the to what when with you your'.split(' '));
  const words = (p) => new Set([p.slug, ...(p.tags || []), ...(p.keywords || [])].join(' ').toLowerCase().split(/[^a-z0-9+]+/).filter((w) => w.length > 2 && !STOP.has(w)));
  const wordSets = new Map(list.map((p) => [p.slug, words(p)]));
  const score = (a, b) => {
    const wa = wordSets.get(a.slug);
    const shared = [...wordSets.get(b.slug)].filter((w) => wa.has(w)).length;
    return shared * 3 + (a.category === b.category ? 2 : 0) + (a.tags || []).filter((t) => (b.tags || []).includes(t)).length * 2;
  };
  for (const cap of [MAX_CARDS, MAX_CARDS + 1]) {
    for (const target of list) {
      let need = MIN_INBOUND - inbound(target.slug);
      if (need <= 0) continue;
      const hosts = list
        .filter((h) => h.slug !== target.slug && !linksFrom(h).has(target.slug) && h.relatedBlogs.length < cap)
        .sort((a, b) => score(b, target) - score(a, target) || a.relatedBlogs.length - b.relatedBlogs.length || a.slug.localeCompare(b.slug));
      for (const h of hosts) {
        if (need <= 0) break;
        h.relatedBlogs.push(target.slug);
        need--;
      }
    }
  }
  const short = list.filter((p) => inbound(p.slug) < MIN_INBOUND).map((p) => p.slug);
  if (short.length) console.warn('posts still under', MIN_INBOUND, 'inbound links:', short.join(', '));
}
ensureInboundLinks(posts);

fs.writeFileSync(path.join(OUT, 'blog.html'), renderBlogIndex(posts));
console.log('wrote blog index');

for (const post of posts) {
  fs.writeFileSync(path.join(BLOG_OUT, `${post.slug}.html`), renderBlogPost(post, posts));
  console.log('wrote blog/' + post.slug);
}

const searchIndex = posts.map((p) => ({
  slug: p.slug,
  h1: p.h1,
  title: p.title,
  description: p.description,
  category: p.category,
  readingTime: p.readingTime,
  image: p.image,
  tags: p.tags,
  keywords: p.keywords,
  headings: p.sections.map((s) => s.heading),
}));
fs.writeFileSync(path.join(OUT, 'blogs-index.json'), JSON.stringify(searchIndex, null, 2));
console.log('wrote blogs-index.json');
