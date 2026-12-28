import { Compass, Eye, Sprout, Target } from 'lucide-react';
import type { PurposeItemId, SiteContent } from '../content/siteContent';

interface PurposeSectionProps {
  content: SiteContent;
}

function PurposeIcon({ id }: { id: PurposeItemId }) {
  const props = {
    className: 'h-6 w-6 text-[#008B94]',
    strokeWidth: 1.6,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'vision':
      return <Eye {...props} />;
    case 'mission':
      return <Target {...props} />;
    case 'inspiration':
      return <Sprout {...props} />;
    case 'motivation':
      return <Compass {...props} />;
  }
}

export function PurposeSection({ content }: PurposeSectionProps) {
  return (
    <section
      id="identidad"
      className="scroll-mt-16 bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-[38px] font-bold tracking-[-0.02em] text-[#0B2540]">
            {content.purpose.title}
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 divide-y divide-[#DCE7ED] border-y border-[#DCE7ED] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {content.purpose.items.map((item, idx) => {
            const tabletBorders = [
              idx % 2 === 0 ? 'sm:border-r sm:border-[#DCE7ED] lg:border-r-0' : '',
              idx < 2 ? 'sm:border-b sm:border-[#DCE7ED] lg:border-b-0' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div
                key={item.id}
                className={`flex flex-col items-center px-4 py-5 text-center lg:px-5 lg:py-4 ${tabletBorders}`}
              >
                <div className="mb-2 flex h-7 items-center justify-center">
                  <PurposeIcon id={item.id} />
                </div>
                <h3 className="font-display text-base font-bold tracking-[-0.015em] text-[#0B2540]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-pretty text-[13.5px] leading-snug text-[#3B556E]">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
