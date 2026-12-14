// Quality gate for blog posts, run after `npm run build`.
// Usage: node scripts/check-posts.cjs <slug> [<slug> ...]
// Prints one line per post and exits 1 if any post fails.
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SPA_ROUTES = ['/', '/privacy', '/privacy-policy', '/terms', '/community-guidelines', '/child-safety', '/delete-account', '/contact'];
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'blogs.json'), 'utf8'));
const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const slugs = process.argv.slice(2);
if (!slugs.length) { console.error('give at least one slug'); process.exit(2); }

const seen = new Map();
for (const p of posts) seen.set(p.slug, (seen.get(p.slug) || 0) + 1);

let failed = 0;
for (const slug of slugs) {
  const errors = [];
  const post = posts.find((p) => p.slug === slug);
  if (!post) errors.push('not in data/blogs.json');
  if (seen.get(slug) > 1) errors.push('duplicate slug');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push('slug must be lowercase-hyphenated');
  const file = path.join(DIST, 'blog', `${slug}.html`);
  if (!fs.existsSync(file)) errors.push('no built page (run npm run build)');
  for (const ext of ['webp', 'jpg']) if (!fs.existsSync(path.join(ROOT, 'public', 'blog', `${slug}.${ext}`))) errors.push(`missing cover .${ext}`);

  if (post) {
    const other = posts.filter((p) => p.slug !== slug);
    if (other.some((p) => p.title.toLowerCase() === post.title.toLowerCase())) errors.push('title already used');
    if (other.some((p) => p.keywords && post.keywords && p.keywords[0] && p.keywords[0].toLowerCase() === post.keywords[0].toLowerCase())) errors.push('main keyword already targeted');
    if ((post.sections || []).length < 4) errors.push('fewer than 4 sections');
    if ((post.faq || []).length < 3) errors.push('fewer than 3 FAQs');
    const MIN_WORDS = Number(process.env.MIN_WORDS || 800);
    const text = [post.intro, ...(post.sections || []).map((x) => x.heading + ' ' + x.html), ...(post.faq || []).flat()].join(' ').replace(/<[^>]+>/g, ' ');
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words < MIN_WORDS) errors.push(`only ${words} words (min ${MIN_WORDS})`);
    if (/nexaflow/i.test(JSON.stringify(post))) errors.push('mentions Nexaflow');
    for (const b of post.relatedBlogs || []) if (!seen.has(b)) errors.push(`relatedBlogs has unknown post ${b}`);
  }

  if (fs.existsSync(file)) {
    const html = fs.readFileSync(file, 'utf8');
    const title = decode((html.match(/<title>(.*?)<\/title>/) || [])[1] || '');
    const desc = decode((html.match(/name="description" content="(.*?)"/) || [])[1] || '');
    if (title.length > 60) errors.push(`title ${title.length} chars (max 60 with suffix)`);
    if (desc.length < 120 || desc.length > 160) errors.push(`description ${desc.length} chars (want 120-160)`);
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) errors.push(`${h1} h1 tags`);
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch { errors.push('invalid JSON-LD'); }
    }
    const links = [...new Set([...html.matchAll(/href="(\/[a-z0-9\-/]*)"/g)].map((m) => m[1]))];
    for (const l of links) {
      if (SPA_ROUTES.includes(l)) continue;
      if (!fs.existsSync(path.join(DIST, `${l}.html`)) && !fs.existsSync(path.join(DIST, l, 'index.html'))) errors.push(`broken link ${l}`);
    }
  }

  if (errors.length) { failed++; console.log(`FAIL ${slug}: ${errors.join('; ')}`); }
  else console.log(`OK   ${slug}`);
}
process.exit(failed ? 1 : 0);
