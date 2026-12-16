import { useEffect, useState } from 'react';
import { useAfterLoad } from '../useAfterLoad';
import { Heart, X, MapPin, BadgeCheck } from 'lucide-react';

/**
 * Current app screenshots go in public/screens/. When the list is empty the phone
 * shows the home swipe card drawn in code, in the app's own colours.
 */
export const SCREENSHOTS: { src: string; alt: string }[] = [
  { src: '/screens/home.webp', alt: 'Pride home screen with a verified profile card and Like and Pass buttons' },
  { src: '/screens/explore.webp', alt: 'Explore screen with a grid of nearby profiles and online badges' },
  { src: '/screens/chat.webp', alt: 'Chat screen with messages and a voice note' },
  { src: '/screens/townsquare.webp', alt: 'Town Square public chat with messages and a shared photo' },
  { src: '/screens/profile.webp', alt: 'Profile screen showing about me, interests and identity' },
];

const SLIDE_MS = 3200;

/** Cycles through the screenshots. Stays on the first one for people who prefer reduced motion. */
function useSlide(count: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [count]);
  return index;
}

function Avatar({ initials, from, to, size }: { initials: string; from: string; to: string; size: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, fontSize: size * 0.36, background: `linear-gradient(140deg, ${from}, ${to})` }}
    >
      {initials}
    </span>
  );
}

function SwipeScreen() {
  return (
    <div className="flex h-full flex-col bg-paper px-3 pb-4 pt-10">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="text-[15px] font-semibold text-ink">Pride</span>
        <span className="text-[11px] text-ink-3">Mumbai</span>
      </div>

      <div className="relative flex-1 overflow-hidden rounded-[20px]" style={{ background: 'linear-gradient(160deg, #ff7aa8 0%, #ff2a85 45%, #ff5e68 100%)' }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[88px] font-semibold leading-none text-white/90">A</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-16 text-white">
          <div className="mb-1 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3ddc97]" />
            <span className="text-[11px] text-white/85">Online now</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[22px] font-semibold leading-tight">Arjun, 26</span>
            <BadgeCheck size={18} strokeWidth={1.75} className="text-white" />
          </div>
          <div className="mt-1 flex items-center gap-1 text-[12px] text-white/80">
            <MapPin size={12} strokeWidth={1.75} />
            Bandra · 3 km away
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-6">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-ink-2">
          <X size={20} strokeWidth={1.75} />
        </span>
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose text-white">
          <Heart size={22} strokeWidth={1.75} className="fill-current" />
        </span>
      </div>
    </div>
  );
}

export default function PhoneMock() {
  const shot = SCREENSHOTS[0];
  const loaded = useAfterLoad();
  const active = useSlide(loaded ? SCREENSHOTS.length : 1);
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="relative aspect-[452/868] overflow-hidden rounded-[44px] border-[10px] border-ink bg-ink shadow-[0_24px_48px_-24px_rgba(23,19,33,0.35)]">
        {!shot && <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />}
        <div className="h-full overflow-hidden rounded-[34px]">
          {shot ? (
            <div className="relative h-full w-full">
              {(loaded ? SCREENSHOTS : SCREENSHOTS.slice(0, 1)).map((s, i) => (
                <img
                  key={s.src}
                  src={i === 0 ? s.src : s.src.replace('.webp', '-440.webp')}
                  alt={s.alt}
                  width={452}
                  height={868}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  decoding={i === 0 ? 'sync' : 'async'}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </div>
          ) : (
            <SwipeScreen />
          )}
        </div>
      </div>

      {/* Moment: the match lands */}
      <div aria-hidden={active !== 0} className={`absolute -left-2 top-[30%] w-[200px] transition-opacity duration-500 ease-out ${active === 0 ? 'opacity-100' : 'pointer-events-none opacity-0'} rounded-2xl border border-line bg-surface p-4 shadow-[0_12px_32px_-12px_rgba(23,19,33,0.25)] sm:-left-24 sm:w-[208px]`}>
        <div className="mb-3 flex items-center">
          <Avatar initials="R" from="#7c8cff" to="#4f6bff" size={36} />
          <span className="-ml-2 rounded-full ring-2 ring-surface">
            <Avatar initials="A" from="#ff7aa8" to="#ff2a85" size={36} />
          </span>
        </div>
        <p className="text-sm font-medium text-ink">You and Aarav matched</p>
        <p className="mt-1 text-xs text-ink-2">Say hi, matched chats have no limit</p>
      </div>
    </div>
  );
}
