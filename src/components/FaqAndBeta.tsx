/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Plus, Minus, Star } from 'lucide-react';
import { handleSpotlightMouseMove } from '../utils';

export default function FaqAndBeta() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'When is the official launch?',
      answer: 'Pride is live on Google Play for Android and coming soon to the Apple App Store for iPhone. Download on Google Play now or join the waitlist above for iOS launch updates.',
    },
    {
      question: 'Is Pride free to use?',
      answer: 'The core community experience is free to use. We offer optional auto-renewable monthly subscriptions — Pride Plus and Pride Gold (including a 3-day free trial for eligible new iOS subscribers) — that you can manage or cancel anytime in your Apple Account or Google Play settings.',
    },
    {
      question: 'What makes Pride different from other apps?',
      answer: 'Strict 18+ adults-only standards, zero tolerance for nudity, pornography, or abuse, instant in-app block and report tools with 24-hour moderation action, and clear data & tracking controls.',
    },
    {
      question: 'How do I delete my account and data?',
      answer: 'You can delete your account anytime inside the app under Settings > Delete account, or by emailing info@nexaflowtech.com. Account data is deleted or anonymised within 30 days (subject to legal/safety retention). Remember to cancel active subscriptions in your Apple Account or Google Play settings.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-brand-surface-container-lowest overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* FAQ Column */}
          <div>
            <div className="text-left mb-10">
              <label className="font-geist text-xs font-bold text-brand-primary tracking-widest uppercase mb-3 block">
                CLEAR COMPREHENSION
              </label>
              <h2 className="font-geist text-4xl font-extrabold text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div
                    key={faq.question}
                    onMouseMove={handleSpotlightMouseMove}
                    className="glass-card rounded-2xl border border-white/5 bg-black/20"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-6 flex justify-between items-center text-left cursor-pointer"
                    >
                      <h4 className="font-geist font-bold text-lg text-white pr-2">
                        {faq.question}
                      </h4>
                      <div className="p-1 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors ml-4 shrink-0">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6">
                        <p className="font-sans text-sm text-brand-on-surface-variant leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Testimonials Column */}
          <div>
            <div className="text-left mb-10">
              <label className="font-geist text-xs font-bold text-brand-tertiary tracking-widest uppercase mb-3 block">
                REAL VOICES
              </label>
              <h2 className="font-geist text-4xl font-extrabold text-white">
                Voices from Beta
              </h2>
            </div>

            <div className="space-y-6">
              <div
                onMouseMove={handleSpotlightMouseMove}
                className="glass-card p-8 rounded-3xl border-l-4 border-brand-primary bg-gradient-to-tr from-brand-primary/5 to-transparent relative group hover:border-brand-primary/40"
              >
                <div className="absolute top-6 right-8 text-brand-primary/10 group-hover:text-brand-primary/20 transition-colors pointer-events-none">
                  <Star size={48} className="fill-current" />
                </div>

                <p className="italic text-lg text-white/95 leading-relaxed mb-6 font-sans">
                  "Finally, a social space that doesn't feel like a predatory market. I've met my best friend and an amazing D&D collective already."
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-primary/20 border-2 border-brand-primary">
                    <img
                      alt="Jordan S. Portrait"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA204GFoFXzBpP1EOA6yPL8fhJsbZ7Xfd8dC76-LrD8IdYpfC0CU6arVseQrDec5SwUAjboFb04wtYZ37NQLOTjuHmDGjDqZRwvdOJZwmitPFKOZCMECFfVPgxr0SHVYbrEEVoxFsQs6MsdEwwGKT_zJBl_6rZiqOoGkzXXBzgNUoMDzivMx8q-BkjOnZl0xvmzDfCm1DfmDSgtd9Y5q_MEKzdSJru4ejHBTpGvcRibJubVnxwed-AQLjL8rBHuH0GBpn15Avc38Q"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-geist font-bold text-white text-base">Jordan S.</p>
                    <p className="font-sans text-xs text-brand-on-surface-variant">Beta Member since Jan '24</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
