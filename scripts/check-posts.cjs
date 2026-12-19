// Quality gate for blog posts, run after `npm run build`.
// Usage: node scripts/check-posts.cjs <slug> [<slug> ...]
// Prints one line per post and exits 1 if any post fails.
const fs = require('node:fs');
const path = require('node:path');
const { shingles, jaccard, postText, prideSpecificHits } = require('./similarity.cjs');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SPA_ROUTES = ['/', '/privacy', '/privacy-policy', '/terms', '/community-guidelines', '/child-safety', '/delete-account', '/contact'];
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'blogs.json'), 'utf8'));
const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const slugs = process.argv.slice(2);
if (!slugs.length) { console.error('give at least one slug'); process.exit(2); }

// Searches a guide page already targets. A blog post whose main keyword (keywords[0]) matches one of these
// competes with the guide for the same search, so it fails. Write about a different search, or improve the guide.
const GUIDE_TOPICS = [
  ['/grindr-alternative', /grindr alternative|alternatives? to grindr/],
  ['/spot-fake-profiles-dating-scams', /fake (dating |gay )?profiles?|catfish|dating (app |site )?scams?|romance scams?/],
  ['/private-lgbtq-dating-app', /dating app privacy|privacy (on|for) dating|private (gay |lgbtq\+? |queer )?dating|discreet|incognito/],
  ['/gay-dating-conversation-starters', /conversation starters?|start(ing)? a conversation|first message|what to (text|send)\b|what to say (first|after matching|to (a|your) match)|opening lines?|openers?\b/],
  ['/gay-chat-app', /\b(gay|lgbtq\+?|queer) chat apps?\b/],
  ['/lgbtq-community-app', /\b(lgbtq\+?|gay|queer) (community|friends?|friendship) apps?\b/],
  ['/gay-dating-app-india', /\b(gay|lgbtq\+?|queer|lesbian) dating (apps?|sites?) (in )?india\b/],
  ['/is-gay-dating-legal-in-india', /\bindia\b.*\b(legal|law|section 377)\b|\b(legal|law|section 377)\b.*\bindia\b/],
  ['/lgbtq-travel-dating-app', /\btravel\b/],
  ['/gay-dating-safety-tips', /dating safety|safety tips|safe (gay )?dating/],
  ['/lesbian-dating-app', /^(best |free )?lesbian dating (apps?|sites?)$/],
  ['/trans-dating-app', /^(best |free )?(trans|transgender|non binary) dating (apps?|sites?)$/],
  ['/bisexual-dating-app', /^(best |free )?(bi|bisexual|pansexual) dating (apps?|sites?)$/],
  ['/lgbtq-dating-app', /^lgbtq\+? dating (apps?|sites?)$/],
  ['/gay-dating-app', /^gay dating apps?( for (men|guys))?$/],
];
const TOPIC_STOP = new Set('a an the to on of for in with your you how what when after before is are do does gay lgbtq queer dating app apps guy guys men'.split(' '));
const normalize = (k) => k.toLowerCase().replace(/[^a-z0-9+ ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Slugs that were merged into another page and now redirect: never reuse them.
const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
const redirected = new Set((vercel.redirects || []).map((r) => r.source).filter((s) => s.startsWith('/blog/')).map((s) => s.slice(6)));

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
    if (redirected.has(slug)) errors.push('slug was merged into another page and redirects (see vercel.json); pick another topic');
    const mainKw = normalize((post.keywords && post.keywords[0]) || '');
    if (!mainKw) errors.push('no main keyword (keywords[0])');
    for (const [guide, re] of GUIDE_TOPICS) if (re.test(mainKw)) errors.push(`main keyword "${mainKw}" overlaps the guide page ${guide}; improve that page instead or target a different search`);
    if ((post.sections || []).length < 4) errors.push('fewer than 4 sections');
    if ((post.faq || []).length < 3) errors.push('fewer than 3 FAQs');
    const tk = post.takeaways || [];
    if (tk.length < 3 || tk.length > 5) errors.push(`${tk.length} key takeaways (want 3-5)`);
    for (const t of tk) if (/<|>/.test(t) || t.length < 30 || t.length > 200) errors.push(`takeaway must be plain text, 30-200 chars: "${t.slice(0, 40)}"`);
    const MIN_WORDS = Number(process.env.MIN_WORDS || 800);
    const text = [post.intro, ...(post.sections || []).map((x) => x.heading + ' ' + x.html), ...(post.faq || []).flat()].join(' ').replace(/<[^>]+>/g, ' ');
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words < MIN_WORDS) errors.push(`only ${words} words (min ${MIN_WORDS})`);
    if (/nexaflow/i.test(JSON.stringify(post))) errors.push('mentions Nexaflow');
    for (const b of post.relatedBlogs || []) if (!seen.has(b)) errors.push(`relatedBlogs has unknown post ${b}`);

    // Near-duplicates (Google: no scaled or variant pages). Text overlap catches copied passages,
    // topic overlap catches the same question asked with other words.
    const MAX_TEXT_SIM = Number(process.env.MAX_TEXT_SIM || 0.2);
    const MAX_TOPIC_SIM = Number(process.env.MAX_TOPIC_SIM || 0.8);
    const mine = shingles(postText(post));
    const topicWords = (x) => new Set(normalize(x || '').split(' ').filter((w) => w && !TOPIC_STOP.has(w)));
    const topicSim = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; const u = a.size + b.size - i; return u ? i / u : 0; };
    for (const o of other) {
      const ts = jaccard(mine, shingles(postText(o)));
      if (ts >= MAX_TEXT_SIM) errors.push(`text ${Math.round(ts * 100)}% the same as /blog/${o.slug}; rewrite or merge`);
      const tp = Math.max(topicSim(topicWords(post.keywords && post.keywords[0]), topicWords(o.keywords && o.keywords[0])), topicSim(topicWords(post.h1), topicWords(o.h1)));
      if (tp >= MAX_TOPIC_SIM) errors.push(`same topic as /blog/${o.slug} (keyword or h1 ${Math.round(tp * 100)}% the same); pick another topic`);
    }
    // Something only Pride can say (Google: unique point of view, not commodity content).
    if (!prideSpecificHits(postText(post)).length) errors.push('nothing Pride-specific: add one real Pride fact or how-to from the fact list (photo review, verification, Town Square, plan limits, contact blocking, incognito, travel mode, Explore)');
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
