/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  type ConsentStatus,
  disableAnalytics,
  enableAnalytics,
  getStoredConsent,
  saveStoredConsent,
} from './analytics/ga4';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ConsentBanner } from './components/ConsentBanner';
import { ContactSection } from './components/ContactSection';
import { CycleSection } from './components/CycleSection';
import { HeroPillars } from './components/HeroPillars';
import { Navbar } from './components/Navbar';
import { PurposeSection } from './components/PurposeSection';
import { SolutionsSection } from './components/SolutionsSection';
import { type Language, SITE_CONTENT } from './content/siteContent';

const LANG_PATHS: Record<Language, string> = {
  es: 'https://aytechspa.com/',
  en: 'https://aytechspa.com/en/',
  nb: 'https://aytechspa.com/no/',
};

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'es';
  }
  const pathname = window.location.pathname.toLowerCase();
  if (/^\/no(\/|$)/.test(pathname)) {
    return 'nb';
  }
  if (/^\/en(\/|$)/.test(pathname)) {
    return 'en';
  }
  const htmlLang = document.documentElement.lang.toLowerCase();
  if (htmlLang.startsWith('nb') || htmlLang === 'no') {
    return 'nb';
  }
  if (htmlLang.startsWith('en')) {
    return 'en';
  }
  return 'es';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [consent, setConsent] = useState<ConsentStatus | null>(() => getStoredConsent());
  const [privacyOpen, setPrivacyOpen] = useState<boolean>(() => getStoredConsent() === null);
  const content = SITE_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    const setMeta = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', value);
      }
    };
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', LANG_PATHS[lang]);
    }
    setMeta('meta[name="description"]', content.meta.description);
    setMeta('meta[property="og:url"]', LANG_PATHS[lang]);
    setMeta('meta[property="og:title"]', content.meta.title);
    setMeta('meta[property="og:description"]', content.meta.description);
    setMeta('meta[name="twitter:title"]', content.meta.title);
    setMeta('meta[name="twitter:description"]', content.meta.description);
  }, [lang, content.meta.title, content.meta.description]);

  useEffect(() => {
    if (consent === 'granted') {
      enableAnalytics(lang);
    } else if (consent === 'denied') {
      disableAnalytics();
    }
  }, [consent, lang]);

  const handleAcceptConsent = () => {
    saveStoredConsent('granted');
    setConsent('granted');
    setPrivacyOpen(false);
  };

  const handleDeclineConsent = () => {
    saveStoredConsent('denied');
    disableAnalytics();
    setConsent('denied');
    setPrivacyOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#0B2540]">
      <Navbar lang={lang} onChangeLang={setLang} content={content} />
      <main>
        <HeroPillars content={content} />
        <PurposeSection content={content} />
        <CapabilitiesSection content={content} />
        <SolutionsSection content={content} />
        <CycleSection content={content} />
        <ContactSection
          lang={lang}
          content={content}
          onOpenPrivacyPreferences={() => setPrivacyOpen(true)}
        />
      </main>
      <ConsentBanner
        lang={lang}
        open={privacyOpen}
        consent={consent}
        onAccept={handleAcceptConsent}
        onDecline={handleDeclineConsent}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
