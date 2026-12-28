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
        <div className="flex flex-col items-center gap-2 border-y border-white/15 py-6 text-center">
          <a
            href={`mailto:${content.contactEmail}`}
            className="text-[15px] font-semibold text-white underline-offset-4 transition-colors hover:text-[#7CE8EC] hover:underline"
          >
            {content.contactEmail}
          </a>
          <a
            href={telHref}
            className="text-[15px] font-medium tabular-nums text-[#D8ECF0] underline-offset-4 transition-colors hover:text-[#7CE8EC] hover:underline"
          >
            {content.contactPhone}
          </a>
        </div>
      </div>
    </section>
  );
}
