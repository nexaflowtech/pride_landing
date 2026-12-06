import { AppleLogo, GooglePlayLogo } from './StoreLogos';

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.nexaflowtech.pride';
export const IOS_URL = 'https://apps.apple.com/app/id6840616021';

type Size = 'sm' | 'md';

const sizes: Record<Size, { btn: string; icon: string; small: string; big: string; gap: string }> = {
  sm: { btn: 'h-10 gap-2 pl-3 pr-3.5 rounded-[8px]', icon: 'h-[18px] w-[18px]', small: 'text-[9px]', big: 'mt-0.5 text-[13px]', gap: 'gap-2' },
  md: { btn: 'h-12 gap-3 pl-4 pr-5 rounded-[10px]', icon: 'h-[22px] w-[22px]', small: 'text-[11px]', big: 'mt-1 text-[15px]', gap: 'gap-3' },
};

export default function StoreButtons({ className = '', size = 'md' }: { className?: string; size?: Size }) {
  const s = sizes[size];
  const btn = `inline-flex items-center bg-ink text-white transition-colors duration-150 hover:bg-[#2c2638] ${s.btn}`;
  return (
    <div className={`flex flex-wrap ${s.gap} ${className}`}>
      <a href={PLAY_URL} target="_blank" rel="noopener" className={btn} aria-label="Get it on Google Play">
        <GooglePlayLogo className={s.icon} />
        <span className="flex flex-col leading-none">
          <span className={`${s.small} uppercase tracking-[0.04em] text-white/75`}>Get it on</span>
          <span className={`${s.big} font-medium`}>Google Play</span>
        </span>
      </a>
      <a href={IOS_URL} target="_blank" rel="noopener" className={btn} aria-label="Download on the App Store">
        <AppleLogo className={`${s.icon} -mt-0.5`} />
        <span className="flex flex-col leading-none">
          <span className={`${s.small} text-white/75`}>Download on the</span>
          <span className={`${s.big} font-medium`}>App Store</span>
        </span>
      </a>
    </div>
  );
}
