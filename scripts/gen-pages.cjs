// Generates the static guide pages in public/. Run: node scripts/gen-pages.cjs
// Styles live in public/guides.css (edited by hand, not generated).
const fs = require('fs');
const path = require('path');
const { EDITORIAL_ID, EDITORIAL_SCHEMA, byline, authorBox } = require('./editorial.cjs');
// Inlined into every page: a 3 KB stylesheet is faster inline than as a render-blocking request.
const GUIDES_CSS = (fs.readFileSync(path.join(__dirname, '..', 'public', 'fonts', 'fonts.css'), 'utf8') + fs.readFileSync(path.join(__dirname, '..', 'public', 'guides.css'), 'utf8'))
  .replace(/\/\*[\s\S]*?\*\//g, '').trim();

const OUT = path.join(__dirname, '..', 'public');
const SITE = 'https://mypride.app';
const PLAY = 'https://play.google.com/store/apps/details?id=com.nexaflowtech.pride';
const IOS = 'https://apps.apple.com/app/id6840616021';
const DEFAULT_UPDATED = '2026-12-06';
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const longDate = (d) => { const [y, m, day] = d.split('-').map(Number); return `${day} ${MONTHS[m - 1]} ${y}`; };

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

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

const BLOG_POSTS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'blogs.json'), 'utf8'));

// Guide page -> blog posts shown in "From the Pride blog" (two-way linking between guides and posts).
const GUIDE_BLOGS = {
  'gay-dating-app': ['gay-dating-apps-for-relationships', 'signs-a-gay-guy-wants-a-relationship', 'when-to-meet-a-guy-from-a-dating-app', 'what-to-message-a-guy-with-no-bio', 'why-did-he-unmatch-me', 'first-time-on-a-gay-dating-app', 'gay-dating-red-flags'],
  'lgbtq-dating-app': ['best-gay-dating-apps', 'free-lgbtq-dating-apps', 'gay-dating-over-40', 'dating-profile-photo-tips'],
  'gay-chat-app': ['how-often-to-text-a-guy-youre-dating', 'dating-app-ghosting', 'gay-chat-rooms', 'how-to-make-lgbtq-friends'],
  'gay-dating-conversation-starters': ['how-often-to-text-a-guy-youre-dating', 'gay-first-date-tips', 'gay-second-date-tips', 'dating-app-ghosting'],
  'gay-dating-app-india': ['best-gay-dating-apps', 'gay-first-date-ideas-india', 'coming-out-to-parents-india', 'lgbtq-helplines-support-india'],
  'lgbtq-community-app': ['how-to-make-lgbtq-friends', 'gay-chat-rooms', 'pride-marches-india'],
  'lesbian-dating-app': ['free-lgbtq-dating-apps', 'dating-profile-photo-tips', 'coming-out-to-parents-india'],
  'trans-dating-app': ['dating-a-trans-person', 'free-lgbtq-dating-apps', 'gay-chat-rooms'],
  'bisexual-dating-app': ['free-lgbtq-dating-apps', 'dating-profile-photo-tips', 'how-to-make-lgbtq-friends'],
  'private-lgbtq-dating-app': ['dating-profile-photo-tips', 'sextortion-scams-gay-dating-apps', 'coming-out-to-parents-india'],
  'gay-dating-safety-tips': ['gay-dating-red-flags', 'sextortion-scams-gay-dating-apps', 'gay-first-date-tips', 'report-someone-on-a-dating-app'],
  'spot-fake-profiles-dating-scams': ['sextortion-scams-gay-dating-apps', 'selfie-verification-dating-apps', 'report-someone-on-a-dating-app'],
  'grindr-alternative': ['is-grindr-safe', 'best-gay-dating-apps', 'gay-dating-apps-for-relationships'],
  'lgbtq-travel-dating-app': ['long-distance-lgbtq-relationships', 'best-gay-dating-apps', 'pride-marches-india'],
  'is-gay-dating-legal-in-india': ['lgbtq-helplines-support-india', 'coming-out-to-parents-india', 'report-someone-on-a-dating-app'],
  'about': ['is-pride-app-legit', 'best-gay-dating-apps'],
};
function blogBlock(slug, related = []) {
  const items = (GUIDE_BLOGS[slug] || [])
    .filter((b) => !related.includes('/blog/' + b))
    .map((b) => BLOG_POSTS.find((p) => p.slug === b))
    .filter(Boolean);
  if (!items.length) return '';
  return `
        <h3>From the Pride blog</h3>
        <ul>${items.map((b) => `<li><a href="/blog/${b.slug}">${esc(b.h1)}</a></li>`).join('')}</ul>`;
}
const RELATED_BLOGS = {
  '/blog': 'Pride blog',
  '/about': 'About Pride',
  '/blog/coming-out-to-parents-india': "How to come out to your parents in India",
  '/blog/selfie-verification-dating-apps': "What a verified badge means on a dating app",
  '/blog/gay-first-date-ideas-india': "First date ideas for gay and queer couples in India",
  '/blog/gay-dating-profile-bio-examples': "Dating profile bio examples that get replies",
  '/blog/long-distance-lgbtq-relationships': "Long-distance LGBTQ+ relationships: how to make them work",
  '/blog/pride-marches-india': "Pride marches in India: when and where they happen",
  '/blog/lgbtq-helplines-support-india': "LGBTQ+ helplines and support in India",
  '/blog/dating-app-ghosting': "Dating app ghosting: why it happens and what to do",
  '/blog/report-someone-on-a-dating-app': "How to report someone on a dating app, and what happens next",
  '/blog/is-pride-app-legit': "Is the Pride app legit?",
};

const table = (head, rows) => `        <div class="table-wrap"><table>\n          <thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>\n          <tbody>\n${rows.map((r) => `            <tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('\n')}\n          </tbody>\n        </table></div>`;

const APPLE_SVG = '<svg class="store-logo apple" viewBox="0 0 384 512" aria-hidden="true" fill="currentColor"><path d="M319.1 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7-55.8 .9-115.1 44.5-115.1 133.2 0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.5 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
const PLAY_SVG = '<svg class="store-logo" viewBox="0 0 512 512" aria-hidden="true"><path fill="#4285F4" d="M72 36c-6 6-9 15-9 27v386c0 12 3 21 9 27l2 2 216-216v-5L74 34z"/><path fill="#FBBC04" d="M362 330l-72-72v-5l72-72 2 1 85 49c24 14 24 36 0 50l-85 48z"/><path fill="#EA4335" d="M364 329l-74-74L72 476c8 9 22 10 37 1l255-148"/><path fill="#34A853" d="M364 182L109 36c-15-9-29-8-37 1l218 218z"/></svg>';
const SEARCH_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
const storeBtns = (cls = '') => `<div class="stores ${cls}"><a class="store" href="${PLAY}" rel="noopener" aria-label="Get it on Google Play">${PLAY_SVG}<span><small class="caps">Get it on</small><b>Google Play</b></span></a><a class="store" href="${IOS}" rel="noopener" aria-label="Download on the App Store">${APPLE_SVG}<span><small>Download on the</small><b>App Store</b></span></a></div>`;
function page({ slug, title, description, h1, intro, sections, faq, breadcrumb, article, related, updated = DEFAULT_UPDATED, noindex }) {
  const url = `${SITE}/${slug}`;
  const UPDATED = updated;
  const graph = [
    {
      '@type': article ? 'Article' : 'WebPage',
      '@id': `${url}#page`,
      url,
      name: title,
      ...(article ? { headline: h1, image: `${SITE}/og-image.png` } : {}),
      description,
      inLanguage: 'en',
      dateModified: UPDATED,
      isPartOf: { '@id': `${SITE}/#website` },
      publisher: { '@id': `${SITE}/#org` },
      ...(article ? { author: { '@id': EDITORIAL_ID } } : {}),
      ...(slug === 'editorial-standards' ? { mainEntity: { '@id': EDITORIAL_ID } } : {}),
      about: [{ '@id': `${SITE}/#android` }, { '@id': `${SITE}/#ios` }],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Pride', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE}/#org`,
      name: 'Pride',
      alternateName: ['Pride app', 'Pride - Gay Dating & Chat', 'mypride.app'],
      disambiguatingDescription: 'Pride, the LGBTQ+ dating and chat app at mypride.app. Not connected to other apps called MyPride or Pride Chat, or to Pride Mobility.',
      url: `${SITE}/`,
      logo: `${SITE}/pride-logo.png`,
      sameAs: ['https://www.instagram.com/pride.chat/', 'https://x.com/mypride_app', 'https://bsky.app/profile/pridechat.bsky.social', 'https://www.pinterest.com/pridechat/', 'https://linktr.ee/pride.chat'],
    },
    ...(article || slug === 'editorial-standards' ? [EDITORIAL_SCHEMA] : []),
    ...['Android', 'iOS'].map((os) => ({
      '@type': 'MobileApplication',
      '@id': `${SITE}/#${os === 'Android' ? 'android' : 'ios'}`,
      name: 'Pride - Gay Dating & Chat',
      operatingSystem: os,
      applicationCategory: 'SocialNetworkingApplication',
      url: os === 'Android' ? PLAY : IOS,
      offers: [{ '@type': 'Offer', price: '0', priceCurrency: 'USD' }, { '@type': 'Offer', price: '0', priceCurrency: 'INR' }],
    })),
    ...(faq && faq.length
      ? [{
          '@type': 'FAQPage',
          mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }]
      : []),
  ];

  const body = sections
    .map(([h, html]) => `      <section>\n        <h2>${esc(h)}</h2>\n${html}\n      </section>`)
    .join('\n');
  const faqHtml = faq && faq.length
    ? `      <section>\n        <h2>Questions</h2>\n${faq.map(([q, a]) => `        <h3>${esc(q)}</h3>\n        <p>${esc(a)}</p>`).join('\n')}\n      </section>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  ${noindex ? '' : `<link rel="canonical" href="${url}" />`}
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <meta name="theme-color" content="#FAFAFC" />
  <meta name="apple-itunes-app" content="app-id=6840616021" />
  <meta property="og:site_name" content="Pride" />
  <meta property="og:type" content="${article ? 'article' : 'website'}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${SITE}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin />
  <style>${GUIDES_CSS}</style>
  <script defer src="/blog-search.js"></script>
  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}
  </script>
</head>
<body>
  <header class="site-head">
    <div class="wrap head-row">
      <a class="brand" href="/"><img src="/pride-logo-96.webp" alt="" width="28" height="28" />Pride</a>
      <nav class="head-links" aria-label="Main">
        <a href="/#features">Features</a><a href="/#safety">Safety</a><a href="/#plans">Plans</a><a href="/guides"${slug === 'guides' ? ' aria-current="page"' : ''}>Guides</a><a href="/blog">Blog</a><a href="/#faq">FAQ</a>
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
        ${storeBtns("stores-sm head-stores")}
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
            ${storeBtns("menu-stores")}
          </div>
        </details>
      </div>
    </div>
  </header>
  <main class="guide">
    <article>
      <p class="crumbs"><a href="/">Pride</a> / ${esc(breadcrumb)}</p>
      <h1>${esc(h1)}</h1>
      ${article ? byline(UPDATED) : ''}
      <p class="lead">${intro}</p>
      ${storeBtns()}
${body}
${faqHtml}
${article ? authorBox() : ''}
      <section class="cta">
        <h2>Download Pride</h2>
        <p>Free on Android and iPhone. Adults only (18+).</p>
        ${storeBtns()}
      </section>
${related && related.length ? `      <section class="related">
        <h2>Related</h2>
        <ul>${related.map((r) => { const n = NAV.find(([h]) => h === r); const label = RELATED_BLOGS[r] || (n ? n[1] : r); return `<li><a href="${r}">${label}</a></li>`; }).join('')}</ul>${blogBlock(slug, related)}
      </section>` : ''}
      ${noindex ? '' : `<p class="updated">Last updated ${longDate(UPDATED)}</p>`}
    </article>
  </main>
  <footer class="site-foot">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <a class="brand" href="/"><img src="/pride-logo-96.webp" alt="" width="24" height="24" />Pride</a>
        <p>Gay dating and chat for adults 18 and over.</p>
        <a href="mailto:pride.helphub@gmail.com">pride.helphub@gmail.com</a>
        <a href="https://www.instagram.com/pride.chat/" rel="noopener me">Instagram @pride.chat</a>
      </div>
      <div>
        <p class="foot-title">Guides</p>
        <ul>${NAV.map(([href, label]) => `<li><a href="${href}"${href === '/' + slug ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
      </div>
      <div>
        <p class="foot-title">Legal</p>
        <ul><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms of service</a></li><li><a href="/community-guidelines">Community guidelines</a></li><li><a href="/child-safety">Child safety</a></li><li><a href="/delete-account">Delete account</a></li><li><a href="/about">About Pride</a></li><li><a href="/editorial-standards">Editorial standards</a></li><li><a href="/contact">Contact</a></li></ul>
      </div>
    </div>
    <div class="foot-base"><p class="wrap">© 2026 Pride</p></div>
  </footer>
</body>
</html>
`;
}

const ul = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join('\n')}\n        </ul>`;
const p = (t) => `        <p>${t}</p>`;
const ol = (items) => `        <ol>\n${items.map((i) => `          <li>${i}</li>`).join('\n')}\n        </ol>`;
// App screenshots in a row: [file stem, alt text, caption]. Files are public/screens/<stem>-440.webp (440 wide).
const SHOT_H = { explore: 882, chat: 874, townsquare: 894, profile: 878 };
const shots = (items) => `        <div class="shots">\n${items.map(([f, alt, cap]) => `          <figure><img src="/screens/${f}-440.webp" alt="${alt}" width="440" height="${SHOT_H[f]}" loading="lazy" decoding="async" /><figcaption>${cap}</figcaption></figure>`).join('\n')}\n        </div>`;

const pages = [
  {
    slug: 'gay-dating-app-india',
    breadcrumb: 'Gay dating in India',
    updated: '2026-12-26',
    related: ['/is-gay-dating-legal-in-india', '/spot-fake-profiles-dating-scams', '/grindr-alternative', '/private-lgbtq-dating-app', '/lesbian-dating-app', '/trans-dating-app', '/gay-dating-safety-tips', '/blog/gay-first-date-ideas-india'],
    title: 'Gay Dating Apps in India: Free, Safe, UPI Compared | Pride',
    description: 'Gay dating apps in India compared: which are active, free chat, verification and rupee or UPI pricing. Pride is made in India and free on Android and iPhone.',
    h1: 'Gay dating apps in India, compared',
    intro: 'Which gay dating apps actually work in India today? Below is a dated comparison of the apps people use, from Indian apps such as RainbowLuv, Delta and As You Are to international ones like Grindr and ROMEO. Pride is our app: a gay dating and chat app made in India, free on Android and iPhone, with rupee pricing and UPI.',
    sections: [
      ['Gay dating apps in India: how they compare (December 2026)', [
        p('Many "best gay dating apps in India" lists were written in 2018 to 2021, and some of the Indian apps they recommend are no longer easy to find. Here is where the main apps stood when we checked in December 2026.'),
        table(['App', 'Where it is from', 'Best for', 'Status in December 2026', 'Chat and price', 'Profile checks']
          , [
            ['Pride', 'India', 'Dates, chat and community for the whole LGBTQ+ community', 'Active on Google Play and the App Store, updated regularly.', 'Free and unlimited with your matches. Rupee plans, and a one-time UPI VIP Pass on Android.', 'Every photo reviewed by a moderator; optional selfie verified badge'],
            ['RainbowLuv', 'India (Matrimony.com)', 'Matchmaking for long-term relationships', 'Active. Rated 3.0 on Google Play and 1.4 on the Indian App Store.', 'Chatting needs a paid membership.', 'Not confirmed in our check'],
            ['Delta', 'India', '—', 'Launched in 2018. We could not find it on Google Play.', 'Not available to check.', '—'],
            ['As You Are (AYA)', 'India', '—', 'Android only. The latest version on APKPure is from May 2023, and we could not find it on Google Play.', 'Not available to check.', '—'],
            ['Grindr, ROMEO, Hornet, Taimi', 'Outside India', 'Large international user bases; ROMEO is widely used in India', 'Active, with large international user bases.', 'Free plans with paid upgrades. Some paid tiers cost much more in India; Taimi Gold was ₹1,799 to ₹2,299 on the Indian App Store.', 'Varies by app; see our <a href="/grindr-alternative">Grindr alternatives comparison</a>'],
          ]),
        p('If you are moving from an app that has stopped updating, or one that charges before you can reply to a match, Pride lets you match and chat for free. Coming from an international app? See <a href="/grindr-alternative">how Pride compares with Grindr and other apps</a>.'),
        p('<span class="note">Ratings, prices and availability change. We checked the Google Play and App Store listings in December 2026. If something here is out of date, email <a href="mailto:pride.helphub@gmail.com">pride.helphub@gmail.com</a> and we will correct it.</span>'),
      ].join('\n')],
      ['Made in India: meet people near you', [
        p('Pride shows you members nearby first, so the people you see are in your city. You choose who you want to see and how far away they can be.'),
        ul([
          'Swipe through profiles. Like someone, and if they like you back, it is a match and your chat opens.',
          'Explore lists members around you, with people who are online now at the top.',
          'See who liked you and who visited your profile with a paid plan.',
        ]),
      ].join('\n')],
      ['Profiles in the words the community uses', [
        p('Describe yourself with the terms people actually use: gay, bisexual, trans, queer, non-binary, pansexual, top, bottom, versatile and more. Add up to six photos and a short bio.'),
        p('Members can get a verified badge with a quick selfie check, so you know the person matches their photos.'),
      ].join('\n')],
      ['Privacy for people who aren\'t out', [
        p('Not everyone in India can be open about who they are. Pride is built with that in mind.'),
        ul([
          'Your profile shows only the photos and details you choose to add.',
          'Incognito mode lets you browse without appearing to others (paid plans).',
          'Block anyone from their profile or chat, and they can no longer see or message you.',
          'Delete your account and data at any time from Settings.',
        ]),
      ].join('\n')],
      ['Is gay dating legal in India?', [
        p('Yes. In September 2018 the Supreme Court of India decriminalised same-sex relationships between consenting adults in <em>Navtej Singh Johar v. Union of India</em>, reading down Section 377. Same-sex marriage is not legally recognised in India yet.'),
        p('Being legal does not always mean being safe. Read our full guide, <a href="/is-gay-dating-legal-in-india">is gay dating legal in India?</a>, and our <a href="/gay-dating-safety-tips">safety tips for gay dating</a> before meeting someone new.'),
      ].join('\n')],
      ['Free and paid plans, with Indian pricing', [
        p('Creating a profile, swiping, matching and chatting with your matches are free, with no message limits for matches. Free members get 10 likes a day and can start 5 chats with people they haven\'t matched with.'),
        p('Pride Plus and Pride Gold are monthly plans priced in rupees, with more direct messages, more likes and extra features. On Android in India you can also buy a short VIP Pass with a one-time UPI payment. It doesn\'t renew on its own, so there is no auto-debit to cancel. Prices are always shown in the app before you pay.'),
      ].join('\n')],
      ['Scams to know about in India', [
        p('Police in several Indian cities have reported gangs who use dating apps to lure gay and bi men to a meeting, then rob or blackmail them. A few habits stop most of this:'),
        ul([
          'Chat in the app and do a video call before you meet. Fake profiles avoid video.',
          'Meet in a busy public place the first time, never at a flat or an isolated spot the other person chooses.',
          'Tell a friend where you are going and share your live location.',
          'If anyone threatens you or asks for money, don\'t pay. Keep screenshots, report the profile, and report it at <a href="https://cybercrime.gov.in" rel="noopener">cybercrime.gov.in</a> or call 1930. In an emergency call 112.',
        ]),
        p('Pride also blocks phone numbers in Town Square, and free members can share contact details only after matching, which makes it harder for scammers to move you off the app. More advice in our <a href="/gay-dating-safety-tips">safety tips</a>.'),
      ].join('\n')],
      ['For the whole community, not only gay men', [
        p('Pride is for gay, lesbian, bi, trans, queer and non-binary adults across India. See how it works for <a href="/lesbian-dating-app">lesbian and queer women</a>, <a href="/bisexual-dating-app">bi and pan people</a> and <a href="/trans-dating-app">trans and non-binary people</a>, or read about <a href="/private-lgbtq-dating-app">dating privately if you aren\'t out</a>.'),
      ].join('\n')],
    ],
    faq: [
      ['Which is a good gay dating app in India?', 'Pride is a gay dating and chat app made in India for gay, bi, trans and queer adults. It is free on Android and iPhone, shows people near you first, and has photo review, selfie verification and block and report tools.'],
      ['Is Pride free in India?', 'Yes. Making a profile, swiping, matching and chatting with your matches are free. Optional Plus and Gold plans are priced in rupees, and Android users in India can buy a one-time VIP Pass with UPI.'],
      ['Can I use Pride without anyone knowing?', 'Your profile shows only the photos and details you choose to add. Paid plans include incognito mode, and you can block anyone or delete your account at any time.'],
      ['Is there a gay dating app made in India?', 'Yes. Pride is made in India, for gay, lesbian, bi, trans and queer adults. It is free on Android and iPhone and priced in rupees.'],
      ['What happened to the Delta and As You Are apps?', 'When we checked in December 2026, neither Delta nor As You Are (AYA) appeared on Google Play, and the latest AYA version on APKPure was from May 2023. Pride is an active Indian-made alternative on Android and iPhone.'],
      ['Is there a RainbowLuv alternative with free chat?', 'Yes. On Pride, chatting with your matches is free and unlimited on every plan. RainbowLuv focuses on matchmaking and asks for a paid membership to chat.'],
      ['Can I pay for Pride with UPI?', 'Yes. On Android in India you can buy a VIP Pass with a one-time UPI payment that doesn\'t renew on its own. Plus and Gold are monthly plans priced in rupees.'],
      ['How do I avoid dating app scams in India?', 'Do a video call before meeting, meet somewhere public, tell a friend, and never pay anyone who threatens you. Report threats at cybercrime.gov.in or call 1930.'],
      ['Which cities does Pride work in?', 'Pride works anywhere in India, including Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata and Pune. It shows the members closest to you first.'],
      ['Can I use Pride outside India?', 'Yes. Pride is not limited to India. Wherever you are, it shows the members closest to you, and prices are shown in your local currency. The VIP Pass with UPI is the only India-only option.'],
    ],
  },
  {
    slug: 'gay-chat-app',
    breadcrumb: 'Gay chat app',
    updated: '2026-12-11',
    title: 'Gay Chat App: Chat with Gay, Bi & Queer People | Pride',
    description: 'Chat with gay, bi and queer people on Pride. Free chat with your matches, photos and voice messages, and Town Square group chat for the LGBTQ+ community.',
    h1: 'A gay chat app for real conversations',
    intro: 'Pride is a gay chat app for Android and iPhone, for gay, bi, trans and queer adults wherever you live. Chat one to one with your matches, send photos and voice notes, and talk with the whole community in Town Square.',
    related: ['/gay-dating-app', '/gay-dating-conversation-starters', '/lgbtq-dating-app', '/lgbtq-community-app', '/gay-dating-safety-tips', '/blog/dating-app-ghosting'],
    sections: [
      ['How chat works on Pride', [
        ul([
          'Make a profile with photos, a short bio and how you identify.',
          'Swipe or browse Explore. Like someone, and if they like you back, it is a match and your chat opens.',
          'Message people you haven\'t matched with yet, within your plan\'s limit.',
          'Join Town Square, the public chat room, to talk with everyone at once.',
        ]),
      ].join('\n')],
      ['Chat with your matches, free', [
        p('Chatting with matches is free on every plan, with no message limits. Nobody has to pay to keep a conversation going once you have matched.'),
        ul([
          'Send text, photos and voice messages.',
          'See when someone is online and when they are typing.',
          'Get a notification as soon as a new message arrives.',
        ]),
      ].join('\n')],
      ['Message people before you match', [
        p('Saw someone you want to talk to? You can message people you haven\'t matched with. Free members can start 5 of these chats, with up to 5 messages in each. Pride Plus includes 10 new chats a day and Pride Gold 50 a day. If the two of you match, the chat becomes unlimited.'),
      ].join('\n')],
      ['Town Square: group chat for the community', [
        p('Town Square is a public chat room for everyone on Pride. Say hello, share photos, reply to people and get to know members before you match. Free members can post 5 messages a day, with a few extra for a daily streak; Plus and Gold members can post as much as they like.'),
        p('Town Square follows the same <a href="/community-guidelines">community guidelines</a> as the rest of the app. Any message can be reported, and moderators remove messages and mute members who break the rules.'),
      ].join('\n')],
      ['Why you can\'t post phone numbers', [
        p('Phone numbers, emails and links to other chat apps can\'t be posted in Town Square, and free members can share them in private chats only after matching. This keeps spam and scams out, and keeps your number private until you decide someone has earned it.'),
        p('Matched with someone and ready to move to another app? You can share contact details in your match chat. Pride can\'t protect you on other apps, so do a video call first.'),
      ].join('\n')],
      ['What to say first', [
        p('A message about something on their profile gets more replies than "hi". Ask about a photo, an interest or a line in their bio, and keep it light. See our <a href="/gay-dating-conversation-starters">conversation starters for gay dating</a> for examples that work.'),
      ].join('\n')],
      ['Safe to chat', [
        ul([
          'Adults only (18+).',
          'No nudity. Photos are reviewed before other members can see them.',
          'Block someone and they can no longer message you. Report a chat and our moderation team reviews it.',
        ]),
        p('New to meeting people online? Read our <a href="/gay-dating-safety-tips">safety tips</a>.'),
      ].join('\n')],
    ],
    faq: [
      ['Is there a free gay chat app?', 'Yes. Pride lets you chat with your matches for free with no message limits, on Android and iPhone. Free members can also start 5 chats with people they haven\'t matched with.'],
      ['Is Pride a gay chat app for Android or iPhone?', 'Both. Pride is on Google Play for Android and on the App Store for iPhone, with the same chat features on each.'],
      ['Can I chat on Pride without matching?', 'Yes. Free members can start 5 chats with people they haven\'t matched with, up to 5 messages each. Plus includes 10 new chats a day and Gold 50 a day. Chats with matches are always unlimited.'],
      ['Can I send photos and voice messages on Pride?', 'Yes. You can send text, photos and voice messages in one-to-one chats, and photos in Town Square.'],
      ['What is Town Square on Pride?', 'Town Square is a public group chat for the whole Pride community, where you can talk, share photos and meet people before you match.'],
      ['Why can\'t I share my phone number on Pride?', 'Contact details are blocked in Town Square for everyone, and in private chats for free members until you match. It stops spam and scams. Once you match, you can share them in your chat.'],
    ],
  },
  {
    slug: 'gay-dating-safety-tips',
    breadcrumb: 'Safety tips',
    article: true,
    updated: '2026-12-11',
    related: ['/spot-fake-profiles-dating-scams', '/private-lgbtq-dating-app', '/is-gay-dating-legal-in-india', '/gay-dating-conversation-starters', '/guides', '/blog/report-someone-on-a-dating-app'],
    title: 'Gay Dating Safety Tips: Online and When You Meet | Pride',
    description: 'Practical safety tips for gay, bi and queer people using dating apps: spotting fake profiles, avoiding blackmail and extortion scams, and meeting safely.',
    h1: 'Safety tips for gay dating',
    intro: 'Most people you meet on dating apps are who they say they are. These tips help you spot the few who are not, and keep you safe online and in person.',
    sections: [
      ['Before you meet', [
        ul([
          'Chat in the app for a while first. Someone who rushes to move you to WhatsApp or another app straight away may be trying to avoid moderation.',
          'Do a video call. It is the quickest way to check the person matches their photos.',
          'Look for the verified badge. On Pride it means the member passed a selfie check.',
          'Search their name or photos online if something feels off. Fake profiles often reuse photos from elsewhere.',
        ]),
      ].join('\n')],
      ['Protect yourself from blackmail and extortion', [
        p('A common scam targets gay and bi men: someone gets intimate photos or a video call, or sets up a meeting, then threatens to tell family or employers unless they are paid. Some of these groups pose as police.'),
        ul([
          'Don\'t share intimate photos or videos, especially with someone you haven\'t met.',
          'Don\'t share your home address, workplace or family details early on.',
          'If someone threatens you, stop replying, don\'t pay, and keep screenshots of the messages and their profile.',
          'Report the profile in the app so it can be removed and others are protected.',
          'In India, report online extortion at <a href="https://cybercrime.gov.in" rel="noopener">cybercrime.gov.in</a> or call the cyber crime helpline 1930. In an emergency call 112.',
          'In other countries, report it to your local police or national cybercrime reporting service, and call your local emergency number if you are in danger.',
        ]),
      ].join('\n')],
      ['When you meet', [
        ul([
          'Meet in a busy public place, like a café, for the first time. Don\'t go to someone\'s home or invite them to yours on a first date.',
          'Tell a friend who you are meeting, where and when, and share your live location.',
          'Get there and back on your own, so you can leave whenever you want.',
          'Keep an eye on your drink and stay in control.',
          'Leave if anything feels wrong. You don\'t owe anyone an explanation.',
        ]),
      ].join('\n')],
      ['Red flags', [
        ul([
          'Asks for money, gift cards or crypto, for any reason.',
          'Won\'t video call, or the call keeps "breaking" so you never see their face.',
          'Pushes for intimate photos early or wants to meet somewhere isolated.',
          'Their story changes, or their photos look like a model\'s.',
        ]),
        p('For more warning signs and the scams reported most often in India, read <a href="/spot-fake-profiles-dating-scams">how to spot fake profiles and dating app scams</a>.'),
      ].join('\n')],
      ['How Pride helps keep you safe', [
        ul([
          'Adults only, with a date-of-birth check when you sign up.',
          'Photos are reviewed before other members can see them, and nudity is not allowed.',
          'Selfie verification for a verified badge.',
          'Block and report from any profile or chat. Our moderation team reviews every report.',
        ]),
        p('Read our <a href="/community-guidelines">community guidelines</a> and <a href="/child-safety">child safety standards</a>. To report something urgent, write to <a href="mailto:pride.helphub@gmail.com">pride.helphub@gmail.com</a>.'),
      ].join('\n')],
    ],
    faq: [
      ['How do I know if a gay dating profile is fake?', 'Ask for a video call, look for a verified badge, and be careful if the person refuses to show their face, asks for money, or pushes you to another app straight away.'],
      ['What should I do if someone is blackmailing me after a dating app chat?', 'Stop replying and don\'t pay. Keep screenshots, report the profile in the app, and in India report it at cybercrime.gov.in or call 1930. In an emergency call 112.'],
    ],
  },
  {
    slug: 'gay-dating-app',
    breadcrumb: 'Gay dating app',
    updated: '2026-12-26',
    article: true,
    title: 'Gay Dating App for Relationships, Not Just Hookups | Pride',
    description: 'Pride is a gay dating app for gay and bi men: swipe and match, chat free with matches, verified profiles and moderated photos. Free on Android and iPhone.',
    h1: 'A gay dating app for dates, relationships and friends',
    intro: 'Pride is a gay dating app for gay, bi and queer men who want dates and relationships, not only hookups. Swipe and match with men near you, chat free with your matches and look for the verified badge. Here is how it works, what is free, and how to choose the right gay dating app for you.',
    related: ['/grindr-alternative', '/gay-chat-app', '/gay-dating-conversation-starters', '/gay-dating-safety-tips', '/private-lgbtq-dating-app', '/lgbtq-dating-app', '/blog/gay-dating-profile-bio-examples'],
    sections: [
      ['What people want from a gay dating app', [
        p('Most gay men have used more than one app. The biggest ones are built around a grid of the nearest profiles, which works well for meeting someone tonight. Many people also want something else: a date, a relationship, or friends in a new city. A good gay dating app should make it easy to:'),
        ul([
          'See who is near you, and how far away they are.',
          'Say what you are looking for, and find men who want the same.',
          'Know the person matches their photos before you meet.',
          'Chat without hitting a paywall after a few messages.',
        ]),
      ].join('\n')],
      ['How Pride works', [
        shots([
          ['explore', 'Pride app Explore screen showing nearby profiles with people online now at the top', 'Explore: people online now first'],
          ['profile', 'Pride app profile screen with photos, bio, interests and identity', 'A profile: photos, bio and identity'],
          ['chat', 'Pride app chat screen with a match, including a photo message', 'Free chat with your matches'],
        ]),
        ol([
          'Sign up with your date of birth (adults only) and add up to six photos. A moderator reviews each photo before anyone sees it.',
          'Take the quick selfie check to get a verified badge.',
          'Swipe on men near you. When you both like each other, it is a match.',
          'Your chat opens straight away, free with no message limit.',
        ]),
        p('Along the way:'),
        ul([
          'Make a profile with up to six photos, a bio and how you identify: gay, bi, queer, top, bottom, versatile, side and more.',
          'Swipe on men near you. If you both like each other, it is a match and your chat opens.',
          'Use Explore to browse members around you, with people online now at the top.',
          'Filter by identity, age, distance and verified profiles.',
          'Chat with your matches for free, with no message limit, including photos and voice notes.',
        ]),
        p('Pride is for the whole LGBTQ+ community, so you will also find bi, trans and non-binary members. You choose who you see with the identity filter.'),
      ].join('\n')],
      ['Dates and relationships, not only hookups', [
        p('Pride is built for dating, relationships and friendship. Matching first means both of you are interested before the chat starts, and free unlimited chat with matches means you can take your time. Write what you want in your bio ("looking for something serious", "new in town, up for a drink") and read profiles before you like someone.'),
        p('For first-message ideas, see our <a href="/gay-dating-conversation-starters">gay dating conversation starters</a>, or what to send when <a href="/blog/what-to-message-a-guy-with-no-bio">his profile has no bio</a>. Once you are talking, these help: <a href="/blog/when-to-meet-a-guy-from-a-dating-app">when to meet a guy from a dating app</a> and the <a href="/blog/signs-a-gay-guy-wants-a-relationship">signs he wants a relationship</a>.'),
      ].join('\n')],
      ['Real profiles and safety', [
        ul([
          'Adults only (18+), with a date-of-birth check at sign-up.',
          'Every photo is reviewed by a moderator before others can see it. No nudity.',
          'A quick selfie check gives members a verified badge, and you can choose to see only verified profiles.',
          'Phone numbers and other contact details are blocked in free chats before a match, which cuts down on spam and scams.',
          'Block or report anyone from their profile or chat.',
        ]),
        p('Before you meet, read our <a href="/gay-dating-safety-tips">gay dating safety tips</a> and how to <a href="/spot-fake-profiles-dating-scams">spot fake profiles and scams</a>.'),
      ].join('\n')],
      ['Privacy', [
        p('Not everyone is out everywhere. Pride never shows your phone number or email to other members, and incognito mode on paid plans hides your profile from everyone except the people you have liked. More in <a href="/private-lgbtq-dating-app">private dating on Pride</a>.'),
      ].join('\n')],
      ['What is free', [
        table(['', 'Free', 'Plus', 'Gold'], [
          ['Likes', '10 a day', '50 a day', 'Unlimited'],
          ['Chat with matches', 'Unlimited', 'Unlimited', 'Unlimited'],
          ['New chats before a match', '5 in total, up to 5 messages each', '10 a day', '50 a day'],
          ['See who liked you', 'No', 'Yes', 'Yes'],
          ['Incognito mode', 'No', 'Yes', 'Yes'],
          ['Travel mode', 'No', 'No', 'Yes'],
        ]),
        p('Prices are shown in your local currency in the app before you pay, and you can cancel anytime in your Google Play or Apple account. In India, Android users can also buy a one-time VIP Pass with UPI that does not renew on its own.'),
      ].join('\n')],
      ['Which kind of gay dating app suits you', [
        p('Gay dating apps work in a few different ways. This is a fair summary of the main types, checked in December 2026:'),
        table(['If you want', 'Apps built for it', 'Trade-off'], [
          ['The most men nearby, right now', 'Grid apps such as Grindr, which shows the closest profiles first', 'The free version has ads and a limited grid; hookups are common'],
          ['A queer social feed as well as dating', 'Hornet, and HeeSay (formerly Blued), which add posts, feeds or live streams', 'Dating is one part of a busier social app'],
          ['Lots of search filters', 'ROMEO, popular in Europe and India, with detailed search on its paid PLUS plan', 'Free search results are limited'],
          ['Matches before chat, aimed at dates and relationships', 'Swipe-and-match apps such as Pride or Taimi', 'Fewer members than Grindr in most cities'],
          ['Photos checked before anyone sees them', 'Pride: every photo is reviewed by a moderator, plus an optional selfie verified badge', 'A short wait before new photos appear'],
        ]),
        p('For an app-by-app table, see our <a href="/grindr-alternative">Grindr alternatives compared</a>.'),
      ].join('\n')],
      ['How to choose a gay dating app', [
        p('There is no single best app for everyone. Grindr has the most members in most cities. Others focus on relationships, on a particular community, or on a particular country. Ask yourself:'),
        ul([
          'Are there active members near me? Try an app for a week before you judge it.',
          'Does it suit what I want: hookups, dates, a relationship or friends?',
          'Can I chat for free, or does it lock messages quickly?',
          'Does it check photos and verify profiles?',
        ]),
        p('Many people use two apps at once. Our blog compares the options in <a href="/blog/best-gay-dating-apps">best gay dating apps</a>, and our <a href="/grindr-alternative">Grindr alternative</a> page compares Pride app by app.'),
        p('<span class="note">Grindr, Hornet, HeeSay, Blued, ROMEO and Taimi are trademarks of their owners. Pride is not affiliated with any of them.</span>'),
      ].join('\n')],
    ],
    faq: [
      ['What is the best gay dating app?', 'It depends on what you want and where you live. Grindr has the most members in many cities. If you want swipe-and-match dating, free unlimited chat with matches and verified profiles, Pride is free to try on Android and iPhone.'],
      ['Is there a gay dating app for relationships?', 'Yes. Pride is built for dates, relationships and friendship: you match first, then chat for free with no message limit, and you can say what you are looking for in your bio.'],
      ['Is Pride free?', 'Yes. Making a profile, swiping, matching and chatting with your matches are free. Free members get 10 likes a day. Plus and Gold are optional paid plans.'],
      ['Is Pride only for gay men?', 'No. Pride is for gay, bi, lesbian, trans, queer and non-binary adults. Use the identity filter to see the people you want to meet.'],
      ['How do I know a profile is real?', 'Look for the verified badge, which needs a selfie check. Every photo on Pride is also reviewed by a moderator. Do a video call before you meet.'],
    ],
  },
  {
    slug: 'lgbtq-dating-app',
    breadcrumb: 'LGBTQ+ dating app',
    updated: '2026-12-11',
    title: 'LGBTQ+ Dating App for Gay, Bi, Trans & Queer People | Pride',
    description: 'Pride is an LGBTQ+ dating app for gay, lesbian, bi, trans, queer and non-binary adults. Match, chat free with matches and join Town Square.',
    h1: 'An LGBTQ+ dating app for the whole community',
    intro: 'Pride is a dating and chat app for gay, lesbian, bisexual, trans, queer and non-binary adults. Swipe, match, chat and meet the community in Town Square, on Android and iPhone.',
    related: ['/gay-dating-app', '/gay-chat-app', '/lesbian-dating-app', '/trans-dating-app', '/bisexual-dating-app', '/lgbtq-community-app', '/lgbtq-travel-dating-app', '/gay-dating-conversation-starters', '/gay-dating-safety-tips', '/guides', '/blog/is-pride-app-legit'],
    sections: [
      ['How Pride works', [
        ul([
          'Make a profile with up to six photos, a short bio, your interests and how you identify.',
          'Swipe through people near you. If you both like each other, it is a match and your chat opens.',
          'Use Explore to browse members around you, with people who are online now at the top.',
          'Chat with your matches for free, with no message limit.',
        ]),
      ].join('\n')],
      ['Say who you are, and find who you’re looking for', [
        p('Choose the identity that fits you: gay, lesbian, bisexual, trans, queer, non-binary, pansexual, top, bottom, versatile, side and more. In Explore you can filter by identity, age, distance and verified profiles, so you see the people you want to meet.'),
      ].join('\n')],
      ['Dating, a relationship or friends', [
        p('People join Pride for different reasons: a date, a serious relationship, or new friends. Say what you’re looking for in your bio, read other people’s before you like them, and use the chat to get to know someone before you meet.'),
        p('The age filter in Explore lets you set the age range you want to see, whether you’re looking for someone your own age, older or younger.'),
      ].join('\n')],
      ['Wherever you live, or where you’re going', [
        p('Pride shows the members closest to you first, in your city and country, and you can set how far away people can be.'),
        p('Planning a trip? Travel mode on Pride Gold lets you search for another city and see the people there as if you were already in town. Chat before you arrive, find out where the community meets, and switch back to your own location whenever you want. More in our guide to <a href="/lgbtq-travel-dating-app">LGBTQ+ dating when you travel</a>.'),
      ].join('\n')],
      ['Built for safety', [
        ul([
          'Adults only (18+), with a date-of-birth check at sign-up.',
          'Every photo is checked by a moderator before other members can see it. No nudity.',
          'Get a verified badge with a quick selfie check, and look for it on others.',
          'Block or report anyone from their profile or chat. Our moderation team reviews reports.',
        ]),
        p('Read our <a href="/gay-dating-safety-tips">dating safety tips</a> before you meet someone new.'),
      ].join('\n')],
      ['What’s free on Pride', [
        p('You can use Pride without paying. On the free plan you get:'),
        ul([
          'A profile with up to six photos, a bio and your identity.',
          '10 likes a day, and unlimited matches.',
          'Unlimited chat with your matches, including photos and voice messages.',
          '5 chats with people you haven’t matched with, up to 5 messages each.',
          '5 Town Square messages a day, with extra for a daily streak.',
          'Filters for identity, age, distance and verified profiles.',
        ]),
        p('Pride Plus adds 50 likes a day, 10 new chats a day with people you haven’t matched with, unlimited Town Square, and shows you who liked you and who visited your profile. Pride Gold adds unlimited likes, 50 new chats a day and travel mode. Prices are shown in your local currency in the app before you pay, and you can cancel anytime in your Google Play or Apple account.'),
      ].join('\n')],
    ],
    faq: [
      ['Is Pride only for gay men?', 'No. Pride is for gay, lesbian, bisexual, trans, queer, non-binary and questioning adults. You choose how you identify, and you can filter who you see by identity.'],
      ['Is Pride free?', 'Yes. Creating a profile, matching and chatting with your matches are free, with 10 likes a day and 5 chats with people you haven’t matched with. Optional Plus and Gold subscriptions add more likes, more messages and other features.'],
      ['Is there a gay dating app with travel mode?', 'Yes. Travel mode on Pride Gold lets you search for another city and see the members there before you arrive, then switch back to your own location.'],
      ['Is Pride good for serious relationships?', 'Pride is for dating, relationships and friendships. Write what you’re looking for in your bio, read profiles before you like someone, and chat with your matches for free, with no message limit, to get to know them first.'],
      ['Can I filter by age on Pride?', 'Yes. In Explore you can set a minimum and maximum age, along with identity, distance and verified profiles.'],
      ['Is Pride available in my country?', 'Pride is on Google Play for Android and on the App Store for iPhone. If you can see "Pride - Gay Dating & Chat" in your store, you can download it.'],
    ],
  },
  {
    slug: 'lesbian-dating-app',
    breadcrumb: 'Lesbian dating',
    updated: '2026-12-08',
    title: 'Lesbian Dating App: Meet Lesbian, Bi & Queer Women | Pride',
    description: 'Meet lesbian, bi and queer women on Pride. Filter by identity, match and chat free, with photo review and selfie verification. Android and iPhone.',
    h1: 'Lesbian dating on Pride',
    intro: 'Pride is an LGBTQ+ dating and chat app where lesbian, bi and queer women can meet, match and talk. Filter by identity so you see the people you’re looking for.',
    related: ['/lgbtq-dating-app', '/trans-dating-app', '/lgbtq-community-app', '/gay-dating-safety-tips', '/blog/gay-dating-profile-bio-examples'],
    sections: [
      ['Find women who are looking for women', [
        p('Pride is open to the whole LGBTQ+ community, not only women. To see the people you want to meet, set your identity on your profile and use the identity filter in Explore.'),
        ul([
          'Set your identity to lesbian, bisexual, queer, pansexual or another term that fits.',
          'In Explore, filter by identity, age range and distance, or show verified profiles only.',
          'Like someone and if they like you back, it is a match and your chat opens.',
        ]),
      ].join('\n')],
      ['Real profiles, checked photos', [
        p('Fake profiles are a common worry for queer women on dating apps. On Pride, every photo is checked by a moderator before it is shown, and members can get a verified badge with a selfie check. If someone isn’t who they say they are, report them from their profile or chat.'),
      ].join('\n')],
      ['Talk before you match', [
        p('Chat with your matches for free, with photos and voice messages. You can also message people you haven’t matched with (a few on the free plan, more with Plus or Gold), or say hello in Town Square, the public chat for the whole community.'),
      ].join('\n')],
    ],
    faq: [
      ['Is Pride a women-only app?', 'No. Pride is for the whole LGBTQ+ community. Lesbian, bi and queer women can set their identity and use the identity filter in Explore to find each other.'],
      ['Can I hide from men on Pride?', 'You choose who you see with the filters in Explore. Anyone who bothers you can be blocked, and they can no longer see your profile or message you.'],
      ['Is Pride free for women?', 'Pride is free for everyone: profiles, swiping, matching and chatting with matches. Optional subscriptions add more likes, more messages and see who liked you.'],
      ['Can I use Pride without paying?', 'Yes. You never need to pay to make a profile, swipe, match or chat with your matches, and there is no message limit with matches. A subscription is only needed for extras such as seeing who liked you.'],
      ['Can I meet older or younger women on Pride?', 'Yes. Set the age range you want in the Explore filters. Everyone on Pride is 18 or older.'],
    ],
  },
  {
    slug: 'trans-dating-app',
    breadcrumb: 'Trans and non-binary dating',
    article: true,
    updated: '2026-12-10',
    title: 'Trans and Non-Binary Dating App: Meet and Chat | Pride',
    description: 'Date as a trans or non-binary person on Pride: set your identity, put pronouns in your bio, filter who you see, and block or report. 18+.',
    h1: 'Trans and non-binary dating on Pride',
    intro: 'Pride is a dating and chat app for the whole LGBTQ+ community, including trans and non-binary adults. This page explains how identity works in the app, how to find each other, and how to stay in control of what you share.',
    related: ['/lgbtq-dating-app', '/lesbian-dating-app', '/lgbtq-community-app', '/gay-dating-safety-tips', '/blog/coming-out-to-parents-india'],
    sections: [
      ['How identity works on Pride', [
        p('When you make your profile, you choose one identity from the list: trans, non-binary, gay, lesbian, bisexual, queer, pansexual, top, bottom, versatile, side or other. It appears on your profile, and other members can filter by it in Explore.'),
        ul([
          'You can change your identity at any time in Edit profile. Nothing is fixed at sign-up.',
          'Pride has no separate pronouns field yet. Most members add pronouns at the start of their bio, for example “she/her” or “they/them”.',
          'If no option fits, choose “other” and say it in your own words in your bio.',
        ]),
      ].join('\n')],
      ['Finding each other', [
        p('In Explore, open the filters and choose trans or non-binary to see members who use that identity. You can add an age range and a distance, or show verified profiles only.'),
        p('If you are not trans yourself and want to meet trans or non-binary people, the same filter works for you. Read their bio first, use the name and pronouns they give, and treat them as you would anyone else you like. Questions about bodies, surgery or medical history are not an opening line.'),
      ].join('\n')],
      ['You decide what to share, and when', [
        p('Some trans people put it on their profile from the start, so everyone who matches already knows. Others prefer to tell someone once they have chatted for a while. Both are your choice.'),
        ul([
          'Your profile shows only the photos and details you add. Your date of birth is used for the age check, and only your age is shown.',
          'Incognito mode on Plus and Gold lets you browse without appearing to others.',
          'Delete your account and data at any time from Settings.',
        ]),
        p('In places where being trans is risky, think about which photos you use and how much your bio says about where you live or work.'),
      ].join('\n')],
      ['When someone crosses a line', [
        p('Our <a href="/community-guidelines">community guidelines</a> do not allow harassment, or discrimination based on gender identity or sexual orientation. Deliberately misgendering someone, or sending messages that treat them as a fetish, is harassment: report it.'),
        ul([
          '<strong>Block</strong> someone and they can no longer see your profile or message you.',
          '<strong>Report</strong> a profile, a chat or a Town Square message. Our moderation team reviews every report and can remove accounts.',
        ]),
      ].join('\n')],
      ['Safety before and when you meet', [
        ul([
          'Chat in the app first, and do a video call before meeting. It confirms the person matches their photos.',
          'Look for the verified badge, which means a member passed a selfie check.',
          'Meet somewhere public for the first time and tell a friend where you are going.',
          'Be careful with anyone who asks for intimate photos early, or for money.',
        ]),
        p('More advice in our <a href="/gay-dating-safety-tips">dating safety tips</a>.'),
      ].join('\n')],
      ['Community, not only dating', [
        p('Swipe, match and chat with your matches for free, with no message limit, and send photos and voice notes. Town Square, the public chat room, is a place to talk with the wider LGBTQ+ community, make friends and get to know people before you match. Read more about <a href="/lgbtq-community-app">making friends on Pride</a>.'),
      ].join('\n')],
    ],
    faq: [
      ['Can trans and non-binary people use Pride?', 'Yes. Pride is for all LGBTQ+ adults. You can choose trans, non-binary or another identity on your profile, and others can filter by identity in Explore.'],
      ['Can I add my pronouns on Pride?', 'There is no separate pronouns field yet. Add them at the start of your bio, for example “she/her” or “they/them”, so people see them on your profile.'],
      ['Can I change my identity after I sign up?', 'Yes. Open Edit profile and choose a different identity at any time.'],
      ['How do I find trans people on Pride?', 'In Explore, open the filters and choose trans or non-binary as the identity. You can also set an age range, a distance, or show verified profiles only.'],
      ['Do I have to tell matches that I am trans?', 'That is your choice. Some people say it on their profile, others tell a match after chatting for a while. Pride never shares anything you have not added to your profile.'],
      ['What happens if someone is transphobic to me?', 'Block them, and report them from their profile or the chat. Hate and harassment break our community guidelines, and reports are reviewed by our moderation team.'],
    ],
  },
  {
    slug: 'lgbtq-community-app',
    breadcrumb: 'LGBTQ+ community',
    updated: '2026-12-08',
    title: 'LGBTQ+ Community App: Make Gay & Queer Friends | Pride',
    description: 'Make gay, lesbian, trans and queer friends on Pride. Talk in Town Square, the public chat room, share photos and chat. Free on Android and iPhone.',
    h1: 'Make LGBTQ+ friends, not only dates',
    intro: 'Not everyone on Pride is looking for a date. Town Square is a public chat room for the whole community, where you can talk, share photos and make friends.',
    related: ['/gay-chat-app', '/lgbtq-dating-app', '/trans-dating-app', '/lesbian-dating-app', '/blog/pride-marches-india'],
    sections: [
      ['Town Square: one chat room for everyone', [
        ul([
          'Post a message or a photo, and reply to anyone in the room.',
          'Get to know people before you match with them.',
          'Free members can post a few messages a day; Plus, Gold and VIP members post as much as they like.',
        ]),
        p('Town Square follows our <a href="/community-guidelines">community guidelines</a>. Any message can be reported, and anyone can be blocked.'),
      ].join('\n')],
      ['Make gay and queer friends nearby', [
        p('Explore shows members near you, with people who are online now at the top. Say you’re looking for friends in your bio, start a chat and see where it goes.'),
        p('New in town, or the only out person you know where you live? Town Square and one-to-one chat let you talk with LGBTQ+ people near you and in other countries.'),
      ].join('\n')],
      ['A safer space', [
        ul([
          'Adults only (18+).',
          'Every photo is checked by a moderator before it is shown. No nudity.',
          'Selfie verification for a verified badge.',
          'Block and report from any profile, chat or Town Square message.',
        ]),
      ].join('\n')],
    ],
    faq: [
      ['Can I use Pride just to make friends?', 'Yes. Many people use Town Square, the public chat room, and one-to-one chat to talk and make friends, not only to date.'],
      ['Is there an app to make gay friends?', 'Pride is a dating and community app where gay, lesbian, bi, trans and queer adults also make friends. Talk in Town Square, the public chat room, or start a one-to-one chat with people near you.'],
      ['What is Town Square?', 'Town Square is a public group chat for the whole Pride community, where you can post messages and photos and reply to others.'],
    ],
  },
  {
    slug: 'gay-dating-conversation-starters',
    breadcrumb: 'Conversation starters',
    article: true,
    updated: '2026-12-16',
    title: 'How to Start a Conversation on a Gay Dating App | Pride',
    description: 'How to start a conversation on a gay dating app: openers that get replies, what to avoid, and how to keep the chat going until you meet.',
    h1: 'How to start a conversation on a gay dating app',
    intro: 'You matched. Now what? The first message decides whether a match turns into a conversation. Here is what works, what to skip, and how to move from chat to a first date.',
    related: ['/gay-chat-app', '/lgbtq-dating-app', '/gay-dating-safety-tips', '/lgbtq-community-app', '/blog/gay-dating-profile-bio-examples'],
    sections: [
      ['Message soon after you match', [
        p('A match is most interesting in the first day. Waiting days to look relaxed usually means the other person has moved on. You don\'t have to send something perfect; you have to send something. On Pride, chat with your matches is free with no message limit, so there is no reason to hold back.'),
      ].join('\n')],
      ['Start with their profile, not "hi"', [
        p('"Hi" or "hey" gives the other person nothing to reply to. A message about something on their profile shows you actually looked, and it is easy to answer.'),
        ul([
          '<strong>A photo:</strong> “Is that the beach in Goa? I’ve been trying to decide where to go next.”',
          '<strong>An interest:</strong> “You like hiking too. What’s the best trail you’ve done?”',
          '<strong>A line in their bio:</strong> “You said you make the best biryani. Bold claim. What’s the secret?”',
          '<strong>Something you share:</strong> “We both picked music and travel. Last concert you went to?”',
        ]),
      ].join('\n')],
      ['Ask questions that open up', [
        p('Questions with a yes or no answer end conversations. Open questions keep them going.'),
        ul([
          'Instead of “Do you like movies?”, try “What’s a movie you could watch again and again?”',
          'Instead of “Are you from here?”, try “What do you like most about living in your city?”',
          'Instead of “How was your day?”, try “What was the best part of your week?”',
        ]),
        p('Answer your own question too. A conversation is two people sharing, not an interview.'),
      ].join('\n')],
      ['Light openers when there isn’t much on their profile', [
        ul([
          '“Quick one: mountains or beach?”',
          '“What’s the last thing that made you laugh?”',
          '“Two truths and a lie. You go first.”',
          '“What are you looking for on here: dates, something serious, or new friends?”',
        ]),
      ].join('\n')],
      ['What to avoid in the first message', [
        ul([
          'Sexual comments or explicit photos. On Pride, nudity isn’t allowed and gets accounts removed.',
          'Comments about someone’s body, or questions about their role or medical history.',
          'Asking for their number or another app straight away. Free members can’t share contact details in chat until they match, and it makes people wary.',
          'Copy-paste messages sent to everyone. People can tell.',
          'A long life story. Two or three lines is plenty.',
        ]),
      ].join('\n')],
      ['If they don’t reply', [
        p('One follow-up after a day or two is fine: “No pressure, just wanted to say hi again.” After that, let it go. People get busy, delete apps or lose interest, and it says nothing about you. See <a href="/blog/dating-app-ghosting">being ghosted on a dating app</a>.'),
      ].join('\n')],
      ['Keep it going', [
        ul([
          'Reply when you can. A day of silence often ends a chat.',
          'Send a voice message once you’ve talked a bit. It feels more personal than text and helps you both relax.',
          'Remember what they told you and ask about it later.',
          'If they give short answers to a few messages, they may not be interested. Move on without taking it personally.',
        ]),
      ].join('\n')],
      ['From chat to a first date', [
        p('When the conversation flows, suggest something simple: “I’ve enjoyed talking. Want to get a coffee this week?” Before you meet, do a quick video call to check they match their photos, and meet somewhere public. Our <a href="/gay-dating-safety-tips">gay dating safety tips</a> cover the rest.'),
      ].join('\n')],
      ['Not sure what to say? Start in Town Square', [
        p('Town Square is Pride’s public chat room. Talking in a group first is an easy way to break the ice, and you can reply to someone’s message before you match. Read more about <a href="/gay-chat-app">chat on Pride</a>.'),
      ].join('\n')],
    ],
    faq: [
      ['What should I text after matching?', 'Message within a day, and mention something from their profile with an open question, such as a photo spot or a line in their bio. Keep it to two or three lines and avoid comments about their body.'],
      ['What is a good first message on a gay dating app?', 'Mention something specific from their profile, such as a photo, an interest or a line in their bio, and ask an open question about it. It gets more replies than “hi”.'],
      ['How long should I chat before meeting?', 'There is no fixed rule. Many people chat for a few days, do a video call to check the person matches their photos, then meet somewhere public.'],
      ['Should I ask for their number straight away?', 'No. Get to know them in the app first. On Pride, free members can share contact details only after matching, and it is safer to move to another app once you trust the person.'],
      ['What if they don’t reply?', 'People are busy or not interested, and both are fine. Don’t send repeated messages. Move on and start another conversation.'],
    ],
  },
  {
    slug: 'bisexual-dating-app',
    breadcrumb: 'Bisexual dating',
    updated: '2026-12-11',
    title: 'Bisexual Dating App: Meet Bi & Pansexual People | Pride',
    description: 'Date as a bi or pan person on Pride. Set your identity, filter who you see, match and chat free with matches, and meet the community. 18+.',
    h1: 'Bisexual and pansexual dating on Pride',
    intro: 'Pride is a dating and chat app for the whole LGBTQ+ community, including bisexual and pansexual adults. Say who you are, choose who you want to see, and chat with your matches for free, on Android and iPhone.',
    related: ['/lgbtq-dating-app', '/lesbian-dating-app', '/trans-dating-app', '/gay-chat-app', '/blog/coming-out-to-parents-india'],
    sections: [
      ['Say you\'re bi or pan, on your terms', [
        p('When you make your profile, choose bisexual or pansexual from the identity list. It appears on your profile, and you can change it at any time in Edit profile.'),
        ul([
          'Use your bio to say what you\'re looking for: dates, something serious or friends.',
          'Add up to six photos and the interests you want to talk about.',
          'If neither term fits, choose queer or other and say it in your own words.',
        ]),
      ].join('\n')],
      ['See the people you want to meet', [
        p('Pride is open to everyone in the LGBTQ+ community, so you aren\'t limited to one group. In Explore, filter by identity, age range and distance, or show verified profiles only. Change the filters whenever you like.'),
        p('Like someone, and if they like you back, it is a match and your chat opens.'),
      ].join('\n')],
      ['No need to prove anything', [
        p('Bi and pan people often hear that they are "confused" or "just a phase". On Pride, your identity is yours. Our <a href="/community-guidelines">community guidelines</a> don\'t allow harassment or discrimination based on sexual orientation, and that includes bi and pan people.'),
        ul([
          '<strong>Block</strong> someone and they can no longer see your profile or message you.',
          '<strong>Report</strong> a profile, a chat or a Town Square message. Our moderation team reviews every report.',
        ]),
      ].join('\n')],
      ['Chat and community', [
        p('Chat with your matches for free, with no message limit, and send photos and voice messages. Town Square, the public chat room, lets you talk with the wider community and get to know people before you match. Read more about <a href="/gay-chat-app">chat on Pride</a>.'),
      ].join('\n')],
      ['Safe and free to start', [
        ul([
          'Adults only (18+), with a date-of-birth check at sign-up.',
          'Every photo is checked by a moderator before others can see it. No nudity.',
          'Get a verified badge with a quick selfie check.',
          'Free to make a profile, match and chat with matches. Plus and Gold add more likes and messages.',
        ]),
      ].join('\n')],
    ],
    faq: [
      ['Is there a dating app for bisexual people?', 'Yes. Pride is a dating and chat app for LGBTQ+ adults, including bisexual and pansexual people. Set your identity on your profile and use the Explore filters to see who you want to meet.'],
      ['Can I meet men and women on Pride?', 'Yes. Pride is for the whole LGBTQ+ community. Use the identity, age and distance filters in Explore to choose who you see, and change them anytime.'],
      ['Can I choose pansexual on Pride?', 'Yes. Pansexual is one of the identity options, along with bisexual, queer and other. You can change it at any time in Edit profile.'],
      ['Is Pride free for bisexual people?', 'Yes. Making a profile, matching and chatting with your matches are free for everyone. Optional Plus and Gold plans add more likes, more messages and see who liked you.'],
    ],
  },
  {
    slug: 'private-lgbtq-dating-app',
    breadcrumb: 'Private dating',
    article: true,
    updated: '2026-12-16',
    title: 'Private LGBTQ+ Dating If You\'re Not Out | Pride',
    description: 'How to date privately on Pride if you aren\'t out: what others can see, incognito mode, keeping your number private, and deleting your account.',
    h1: 'Private LGBTQ+ dating, if you aren\'t out',
    intro: 'Not everyone can be open about who they are, at home, at work or where they live. This page explains what other members can see on Pride, the privacy controls you have, and habits that keep your dating life private.',
    related: ['/gay-dating-safety-tips', '/gay-dating-app-india', '/lgbtq-dating-app', '/trans-dating-app', '/blog/coming-out-to-parents-india'],
    sections: [
      ['What other members can see', [
        ul([
          'The photos you add, after a moderator approves them. Nothing from your phone is shared unless you upload it.',
          'Your first name, your age (not your date of birth), your identity, your bio and your interests.',
          'Your city and roughly how far away you are, so people nearby can find you.',
        ]),
        p('You choose what goes in your bio. You don\'t have to mention your job, your neighbourhood or anything that identifies you.'),
      ].join('\n')],
      ['Incognito mode', [
        p('On Pride Plus and Gold you can turn on incognito mode in Settings. While it is on, you don\'t appear in other members\' swipe deck or Explore, except to people you have liked. You can still browse, like and chat as normal.'),
      ].join('\n')],
      ['Your phone number stays private', [
        p('Phone numbers, emails and links to other chat apps can\'t be posted in Town Square, and free members can share contact details in private chats only after matching. Nobody can get your number from Pride unless you choose to give it to someone.'),
        p('Before you move to WhatsApp or another app, remember that it shows your number and often your profile photo. Wait until you trust the person, and do a video call first.'),
      ].join('\n')],
      ['Stop anyone from seeing you', [
        ul([
          '<strong>Block</strong> someone from their profile or your chat. They can no longer see your profile or message you.',
          '<strong>Report</strong> anyone who threatens to out you or asks for money. Our moderation team reviews every report.',
          '<strong>Delete your account</strong> in Settings at any time, or at <a href="/delete-account">mypride.app/delete-account</a>. Your profile and photos are removed.',
        ]),
      ].join('\n')],
      ['Habits that help', [
        ul([
          'Use photos that aren\'t on your other social media, so a reverse image search doesn\'t lead to your other accounts.',
          'Check the background of every photo: no house number, street sign, number plate, office badge or view from your window.',
          'Use a separate email address for dating apps, and don\'t link your social media accounts.',
          'In a small town or an area with few users, even an approximate distance can point to your building. Incognito mode helps if you are worried.',
          'Turn off message previews on your lock screen in your phone\'s notification settings.',
          'Use your phone\'s app lock or a separate profile if others use your phone.',
          'Don\'t share intimate photos, your address or your workplace with someone you haven\'t met.',
          'If someone threatens to out you unless you pay, don\'t pay. Keep screenshots and report them in the app and to the police or your national cybercrime service. In India that is <a href="https://cybercrime.gov.in" rel="noopener">cybercrime.gov.in</a> or 1930.',
        ]),
        p('More advice in our <a href="/gay-dating-safety-tips">gay dating safety tips</a>.'),
      ].join('\n')],
      ['A quick privacy checklist', [
        p('Run through this before you start chatting, and again whenever you change your profile or your phone:'),
        ul([
          'My photos don\'t show my home, workplace or number plate.',
          'My name and bio don\'t identify me.',
          'Lock-screen message previews are off.',
          'I use a separate email for dating.',
          'I know how to block and report.',
          'I haven\'t shared my social handles, address or workplace with anyone I haven\'t met.',
        ]),
      ].join('\n')],
    ],
    faq: [
      ['How do I keep my dating app private?', 'Use photos that aren\'t on your other social media and show nothing that identifies where you live or work, keep your bio vague, use a separate email, turn off lock-screen previews, and use incognito mode if you need it.'],
      ['Can I use Pride without anyone knowing?', 'Other members see only the photos and details you add. With Plus or Gold, incognito mode hides you from swipe and Explore except to people you have liked. You can block anyone and delete your account anytime.'],
      ['What does incognito mode do on Pride?', 'While incognito mode is on, you don\'t appear in other members\' swipe deck or Explore, except to people you have liked. It is included with Pride Plus and Gold.'],
      ['Can people find my phone number on Pride?', 'No. Your number is never shown on your profile, contact details are blocked in Town Square, and free members can share them only after matching.'],
      ['What should I do if someone threatens to out me?', 'Stop replying and don\'t pay. Keep screenshots, block and report them in the app, and report it to the police or your national cybercrime service. In India, use cybercrime.gov.in or call 1930.'],
    ],
  },
  {
    slug: 'grindr-alternative',
    breadcrumb: 'Grindr alternative',
    updated: '2026-12-26',
    title: 'Grindr Alternative: Compare 8 Gay Dating Apps | Pride',
    description: 'Looking for a Grindr alternative? Compare Pride, Scruff, Hornet, ROMEO, Taimi, HeeSay, Hinge and Tinder on free features, verification and price.',
    h1: 'Grindr alternatives compared',
    intro: 'Grindr is the biggest gay app in the world, and most men keep it. But plenty want something alongside it: fewer ads, more men who want dates or relationships, verified profiles, or prices that make sense where they live. Here is a side-by-side comparison of eight apps people try, including ours. We make Pride, so we are biased; we have tried to be fair and to say where other apps do better.',
    related: ['/gay-dating-app', '/lgbtq-dating-app', '/gay-chat-app', '/gay-dating-app-india', '/gay-dating-safety-tips', '/blog/selfie-verification-dating-apps'],
    sections: [
      ['Why people look for an alternative to Grindr', [
        p('Grindr is very good at one thing: showing you the men closest to you right now. People usually look elsewhere for reasons like these:'),
        ul([
          'They want dates, relationships or friends, and not mainly hookups.',
          'They want an app for the whole LGBTQ+ community, including lesbian, bi, trans and non-binary people.',
          'They want to know the person matches their photos before they meet.',
          'They are tired of ads in the free version, which come up again and again in Google Play reviews.',
          'Paid plans priced for the US or Europe feel expensive where they live.',
        ]),
      ].join('\n')],
      ['Grindr alternatives side by side', [
        p('What each app is built for, what you get free, how it checks profiles and how its paid plans work. We checked official store listings and help pages in December 2026. Features and prices vary by country and change often, so check the app before you pay.'),
        table(['App', 'Best for', 'Free version', 'Profile checks', 'Paid plans'], [
          ['<strong>Grindr</strong> (for reference)', 'The most men nearby, right now', 'Grid of nearby profiles, with ads and a limited number shown', 'Optional "Taken on Grindr" label for photos taken in the app; age checks in some countries', 'XTRA and Unlimited'],
          ['<strong>Pride</strong> (ours)', 'Dates, relationships and community for the whole LGBTQ+ community', 'Swipe and match, 10 likes a day, unlimited chat with matches, Town Square group chat', 'Every photo reviewed by a moderator before anyone sees it; optional selfie verified badge', 'Plus and Gold in local currency; one-time VIP Pass with UPI on Android in India'],
          ['<strong>Scruff</strong>', 'The same grid format with a different crowd; events and travel', 'Grid and chat', 'Not confirmed in our check', 'SCRUFF Pro'],
          ['<strong>Hornet</strong>', 'A queer social network: a feed of posts as well as profiles', 'Profiles, feed and chat, with ads', 'Hornet badge and verification; in some countries verification is a paid add-on', 'Plus, Premium and Max'],
          ['<strong>ROMEO</strong>', 'Detailed profiles and search; strong in Germany, the Netherlands and India', 'Unlimited chat, basic search, up to 150 search results', 'Not confirmed in our check', 'PLUS: more search options, hide visits, appear offline'],
          ['<strong>Taimi</strong>', 'LGBTQ+ dating plus social features such as live streams', 'Browse, like, match and chat with matches', 'Not confirmed in our check', 'Several tiers; "who liked you" and extra filters are paid'],
          ['<strong>HeeSay</strong> (formerly Blued)', 'Social features: posts, group chat and live streams', 'Chat, posts and live streams', 'Private albums and screenshot protection', 'VIP tiers and in-app coins'],
          ['<strong>Hinge</strong>', 'Relationships, on an app that is not only for gay men', 'Profiles with prompts and a daily like limit', 'Selfie verification', 'Hinge+ and HingeX'],
          ['<strong>Tinder</strong>', 'The biggest dating pool, with settings to see men', 'Swiping with a daily like limit', 'Photo verification badge', 'Plus, Gold and Platinum'],
        ]),
        p('<span class="note">"Not confirmed" means we could not find it on the app’s official pages in December 2026, not that the app lacks it.</span>'),
      ].join('\n')],
      ['What Pride does differently', [
        table(['If you want', 'On Pride'], [
          ['More than a grid of nearby profiles', 'Swipe and match, or browse Explore with people online now at the top. Both show the closest members first.'],
          ['To find the people you’re looking for', 'Filter Explore by identity, age, distance and verified profiles. Identities include gay, lesbian, bi, trans, queer, non-binary, pansexual, top, bottom and versatile.'],
          ['Free chat', 'Chat with your matches for free with no message limit, including photos and voice notes. Free members can also start 5 chats with people they haven’t matched with.'],
          ['Real people', 'Every photo is reviewed by a moderator before others see it, with no nudity. A selfie check gives members a verified badge, and you can choose to see only verified profiles.'],
          ['Community, not only dating', 'Town Square is a public group chat where you can talk to everyone and get to know people before you match.'],
          ['Fair pricing', 'Plus and Gold are priced in your local currency. In India, Android users can buy a one-time VIP Pass with UPI that doesn’t renew on its own.'],
        ]),
      ].join('\n')],
      ['An honest comparison', [
        p('Grindr has far more members than Pride, so in many cities you will see more people there. Pride is newer and growing. If you want the most men nearby tonight, Grindr or Scruff will usually show you more. If you want relationships, Hinge and Pride suit you better. If you want detailed search, ROMEO does it well. Many people use Grindr plus one other app, and you can try Pride for free alongside the apps you already use.'),
      ].join('\n')],
      ['What to look for in an alternative', [
        ul([
          '<strong>What people use it for.</strong> Some apps are mostly for quick meets, others for dates and relationships, others for friends.',
          '<strong>Who uses it near you.</strong> An app is only useful if people in your city are on it. Try it free for a week before you pay.',
          '<strong>Safety tools.</strong> Look for photo review, verification and easy block and report.',
          '<strong>Price in your currency.</strong> Plans priced for the US or Europe can be expensive elsewhere.',
        ]),
      ].join('\n')],
      ['Grindr alternatives in India', [
        p('Pride is made in India, so it has a few things that matter there:'),
        ul([
          '<strong>Priced in rupees, with UPI.</strong> Plus and Gold are shown in ₹. On Android you can buy a one-time VIP Pass with UPI that doesn’t renew on its own, so there is no surprise charge.',
          '<strong>Built for safety.</strong> Photos are reviewed before anyone sees them, a selfie check gives a verified badge, and contact details are blocked in public chat. That makes the meet-up robbery and sextortion scams police have reported on gay apps in Indian cities harder to run.',
          '<strong>Private if you aren’t out.</strong> Incognito mode on Plus and Gold hides you from everyone except people you liked. See <a href="/private-lgbtq-dating-app">private dating</a>.',
        ]),
        p('ROMEO is also widely used in India. Gay dating is legal in India: read <a href="/is-gay-dating-legal-in-india">what the law says</a>. For how Pride compares with Indian apps such as RainbowLuv, Delta and As You Are, see <a href="/gay-dating-app-india">gay dating apps in India</a>.'),
      ].join('\n')],
      ['Switching without losing people', [
        p('You don’t need to delete your old app straight away. Use both for a few weeks and see where the conversations are better. If you want to keep talking to someone you met elsewhere, swap contact details only once you trust them, and do a video call first. If juggling several apps wears you out, see our tips on <a href="/blog/gay-dating-app-fatigue">dating app fatigue</a>.'),
      ].join('\n')],
      ['Before you switch', [
        p('Whatever app you use, do a video call before you meet, meet somewhere public and never send money to someone you met online. Our <a href="/spot-fake-profiles-dating-scams">guide to fake profiles and scams</a> lists the warning signs, and <a href="/blog/is-grindr-safe">is Grindr safe?</a> covers the risks on grid apps.'),
        p('<span class="note">Grindr, Scruff, Hornet, ROMEO, Taimi, HeeSay, Blued, Hinge and Tinder are trademarks of their owners. Pride is not affiliated with any of them.</span>'),
      ].join('\n')],
    ],
    faq: [
      ['What is the best Grindr alternative?', 'It depends what you want. For relationships, many men prefer Hinge or Pride. For the same grid format with a different crowd, Scruff or Hornet. For detailed search, ROMEO. Many people use Grindr plus one other app.'],
      ['Is there a free app like Grindr?', 'Most gay apps have a free version. On Pride, swiping, matching and chatting with your matches are free, with no message limit for matches.'],
      ['Which Grindr alternative is best for relationships?', 'Apps where both people have to like each other before chatting tend to suit relationships better, because you only talk to people who are interested in you. Hinge and Pride both work this way.'],
      ['Are Grindr alternatives safer?', 'Some have more safety features, like photo review and selfie verification, but no app removes every risk. Whatever you use, do a video call first, meet in public and never send money.'],
      ['What is the best Grindr alternative in India?', 'If you want an app made in India with verified profiles, free unlimited chat with your matches, prices in rupees and UPI payments, Pride is free to try on Android and iPhone. ROMEO is also popular in India.'],
      ['Can I pay with UPI on Pride?', 'Yes. On Android in India you can buy a one-time VIP Pass with UPI. It doesn’t renew on its own.'],
      ['Can I use Pride and Grindr at the same time?', 'Yes. Each app has its own profiles, so you can try Pride without leaving Grindr or any other app.'],
      ['Is Pride only for gay men?', 'No. Pride is for gay, lesbian, bi, trans, queer and non-binary adults, and you can filter who you see by identity.'],
    ],
  },
  {
    slug: 'lgbtq-travel-dating-app',
    breadcrumb: 'Travel dating',
    updated: '2026-12-11',
    title: 'LGBTQ+ Travel Dating App: Meet People Before You Go | Pride',
    description: 'Travelling? Travel mode on Pride Gold lets you see LGBTQ+ people in another city before you arrive, chat ahead and get local tips. Plus safety advice abroad.',
    h1: 'LGBTQ+ dating when you travel',
    intro: 'Going somewhere new for work or a holiday? Pride lets gay, bi, trans and queer travellers meet people in another city before they get there, and find the local community when they arrive.',
    related: ['/lgbtq-dating-app', '/lgbtq-community-app', '/private-lgbtq-dating-app', '/gay-dating-safety-tips', '/spot-fake-profiles-dating-scams', '/blog/long-distance-lgbtq-relationships'],
    sections: [
      ['How travel mode works', [
        ul([
          'Turn on travel mode and search for the city you are visiting.',
          'Swipe and browse Explore as if you were already there, with members in that city shown first.',
          'Match and chat before you arrive, so you have people to meet, or someone to ask for advice.',
          'Switch back to your real location whenever you want.',
        ]),
        p('Travel mode is part of Pride Gold. You don\'t need it once you arrive: Pride always shows the members closest to where you are.'),
      ].join('\n')],
      ['Get local tips before you go', [
        p('Locals know which bars, cafés and events are welcoming, and which areas to avoid. Ask your matches, or post in Town Square, Pride’s public group chat, to ask the community for recommendations.'),
        p('In Explore you can filter by distance, age, identity and verified profiles. If you want to see only people who have passed a selfie check, turn on the verified filter.'),
      ].join('\n')],
      ['Check the law where you are going', [
        p('Laws on same-sex relationships and gender identity are very different from country to country. In some countries they are still a crime, and police or others use dating apps to find LGBTQ+ people.'),
        ul([
          'Before you go, check your government’s travel advice for LGBTQ+ travellers and the country maps from <a href="https://ilga.org" rel="noopener">ILGA World</a>.',
          'Where it isn’t safe to be out, keep your profile discreet: no face photos and nothing that identifies you. Incognito mode on Plus and Gold keeps you out of swipe and Explore, except for people you have liked.',
          'Be careful of profiles that push to meet quickly or in a private place. Do a video call first.',
        ]),
      ].join('\n')],
      ['Meeting someone in a new city', [
        ul([
          'Meet in a busy public place the first time, not your hotel room or their home.',
          'Tell a friend at home where you are going, and share your live location.',
          'Know how you will get back to where you are staying, and keep money for a taxi.',
          'Keep your passport and valuables locked away, not on you.',
          'Save the local emergency number before you go out.',
        ]),
        p('More advice in our <a href="/gay-dating-safety-tips">gay dating safety tips</a>.'),
      ].join('\n')],
      ['How many people will I find?', [
        p('Pride is newer than the biggest apps, and the number of members differs from city to city. Use travel mode a few days before your trip to see who is there. If it is quiet, Town Square is still a good place to ask questions and meet people.'),
      ].join('\n')],
    ],
    faq: [
      ['Is there a gay dating app with travel mode?', 'Yes. Travel mode on Pride Gold lets you search for another city, see the members there before you arrive, chat with them and then switch back to your own location.'],
      ['Is travel mode free on Pride?', 'No. Travel mode is part of Pride Gold. Everything else you need to match and chat, including unlimited chat with matches, is free.'],
      ['Can I use Pride in another country?', 'Yes. Pride works wherever you are and shows you the members closest to you. Prices are shown in your local currency.'],
      ['How do I date safely abroad as an LGBTQ+ traveller?', 'Check the local law and your government’s travel advice before you go, keep your profile discreet where it isn’t safe to be out, do a video call before meeting, and meet in a public place.'],
    ],
  },
  {
    slug: 'is-gay-dating-legal-in-india',
    breadcrumb: 'Is gay dating legal in India?',
    article: true,
    updated: '2026-12-11',
    title: 'Is Gay Dating Legal in India? The Law Explained | Pride',
    description: 'Yes, gay dating is legal in India. What the Supreme Court decided on Section 377, marriage and trans rights, the new criminal code, and staying safe.',
    h1: 'Is gay dating legal in India?',
    intro: 'Yes. Since 2018, relationships between consenting adults of the same sex have been legal in India. Same-sex marriage is not recognised yet. Here is what the law says, what it doesn’t cover and how to protect yourself.',
    related: ['/gay-dating-app-india', '/spot-fake-profiles-dating-scams', '/private-lgbtq-dating-app', '/trans-dating-app', '/gay-dating-safety-tips', '/blog/lgbtq-helplines-support-india'],
    sections: [
      ['The short answer', [
        ul([
          'Dating, relationships and sex between consenting adults of the same sex are legal.',
          'Using a gay or LGBTQ+ dating app is legal.',
          'Same-sex marriage and adoption by same-sex couples are not legally recognised.',
          'Trans people have the legal right to self-identify their gender.',
          'The age of consent is 18, for everyone.',
        ]),
      ].join('\n')],
      ['Section 377 and the 2018 judgment', [
        p('For over 150 years, Section 377 of the Indian Penal Code made "carnal intercourse against the order of nature" a crime. It was used to harass and blackmail gay and bi men even when nobody was prosecuted.'),
        p('On 6 September 2018, a five-judge bench of the Supreme Court ruled in <em>Navtej Singh Johar v. Union of India</em> that Section 377 was unconstitutional as far as it applied to consensual sex between adults. The court said sexual orientation is a natural part of who a person is and that LGBTQ+ people have the same rights to equality, dignity and privacy as everyone else.'),
        p('The judgment built on <em>Justice K.S. Puttaswamy v. Union of India</em> (2017), in which the Supreme Court held that privacy is a fundamental right and that sexual orientation is part of it.'),
      ].join('\n')],
      ['The new criminal code since 2024', [
        p('On 1 July 2024 the Bharatiya Nyaya Sanhita (BNS) replaced the Indian Penal Code. The BNS does not include an equivalent of Section 377, so consensual same-sex relationships between adults remain legal.'),
        p('Crimes like extortion, criminal intimidation, sexual assault and sharing intimate images without consent are still crimes under the BNS and the IT Act, whoever the victim is. If someone blackmails you after meeting on a dating app, you can report it.'),
      ].join('\n')],
      ['Marriage and adoption', [
        p('On 17 October 2023, in <em>Supriya Chakraborty v. Union of India</em>, the Supreme Court declined to recognise same-sex marriage, saying it was for Parliament to decide. The court did not give same-sex couples the right to adopt together. The central government said it would set up a committee to look at practical rights for queer couples, such as joint bank accounts and being named as a nominee.'),
        p('So a same-sex couple can live together legally, but their relationship does not have the legal status of a marriage.'),
      ].join('\n')],
      ['Trans and non-binary people', [
        p('In <em>NALSA v. Union of India</em> (2014), the Supreme Court recognised transgender people\'s right to self-identify their gender, including as a third gender. The Transgender Persons (Protection of Rights) Act, 2019 bans discrimination against trans people in education, jobs, healthcare and housing, and lets them apply for a certificate of identity.'),
      ].join('\n')],
      ['Protection from family and police harassment', [
        p('High courts have repeatedly ordered police to protect adult same-sex couples who are threatened by their families. In 2021, in <em>S. Sushma v. Commissioner of Police</em>, the Madras High Court directed police not to harass LGBTQ+ people and to protect couples who ask for help.'),
        p('If you are an adult and are being threatened for your relationship, you can ask the police for protection. LGBTQ+ legal aid groups and lawyers in many cities can help you do this.'),
      ].join('\n')],
      ['Legal, but still be careful', [
        p('The law protects you, but blackmail and robbery through dating apps still happen in India. Criminals count on victims being too afraid of being outed to go to the police.'),
        ul([
          'Do a video call before you meet, and meet somewhere public the first time.',
          'Don\'t share intimate photos or your address with someone you haven\'t met.',
          'If anyone threatens you or asks for money, don\'t pay. Keep screenshots and report it at <a href="https://cybercrime.gov.in" rel="noopener">cybercrime.gov.in</a> or call 1930. In an emergency call 112.',
        ]),
        p('Read <a href="/spot-fake-profiles-dating-scams">how to spot fake profiles and dating app scams</a> for the warning signs, and <a href="/private-lgbtq-dating-app">how to date privately</a> if you aren\'t out.'),
      ].join('\n')],
      ['Not legal advice', [
        p('<span class="note">This page is general information about Indian law as of December 2026, not legal advice. For your situation, speak to a lawyer.</span>'),
      ].join('\n')],
    ],
    faq: [
      ['Is gay dating legal in India?', 'Yes. Since the Supreme Court\'s 2018 judgment in Navtej Singh Johar v. Union of India, consensual relationships between adults of the same sex have been legal in India, and so is using a gay dating app.'],
      ['Is Section 377 still in force?', 'No. The Supreme Court read it down in 2018 for consensual sex between adults, and since 1 July 2024 the Indian Penal Code has been replaced by the Bharatiya Nyaya Sanhita, which has no equivalent of Section 377.'],
      ['Is same-sex marriage legal in India?', 'No. In October 2023 the Supreme Court declined to recognise same-sex marriage and left it to Parliament. Same-sex couples can live together legally, but their relationship is not recognised as a marriage.'],
      ['What is the age of consent in India?', 'The age of consent in India is 18. Pride is for adults 18 and over only.'],
      ['What should I do if someone blackmails me after meeting on a gay dating app?', 'Don\'t pay, stop replying and keep screenshots. Report the profile in the app, and report the crime at cybercrime.gov.in or by calling 1930. Extortion is a crime whoever the victim is.'],
    ],
  },
  {
    slug: 'spot-fake-profiles-dating-scams',
    breadcrumb: 'Fake profiles and scams',
    article: true,
    updated: '2026-12-16',
    title: 'How to Spot Fake Profiles and Gay Dating App Scams | Pride',
    description: 'Signs of a fake profile on gay and LGBTQ+ dating apps, the scams reported most in India (robbery, sextortion, fake police, investment scams) and what to do.',
    h1: 'How to spot fake profiles and dating app scams',
    intro: 'Most people on dating apps are real. A few are not, and some of them target gay, bi and trans people because they expect victims to stay quiet. These are the signs of a fake profile or a catfish, how to check someone is real, and the scams reported most often in India.',
    related: ['/gay-dating-safety-tips', '/is-gay-dating-legal-in-india', '/private-lgbtq-dating-app', '/gay-dating-app-india', '/blog/selfie-verification-dating-apps'],
    sections: [
      ['Signs a profile may be fake', [
        ul([
          'Only one or two photos, or photos that look like a model shoot or a stock image.',
          'A brand-new profile with an empty or very short bio.',
          'Messages that feel copied and pasted, or that don\'t respond to what you said.',
          'They won\'t do a video call, or the camera is always "broken".',
          'They want to move to WhatsApp, Telegram or another app straight away.',
          'They say they live nearby but are "away for work", often abroad or on a ship.',
          'They are very affectionate very quickly, and talk about love or a future together within days.',
          'Their story changes: age, job or city doesn\'t stay the same.',
        ]),
      ].join('\n')],
      ['How to check someone is real', [
        ul([
          '<strong>Video call first.</strong> It is the quickest check. Real people agree to it; most scammers make excuses.',
          '<strong>Look for the verified badge.</strong> On Pride it means the member passed a selfie check. You can also filter Explore to show only verified profiles.',
          '<strong>Reverse image search.</strong> Use Google Lens or another image search on their photos. If they appear under other names, it is a fake.',
          '<strong>Ask about where they live.</strong> Someone local can answer simple questions about the area. A scammer often can\'t.',
        ]),
      ].join('\n')],
      ['Catfish or just cautious?', [
        p('People catfish for different reasons. Some are lonely or not out and use someone else\'s photos without meaning harm. Others are running a scam. You can\'t always tell which, so treat any pattern of lying as a reason to stop and give nothing away.'),
        p('Be fair to people too. Someone may avoid video because they are shy, live where a call is risky, or feel nervous about how they look. Someone who isn\'t out may use fewer photos on purpose. The difference is honesty: a cautious person says why and offers another way to build trust, such as a voice note. A catfish keeps inventing reasons and never offers any proof. Judge the pattern, not one detail.'),
      ].join('\n')],
      ['Scams reported in India', [
        p('Police and newspapers in several Indian cities have reported these scams aimed at men on gay dating apps.'),
        `        <h3>Meet-up robbery</h3>\n` + p('A profile invites you to meet at a flat or a quiet place. When you arrive, a group is waiting to rob you, beat you or film you, then demand more money not to share the video. Meet only in busy public places the first time, and tell a friend where you are going.'),
        `        <h3>Sextortion on a video call</h3>\n` + p('Someone gets you on a video call and persuades you to undress, or records the call and edits it. They then threaten to send the video to your family, friends or employer unless you pay. Paying almost never ends it; they come back for more.'),
        `        <h3>Fake police or "cyber cell"</h3>\n` + p('After a sextortion attempt, you get a call from someone claiming to be police, a "cyber cell" officer or a YouTube official, who says a complaint has been filed and you must pay to close the case or remove a video. Real police don\'t ask for money to drop a case.'),
        `        <h3>Investment and crypto scams</h3>\n` + p('A friendly match chats for weeks, then tells you how much they earn from trading or crypto and offers to help you invest through an app or website. You see your "profits" grow, but you can never withdraw the money.'),
        `        <h3>Emergencies, gifts and parcels</h3>\n` + p('Someone you haven\'t met needs money urgently: a hospital bill, a ticket to visit you, or customs fees for a gift they "sent". Never send money, gift cards or crypto to someone you haven\'t met.'),
        `        <h3>Verification codes</h3>\n` + p('Someone asks you to share a code sent to your phone "to verify you are real". That code lets them take over your WhatsApp or another account. Never share one-time codes with anyone.'),
      ].join('\n')],
      ['If it happens to you', [
        ul([
          'Stop replying and don\'t pay. Paying usually leads to more demands.',
          'Keep screenshots of the profile, the messages, phone numbers and any payment details.',
          'Report and block the profile in the app, so it can be removed and others are protected.',
          'If you sent money, call your bank straight away. It may be able to stop or recall the payment.',
          'Report it at <a href="https://cybercrime.gov.in" rel="noopener">cybercrime.gov.in</a> or call the national cyber crime helpline 1930. In an emergency call 112. Outside India: in the US report to the FBI at ic3.gov, and in the UK use Report Fraud (reportfraud.police.uk).',
          'If someone has intimate images of you, <a href="https://stopncii.org" rel="noopener">StopNCII.org</a> can help stop them being shared on major platforms.',
          'Tell someone you trust. You did nothing wrong, and dating as an LGBTQ+ adult is legal in India. Read <a href="/is-gay-dating-legal-in-india">is gay dating legal in India?</a>',
        ]),
      ].join('\n')],
      ['How Pride helps stop fake profiles', [
        ul([
          'Every photo is reviewed by a moderator before other members can see it.',
          'Selfie verification gives real members a verified badge, and you can filter to see only verified profiles.',
          'Phone numbers, emails and links are blocked in Town Square, and free members can share contact details only after matching. This makes it harder for scammers to move you to another app.',
          'Report any profile or chat, and our moderation team reviews it.',
        ]),
        p('More advice in our <a href="/gay-dating-safety-tips">gay dating safety tips</a>.'),
      ].join('\n')],
    ],
    faq: [
      ['How do I know if a gay dating profile is fake?', 'Ask for a video call, look for a verified badge, and reverse-search their photos. Be careful if they refuse to show their face, move you to another app straight away, or ask for money.'],
      ['How can I tell if I am being catfished?', 'Common signs are photos that look professional, a story that changes, constant excuses to avoid a video call and a push to move to another app. Ask for a short video call and reverse-search their photos. If they keep refusing and never offer any proof, stop sharing anything personal.'],
      ['What is sextortion on dating apps?', 'Sextortion is when someone records or fakes an intimate video or photo of you and threatens to share it unless you pay. Don\'t pay, keep evidence and report it at cybercrime.gov.in or call 1930.'],
      ['Will the police help if I am gay?', 'Yes. Consensual same-sex relationships between adults are legal in India, and extortion and robbery are crimes whoever the victim is. You can report online crimes at cybercrime.gov.in or by calling 1930.'],
      ['Someone says they are police and wants money to close a case. Is it real?', 'No. Real police don\'t ask for money to close a case or remove a video. It is a common follow-up to sextortion. Don\'t pay, and report the call at cybercrime.gov.in or 1930.'],
      ['Does Pride verify profiles?', 'Yes. Every photo is reviewed by a moderator before others can see it, and members can pass a selfie check for a verified badge. You can filter Explore to show only verified profiles.'],
    ],
  },
  {
    slug: 'guides',
    breadcrumb: 'Guides',
    updated: '2026-12-14',
    title: 'Guides to LGBTQ+ Dating, Chat, Safety and Privacy | Pride',
    description: 'All Pride guides in one place: gay, lesbian, bi, trans and queer dating, chat and community, travel dating, privacy and staying safe online and offline.',
    h1: 'Guides',
    intro: 'Everything we have written about dating, chat and staying safe as an LGBTQ+ adult, and how Pride works.',
    sections: [
      ['Dating on Pride', ul([
        '<a href="/gay-dating-app">Gay dating app</a>: meeting gay and bi men for dates, relationships and friends.',
        '<a href="/lgbtq-dating-app">LGBTQ+ dating app</a>: how Pride works for gay, lesbian, bi, trans, queer and non-binary adults.',
        '<a href="/lesbian-dating-app">Lesbian dating</a>: meeting lesbian, bi and queer women.',
        '<a href="/bisexual-dating-app">Bisexual dating</a>: dating as a bi or pan person.',
        '<a href="/trans-dating-app">Trans and non-binary dating</a>: identity, filters and safety tools.',
        '<a href="/lgbtq-travel-dating-app">Travel dating</a>: meeting people in another city with travel mode.',
        '<a href="/grindr-alternative">Grindr alternative</a>: how Pride compares with Grindr, ROMEO, Hornet and Taimi.',
      ])],
      ['Chat and community', ul([
        '<a href="/gay-chat-app">Gay chat app</a>: free chat with matches, voice notes and photos.',
        '<a href="/lgbtq-community-app">LGBTQ+ community</a>: Town Square and making friends.',
        '<a href="/gay-dating-conversation-starters">Conversation starters</a>: first messages that get replies.',
      ])],
      ['Safety and privacy', ul([
        '<a href="/gay-dating-safety-tips">Gay dating safety tips</a>: online and when you meet.',
        '<a href="/spot-fake-profiles-dating-scams">Fake profiles and scams</a>: warning signs, catfishing, romance and sextortion scams.',
        '<a href="/private-lgbtq-dating-app">Private dating</a>: what others can see, incognito mode and keeping your number private.',
        '<a href="/community-guidelines">Community guidelines</a>: what is and isn\'t allowed on Pride.',
      ])],
      ['Dating in India', ul([
        '<a href="/gay-dating-app-india">Gay dating in India</a>: Indian pricing, UPI and how Indian LGBTQ+ apps compare in 2026.',
        '<a href="/is-gay-dating-legal-in-india">Is gay dating legal in India?</a>: Section 377, the new criminal code, marriage and trans rights.',
      ])],
      ['From the blog', ul([
        ...BLOG_POSTS.map((b) => `<a href="/blog/${b.slug}">${esc(b.h1)}</a>`),
        '<a href="/blog">All blog posts</a>',
      ])],
    ],
    faq: [],
  },
  {
    slug: 'about',
    breadcrumb: 'About',
    updated: '2026-12-11',
    title: 'About Pride: The Gay Dating & Chat App (mypride.app)',
    description: 'About the Pride app (Pride chat): a gay dating, chat and community app for LGBTQ+ adults on iPhone and Android. How it works, safety and contact.',
    h1: 'About Pride',
    intro: 'Pride is a dating, chat and community app for gay, lesbian, bi, trans, queer and non-binary adults. It is made by a small team in India and used in many countries on Android and iPhone.',
    related: ['/lgbtq-dating-app', '/gay-chat-app', '/gay-dating-app-india', '/gay-dating-safety-tips', '/blog/is-pride-app-legit'],
    sections: [
      ['What Pride does', [
        ul([
          'Swipe and match with people nearby, and browse members in Explore.',
          'Chat with your matches for free, with photos and voice messages.',
          'Talk with the whole community in Town Square, a public chat room.',
          'Optional Plus and Gold plans add more likes, more messages, see who liked you, incognito mode and travel mode.',
        ]),
      ].join('\n')],
      ['Made in India, used worldwide', [
        p('Pride is built by a small team in India. The app is on <a href="' + PLAY + '" rel="noopener">Google Play</a> and the <a href="' + IOS + '" rel="noopener">App Store</a> as "Pride - Gay Dating & Chat", and it is updated regularly. You can download it in most countries.'),
      ].join('\n')],
      ['How we keep it safe', [
        ul([
          'Adults only (18+), with a date-of-birth check at sign-up.',
          'Every photo is reviewed by a moderator before others see it. No nudity.',
          'Selfie verification for a verified badge.',
          'Block and report everywhere, with reports reviewed by our moderation team.',
          'Phone numbers and contact details are blocked in Town Square to stop spam and scams.',
        ]),
        p('Read our <a href="/community-guidelines">community guidelines</a>, <a href="/child-safety">child safety standards</a> and <a href="/privacy">privacy policy</a>.'),
      ].join('\n')],
      ['Not to be confused with', [
        p('Several unrelated apps and products use the name Pride or MyPride, including the My Pride app from Pride Mobility, which makes mobility scooters and power chairs. Those are separate companies with no connection to the Pride dating app or this website.'),
      ].join('\n')],
      ['Contact us', [
        p('Email <a href="mailto:pride.helphub@gmail.com">pride.helphub@gmail.com</a> for help, safety reports, press or partnerships, or use our <a href="/contact">contact page</a>. Follow us on <a href="https://www.instagram.com/pride.chat/" rel="noopener">Instagram @pride.chat</a>.'),
        p('Our guides and blog are written by the Pride Editorial Team. Read our <a href="/editorial-standards">editorial standards</a> for how we research and check them.'),
      ].join('\n')],
    ],
    faq: [
      ['Where is Pride made?', 'Pride is made by a small team in India and is available worldwide on Android and iPhone.'],
      ['Is Pride shutting down?', 'No. The Pride dating app is active and regularly updated on Google Play and the App Store. Posts about other apps called MyPride are not about this app.'],
      ['Is Pride related to Pride Mobility?', 'No. Pride Mobility makes mobility scooters and has its own My Pride app. The Pride dating app is not connected to it.'],
      ['How do I contact Pride?', 'Email pride.helphub@gmail.com or use the contact page at mypride.app/contact.'],
    ],
  },
  {
    slug: 'editorial-standards',
    breadcrumb: 'Editorial standards',
    updated: '2026-12-16',
    title: 'Editorial Standards: Who Writes Pride Guides and Blog',
    description: 'Who writes the Pride guides and blog, how we check facts about the law, safety and other apps, how we keep articles up to date and how to report a mistake.',
    h1: 'Editorial standards',
    intro: 'The guides and blog on mypride.app are written by the Pride Editorial Team. This page explains who we are, how we research and check what we publish, and how to tell us when something is wrong.',
    related: ['/about', '/guides', '/blog', '/gay-dating-safety-tips', '/is-gay-dating-legal-in-india'],
    sections: [
      ['About the Pride Editorial Team', [
        p('We are the team behind Pride, a dating, chat and community app for gay, lesbian, bi, trans, queer and non-binary adults, made in India and used worldwide. The editorial team writes the <a href="/guides">guides</a> and the <a href="/blog">blog</a>: practical advice on dating, chat, safety and privacy, and clear explanations of how Pride works.'),
        p('Because we make one of the apps we write about, we tell you when a page is about Pride, and we say plainly where other apps are bigger or better known. See <a href="/about">about Pride</a> for more about the company.'),
      ].join('\n')],
      ['How we check facts', [
        ul([
          '<strong>Pride features</strong> are described as they work in the current app. We don\'t describe features that aren\'t available.',
          '<strong>The law</strong> is checked against court judgments, statutes and official government sources, and we name the case or law, such as Navtej Singh Johar v. Union of India (2018).',
          '<strong>Safety advice</strong> follows official sources such as national cybercrime services, police advisories and recognised support organisations, and we give their official websites and helpline numbers.',
          '<strong>Other apps</strong> are described from their own store listings, public reviews and published prices, with the month we checked, because ratings and prices change.',
        ]),
      ].join('\n')],
      ['Keeping articles up to date', [
        p('Every guide and blog post shows the date it was last updated. We review pages when the law, the app or the facts change, and update the date when we make a real change, not for small fixes.'),
        p('When two articles answer the same question, we merge them into one and redirect the old address, so you always land on the most complete answer.'),
      ].join('\n')],
      ['How we use AI tools', [
        p('We use AI writing tools to help research and draft some articles. The Pride team decides what we publish and is responsible for every article on this site, and the standards on this page apply to all of them.'),
      ].join('\n')],
      ['Advice, not professional services', [
        p('Our articles are general information. They are not legal, medical or mental health advice. For your own situation, speak to a lawyer, doctor or counsellor. If you are in danger, call your local emergency number, such as 112 in India, 911 in the US or 999 in the UK.'),
      ].join('\n')],
      ['Corrections', [
        p('If you find a mistake or something out of date, email <a href="mailto:pride.helphub@gmail.com">pride.helphub@gmail.com</a> with the page address. We check every report and correct confirmed mistakes.'),
      ].join('\n')],
    ],
    faq: [
      ['Who writes the Pride blog?', 'The Pride Editorial Team, the team behind the Pride dating and chat app. Every article shows its author and the date it was last updated.'],
      ['Do you use AI to write articles?', 'We use AI writing tools to help research and draft some articles. The Pride team decides what is published and is responsible for every article.'],
      ['How do I report a mistake in an article?', 'Email pride.helphub@gmail.com with the page address and what is wrong. We check every report and correct confirmed mistakes.'],
    ],
  },
  {
    slug: '404',
    breadcrumb: 'Page not found',
    noindex: true,
    title: 'Page not found | Pride',
    description: 'This page doesn’t exist.',
    h1: 'Page not found',
    intro: 'The page you’re looking for doesn’t exist or has moved. Try one of these instead, or go to the <a href="/">home page</a>.',
    related: ['/lgbtq-dating-app', '/gay-chat-app', '/gay-dating-safety-tips'],
    sections: [],
    faq: [],
  }
];

for (const pg of pages) {
  fs.writeFileSync(path.join(OUT, `${pg.slug}.html`), page(pg));
  console.log('wrote', pg.slug);
}
