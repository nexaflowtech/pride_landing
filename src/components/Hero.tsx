import { motion } from 'motion/react';
import StoreButtons from './StoreButtons';
import PhoneMock from './PhoneMock';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pt-12 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        >
          <p className="mb-6 text-sm text-ink-2">Free on Android and iPhone · 18+</p>
          <h1 className="max-w-[16ch] text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink md:text-[60px]">
            Gay dating, chat and community
          </h1>
          <p className="mt-6 max-w-[44ch] text-pretty text-lg leading-relaxed text-ink-2">
            Swipe, match and talk with gay, bi, trans and queer people near you, wherever you are. Every photo is
            checked by a moderator before anyone sees it.
          </p>
          <StoreButtons className="mt-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          className="relative isolate flex justify-center py-8 lg:justify-end lg:pr-8"
        >
          <div className="absolute inset-x-0 bottom-0 top-16 -z-10 rounded-[32px] bg-blush lg:inset-x-0" />
          <PhoneMock />
        </motion.div>
      </div>
    </section>
  );
}
