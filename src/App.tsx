import { useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Problem } from './components/Problem';
import { Learn } from './components/Learn';
import { HowItWorks } from './components/HowItWorks';
import { Included } from './components/Included';
import { Savings } from './components/Savings';
import { FAQ } from './components/FAQ';
import { DemoForm } from './components/DemoForm';
import { Footer } from './components/Footer';
import { initAnalytics, trackEvent } from './lib/analytics';

export default function App() {
  useEffect(() => {
    initAnalytics();
    trackEvent('landing_page_viewed');
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <a
        href="#demo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to demo request
      </a>
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <Problem />
        <Learn />
        <HowItWorks />
        <Included />
        <Savings />
        <FAQ />
        <DemoForm />
      </main>
      <Footer />
    </div>
  );
}
