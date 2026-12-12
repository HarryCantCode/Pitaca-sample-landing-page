import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './features/landing/Navbar';
import { HeroSection } from './features/landing/HeroSection';
import { FeaturesBentoSection } from './features/landing/FeaturesBentoSection';
import { CardShowcaseSection } from './features/landing/CardShowcaseSection';
import { ClayBannersSection } from './features/landing/ClayBannersSection';
import { SecuritySection } from './features/landing/SecuritySection';
import { PricingSection } from './features/landing/PricingSection';
import { FaqSection } from './features/landing/FaqSection';
import { FinalCtaSection } from './features/landing/FinalCtaSection';
import { Footer } from './features/landing/Footer';
import { OnboardingDialog, type DialogMode } from './features/landing/OnboardingDialog';
import { ScrollClayParallax } from './features/landing/ScrollClayParallax';

/**
 * Root landing page layout: composes all Pitaca sections and shares
 * `dialogMode` state so any CTA button can open `OnboardingDialog`.
 */
export function App() {
  const [dialogMode, setDialogMode] = useState<DialogMode>(null);

  // Enable inertial smooth scrolling only when the user has not requested reduced motion.
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-dvh flex flex-col">
      <ScrollClayParallax />
      <Navbar onOpenDialog={setDialogMode} />
      <main id="main-content" className="relative z-10 flex-1">
        <HeroSection onOpenDialog={setDialogMode} />
        <FeaturesBentoSection />
        <CardShowcaseSection onOpenDialog={setDialogMode} />
        <ClayBannersSection onOpenDialog={setDialogMode} />
        <SecuritySection />
        <PricingSection onOpenDialog={setDialogMode} />
        <FaqSection />
        <FinalCtaSection onOpenDialog={setDialogMode} />
      </main>
      <Footer />
      <OnboardingDialog mode={dialogMode} onClose={() => setDialogMode(null)} />
    </div>
  );
}

export default App;
