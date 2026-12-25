// Plain links to the main guide pages, so readers and search engines find them from the home page.
const links = [
  { href: '/gay-dating-app', label: 'Gay dating app', body: 'Dates and relationships: how Pride works and what is free.' },
  { href: '/lgbtq-dating-app', label: 'LGBTQ+ dating app', body: 'For gay, lesbian, bi, trans, queer and non-binary people.' },
  { href: '/gay-chat-app', label: 'Gay chat app', body: 'Free chat with your matches, photos, voice notes and Town Square.' },
  { href: '/lgbtq-community-app', label: 'LGBTQ+ community', body: 'Make gay and queer friends, not only dates.' },
  { href: '/gay-dating-safety-tips', label: 'Dating safety tips', body: 'How to stay safe online and when you meet someone.' },
  { href: '/gay-dating-app-india', label: 'Gay dating app in India', body: 'Indian pricing, UPI payments and privacy if you aren’t out.' },
  { href: '/grindr-alternative', label: 'Grindr alternative', body: 'How Pride compares with other gay dating apps.' },
];

export default function ExploreLinks() {
  return (
    <section id="explore" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[44px]">
          Explore Pride
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-2">
          Pride is a dating, chat and community app for gay, lesbian, bi, trans, queer and non-binary adults, made in
          India and free on Android and iPhone. Making a profile, matching and chatting with your matches are free;
          Plus, Gold and the India VIP Pass are optional. Pride is not connected to other apps called MyPride or to
          Pride Mobility. Read more <a href="/about" className="text-rose-ink underline underline-offset-4">about Pride</a>.
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {links.map((l) => (
            <li key={l.href} className="border-b border-line py-4">
              <a href={l.href} className="text-base font-medium text-rose-ink underline-offset-4 hover:underline">
                {l.label}
              </a>
              <p className="mt-1 text-sm leading-relaxed text-ink-2">{l.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
