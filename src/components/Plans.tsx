import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    note: 'Always free',
    lines: ['10 likes a day', '5 new chats in total', 'Unlimited matches and match chats', '5 Town Square messages a day'],
  },
  {
    name: 'Plus',
    note: 'Monthly',
    lines: ['50 likes a day', '10 new chats a day', 'See who liked and visited you', 'Unlimited Town Square', 'Incognito mode'],
  },
  {
    name: 'Gold',
    note: 'Monthly',
    lines: ['Unlimited likes', '50 new chats a day', 'See who liked and visited you', 'Travel mode and incognito mode'],
  },
  {
    name: 'VIP Pass',
    note: '7 days, one payment',
    lines: ['70 likes a day', '25 new chats a day', 'See who liked and visited you', 'Android, India only'],
  },
];

export default function Plans() {
  return (
    <section id="plans" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[44px]">
            Free to start, more when you want it
          </h2>
          <p className="mt-4 text-lg text-ink-2">
            Prices are shown in the app and depend on your country and store. Cancel any time.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <article
              key={p.name}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="text-lg font-medium text-ink">{p.name}</h3>
              <p className="mt-1 text-sm text-ink-3">{p.note}</p>
              <ul className="mt-6 space-y-3">
                {p.lines.map((l) => (
                  <li key={l} className="flex gap-2.5 text-sm text-ink-2">
                    <Check size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-ink-3" />
                    {l}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
