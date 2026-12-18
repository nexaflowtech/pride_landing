/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, FileText, Scale, Users, Mail, Trash2, Clipboard, Check, ChevronRight, ArrowLeft } from 'lucide-react';
import { navigateTo, setPageMeta } from '../utils';
import { legalRouteFor } from '../routes';

const CONTACT_EMAIL = 'pride.helphub@gmail.com';
const COMPANY_NAME = 'Nexaflow Tech Private Limited';
const LAST_UPDATED = 'November 30, 2026';

interface PageItem {
  id: string;
  label: string;
  path: string;
  aliases?: string[];
  icon: any;
}

const PAGES: PageItem[] = [
  { id: 'child-safety', label: 'Child Safety Standards', path: '/child-safety', icon: ShieldAlert },
  { id: 'privacy-policy', label: 'Privacy Policy', path: '/privacy', aliases: ['/privacy-policy'], icon: FileText },
  { id: 'terms', label: 'Terms of Service', path: '/terms', icon: Scale },
  { id: 'community-guidelines', label: 'Community Guidelines', path: '/community-guidelines', icon: Users },
  { id: 'delete-account', label: 'Delete Account', path: '/delete-account', icon: Trash2 },
  { id: 'contact', label: 'Contact Us', path: '/contact', icon: Mail },
];

function normalizePath(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

function pageForPath(path: string): PageItem | undefined {
  const p = normalizePath(path);
  return PAGES.find((pg) => pg.path === p || (pg.aliases && pg.aliases.includes(p)));
}

export default function LegalPages({ initialPath }: { initialPath: string }) {
  const [activeTab, setActiveTab] = useState(() => pageForPath(initialPath)?.id ?? 'child-safety');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  // Sync active page with the URL pathname
  useEffect(() => {
    const handleLocationChange = () => {
      const matchedPage = pageForPath(window.location.pathname);
      if (matchedPage) {
        setActiveTab(matchedPage.id);
        const meta = legalRouteFor(matchedPage.path);
        if (meta) setPageMeta(meta);
      }
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => {
      setCopiedEmail(null);
    }, 2000);
  };

  const renderEmailBadge = (email = CONTACT_EMAIL) => (
    <div className="bg-sunk border border-line px-4 py-2 rounded-xl flex items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="text-xs font-mono text-brand-primary select-all hover:underline"
      >
        {email}
      </a>
      <button
        onClick={() => handleCopyEmail(email)}
        className="text-brand-on-surface-variant/50 hover:text-brand-primary p-1.5 transition-colors cursor-pointer"
        title="Copy Email"
        type="button"
      >
        {copiedEmail === email ? <Check size={14} className="text-brand-tertiary" /> : <Clipboard size={14} />}
      </button>
    </div>
  );

  const handleTabChange = (page: PageItem) => {
    setActiveTab(page.id);
    navigateTo(page.path);
  };

  return (
    <div className="min-h-screen bg-paper text-ink pt-28 pb-24 px-6 md:px-8">

      <div className="max-w-6xl mx-auto">
        
        {/* Back Link to Landing Page */}
        <div className="mb-8">
          <button
            onClick={() => navigateTo('/')}
            className="flex items-center gap-2 text-brand-on-surface-variant hover:text-brand-primary transition-colors duration-300 font-semibold group cursor-pointer text-sm"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
        </div>

        {/* Page Title Header */}
        <header className="mb-12">
          <p className="font-geist text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-ink">
            PRIDE Document Center
          </p>
          <p className="text-brand-on-surface-variant text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
            Welcome to the PRIDE Legal Hub, operated by {COMPANY_NAME}. These are our policies for keeping our community safe.
          </p>
        </header>

        {/* Split Sidebar & Content Area */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Navigation Sidebar (Desktop) / Horizontal Scroller (Mobile) */}
          <aside className="w-full lg:w-1/4 flex flex-col gap-2 shrink-0">
            {/* Mobile horizontal scroller wrapper */}
            <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 gap-2 scrollbar-none no-scrollbar snap-x snap-mandatory">
              {PAGES.map((page) => {
                const IconComponent = page.icon;
                const isActive = activeTab === page.id;

                return (
                  <button
                    key={page.id}
                    onClick={() => handleTabChange(page)}
                    className={`flex items-center gap-3 px-5 py-4 rounded-[10px] text-sm font-medium whitespace-nowrap cursor-pointer transition-colors duration-150 snap-center ${
                      isActive
                        ? 'bg-surface border border-line-strong text-ink'
                        : 'border border-transparent text-ink-2 hover:text-ink hover:bg-sunk'
                    }`}
                  >
                    <IconComponent
                      size={18}
                      className={`transition-colors duration-300 ${isActive ? 'text-brand-primary' : 'text-brand-on-surface-variant/60'}`}
                    />
                    <span>{page.label}</span>
                    <ChevronRight
                      size={14}
                      className={`hidden lg:block ml-auto transition-transform duration-300 ${isActive ? 'translate-x-0.5 text-brand-primary' : 'opacity-0'}`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Document Panel */}
          <div className="w-full lg:w-3/4 bg-surface border border-line rounded-[20px] p-6 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-8 font-sans leading-relaxed"
              >
                
                {activeTab === 'child-safety' && (
                  <>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                          Policy Compliance
                        </span>
                        <span className="text-xs text-brand-on-surface-variant/60 font-mono">
                          Last Updated: December 7, 2026
                        </span>
                      </div>
                      <h1 className="font-geist text-3xl font-semibold text-ink tracking-tight">
                        Child Safety Standards
                      </h1>
                    </div>

                    <section className="bg-brand-primary-container/10 border border-brand-primary-container/30 p-5 rounded-2xl">
                      <h3 className="text-brand-primary font-semibold mb-2">Our Commitment</h3>
                      <p className="text-brand-on-background/90 text-sm">
                        These standards apply to the Pride - Gay Dating &amp; Chat app (Google Play package com.nexaflowtech.pride, also available on the Apple App Store) and to mypride.app, operated by {COMPANY_NAME}. Pride is committed to providing a safe, respectful, and inclusive environment for adults. We maintain a zero-tolerance policy toward Child Sexual Abuse and Exploitation (CSAE), Child Sexual Abuse Material (CSAM), grooming, and any activity that exploits or endangers children.
                      </p>
                    </section>

                    <section className="space-y-4">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Zero-Tolerance Policy
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        The following activities are strictly prohibited within the PRIDE ecosystem:
                      </p>
                      <ul className="space-y-3">
                        {[
                          "Uploading, sharing, requesting, or distributing Child Sexual Abuse Material (CSAM).",
                          "Grooming or attempting to exploit minors.",
                          "Using PRIDE to facilitate child exploitation.",
                          "Soliciting or encouraging minors to engage in sexual activity.",
                          "Impersonating minors or misrepresenting age.",
                          "Promoting organizations or content that exploit children."
                        ].map((item, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-brand-on-surface-variant">
                            <span className="text-brand-primary font-semibold select-none">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-700 text-xs">
                        Any account found engaging in these activities will be permanently suspended and, where appropriate, reported to relevant law enforcement authorities and child protection organizations.
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Age Requirement
                      </h3>
                      <ul className="space-y-2 text-sm text-brand-on-surface-variant">
                        <li className="flex gap-2">
                          <span className="text-brand-primary">•</span>
                          <span>PRIDE is intended only for users who are 18 years of age or older.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary">•</span>
                          <span>Anyone under 18 is prohibited from creating an account or using the application.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary">•</span>
                          <span>Accounts suspected of belonging to minors may be removed immediately.</span>
                        </li>
                      </ul>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Reporting
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        Users can report the following items directly in the app or via email:
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {["Underage users", "Grooming", "Child exploitation", "Illegal content", "Safety concerns"].map((item, idx) => (
                          <div key={idx} className="bg-brand-surface-container-high/50 border border-line px-4 py-2.5 rounded-xl text-xs font-semibold text-brand-on-surface-variant text-center">
                            {item}
                          </div>
                        ))}
                      </div>
                      <p className="text-brand-on-surface-variant/80 text-xs italic mt-2">
                        Reports are reviewed promptly, and we act on abuse and safety reports within 24 hours.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Content Moderation
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        PRIDE uses:
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        {[
                          "User reporting tools",
                          "Human moderation",
                          "Review of every profile photo before other members can see it",
                          "Account review procedures"
                        ].map((m, idx) => (
                          <div key={idx} className="bg-sunk p-3 rounded-xl border border-line flex gap-2.5 items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"></span>
                            <span className="text-brand-on-surface-variant/90 text-xs">{m}</span>
                          </div>
                        ))}
                      </div>
                      <p className="text-brand-on-surface-variant text-sm mt-2">
                        to detect and remove policy-violating content.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Reporting to Authorities and Legal Compliance
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        When we become aware of child sexual abuse material or child exploitation on Pride, we remove the content, permanently ban the account, and report it to the appropriate authorities, including India&apos;s National Cybercrime Reporting Portal (cybercrime.gov.in) and, where the content relates to the United States, the National Center for Missing &amp; Exploited Children (NCMEC) CyberTipline.
                      </p>
                      <p className="text-brand-on-surface-variant text-sm">
                        We comply with applicable child safety laws, including India&apos;s Protection of Children from Sexual Offences (POCSO) Act and Information Technology Act, and cooperate with law enforcement agencies investigating child exploitation.
                      </p>
                    </section>

                    <section className="space-y-4 pt-4 border-t border-line">
                      <h3 className="font-geist text-lg font-semibold text-ink">
                        Child Safety Point of Contact
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        Our designated Child Safety Officer is responsible for our CSAE and CSAM prevention practices and can discuss them and our compliance with child safety policies and laws. To report a child safety concern, or for questions about these standards, contact the Child Safety Officer at the email below.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-sunk border border-line p-4 rounded-2xl relative group">
                          <span className="text-[10px] font-semibold text-brand-on-surface-variant/50 block">Designated contact</span>
                          <span className="text-ink font-semibold text-sm">Child Safety Officer, {COMPANY_NAME}</span>
                        </div>
                        <div className="bg-sunk border border-line p-4 rounded-2xl relative group flex justify-between items-center">
                          <div>
                            <span className="text-[10px] font-semibold text-brand-on-surface-variant/50 block">Child Safety Officer email</span>
                            <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-primary font-mono text-xs select-all hover:underline">{CONTACT_EMAIL}</a>
                          </div>
                          <button
                            onClick={() => handleCopyEmail(CONTACT_EMAIL)}
                            className="text-brand-on-surface-variant/50 hover:text-brand-primary p-2 transition-colors cursor-pointer"
                            title="Copy Email"
                            type="button"
                          >
                            {copiedEmail === CONTACT_EMAIL ? <Check size={16} className="text-brand-tertiary" /> : <Clipboard size={16} />}
                          </button>
                        </div>
                      </div>
                    </section>
                  </>
                )}

                {activeTab === 'privacy-policy' && (
                  <>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                          Legal Document
                        </span>
                        <span className="text-xs text-brand-on-surface-variant/60 font-mono">
                          Last Updated: {LAST_UPDATED}
                        </span>
                      </div>
                      <h1 className="font-geist text-3xl font-semibold text-ink tracking-tight">
                        Privacy Policy
                      </h1>
                      <p className="text-brand-on-surface-variant text-sm mt-3">
                        Pride is operated by <span className="text-ink font-semibold">{COMPANY_NAME}</span>. This Privacy Policy explains how we collect, use, share, and protect your information across our iOS app, Android app, and website.
                      </p>
                    </div>

                    <section className="space-y-4">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Information we collect
                      </h3>
                      <ul className="space-y-3 text-sm text-brand-on-surface-variant leading-relaxed">
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>
                            <strong className="text-ink">Account details:</strong> your name, email address and phone number. If you use Sign in with Apple, we receive the details you choose to share.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>
                            <strong className="text-ink">Sensitive information:</strong> your sexual orientation and identity, as you describe them in your profile.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>
                            <strong className="text-ink">Location:</strong> your precise location, to show people nearby and the distance between you.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>
                            <strong className="text-ink">Content:</strong> your profile, bio, interests, photos and videos, messages, voice messages and community posts.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>
                            <strong className="text-ink">Identifiers:</strong> your user ID and device identifiers, including your advertising identifier if you allow tracking.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>
                            <strong className="text-ink">Purchases:</strong> your subscription history. Apple processes payments on iPhone (and Google Play processes payments on Android), and we do not receive your card details.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>
                            <strong className="text-ink">Usage and diagnostics:</strong> how you use the app, IP address, device information and crash reports.
                          </span>
                        </li>
                      </ul>
                    </section>

                    <section className="space-y-3 bg-sunk border border-line p-5 rounded-2xl">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Sensitive information and location
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        We use your sexual orientation and location only to run Pride, including showing and recommending profiles. Where the law requires it, we ask for your consent first. You can withdraw it by removing the information from your profile, turning off location in iPhone or device Settings, or deleting your account. Some features will not work without this information. We do not use your sexual orientation for advertising.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        How We Use Your Information
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        We use your information to:
                      </p>
                      <ul className="space-y-2 text-sm text-brand-on-surface-variant">
                        {[
                          "Provide our services",
                          "Match users",
                          "Improve safety",
                          "Detect fraud",
                          "Moderate content",
                          "Process subscriptions",
                          "Improve the application"
                        ].map((use, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-brand-primary">•</span>
                            <span>{use}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Content Moderation
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        Uploaded content may be reviewed to:
                      </p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-brand-on-surface-variant">
                        {["Detect spam", "Prevent abuse", "Remove illegal content", "Protect user safety", "Enforce our policies"].map((item, idx) => (
                          <li key={idx} className="bg-sunk border border-line px-3 py-2 rounded-lg flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="space-y-4 bg-sunk border border-brand-primary/20 p-5 md:p-6 rounded-2xl">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Advertising and Meta
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        Pride is operated by {COMPANY_NAME}. We advertise Pride on Meta's services, such as Facebook and Instagram, and use the Facebook SDK, provided by Meta Platforms, to measure how well those ads work and to improve who sees them.
                      </p>

                      <div className="space-y-2">
                        <h4 className="font-geist text-base font-semibold text-ink">What Meta may receive</h4>
                        <ul className="space-y-2 text-sm text-brand-on-surface-variant">
                          <li className="flex gap-2">
                            <span className="text-brand-primary">•</span>
                            <span>Device identifiers, including your device's advertising identifier if you allow tracking</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-brand-primary">•</span>
                            <span>App activity, such as installing the app, completing registration, and purchasing a subscription</span>
                          </li>
                          <li className="flex gap-2">
                            <span className="text-brand-primary">•</span>
                            <span>Device and network information, such as device model, operating system, language, and IP address</span>
                          </li>
                        </ul>
                        <p className="text-brand-on-surface-variant text-sm leading-relaxed pt-1">
                          We do not send Meta your sexual orientation, profile details, photos, messages, or precise location. However, Meta can learn that you use Pride, which is a dating app for gay, bisexual, and queer people. This may suggest your sexual orientation.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-geist text-base font-semibold text-ink">Your choice</h4>
                        <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                          On iOS, we ask your permission before tracking you. If you decline, you can still use Pride, and we do not send Meta data for tracking.
                        </p>
                        <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                          You can change your choice at any time in <span className="text-ink font-medium">Settings &gt; Privacy &amp; Security &gt; Tracking</span>. You can also manage ad preferences in your Meta account.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-geist text-base font-semibold text-ink">Legal basis and withdrawal</h4>
                        <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                          Where the law requires it, we share this data only with your consent. You can withdraw consent at any time. Withdrawal does not affect processing that happened before it.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-geist text-base font-semibold text-ink">Meta's use of data</h4>
                        <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                          Meta handles data under its own privacy policy:{' '}
                          <a
                            href="https://www.facebook.com/privacy/policy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-primary underline hover:text-ink transition-colors break-all"
                          >
                            https://www.facebook.com/privacy/policy
                          </a>
                          . Data may be processed outside your country.
                        </p>
                      </div>
                    </section>

                    <section className="space-y-3 bg-brand-surface-container-high/40 border border-line p-5 rounded-2xl">
                      <h3 className="font-geist text-lg font-semibold text-ink flex items-center gap-2">
                        <ShieldAlert size={18} className="text-brand-primary" />
                        Child Safety
                      </h3>
                      <p className="text-brand-on-surface-variant text-xs leading-relaxed">
                        PRIDE is for adults aged 18+ only. Accounts suspected of belonging to minors may be removed. Any CSAE-related content is immediately removed and may be reported to appropriate authorities.
                      </p>
                    </section>

                    <section className="space-y-4">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Who receives your information
                      </h3>
                      <ul className="space-y-3 text-sm text-brand-on-surface-variant leading-relaxed">
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span><strong className="text-ink">Other users:</strong> they can see your profile, what you send them and what you post.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span><strong className="text-ink">Google Firebase:</strong> hosting, database, sign-in and notifications.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span><strong className="text-ink">Apple:</strong> payments and Sign in with Apple.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span><strong className="text-ink">Meta:</strong> only as described under "Advertising and Meta".</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span><strong className="text-ink">Authorities:</strong> when the law requires it, or to protect someone's safety.</span>
                        </li>
                      </ul>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        We do not sell your personal information. We use reasonable technical and organisational measures to protect it.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        How long we keep it
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        We keep your information while your account is open. After you delete your account, we delete or anonymise it within 30 days. We may keep records needed for legal, safety or fraud-prevention reasons for up to 1 year (or longer if required by law).
                      </p>
                    </section>

                    <section id="delete-account" className="space-y-3 bg-sunk border border-brand-primary/20 p-5 rounded-2xl">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Deleting your account and your rights
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        To delete your account in the app, go to <span className="text-ink font-semibold">Settings &gt; Delete account</span>. You can also email{' '}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-primary hover:underline font-mono text-xs">
                          {CONTACT_EMAIL}
                        </a>
                        . Deleting your account does not cancel a subscription, so cancel it in your Apple Account settings (or Google Play subscription settings).
                      </p>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        You can ask to see, correct or delete your information, or withdraw consent, by emailing{' '}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-primary hover:underline font-mono text-xs">
                          {CONTACT_EMAIL}
                        </a>
                        . We reply within 30 days.
                      </p>
                    </section>

                    <section className="space-y-3 pt-4 border-t border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="text-ink font-semibold text-sm">Contact</h4>
                        <p className="text-brand-on-surface-variant/60 text-xs">For privacy requests, including deletion, email {CONTACT_EMAIL}.</p>
                      </div>
                      {renderEmailBadge(CONTACT_EMAIL)}
                    </section>
                  </>
                )}

                {activeTab === 'terms' && (
                  <>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                          Agreement
                        </span>
                        <span className="text-xs text-brand-on-surface-variant/60 font-mono">
                          Last Updated: {LAST_UPDATED}
                        </span>
                      </div>
                      <h1 className="font-geist text-3xl font-semibold text-ink tracking-tight">
                        Terms of Service
                      </h1>
                    </div>

                    <p className="text-brand-on-surface-variant text-sm">
                      By using PRIDE, operated by <span className="text-ink font-semibold">{COMPANY_NAME}</span>, you agree to these Terms.
                    </p>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Eligibility
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        You must:
                      </p>
                      <ul className="space-y-2 text-sm text-brand-on-surface-variant">
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>Be at least 18 years old.</span></li>
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>Provide accurate information.</span></li>
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>Comply with applicable laws.</span></li>
                      </ul>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Subscriptions &amp; In-App Purchases
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        PRIDE offers optional auto-renewable monthly subscriptions, including Pride Plus and Pride Gold:
                      </p>
                      <ul className="space-y-2 text-sm text-brand-on-surface-variant">
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>Payment is charged to your Apple App Store or Google Play account upon confirmation of purchase, or when a free trial ends.</span></li>
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>Subscriptions automatically renew each billing period unless auto-renew is turned off at least 24 hours before the end of the current period.</span></li>
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>Your account is charged for renewal within 24 hours prior to the end of the current period.</span></li>
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>You can manage or cancel your subscription at any time in your Apple Account or Google Play subscription settings.</span></li>
                        <li className="flex gap-2"><span className="text-brand-primary">•</span><span>Refunds are processed by the Apple App Store or Google Play Store under their respective policies.</span></li>
                      </ul>
                    </section>

                    <section className="space-y-3 bg-sunk border border-line p-5 rounded-2xl">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Free trial and renewal
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        In the iPhone app, new subscribers get one 3-day free trial across Pride Plus and Pride Gold. When the trial ends, your subscription renews automatically each month at the price shown in the app. To avoid being charged, cancel at least 24 hours before the trial ends. On your iPhone, go to <span className="text-ink font-semibold">Settings</span>, tap your name, then <span className="text-ink font-semibold">Subscriptions</span>.
                      </p>
                    </section>

                    <section className="space-y-3 bg-red-50 border border-red-200 p-5 rounded-2xl">
                      <h3 className="font-geist text-xl font-semibold text-red-200 border-b border-red-200 pb-2">
                        Zero tolerance for objectionable content and abuse
                      </h3>
                      <p className="text-red-800 text-sm">
                        Pride has zero tolerance for objectionable content and abusive users. You may not post or send:
                      </p>
                      <ul className="space-y-2 text-sm text-red-800">
                        {[
                          "nudity, pornography or sexually explicit content",
                          "hate speech, harassment, threats or violence",
                          "content that exploits or endangers children",
                          "scams, spam or offers of paid sexual services",
                          "anything illegal"
                        ].map((rule, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-red-700 shrink-0">•</span>
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-red-800 text-sm leading-relaxed pt-1">
                        We act on reports within 24 hours. We remove content that breaks these rules and suspend or permanently ban the person responsible. We may report illegal or dangerous behaviour to the authorities.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Prohibited Conduct
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        Users may not:
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-brand-on-surface-variant">
                        {[
                          "Harass others",
                          "Share illegal content",
                          "Upload copyrighted material without permission",
                          "Spam",
                          "Impersonate others",
                          "Engage in fraud",
                          "Promote violence",
                          "Use automated bots",
                          "Violate child safety policies"
                        ].map((cond, idx) => (
                          <div key={idx} className="bg-sunk border border-line p-3 rounded-xl flex gap-2 items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0"></span>
                            <span>{cond}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3 bg-red-50 border border-red-200 p-5 rounded-2xl">
                      <h3 className="font-geist text-lg font-semibold text-red-700 flex items-center gap-2">
                        <ShieldAlert size={18} />
                        Child Safety
                      </h3>
                      <p className="text-red-200/90 text-xs">
                        PRIDE has zero tolerance for CSAE, CSAM, grooming, child exploitation. Violations result in permanent account termination and may be reported to law enforcement.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Account Suspension
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm">
                        We may suspend or terminate accounts that violate these Terms.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Disclaimer
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm italic">
                        The service is provided "as is" without warranties.
                      </p>
                    </section>

                    <section className="space-y-3 pt-4 border-t border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="text-ink font-semibold text-sm">Contact</h4>
                        <p className="text-brand-on-surface-variant/60 text-xs">For legal claims, billing inquiries, or copyright disputes.</p>
                      </div>
                      {renderEmailBadge(CONTACT_EMAIL)}
                    </section>
                  </>
                )}

                {activeTab === 'community-guidelines' && (
                  <>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                          Community Standards
                        </span>
                        <span className="text-xs text-brand-on-surface-variant/60 font-mono">
                          Last Updated: {LAST_UPDATED}
                        </span>
                      </div>
                      <h1 className="font-geist text-3xl font-semibold text-ink tracking-tight">
                        Community Guidelines
                      </h1>
                    </div>

                    <p className="text-sm font-semibold text-brand-primary">
                      Help us keep PRIDE safe.
                    </p>

                    <section className="space-y-3 bg-sunk border border-line p-5 rounded-2xl">
                      <h3 className="font-geist text-lg font-semibold text-ink">No nudity or sexual content</h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        Do not post or send nude, pornographic or sexually explicit photos, videos or messages. Do not offer or ask for paid sexual services.
                      </p>
                    </section>

                    <section className="space-y-3 bg-sunk border border-line p-5 rounded-2xl">
                      <h3 className="font-geist text-lg font-semibold text-ink">Blocking</h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        You can block anyone from their profile or your chat. A blocked person can no longer see your profile or message you.
                      </p>
                    </section>

                    <section className="space-y-3 bg-sunk border border-line p-5 rounded-2xl">
                      <h3 className="font-geist text-lg font-semibold text-ink">What happens when rules are broken</h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        We remove content that breaks these rules. Accounts may be suspended or banned permanently. We may report illegal or dangerous behaviour to the authorities.
                      </p>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      <div className="bg-sunk border border-line p-4 rounded-xl space-y-1">
                        <h4 className="text-ink font-semibold text-sm">Be Respectful</h4>
                        <p className="text-brand-on-surface-variant/80 text-xs">Treat everyone with kindness.</p>
                      </div>

                      <div className="bg-sunk border border-line p-4 rounded-xl space-y-1">
                        <h4 className="text-ink font-semibold text-sm">No Hate Speech</h4>
                        <p className="text-brand-on-surface-variant/80 text-xs">Discrimination based on race, religion, nationality, disability, gender identity, or sexual orientation is prohibited.</p>
                      </div>

                      <div className="bg-sunk border border-line p-4 rounded-xl space-y-1">
                        <h4 className="text-ink font-semibold text-sm">No Harassment</h4>
                        <p className="text-brand-on-surface-variant/80 text-xs">Bullying, threats, stalking, or intimidation are prohibited.</p>
                      </div>

                      <div className="bg-sunk border border-line p-4 rounded-xl space-y-1">
                        <h4 className="text-ink font-semibold text-sm">No Fake Profiles</h4>
                        <p className="text-brand-on-surface-variant/80 text-xs">Impersonation is not allowed.</p>
                      </div>

                      <div className="bg-sunk border border-line p-4 rounded-xl space-y-1">
                        <h4 className="text-ink font-semibold text-sm">No Scams</h4>
                        <p className="text-brand-on-surface-variant/80 text-xs">Fraud, phishing, or financial scams are prohibited.</p>
                      </div>

                      <div className="bg-sunk border border-line p-4 rounded-xl space-y-1">
                        <h4 className="text-ink font-semibold text-sm">No Illegal Content</h4>
                        <p className="text-brand-on-surface-variant/80 text-xs">Illegal content of any kind is prohibited.</p>
                      </div>

                    </div>

                    <section className="bg-sunk border border-line p-4 rounded-xl space-y-2">
                      <h4 className="text-ink font-semibold text-sm">Adult Platform</h4>
                      <p className="text-brand-on-surface-variant text-xs">
                        PRIDE is for adults aged 18+ only.
                      </p>
                    </section>

                    <section className="bg-red-50 border border-red-200 p-5 rounded-2xl">
                      <h4 className="text-red-700 font-semibold text-sm mb-1">Child Safety</h4>
                      <p className="text-red-200/80 text-xs">
                        We maintain a zero-tolerance policy for child exploitation, grooming, CSAM, CSAE. Violations are permanently banned and may be reported to authorities.
                      </p>
                    </section>

                    <section className="space-y-3 pt-4 border-t border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="text-ink font-semibold text-sm mb-1">Reporting</h4>
                        <p className="text-brand-on-surface-variant/80 text-xs leading-relaxed max-w-xl">
                          Report a person, photo, message or post using the Report button on their profile, in chat, or on a post, or email{' '}
                          <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-primary hover:underline font-mono">
                            {CONTACT_EMAIL}
                          </a>
                          . We act on reports within 24 hours. If you are in immediate danger, contact local emergency services.
                        </p>
                      </div>
                      {renderEmailBadge(CONTACT_EMAIL)}
                    </section>
                  </>
                )}

                {activeTab === 'delete-account' && (
                  <>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                          Account &amp; Data Control
                        </span>
                        <span className="text-xs text-brand-on-surface-variant/60 font-mono">
                          Last Updated: {LAST_UPDATED}
                        </span>
                      </div>
                      <h1 className="font-geist text-3xl font-semibold text-ink tracking-tight">
                        Delete Your Account &amp; Data
                      </h1>
                      <p className="text-brand-on-surface-variant text-sm mt-3">
                        Pride is operated by <span className="text-ink font-semibold">{COMPANY_NAME}</span>. You can delete your Pride account and associated personal data either directly inside the mobile app or by submitting an email request.
                      </p>
                      <p className="text-brand-on-surface-variant text-sm mt-3">
                        This page is for the Pride app by mypride.app. If you use a different app, such as PridePair or another app with a similar name, delete your account from that app's own settings or website.
                      </p>
                    </div>

                    <section className="space-y-3 bg-sunk border border-brand-primary/20 p-5 rounded-2xl">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Option 1: Delete inside the Pride app
                      </h3>
                      <ol className="space-y-2 text-sm text-brand-on-surface-variant list-decimal list-inside">
                        <li>Open the Pride app and sign in to your account.</li>
                        <li>Go to <span className="text-ink font-semibold">Settings &gt; Delete account</span>.</li>
                        <li>Follow the on-screen confirmation prompt to permanently delete your account.</li>
                      </ol>
                    </section>

                    <section className="space-y-3 bg-sunk border border-line p-5 rounded-2xl">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        Option 2: Request deletion by email
                      </h3>
                      <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                        If you no longer have access to the app or want to request deletion of specific data, email{' '}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-primary hover:underline font-mono text-xs">
                          {CONTACT_EMAIL}
                        </a>{' '}
                        from your registered email address with the subject <span className="text-ink font-medium">Account Deletion Request</span>. We reply within 30 days.
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-geist text-xl font-semibold text-ink border-b border-line pb-2">
                        What happens to your data &amp; subscriptions
                      </h3>
                      <ul className="space-y-2 text-sm text-brand-on-surface-variant">
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>After you delete your account, we delete or anonymise your personal information (profile, photos and videos, messages, voice messages, community posts, sexual orientation, and location data) within 30 days.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span>We may keep records needed for legal, safety or fraud-prevention reasons for up to 1 year (or longer if required by law).</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-brand-primary shrink-0">•</span>
                          <span><strong className="text-ink">Subscriptions:</strong> Deleting your account does not cancel an active Pride Plus or Pride Gold subscription. Cancel it in your Apple Account settings (iPhone <span className="text-ink font-medium">Settings &gt; your name &gt; Subscriptions</span>) or Google Play subscription settings.</span>
                        </li>
                      </ul>
                    </section>

                    <section className="space-y-3 pt-4 border-t border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="text-ink font-semibold text-sm">Privacy &amp; Deletion Support</h4>
                        <p className="text-brand-on-surface-variant/60 text-xs">Replies within 30 days.</p>
                      </div>
                      {renderEmailBadge(CONTACT_EMAIL)}
                    </section>
                  </>
                )}

                {activeTab === 'contact' && (
                  <>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                          Support Center
                        </span>
                        <span className="text-xs text-brand-on-surface-variant/60 font-mono">
                          Response time &lt; 48 hours
                        </span>
                      </div>
                      <h1 className="font-geist text-3xl font-semibold text-ink tracking-tight">
                        Contact PRIDE
                      </h1>
                      <p className="text-brand-on-surface-variant text-sm mt-2">
                        Operated by {COMPANY_NAME}.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: "General Support", email: CONTACT_EMAIL },
                        { title: "Child Safety", email: CONTACT_EMAIL },
                        { title: "Privacy & Data Deletion", email: CONTACT_EMAIL },
                        { title: "Legal & Subscriptions", email: CONTACT_EMAIL }
                      ].map((dept, idx) => (
                        <div key={idx} className="bg-sunk border border-line p-5 rounded-2xl flex flex-col justify-between gap-4">
                          <div>
                            <h4 className="text-ink font-semibold text-sm mb-1">{dept.title}</h4>
                          </div>
                          <div className="bg-brand-surface-container-lowest/50 border border-line p-3 rounded-xl flex items-center justify-between">
                            <a href={`mailto:${dept.email}`} className="text-xs font-mono text-brand-primary select-all overflow-hidden text-ellipsis whitespace-nowrap hover:underline">{dept.email}</a>
                            <button
                              onClick={() => handleCopyEmail(dept.email)}
                              className="text-brand-on-surface-variant/50 hover:text-brand-primary p-1.5 transition-colors cursor-pointer shrink-0 ml-2"
                              title="Copy Email"
                              type="button"
                            >
                              {copiedEmail === dept.email ? <Check size={14} className="text-brand-tertiary" /> : <Clipboard size={14} />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <section className="bg-sunk border border-line p-5 rounded-2xl space-y-1">
                      <h4 className="text-ink font-semibold text-sm">Response Time</h4>
                      <p className="text-brand-on-surface-variant/80 text-xs">
                        We aim to respond within 48 hours. We act on abuse reports within 24 hours.
                      </p>
                    </section>
                  </>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
