import type { Language } from '../content/siteContent';

export const GA_MEASUREMENT_ID = 'G-PQKZXF4DY0';
export const CONSENT_STORAGE_KEY = 'aytech_analytics_consent';
const GA_SCRIPT_ID = 'aytech-ga4-script';

export type ConsentStatus = 'granted' | 'denied';

type GtagCommand =
  | ['js', Date]
  | ['consent', 'default' | 'update', Record<string, 'granted' | 'denied'>]
  | ['config', string, Record<string, unknown>]
  | ['event', string, Record<string, unknown>];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagCommand) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

let isConfigured = false;
let lastTrackedPageKey: string | null = null;

function isSafeStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function getStoredConsent(): ConsentStatus | null {
  if (!isSafeStorageAvailable()) {
    return null;
  }
  const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  return value === 'granted' || value === 'denied' ? value : null;
}

export function saveStoredConsent(status: ConsentStatus): void {
  if (!isSafeStorageAvailable()) {
    return;
  }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage quota or restricted mode errors
  }
}

function getSanitizedPageUrl(): string {
  // Strip query parameters and hash fragments to prevent accidental personal data leakage
  return `${window.location.origin}${window.location.pathname}`;
}

function clearGaCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  const cookies = document.cookie.split(';');
  const hostname = window.location.hostname;
  const hostParts = hostname.split('.');
  const domainCandidates = new Set<string>(['', hostname, `.${hostname}`]);

  if (hostParts.length >= 2) {
    const rootDomain = hostParts.slice(-2).join('.');
    domainCandidates.add(rootDomain);
    domainCandidates.add(`.${rootDomain}`);
  }

  for (const rawCookie of cookies) {
    const name = rawCookie.split('=')[0]?.trim();
    if (!name || (!name.startsWith('_ga') && name !== '_gid' && name !== '_gat')) {
      continue;
    }
    for (const domain of domainCandidates) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
    }
  }
}

function ensureGtagStub(): void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // gtag.js requires standard Arguments objects in dataLayer rather than plain arrays
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    } as (...args: GtagCommand) => void;
  }
}

function ensureScriptLoaded(): void {
  if (document.getElementById(GA_SCRIPT_ID)) {
    return;
  }
  const script = document.createElement('script');
  script.id = GA_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

/**
 * Loads GA4 only after explicit opt-in consent and emits a single sanitized page_view
 * per URL/language load without duplicating events or sending personal data.
 */
export function enableAnalytics(lang: Language): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  ensureGtagStub();

  const cookieFlags =
    window.location.protocol === 'https:' ? 'SameSite=Lax;Secure' : 'SameSite=Lax';

  if (!isConfigured) {
    window.gtag?.('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag?.('js', new Date());
    window.gtag?.('config', GA_MEASUREMENT_ID, {
      send_page_view: false,
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_flags: cookieFlags,
      page_location: getSanitizedPageUrl(),
      page_path: window.location.pathname,
      page_title: document.title,
    });
    ensureScriptLoaded();
    isConfigured = true;
  } else {
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }

  const pageKey = `${window.location.pathname}|${lang}`;
  if (lastTrackedPageKey === pageKey) {
    return;
  }

  window.gtag?.('event', 'page_view', {
    page_location: getSanitizedPageUrl(),
    page_path: window.location.pathname,
    page_title: document.title,
    language: lang,
  });
  lastTrackedPageKey = pageKey;
}

/**
 * Denies or revokes analytics consent, disables further GA4 hits immediately,
 * removes tracking cookies, and removes the script tag if it was loaded.
 */
export function disableAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }

  clearGaCookies();

  const existingScript = document.getElementById(GA_SCRIPT_ID);
  if (existingScript) {
    existingScript.remove();
  }
}
