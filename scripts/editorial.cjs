// The author of the Pride guides and blog: one definition for the byline, the author box and the schema.
// Used by scripts/gen-pages.cjs and scripts/gen-blogs.cjs.
const SITE = 'https://mypride.app';
const URL = '/editorial-standards';
const NAME = 'Pride Editorial Team';
const EMAIL = 'pride.helphub@gmail.com';
const BIO =
  'The Pride Editorial Team writes the guides and blog on mypride.app. We are the team behind Pride, a dating, chat and community app for LGBTQ+ adults made in India. We write practical advice on dating, chat, safety and privacy, and we check facts about the law, safety and other apps against official sources, with the date we checked them.';

/** Schema.org node for the team. Authors point at it with { '@id': EDITORIAL_ID }. */
const EDITORIAL_ID = `${SITE}/#editorial`;
const EDITORIAL_SCHEMA = {
  '@type': 'Organization',
  '@id': EDITORIAL_ID,
  name: NAME,
  url: `${SITE}${URL}`,
  description: BIO,
  email: EMAIL,
  parentOrganization: { '@id': `${SITE}/#org` },
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/** "By Pride Editorial Team · Updated 16 December 2026" */
const byline = (updated) =>
  `<p class="byline">By <a href="${URL}" rel="author">${NAME}</a>${updated ? ` · Updated <time datetime="${updated}">${longDate(updated)}</time>` : ''}</p>`;

/** Short author box for the end of an article. */
const authorBox = () => `      <aside class="author-box" aria-label="About the author">
        <img src="/pride-logo-96.webp" alt="" width="48" height="48" loading="lazy" />
        <div>
          <p class="author-name">Written by <a href="${URL}" rel="author">${NAME}</a></p>
          <p>${BIO}</p>
          <p><a href="${URL}">How we write and check our articles</a> · Spotted a mistake? Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        </div>
      </aside>`;

module.exports = { EDITORIAL_ID, EDITORIAL_SCHEMA, EDITORIAL_URL: URL, EDITORIAL_NAME: NAME, EDITORIAL_BIO: BIO, EDITORIAL_EMAIL: EMAIL, byline, authorBox };
