# SEO tools and where Pride stands, 16 December 2026

## Where Pride ranks now (Google Search Console, last 28 days)

- 405 impressions, 5 clicks, average position 11.4.
- Google has indexed 33 pages. Two aren't indexed: `/blog/gay-dating-profile-bio-examples` (4 days old, crawled once; this usually resolves itself) and `sitemap.xml` (expected).
- Every guide and blog page is already getting impressions.

**Pride doesn't rank first for its own name.** The biggest searches are brand searches, and Pride sits below the top results:

| Search | Impressions | Position |
|---|---|---|
| pride app | 39 | 8.0 |
| pride chat | 35 | 9.0 |
| app pride | 9 | 19.1 |
| pride app iphone | 3 | 3.3 |
| pride date app | 3 | 10.7 |

Other apps share the name (PridePair, Pride Mobility, apps with "appspride" in their name), so Google isn't yet sure which "Pride" people mean. Fixing this is the quickest win, because brand searches are the people already looking for you.

Early non-brand signals: "pride month in india" (position 1, from the pride marches post), "dating platform with photo verification required" (11), "ghosting on dating apps" (59). The new pages are starting to be tested by Google.

## What was changed on 16 December

1. **Brand:** home page title is now "Pride App: Gay Dating, Chat & LGBTQ+ Community", the H1 now starts with "Pride:", and the Organization and WebSite schema list "Pride app", "Pride Chat" and "mypride.app" as alternate names.
2. **Speed:** Google Fonts no longer block the first paint (on every page), the Meta Pixel loads after the page has loaded, the hero no longer starts invisible while JavaScript loads, and hero slides after the first load lazily.

Lighthouse (mobile, local test build):

| Page | Before | After |
|---|---|---|
| Home: performance score | 59 | 75 |
| Home: main content shown (LCP) | 8.7 s | 3.8 s |
| India guide: first paint | 3.0 s (live) | 0.8 s |
| India guide: main content shown | 3.0 s (live) | 1.6 s |

What still slows the home page: the main JavaScript bundle (about 124 KB, half unused on first load, mostly the animation library) and the Meta Pixel (about 0.6 s of main-thread work).

## Open-source SEO tools worth using

| Tool | What it does | Cost | Use it for |
|---|---|---|---|
| [Google Search Console](https://search.google.com/search-console) | Real Google rankings, clicks, indexing | Free | The source of truth. Check weekly. |
| [Bing Webmaster Tools](https://www.bing.com/webmasters) | Bing rankings, which also feed ChatGPT search and Copilot | Free | Add the site and import from Search Console. |
| [Unlighthouse](https://unlighthouse.dev/) | Runs Lighthouse on every page at once | Free, MIT | `npm run audit:site` checks speed and SEO across the whole site. |
| [OpenSEO](https://github.com/every-app/open-seo) | Keyword research, rank tracking, backlinks, site audits, AI visibility; self-hosted, has an MCP server | Free software, but needs a paid DataForSEO API key for data | Keyword volumes and competitor backlinks, the data we don't have yet. |
| [SerpBear](https://github.com/towfiqi/serpbear) | Self-hosted daily rank tracker with Search Console integration | Free software, needs a scraping API key (some have free tiers) | Daily positions for 20–50 target keywords. |
| [LibreCrawl](https://alternativeto.net/software/semrush/?license=opensource) / advertools | Site crawlers (Screaming Frog alternatives) | Free | Only needed if the site grows past ~100 pages. |

Note: none of these tools improve rankings by themselves. They measure. Ranking comes from relevant pages (done), speed (improved), and mentions and links from other sites plus store installs and ratings (still to do; see `ranking-plan-2026-12.md`).

## What to do next, in order

1. **Brand searches:** keep the name identical everywhere ("Pride" plus "Gay Dating & Chat"), link the Instagram, Play and App Store profiles back to mypride.app, and get a few third-party mentions (Best.dating, AlternativeTo, Product Hunt). These tell Google which "Pride" is yours.
2. **Bing Webmaster Tools:** add the site (import from Search Console takes a minute).
3. **Links and mentions:** the outreach list in `ranking-plan-2026-12.md`.
4. **Weekly check:** Search Console > Performance, sorted by impressions. Pages with impressions but position 8–20 are the ones to improve first.
5. **Optional:** OpenSEO with a DataForSEO key, if you want search volumes and competitor backlink data.
