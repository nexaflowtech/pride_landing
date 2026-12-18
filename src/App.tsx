import { useState, useEffect, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import SafetySection from './components/SafetySection';
import Plans from './components/Plans';
import Faq from './components/Faq';
import Footer from './components/Footer';
import ExploreLinks from './components/ExploreLinks';
import { legalComponent } from './legal';
import StoreButtons from './components/StoreButtons';
import { setPageMeta } from './utils';
import { HOME_META, legalRouteFor } from './routes';

export default function App({ initialPath }: { initialPath: string }) {
  const [currentPath, setCurrentPath] = useState(initialPath);

  useEffect(() => {
    const onPop = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const isLegal = Boolean(legalRouteFor(currentPath));
  const LegalPages = legalComponent();

  // Restore the home title and scroll to hash targets when coming back from a legal page
  useEffect(() => {
    if (isLegal) return;
    setPageMeta(HOME_META);
    const hash = window.location.hash;
    if (!hash) return;
    const timer = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ block: 'start' }), 150);
    return () => clearTimeout(timer);
  }, [currentPath, isLegal]);

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <Navbar />
      <main>
        {isLegal ? (
          <Suspense fallback={<div className="min-h-screen" />}>
            <LegalPages initialPath={currentPath} />
          </Suspense>
        ) : (
          <>
            <Hero />
            <Features />
            <SafetySection />
            <Plans />
            <Faq />
            <ExploreLinks />
            <section id="download" className="border-t border-line py-24 md:py-32">
              <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 md:flex-row md:items-end md:justify-between md:px-8">
                <div>
                  <h2 className="max-w-[16ch] text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[44px]">
                    See who’s near you tonight
                  </h2>
                  <p className="mt-4 text-lg text-ink-2">Free to download on Android and iPhone</p>
                </div>
                <StoreButtons />
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
