import { Leaf, TrendingUp } from 'lucide-react';
import heroWideImg from '../assets/images/norway_fjord_wide_1798471114460.jpg';
import type { PillarId, SiteContent } from '../content/siteContent';
import { SalmonLineIcon } from './MarineIcons';

interface HeroPillarsProps {
  content: SiteContent;
}

function PillarIcon({ id }: { id: PillarId }) {
  if (id === 'productivity') {
    return <TrendingUp className="h-8 w-8 text-[#5CE1E6]" strokeWidth={1.6} aria-hidden="true" />;
  }
  if (id === 'biology') {
    return <SalmonLineIcon className="h-8 w-11 text-[#5CE1E6]" strokeWidth={2} />;
  }
  return <Leaf className="h-8 w-8 text-[#5CE1E6]" strokeWidth={1.6} aria-hidden="true" />;
}

export function HeroPillars({ content }: HeroPillarsProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0B2540] pt-16"
    >
      {/* Full-width panoramic fjord photo cropped below the red line, containing headline + pillars on md+ */}
      <div className="relative aspect-[7/3] w-full overflow-hidden">
        <img
          src={heroWideImg}
          alt={content.hero.imageAlt}
          referrerPolicy="no-referrer"
          className="block h-full w-full object-cover object-top"
        />

        {/* Top sky luminous scrim for deep navy headline legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-white/85 via-white/48 to-transparent"
        />

        {/* Bottom water scrim for crisp white pillar legibility (tablet/desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[44%] bg-gradient-to-t from-[#051B2E]/90 via-[#072B40]/55 to-transparent md:block"
        />

        {/* Overlay content: Headline + all 3 pillars inside the image on tablet/desktop */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between">
          {/* Section 1: Hero Proposition */}
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-4 text-center sm:px-8 sm:pt-7 md:pt-8 lg:pt-11">
            <h1 className="max-w-4xl whitespace-pre-line text-balance text-[clamp(1.35rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0B2540]">
              {content.hero.title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-balance text-[clamp(0.75rem,1.5vw,1.2rem)] font-medium leading-relaxed text-[#133557] sm:mt-3">
              {content.hero.subtitle}
            </p>
          </div>

          {/* Section 2: Three Strategic Pillars inside the fjord image (tablet/desktop) */}
          <div
            id="pilares"
            aria-label={content.pillars.ariaLabel}
            className="mx-auto hidden w-full max-w-6xl scroll-mt-20 px-5 pb-5 sm:px-8 md:block lg:pb-8"
          >
            <div className="grid grid-cols-3 divide-x divide-white/25">
              {content.pillars.items.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col items-center px-3 py-1 text-center lg:px-6"
                >
                  <div className="mb-2 flex h-9 items-center justify-center">
                    <PillarIcon id={pillar.id} />
                  </div>
                  <h2 className="font-display text-lg font-bold tracking-[-0.015em] text-white lg:text-2xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 whitespace-nowrap text-[12px] font-medium tracking-[0.01em] text-[#D2F2F5] lg:text-sm">
                    {pillar.keywords}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile stacked pillars directly beneath the photo so nothing overlaps on narrow phones */}
      <div
        aria-label={content.pillars.ariaLabel}
        className="relative z-10 bg-[#0B2540] px-5 py-6 md:hidden"
      >
        <div className="grid grid-cols-1 divide-y divide-white/20">
          {content.pillars.items.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col items-center py-5 text-center"
            >
              <div className="mb-2.5 flex h-9 items-center justify-center">
                <PillarIcon id={pillar.id} />
              </div>
              <h2 className="font-display text-xl font-bold tracking-[-0.015em] text-white">
                {pillar.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#D2F2F5]">
                {pillar.keywords}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
