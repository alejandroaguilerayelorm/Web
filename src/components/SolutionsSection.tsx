import type { SiteContent } from '../content/siteContent';
import { IntegratedSystemDiagram } from './IntegratedSystemDiagram';

interface SolutionsSectionProps {
  content: SiteContent;
}

export function SolutionsSection({ content }: SolutionsSectionProps) {
  return (
    <section id="soluciones" className="scroll-mt-16 bg-[#F4FAFB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[#0B2540]">
            {content.solutions.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3B556E] sm:text-base">
            {content.solutions.subtitle}
          </p>
        </div>

        <IntegratedSystemDiagram
          data={content.solutions.integratedSystem}
          solutions={content.solutions.items}
          statusLabel={content.solutions.statusLabel}
        />
      </div>
    </section>
  );
}
