// One-time audit: near-duplicate blog posts and guide pages, and posts with nothing Pride-specific.
// Read-only. Usage: node scripts/similarity-audit.cjs [threshold=0.15] > report.md
const fs = require('node:fs');
const path = require('node:path');
const { shingles, jaccard, postText, prideSpecificHits } = require('./similarity.cjs');

const ROOT = path.join(__dirname, '..');
const threshold = Number(process.argv[2] || 0.15);
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'blogs.json'), 'utf8'));
const GUIDES = ['gay-dating-app', 'lgbtq-dating-app', 'gay-chat-app', 'lesbian-dating-app', 'trans-dating-app', 'bisexual-dating-app', 'lgbtq-community-app', 'gay-dating-app-india', 'gay-dating-safety-tips', 'gay-dating-conversation-starters', 'private-lgbtq-dating-app', 'lgbtq-travel-dating-app', 'grindr-alternative', 'is-gay-dating-legal-in-india', 'spot-fake-profiles-dating-scams'];

const docs = posts.map((p) => ({ id: `/blog/${p.slug}`, kind: 'post', text: postText(p), kw: (p.keywords || [])[0] || '' }));
for (const g of GUIDES) {
  const html = fs.readFileSync(path.join(ROOT, 'public', `${g}.html`), 'utf8');
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0].replace(/<script[\s\S]*?<\/script>/g, ' ');
  docs.push({ id: `/${g}`, kind: 'guide', text: main, kw: '' });
}
for (const d of docs) d.sh = shingles(d.text);

const pairs = [];
for (let i = 0; i < docs.length; i++) for (let j = i + 1; j < docs.length; j++) {
  const s = jaccard(docs[i].sh, docs[j].sh);
  if (s >= threshold) pairs.push([s, docs[i], docs[j]]);
}
pairs.sort((a, b) => b[0] - a[0]);

// Highest similarity for every doc, to see the distribution.
const best = docs.map((d) => {
  let m = 0, who = '';
  for (const e of docs) if (e !== d) { const s = jaccard(d.sh, e.sh); if (s > m) { m = s; who = e.id; } }
  return [m, d.id, who];
}).sort((a, b) => b[0] - a[0]);

console.log(`# Similarity audit (${docs.length} pages, threshold ${threshold})\n`);
console.log('## Pairs at or above threshold\n\n| Similarity | Page A | Page B |\n|---|---|---|');
for (const [s, a, b] of pairs) console.log(`| ${s.toFixed(3)} | ${a.id} | ${b.id} |`);
if (!pairs.length) console.log('| none | | |');
console.log('\n## Closest match per page (top 20)\n\n| Similarity | Page | Closest |\n|---|---|---|');
for (const [s, a, b] of best.slice(0, 20)) console.log(`| ${s.toFixed(3)} | ${a} | ${b} |`);
console.log('\n## Posts with nothing Pride-specific\n');
const generic = posts.filter((p) => !prideSpecificHits(postText(p)).length);
console.log(`${generic.length} of ${posts.length} posts.\n`);
for (const p of generic) console.log(`- /blog/${p.slug} (${(p.keywords || [])[0] || ''})`);
