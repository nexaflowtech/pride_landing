import { Heart, Eye, MessagesSquare, BadgeCheck } from 'lucide-react';
import { useAfterLoad } from '../useAfterLoad';

const icon = { size: 18, strokeWidth: 1.5 } as const;

// Moment: the real app, screen by screen
const screens = [
  { src: '/screens/explore.webp', w: 550, h: 1102, title: 'Explore nearby', body: 'Filter by online, nearby or verified', alt: 'Explore screen with a grid of nearby profiles and online badges' },
  { src: '/screens/chat.webp', w: 482, h: 958, title: 'Chat the way you text', body: 'Messages, voice notes, photos and read receipts', alt: 'Chat screen with messages and a voice note' },
  { src: '/screens/townsquare.webp', w: 483, h: 982, title: 'Town Square', body: 'One public chat room for the whole community', alt: 'Town Square public chat with messages and a shared photo' },
  { src: '/screens/profile.webp', w: 478, h: 953, title: 'Profiles with depth', body: 'Interests, identity and what you’re looking for', alt: 'Profile screen showing about me, interests and identity' },
];

const cards = [
  { Icon: Heart, title: 'Swipe and match', body: 'Like someone and if they like you back, it’s a match. Chats with your matches have no message limit.' },
  { Icon: Eye, title: 'See who’s interested', body: 'Find out who liked you and who opened your profile, so you know where to start.' },
  { Icon: MessagesSquare, title: 'Meet beyond matches', body: 'Post a message or a photo in Town Square and get talking with people you haven’t matched yet.' },
  { Icon: BadgeCheck, title: 'Verified profiles', body: 'Send a quick selfie to get the verified badge, and look for it on the people you talk to.' },
];

export default function Features() {
  // The screenshots load after the page, so they don't slow the hero on mobile.
  // The frame keeps its size meanwhile, so nothing moves when they appear.
  const loaded = useAfterLoad();
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[44px]">
            Everything you need to meet someone
          </h2>
          <p className="mt-4 text-lg text-ink-2">From the first like to the first voice note</p>
        </div>
      </div>

      <div className="no-scrollbar mt-12 overflow-x-auto">
        <ul className="mx-auto flex w-max gap-6 px-6 md:px-8 lg:w-full lg:max-w-6xl lg:justify-between">
          {screens.map((s) => (
            <li key={s.src} className="w-[220px] shrink-0 lg:w-[23%]">
              <div className="overflow-hidden rounded-[28px] border-[6px] border-ink bg-ink">
                {loaded ? (
                  <img
                    src={s.src.replace('.webp', '-440.webp')}
                    srcSet={`${s.src.replace('.webp', '-440.webp')} 440w, ${s.src} ${s.w}w`}
                    sizes="(min-width: 1024px) 23vw, 220px"
                    alt={s.alt}
                    width={s.w}
                    height={s.h}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[1/1.95] w-full rounded-[22px] object-cover object-top"
                  />
                ) : (
                  <div role="img" aria-label={s.alt} className="aspect-[1/1.95] w-full rounded-[22px] bg-ink" />
                )}
              </div>
              <h3 className="mt-4 text-base font-medium text-ink">{s.title}</h3>
              <p className="mt-1 text-sm text-ink-2">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {cards.map(({ Icon, title, body }) => (
          <article key={title} className="rounded-2xl border border-line bg-surface p-6">
            <span className="text-ink-2"><Icon {...icon} /></span>
            <h3 className="mt-4 text-base font-medium text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
