import { Brain, Cpu, Laptop, LineChart, ScanEye, Wifi } from 'lucide-react';
import { useState } from 'react';
import type { CapabilityId, SiteContent } from '../content/siteContent';

interface CapabilitiesSectionProps {
  content: SiteContent;
}

function CapabilityIcon({ id, active }: { id: CapabilityId; active: boolean }) {
  const colorClass = active ? 'text-[#0B2540]' : 'text-[#008B94]';
  const props = {
    className: `h-10 w-10 transition-colors duration-200 ${colorClass}`,
    strokeWidth: 1.6,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'hardware':
      return <Cpu {...props} />;
    case 'software':
      return <Laptop {...props} />;
    case 'vision':
      return <ScanEye {...props} />;
    case 'ai':
      return <Brain {...props} />;
    case 'models':
      return <LineChart {...props} />;
    case 'monitoring':
      return <Wifi {...props} />;
  }
}

export function CapabilitiesSection({ content }: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = useState<CapabilityId>('hardware');
  const activeItem =
    content.capabilities.items.find((item) => item.id === activeId) ??
    content.capabilities.items[0];

  return (
    <section
      id="capacidades"
      className="scroll-mt-16 bg-[#E8F6F8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[#0B2540]">
            {content.capabilities.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3B556E] sm:text-base">
            {content.capabilities.subtitle}
          </p>
        </div>

        {/* Clean 6-column icon strip echoing the reference layout */}
        <div
          role="tablist"
          aria-label={content.capabilities.title}
          className="mt-12 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0 lg:divide-x lg:divide-[#C4DFE5]"
        >
          {content.capabilities.items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`group flex min-h-[124px] flex-col items-center justify-start px-3 py-4 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94] lg:px-4 ${
                  isActive ? 'bg-white/70 lg:rounded-t-md' : 'hover:bg-white/40'
                }`}
              >
                <div className="mb-3.5 flex h-11 w-11 items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
                  <CapabilityIcon id={item.id} active={isActive} />
                </div>
                <span
                  className={`text-sm font-semibold leading-snug ${
                    isActive ? 'text-[#0B2540]' : 'text-[#1D3E5E]'
                  }`}
                >
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive concise detail panel */}
        <div
          role="tabpanel"
          aria-live="polite"
          className="mt-0 border-t border-[#C4DFE5] bg-white/75 px-6 py-6 sm:px-8"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <h3 className="font-display text-base font-semibold text-[#0B2540] whitespace-nowrap shrink-0">
              {activeItem.title}
            </h3>
            <span className="hidden h-4 w-px bg-[#C4DFE5] sm:block" aria-hidden="true" />
            <p className="text-[15px] leading-relaxed text-[#3B556E]">
              {activeItem.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
