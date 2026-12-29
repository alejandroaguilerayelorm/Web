import type { SiteContent } from '../content/siteContent';

interface ContactSectionProps {
  content: SiteContent;
}

export function ContactSection({ content }: ContactSectionProps) {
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
      </div>
    </section>
  );
}
