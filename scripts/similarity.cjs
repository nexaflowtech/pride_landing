// Near-duplicate check shared by check-posts.cjs and similarity-audit.cjs.
// Jaccard overlap of 3-word shingles: 0 = nothing shared, 1 = same text.
const STOP = new Set('a an the and or but of to in on for with at by from is are was were be been it its this that you your yours they them their he him his we our us i me my as if so not no do does did can will would should could have has had just than then there here what when where who how why which about into over more most very also'.split(' '));

function words(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/[^a-z0-9+ ]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w));
}

function shingles(text, n = 3) {
  const w = words(text);
  const set = new Set();
  for (let i = 0; i + n <= w.length; i++) set.add(w.slice(i, i + n).join(' '));
  return set;
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  const [small, big] = a.size < b.size ? [a, b] : [b, a];
  for (const s of small) if (big.has(s)) inter++;
  return inter / (a.size + b.size - inter);
}

function postText(p) {
  return [p.h1, p.intro, ...(p.takeaways || []), ...(p.sections || []).map((x) => `${x.heading} ${x.html}`), ...(p.faq || []).flat()].join(' ');
}

// Things only Pride can say (from the fact list in the daily blog prompt). A post needs at least one.
const PRIDE_SPECIFIC = [
  /photo (is |gets |are )?review|reviewed by a moderator|moderators? review/,
  /selfie verification|verified badge/,
  /town square/,
  /\b(10|50) likes a day|unlimited likes|5 chats with people|10 new chats|50 new chats/,
  /phone numbers?, emails? and social handles are blocked|contact details? (are )?blocked|blocks? (phone numbers|contact details)/,
  /incognito mode/,
  /travel mode/,
  /explore grid|online now (at|on) the top|people online now/,
  /date[- ]of[- ]birth check/,
];
function prideSpecificHits(text) {
  const t = String(text || '').replace(/<[^>]+>/g, ' ').toLowerCase();
  if (!/\bpride\b/.test(t)) return [];
  return PRIDE_SPECIFIC.filter((re) => re.test(t)).map((re) => re.source.slice(0, 30));
}

module.exports = { shingles, jaccard, postText, prideSpecificHits };
