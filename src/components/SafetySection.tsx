import { ImageUp, Flag, EyeOff, ShieldCheck, Trash2 } from 'lucide-react';
import { navigateTo } from '../utils';

const icon = { size: 18, strokeWidth: 1.5 } as const;

const items = [
  { Icon: ImageUp, title: 'Photos are checked first', body: 'A moderator approves every profile photo before other people can see it.' },
  { Icon: Flag, title: 'Block and report anywhere', body: 'From any profile or chat. Our team acts on abuse reports within 24 hours.' },
  { Icon: EyeOff, title: 'Contact details stay masked', body: 'Your phone number and email are never shown in full on your profile.' },
  { Icon: ShieldCheck, title: 'Adults only', body: 'Everyone confirms their date of birth at sign-up. Pride is strictly 18+.' },
  { Icon: Trash2, title: 'Leave any time', body: 'Delete your account and data from Settings whenever you want.' },
];

const links = [
  { label: 'Community guidelines', path: '/community-guidelines' },
  { label: 'Child safety standards', path: '/child-safety' },
  { label: 'Privacy policy', path: '/privacy' },
];

export default function SafetySection() {
  return (
    <section id="safety" className="border-y border-line bg-surface py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[44px]">
            Safe to be yourself
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-2">
            Pride has zero tolerance for nudity, hate speech, harassment and fake profiles. These are the tools
            that keep it that way.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            {links.map((l) => (
              <a
                key={l.path}
                href={l.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(l.path);
                }}
                className="text-sm font-medium text-rose-ink underline-offset-4 hover:underline"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-line">
          {items.map(({ Icon, title, body }) => (
            <li key={title} className="flex gap-4 py-6 first:pt-0 last:pb-0">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-ink-2">
                <Icon {...icon} />
              </span>
              <div>
                <h3 className="text-base font-medium text-ink">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
