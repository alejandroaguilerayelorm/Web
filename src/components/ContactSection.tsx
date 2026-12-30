import type { Language, SiteContent } from '../content/siteContent';
import { CONSENT_COPY } from './ConsentBanner';

interface ContactSectionProps {
  lang: Language;
  content: SiteContent;
  onOpenPrivacyPreferences: () => void;
}

export function ContactSection({
  lang,
  content,
  onOpenPrivacyPreferences,
}: ContactSectionProps) {
  const telHref = `tel:${content.contactPhone.replace(/\s+/g, '')}`;

  return (
    <section
      id="contacto"
      className="scroll-mt-16 bg-[#0B2540] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col items-center border-y border-white/15 py-6 text-center">
          <div className="flex flex-col items-center gap-1.5">
            <a
              href={`mailto:${content.contactEmail}`}
              className="text-[15px] font-bold text-white underline-offset-4 transition-colors hover:text-[#7CE8EC] hover:underline"
            >
              {content.contactEmail}
            </a>
            <a
              href={telHref}
              className="text-[15px] font-bold tabular-nums text-white underline-offset-4 transition-colors hover:text-[#7CE8EC] hover:underline"
            >
              {content.contactPhone}
            </a>
          </div>
          <p className="mt-4 max-w-3xl text-balance text-[15px] font-bold leading-relaxed text-white">
            {content.contact.subtitle}
          </p>
        </div>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={onOpenPrivacyPreferences}
            className="cursor-pointer text-xs font-medium text-[#A9C4D4] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CE8EC]"
          >
            {CONSENT_COPY[lang].reopenLink}
          </button>
        </div>
      </div>
    </section>
  );
}
