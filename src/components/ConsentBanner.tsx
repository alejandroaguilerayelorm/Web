import { X } from 'lucide-react';
import type { ConsentStatus } from '../analytics/ga4';
import type { Language } from '../content/siteContent';

interface ConsentCopy {
  ariaLabel: string;
  title: string;
  description: string;
  statusGranted: string;
  statusDenied: string;
  accept: string;
  decline: string;
  revoke: string;
  close: string;
  reopenLink: string;
}

export const CONSENT_COPY: Record<Language, ConsentCopy> = {
  es: {
    ariaLabel: 'Preferencias de privacidad y analítica',
    title: 'Privacidad y analítica',
    description:
      'Usamos Google Analytics 4 de forma opcional para medir visitas agregadas sin enviar datos personales. La etiqueta solo se carga si aceptas y puedes rechazar o revocar tu decisión en cualquier momento.',
    statusGranted: 'Analítica activada',
    statusDenied: 'Analítica desactivada',
    accept: 'Aceptar',
    decline: 'Rechazar',
    revoke: 'Revocar consentimiento',
    close: 'Cerrar',
    reopenLink: 'Preferencias de privacidad',
  },
  en: {
    ariaLabel: 'Privacy and analytics preferences',
    title: 'Privacy and analytics',
    description:
      'We optionally use Google Analytics 4 to measure aggregated visits without sending personal data. The tag loads only if you accept, and you can decline or revoke your choice at any time.',
    statusGranted: 'Analytics enabled',
    statusDenied: 'Analytics disabled',
    accept: 'Accept',
    decline: 'Decline',
    revoke: 'Revoke consent',
    close: 'Close',
    reopenLink: 'Privacy preferences',
  },
  nb: {
    ariaLabel: 'Personvern- og analyseinnstillinger',
    title: 'Personvern og analyse',
    description:
      'Vi bruker Google Analytics 4 valgfritt til å måle aggregerte besøk uten å sende personopplysninger. Sporingen lastes kun hvis du godtar, og du kan avslå eller trekke tilbake samtykket når som helst.',
    statusGranted: 'Analyse aktivert',
    statusDenied: 'Analyse deaktivert',
    accept: 'Godta',
    decline: 'Avslå',
    revoke: 'Trekk tilbake samtykke',
    close: 'Lukk',
    reopenLink: 'Personverninnstillinger',
  },
};

interface ConsentBannerProps {
  lang: Language;
  open: boolean;
  consent: ConsentStatus | null;
  onAccept: () => void;
  onDecline: () => void;
  onClose: () => void;
}

export function ConsentBanner({
  lang,
  open,
  consent,
  onAccept,
  onDecline,
  onClose,
}: ConsentBannerProps) {
  if (!open) {
    return null;
  }

  const copy = CONSENT_COPY[lang];
  const hasSavedChoice = consent !== null;

  return (
    <div
      role="region"
      aria-label={copy.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#DCE7ED] bg-white/95 backdrop-blur-md shadow-[0_-6px_24px_rgba(11,37,64,0.08)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="font-display text-sm font-bold text-[#0B2540]">
              {copy.title}
            </h2>
            {hasSavedChoice && (
              <span
                className={`text-xs font-semibold ${
                  consent === 'granted' ? 'text-[#006E76]' : 'text-[#5A7188]'
                }`}
              >
                {consent === 'granted' ? copy.statusGranted : copy.statusDenied}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#3B556E] sm:text-[13px]">
            {copy.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {consent === 'granted' ? (
            <button
              type="button"
              onClick={onDecline}
              className="cursor-pointer rounded border border-[#0B2540]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0B2540] transition-colors duration-150 hover:border-[#008B94] hover:text-[#006E76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94]"
            >
              {copy.revoke}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onDecline}
                className="cursor-pointer rounded border border-[#0B2540]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0B2540] transition-colors duration-150 hover:border-[#008B94] hover:text-[#006E76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94]"
              >
                {copy.decline}
              </button>
              <button
                type="button"
                onClick={onAccept}
                className="cursor-pointer rounded bg-[#0B2540] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#006E76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94]"
              >
                {copy.accept}
              </button>
            </>
          )}

          {hasSavedChoice && (
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#5A7188] transition-colors hover:bg-[#F4FAFB] hover:text-[#0B2540] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
