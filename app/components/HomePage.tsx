'use client';

import { useState, useCallback, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { MetricStrip } from './visual/MetricStrip';
import { StudioGlance } from './StudioGlance';
import { Services } from './Services';
import { FeaturedWork } from './FeaturedWork';
import { Work } from './Work';
import { Packages } from './Packages';
import { ContactModal, type ContactPrefill } from './ContactModal';
import { Footer } from './Footer';
import { FAQ } from './FAQ';
import { ScrollProvider } from './providers/ScrollProvider';
import { PageLoader } from './motion/PageLoader';
import type { SiteContent } from '@/lib/site-content';

interface HomePageProps {
  content: SiteContent;
}

const LOADER_SESSION_KEY = 'adnan-home-loader-seen';

function hasSeenHomeLoader() {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem(LOADER_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function HomePage({ content }: HomePageProps) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);
  // Start false on server + client to avoid hydration mismatch; skip the
  // intro loader on soft-nav returns after the first visit this session.
  const [loaderDone, setLoaderDone] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  const openContactModal = useCallback((prefill?: ContactPrefill) => {
    setContactPrefill(prefill ?? null);
    setIsContactModalOpen(true);
  }, []);
  const closeContactModal = useCallback(() => {
    setIsContactModalOpen(false);
    setContactPrefill(null);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      /* ignore quota / private mode */
    }
    setLoaderDone(true);
    setHeroReady(true);
  }, []);

  useEffect(() => {
    if (hasSeenHomeLoader()) {
      setLoaderDone(true);
      setHeroReady(true);
      return;
    }
    setShowLoader(true);
  }, []);

  useEffect(() => {
    if (!loaderDone) return;
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(timer);
  }, [loaderDone]);

  return (
    <ScrollProvider>
      {showLoader && !loaderDone && <PageLoader onComplete={handleLoaderComplete} />}

      <div className="min-h-screen bg-background font-sans text-foreground">
        <Navigation onContactClick={openContactModal} />
        <Hero
          onContactClick={openContactModal}
          headline={content.heroHeadline}
          animate={heroReady}
        />
        <MetricStrip ready={loaderDone} />
        <StudioGlance onContactClick={openContactModal} />
        <Services ready={loaderDone} />
        <FeaturedWork ready={loaderDone} />
        <Work onContactClick={openContactModal} />
        <Packages onContactClick={openContactModal} ready={loaderDone} />
        <FAQ items={content.faqItems} />
        <Footer onContactClick={openContactModal} />

        <ContactModal
          isOpen={isContactModalOpen}
          onClose={closeContactModal}
          prefill={contactPrefill}
        />
      </div>
    </ScrollProvider>
  );
}
