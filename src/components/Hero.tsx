import StoreButtons from './StoreButtons';
import PhoneMock from './PhoneMock';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pt-8 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-4 lg:pb-24">
        <div>
          <p className="mb-6 text-sm text-ink-2">Free on Android and iPhone · 18+</p>
          <h1 className="max-w-[16ch] text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink md:text-[60px]">
            Pride App: gay dating, chat and community
          </h1>
          <p className="mt-6 max-w-[44ch] text-pretty text-lg leading-relaxed text-ink-2">
            Swipe, match and talk with gay, bi, trans and queer people near you, wherever you are. Every photo is
            checked by a moderator before anyone sees it.
          </p>
          <StoreButtons className="mt-10" />
        </div>

        <div className="relative isolate flex justify-center py-8 lg:justify-end lg:pr-8">
          <div className="absolute inset-x-0 bottom-0 top-16 -z-10 rounded-[32px] bg-blush lg:inset-x-0" />
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}
