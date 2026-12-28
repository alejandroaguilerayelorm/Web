import { Leaf, TrendingUp } from 'lucide-react';
import heroFjordImg from '../assets/images/aytech_fjord_hero_1798406058342.jpg';
import type { PillarId, SiteContent } from '../content/siteContent';
import { SalmonLineIcon } from './MarineIcons';

interface HeroPillarsProps {
  content: SiteContent;
}

function PillarIcon({ id }: { id: PillarId }) {
  if (id === 'productivity') {
    return <TrendingUp className="h-9 w-9 text-[#5CE1E6]" strokeWidth={1.6} aria-hidden="true" />;
  }
  if (id === 'biology') {
    return <SalmonLineIcon className="h-9 w-12 text-[#5CE1E6]" strokeWidth={2} />;
  }
  return <Leaf className="h-9 w-9 text-[#5CE1E6]" strokeWidth={1.6} aria-hidden="true" />;
}

export function HeroPillars({ content }: HeroPillarsProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#062033] pt-16"
    >
      {/* Split-waterline fjord background image (clean separate file) */}
      <img
        src={heroFjordImg}
        alt={content.hero.imageAlt}
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-85 saturate-[0.55]"
      />

      {/* Top sky luminous scrim for deep navy headline legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-white/88 via-white/68 to-transparent"
      />

      {/* Bottom underwater deep teal-navy scrim for crisp white pillar legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#051B2E]/90 via-[#072B40]/62 to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-5 sm:px-8 lg:min-h-[680px]">
        {/* Section 1: Hero Proposition */}
        <div className="flex flex-1 flex-col items-center justify-center pb-16 pt-14 text-center sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
          <h1 className="max-w-4xl whitespace-pre-line text-balance text-[clamp(2.25rem,4.8vw,3.85rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0B2540]">
            {content.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-[clamp(1.05rem,1.8vw,1.35rem)] font-medium leading-relaxed text-[#133557]">
            {content.hero.subtitle}
          </p>
        </div>

        {/* Section 2: Three Strategic Pillars over the underwater fjord band */}
        <div
          id="pilares"
          aria-label={content.pillars.ariaLabel}
          className="scroll-mt-20 pb-10 pt-6 sm:pb-14 sm:pt-10"
        >
          <div className="grid grid-cols-1 divide-y divide-white/25 md:grid-cols-3 md:divide-x md:divide-y-0">
            {content.pillars.items.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col items-center px-4 py-6 text-center md:px-4 md:py-4 lg:px-6"
              >
                <div className="mb-3.5 flex h-11 items-center justify-center">
                  <PillarIcon id={pillar.id} />
                </div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.015em] text-white">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium tracking-[0.01em] text-[#D2F2F5] md:whitespace-nowrap md:text-[13px] lg:text-sm">
                  {pillar.keywords}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
