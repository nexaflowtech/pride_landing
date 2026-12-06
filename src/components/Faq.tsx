import { useState } from 'react';
import { Plus } from 'lucide-react';

// Keep these answers in step with the FAQPage JSON-LD in index.html.
const faqs = [
  {
    q: "What is Pride?",
    a: "Pride is a gay dating, chat and LGBTQ+ community app for adults (18+). You can match with gay, bi, trans and queer people near you, chat one to one, and talk with the whole community in Town Square. It is made by Nexaflow Tech Private Limited.",
  },
  {
    q: "Is Pride available on iPhone and Android?",
    a: "Yes. Pride is on Google Play for Android and on the Apple App Store for iPhone, under the name \"Pride - Gay Dating & Chat\".",
  },
  {
    q: "Is Pride free?",
    a: "Yes. Creating a profile, swiping, matching and chatting with your matches are free. Optional Pride Plus and Pride Gold subscriptions add more messages, more likes, who liked you and other features. You can cancel anytime in your Google Play or Apple account settings.",
  },
  {
    q: "Is Pride safe?",
    a: "Pride is for adults only. Photos are reviewed before others see them, nudity is not allowed, members can verify their profile with a selfie, and you can block and report anyone from their profile or chat. Reports are reviewed by our moderation team.",
  },
  {
    q: "Who is Pride for?",
    a: "Gay, bisexual, lesbian, trans, queer, non-binary and questioning adults looking for dates, friends or a community to talk to.",
  },
  {
    q: "How do I delete my Pride account?",
    a: "Open the app and go to Settings, then Delete account, or visit https://mypride.app/delete-account. You can also email pride.helphub@gmail.com.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-line bg-surface py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <h2 className="text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[44px]">Questions</h2>
          <p className="mt-4 text-lg text-ink-2">
            Anything else, write to{' '}
            <a href="mailto:pride.helphub@gmail.com" className="text-rose-ink underline-offset-4 hover:underline">
              pride.helphub@gmail.com
            </a>
          </p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-base font-medium text-ink">{f.q}</span>
                  <Plus
                    size={18}
                    strokeWidth={1.5}
                    className={`shrink-0 text-ink-2 transition-transform duration-150 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
                <div id={`faq-${i}`} hidden={!isOpen} className="pb-6 pr-10 text-sm leading-relaxed text-ink-2">
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
