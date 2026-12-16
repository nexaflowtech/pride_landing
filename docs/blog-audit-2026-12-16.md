# Blog audit, 16 December 2026

60 posts published 12 to 16 December (10 to 15 a day), plus 16 guide pages.

**Status (16 December):** the six merges below are done. Their useful content now lives on the target page, the old URLs 301-redirect there (vercel.json), and the blog is down to 54 posts. /grindr-alternative now targets "grindr alternative india". `scripts/check-posts.cjs` now fails a post whose main keyword overlaps a guide page, or whose slug was merged away. The daily job only runs that gate if its instructions tell it to.

## Summary

- **Quality is good.** The posts are factual and specific. Pride features match the app, competitor facts are dated, and there are no invented claims (no "ad-free", no video calls, no user numbers).
- **Speed is the main risk.** 60 posts in 5 days on a domain that is about 3 weeks old looks like mass-produced content to Google, whatever the quality. Google's spam policies name "scaled content" specifically. If Google decides the site is mostly bulk content, all pages can be held back, including the pages meant to rank.
- **Overlap is the second risk.** About 15 posts target the same search intent as a guide page or another post. Two pages for one intent split Google's signals, and usually neither ranks well.
- **12 early posts are thin** (400 to 650 words). Posts since 14 December meet the 800-word minimum in `scripts/check-posts.cjs`.

## Recommended cadence

Slow down to **2 or 3 posts a week**, each targeting a search no other page covers, preferably India-specific (where the competition is weakest). Give each post a reason to exist that a generic AI article doesn't have: Pride data, real member questions, India specifics.

## Overlap: merge or refocus (highest priority)

Each row is one search intent that has more than one page. Keep one, and merge the rest into it with a 301 redirect.

| Intent | Pages competing | Recommendation |
|---|---|---|
| Grindr alternatives | `/grindr-alternative`, `/blog/apps-like-grindr` | Keep the blog list for "apps like grindr / grindr alternatives" (Google shows lists for this). Refocus `/grindr-alternative` on **"grindr alternative india"** (UPI, rupees, Indian apps). |
| Spotting fake profiles | `/spot-fake-profiles-dating-scams`, `/blog/how-to-tell-if-youre-being-catfished` | Same intent. Merge the catfish post into the guide, 301 to it. |
| Sextortion and image abuse | `/blog/sextortion-scams-gay-dating-apps`, `/blog/intimate-image-abuse-dating-apps` | Merge image abuse into sextortion, 301. |
| Privacy when not out | `/private-lgbtq-dating-app`, `/blog/dating-app-privacy-tips-lgbtq`, `/blog/dating-when-youre-not-out-yet` | Merge privacy tips into the guide, 301. Keep "not out yet" as the personal/emotional angle and link it to the guide. Keep location privacy (distinct). |
| First messages | `/gay-dating-conversation-starters`, `/blog/what-to-text-after-matching` | Same intent. Merge into the guide, 301. Keep "keep a conversation going" (distinct). |
| Finding a relationship | `/blog/gay-dating-apps-for-relationships`, `/blog/how-to-find-a-boyfriend-gay`, `/blog/signs-a-gay-guy-wants-a-relationship` | Merge "find a boyfriend" (464 words) into "apps for relationships". Keep "signs he wants a relationship" (distinct). |
| Texting signals | `/blog/does-he-like-me-texting-signs` (407 words), `/blog/how-often-to-text-a-guy-youre-dating` | Merge the thin one into "how often to text", 301. |
| Making friends | `/lgbtq-community-app`, `/blog/how-to-make-lgbtq-friends` | Acceptable: app page vs advice. Make sure each links to the other. |
| Best apps | `/gay-dating-app`, `/blog/best-gay-dating-apps`, `/blog/free-lgbtq-dating-apps` | Acceptable: product page vs comparison vs free plans. Keep, cross-link. |

## Thin posts: expand or merge

| Post | Words | Recommendation |
|---|---|---|
| gay-dating-sites-vs-apps | 407 | Expand to 800+ or remove (low search value). |
| does-he-like-me-texting-signs | 407 | Merge (see above). |
| dating-app-ghosting | 450 | Expand: already getting impressions for "ghosting on dating apps". |
| how-to-get-more-matches-gay-dating-apps | 457 | Expand: useful, high-intent topic. |
| report-someone-on-a-dating-app | 462 | Expand. |
| gay-dating-in-your-20s | 463 | Expand to match the 30s/40s/50s posts. |
| how-to-find-a-boyfriend-gay | 464 | Merge (see above). |
| is-pride-app-legit | 492 | Fine for a brand page; leave. |
| pride-marches-india | 499 | Expand: already position 1 for "pride month in india". |
| selfie-verification, lgbtq-helplines, long-distance, dating-a-trans-person, first-time-on-a-gay-dating-app, dating-profile-photo-tips | 500 to 520 | Expand when convenient. |

## Keep as they are

All other posts. They target distinct searches and meet the quality bar.

## Changes to the automation

1. **Cadence:** 2 to 3 posts a week instead of 10 a day.
2. **Overlap check against guide pages:** `check-posts.cjs` only compares a new post with other posts. It should also fail if the main keyword matches a guide page's topic (grindr alternative, fake profiles, privacy, conversation starters, chat app, community, India, legal, travel, lesbian, trans, bisexual).
3. **Review before publishing:** someone reads each post before it goes live.

## How to judge it in 4 to 6 weeks

In Search Console > Performance > Pages, filter to `/blog/`. Posts with zero impressions after 6 weeks and no clear purpose are candidates to remove or merge.
