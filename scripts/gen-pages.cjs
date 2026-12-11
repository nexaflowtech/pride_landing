// Generates the static guide pages in public/. Run: node scripts/gen-pages.cjs
// Styles live in public/guides.css (edited by hand, not generated).
const fs = require('fs');
const path = require('path');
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
  ['/gay-chat-app', 'Gay chat app'],
  ['/lesbian-dating-app', 'Lesbian dating'],
  ['/trans-dating-app', 'Trans and non-binary dating'],
  ['/lgbtq-community-app', 'LGBTQ+ community'],
  ['/gay-dating-app-india', 'Gay dating in India'],
  ['/gay-dating-safety-tips', 'Safety tips'],
  ['/gay-dating-conversation-starters', 'Conversation starters'],
  ['/bisexual-dating-app', 'Bisexual dating'],
  ['/private-lgbtq-dating-app', 'Private dating'],
];

const APPLE_SVG = '<svg class="store-logo apple" viewBox="0 0 384 512" aria-hidden="true" fill="currentColor"><path d="M319.1 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7-55.8 .9-115.1 44.5-115.1 133.2 0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.5 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
const PLAY_SVG = '<svg class="store-logo" viewBox="0 0 512 512" aria-hidden="true"><path fill="#4285F4" d="M72 36c-6 6-9 15-9 27v386c0 12 3 21 9 27l2 2 216-216v-5L74 34z"/><path fill="#FBBC04" d="M362 330l-72-72v-5l72-72 2 1 85 49c24 14 24 36 0 50l-85 48z"/><path fill="#EA4335" d="M364 329l-74-74L72 476c8 9 22 10 37 1l255-148"/><path fill="#34A853" d="M364 182L109 36c-15-9-29-8-37 1l218 218z"/></svg>';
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
      ...(article ? { headline: h1 } : {}),
      description,
      inLanguage: 'en',
      dateModified: UPDATED,
      isPartOf: { '@id': `${SITE}/#website` },
      publisher: { '@id': `${SITE}/#org` },
      ...(article ? { author: { '@id': `${SITE}/#org` } } : {}),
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
      name: 'Nexaflow Tech Private Limited',
      url: 'https://nexaflowtech.com',
      logo: `${SITE}/pride-logo.png`,
      sameAs: ['https://www.instagram.com/pride.chat/'],
    },
    ...['Android', 'iOS'].map((os) => ({
      '@type': 'MobileApplication',
      '@id': `${SITE}/#${os === 'Android' ? 'android' : 'ios'}`,
      name: 'Pride - Gay Dating & Chat',
      operatingSystem: os,
      applicationCategory: 'SocialNetworkingApplication',
      url: os === 'Android' ? PLAY : IOS,
      offers: { '@type': 'Offer', price: '0', priceCurrency: os === 'Android' ? 'INR' : 'USD' },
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
  <link rel="stylesheet" href="/guides.css" />
  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}
  </script>
</head>
<body>
  <header class="site-head">
    <div class="wrap head-row">
      <a class="brand" href="/"><img src="/pride-logo-96.png" alt="" width="28" height="28" />Pride</a>
      <nav class="head-links" aria-label="Main">
        <a href="/#features">Features</a><a href="/#safety">Safety</a><a href="/#plans">Plans</a><a href="/#faq">FAQ</a>
      </nav>
      <div class="head-actions">
        ${storeBtns("stores-sm head-stores")}
        <details class="menu">
          <summary aria-label="Open menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary>
          <div class="menu-panel">
            <a href="/#features">Features</a><a href="/#safety">Safety</a><a href="/#plans">Plans</a><a href="/#faq">FAQ</a>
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
      <p class="lead">${intro}</p>
      ${storeBtns()}
${body}
${faqHtml}
      <section class="cta">
        <h2>Download Pride</h2>
        <p>Free on Android and iPhone. Adults only (18+).</p>
        ${storeBtns()}
      </section>
${related && related.length ? `      <section class="related">
        <h2>Related</h2>
        <ul>${related.map((r) => { const n = NAV.find(([h]) => h === r); return `<li><a href="${r}">${n ? n[1] : r}</a></li>`; }).join('')}</ul>
      </section>` : ''}
      ${noindex ? '' : `<p class="updated">Last updated ${longDate(UPDATED)}</p>`}
    </article>
  </main>
  <footer class="site-foot">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <a class="brand" href="/"><img src="/pride-logo-96.png" alt="" width="24" height="24" />Pride</a>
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
        <ul><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms of service</a></li><li><a href="/community-guidelines">Community guidelines</a></li><li><a href="/child-safety">Child safety</a></li><li><a href="/delete-account">Delete account</a></li><li><a href="/about">About Pride</a></li><li><a href="/contact">Contact</a></li></ul>
      </div>
    </div>
    <div class="foot-base"><p class="wrap">© 2026 Nexaflow Tech Private Limited</p></div>
  </footer>
</body>
</html>
`;
}

const ul = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join('\n')}\n        </ul>`;
const p = (t) => `        <p>${t}</p>`;

const pages = [
  {
    slug: 'gay-dating-app-india',
    breadcrumb: 'Gay dating in India',
    updated: '2026-12-11',
    related: ['/lgbtq-dating-app', '/private-lgbtq-dating-app', '/lesbian-dating-app', '/trans-dating-app', '/gay-dating-safety-tips'],
    title: 'Gay Dating App in India: Meet Gay, Bi & Queer Men | Pride',
    description: 'Pride is a gay dating app made in India. Meet gay, bi and queer people near you, match and chat free, with photo review and selfie verification.',
    h1: 'A gay dating app made in India',
    intro: 'Pride helps gay, bi, trans and queer people in India meet each other, match and chat. It is built by an Indian team, works on Android and iPhone, and is free to use.',
    sections: [
      ['Meet people near you', [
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
        p('Being legal does not always mean being safe. Read our <a href="/gay-dating-safety-tips">safety tips for gay dating</a> before meeting someone new.'),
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
      ['Is there an Indian-made LGBTQ+ dating app?', 'Yes. Pride is made in India, for gay, lesbian, bi, trans and queer adults. It is free on Android and iPhone and priced in rupees.'],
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
    related: ['/gay-dating-conversation-starters', '/lgbtq-dating-app', '/lgbtq-community-app', '/gay-dating-safety-tips'],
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
    slug: 'lgbtq-dating-app',
    breadcrumb: 'LGBTQ+ dating app',
    updated: '2026-12-11',
    title: 'LGBTQ+ Dating App for Gay, Bi, Trans & Queer People | Pride',
    description: 'Pride is an LGBTQ+ dating app for gay, lesbian, bi, trans, queer and non-binary adults. Match, chat free with matches and join Town Square.',
    h1: 'An LGBTQ+ dating app for the whole community',
    intro: 'Pride is a dating and chat app for gay, lesbian, bisexual, trans, queer and non-binary adults. Swipe, match, chat and meet the community in Town Square, on Android and iPhone.',
    related: ['/gay-chat-app', '/lesbian-dating-app', '/trans-dating-app', '/lgbtq-community-app', '/gay-dating-conversation-starters', '/gay-dating-safety-tips'],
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
        p('Planning a trip? Travel mode on Pride Gold lets you search for another city and see the people there as if you were already in town. Chat before you arrive, find out where the community meets, and switch back to your own location whenever you want.'),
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
    related: ['/lgbtq-dating-app', '/trans-dating-app', '/lgbtq-community-app', '/gay-dating-safety-tips'],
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
    related: ['/lgbtq-dating-app', '/lesbian-dating-app', '/lgbtq-community-app', '/gay-dating-safety-tips'],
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
    related: ['/gay-chat-app', '/lgbtq-dating-app', '/trans-dating-app', '/lesbian-dating-app'],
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
    updated: '2026-12-11',
    title: 'How to Start a Conversation on a Gay Dating App | Pride',
    description: 'How to start a conversation on a gay dating app: openers that get replies, what to avoid, and how to keep the chat going until you meet.',
    h1: 'How to start a conversation on a gay dating app',
    intro: 'You matched. Now what? The first message decides whether a match turns into a conversation. Here is what works, what to skip, and how to move from chat to a first date.',
    related: ['/gay-chat-app', '/lgbtq-dating-app', '/gay-dating-safety-tips', '/lgbtq-community-app'],
    sections: [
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
        ]),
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
    related: ['/lgbtq-dating-app', '/lesbian-dating-app', '/trans-dating-app', '/gay-chat-app'],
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
    updated: '2026-12-11',
    title: 'Private LGBTQ+ Dating If You\'re Not Out | Pride',
    description: 'How to date privately on Pride if you aren\'t out: what others can see, incognito mode, keeping your number private, and deleting your account.',
    h1: 'Private LGBTQ+ dating, if you aren\'t out',
    intro: 'Not everyone can be open about who they are, at home, at work or where they live. This page explains what other members can see on Pride, the privacy controls you have, and habits that keep your dating life private.',
    related: ['/gay-dating-safety-tips', '/gay-dating-app-india', '/lgbtq-dating-app', '/trans-dating-app'],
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
          'Turn off message previews on your lock screen in your phone\'s notification settings.',
          'Use your phone\'s app lock or a separate profile if others use your phone.',
          'Don\'t share intimate photos, your address or your workplace with someone you haven\'t met.',
          'If someone threatens to out you unless you pay, don\'t pay. Keep screenshots and report them in the app and to the police or your national cybercrime service. In India that is <a href="https://cybercrime.gov.in" rel="noopener">cybercrime.gov.in</a> or 1930.',
        ]),
        p('More advice in our <a href="/gay-dating-safety-tips">gay dating safety tips</a>.'),
      ].join('\n')],
    ],
    faq: [
      ['Can I use Pride without anyone knowing?', 'Other members see only the photos and details you add. With Plus or Gold, incognito mode hides you from swipe and Explore except to people you have liked. You can block anyone and delete your account anytime.'],
      ['What does incognito mode do on Pride?', 'While incognito mode is on, you don\'t appear in other members\' swipe deck or Explore, except to people you have liked. It is included with Pride Plus and Gold.'],
      ['Can people find my phone number on Pride?', 'No. Your number is never shown on your profile, contact details are blocked in Town Square, and free members can share them only after matching.'],
      ['What should I do if someone threatens to out me?', 'Stop replying and don\'t pay. Keep screenshots, block and report them in the app, and report it to the police or your national cybercrime service. In India, use cybercrime.gov.in or call 1930.'],
    ],
  },
  {
    slug: 'about',
    breadcrumb: 'About',
    updated: '2026-12-11',
    title: 'About Pride: LGBTQ+ Dating, Chat & Community App',
    description: 'Pride is a dating, chat and community app for LGBTQ+ adults, made in India and used worldwide. What Pride is, how it stays safe and how to reach us.',
    h1: 'About Pride',
    intro: 'Pride is a dating, chat and community app for gay, lesbian, bi, trans, queer and non-binary adults. It is made by a small team in India and used in many countries on Android and iPhone.',
    related: ['/lgbtq-dating-app', '/gay-chat-app', '/gay-dating-app-india', '/gay-dating-safety-tips'],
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
