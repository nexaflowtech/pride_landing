import { navigateTo } from '../utils';

const guides = [
  { label: 'LGBTQ+ dating app', href: '/lgbtq-dating-app' },
  { label: 'Gay dating app', href: '/gay-dating-app' },
  { label: 'Gay chat app', href: '/gay-chat-app' },
  { label: 'Lesbian dating', href: '/lesbian-dating-app' },
  { label: 'Trans and non-binary dating', href: '/trans-dating-app' },
  { label: 'Bisexual dating', href: '/bisexual-dating-app' },
  { label: 'LGBTQ+ community', href: '/lgbtq-community-app' },
  { label: 'Gay dating in India', href: '/gay-dating-app-india' },
  { label: 'Dating safety tips', href: '/gay-dating-safety-tips' },
  { label: 'Private dating', href: '/private-lgbtq-dating-app' },
  { label: 'Conversation starters', href: '/gay-dating-conversation-starters' },
  { label: 'Travel dating', href: '/lgbtq-travel-dating-app' },
  { label: 'Grindr alternative', href: '/grindr-alternative' },
  { label: 'Is gay dating legal in India?', href: '/is-gay-dating-legal-in-india' },
  { label: 'Fake profiles and scams', href: '/spot-fake-profiles-dating-scams' },
  { label: 'All guides', href: '/guides' },
  { label: 'Pride blog', href: '/blog' },
];

const legal = [
  { label: 'Privacy policy', path: '/privacy' },
  { label: 'Terms of service', path: '/terms' },
  { label: 'Community guidelines', path: '/community-guidelines' },
  { label: 'Child safety', path: '/child-safety' },
  { label: 'Delete account', path: '/delete-account' },
  { label: 'Contact', path: '/contact' },
];

const linkCls = 'text-sm text-ink-2 transition-colors duration-150 hover:text-ink';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:px-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <img src="/pride-logo-96.webp" alt="" width={24} height={24} className="h-6 w-6" />
            <span className="text-base font-semibold text-ink">Pride</span>
          </div>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-ink-2">
            Gay dating and chat for adults 18 and over.
          </p>
          <a href="mailto:pride.helphub@gmail.com" className={`mt-4 inline-block ${linkCls}`}>
            pride.helphub@gmail.com
          </a>
          <a href="https://www.instagram.com/pride.chat/" target="_blank" rel="noopener me" className={`mt-3 block ${linkCls}`}>
            Instagram @pride.chat
          </a>
          <a href="/about" className={`mt-3 block ${linkCls}`}>
            About Pride
          </a>
          <a href="/editorial-standards" className={`mt-3 block ${linkCls}`}>
            Editorial standards
          </a>
        </div>

        <div>
          <p className="text-sm font-medium text-ink">Guides</p>
          <ul className="mt-4 space-y-3">
            {guides.map((g) => (
              <li key={g.href}><a href={g.href} className={linkCls}>{g.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-ink">Legal</p>
          <ul className="mt-4 space-y-3">
            {legal.map((l) => (
              <li key={l.path}>
                <a
                  href={l.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(l.path);
                  }}
                  className={linkCls}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-6 font-mono text-xs text-ink-3 md:px-8">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Pride
        </p>
      </div>
    </footer>
  );
}
