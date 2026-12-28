/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { CycleSection } from './components/CycleSection';
import { HeroPillars } from './components/HeroPillars';
import { Navbar } from './components/Navbar';
import { PurposeSection } from './components/PurposeSection';
import { SolutionsSection } from './components/SolutionsSection';
import { type Language, SITE_CONTENT } from './content/siteContent';

const STORAGE_KEY = 'aytech_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'es';
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'en' ? 'en' : 'es';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const content = SITE_CONTENT[lang];

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', content.meta.description);
    }
  }, [lang, content.meta.title, content.meta.description]);

  return (
    <div className="min-h-screen bg-white text-[#0B2540]">
      <Navbar lang={lang} onChangeLang={setLang} content={content} />
      <main>
        <HeroPillars content={content} />
        <PurposeSection content={content} />
        <CapabilitiesSection content={content} />
        <SolutionsSection content={content} />
        <CycleSection content={content} />
        <ContactSection content={content} />
      </main>
    </div>
  );
}
