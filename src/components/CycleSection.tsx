import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Coins,
  Gauge,
  Leaf,
  RotateCcw,
  Settings,
} from 'lucide-react';
import { useState } from 'react';
import type { CycleStepId, OutcomeId, SiteContent } from '../content/siteContent';
import { SalmonLineIcon } from './MarineIcons';

interface CycleSectionProps {
  content: SiteContent;
}

function StepIcon({ id, active }: { id: CycleStepId; active: boolean }) {
  const props = {
    className: `h-7 w-7 transition-colors duration-200 ${
      active ? 'text-[#0B2540]' : 'text-[#008B94]'
    }`,
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'measure':
      return <Gauge {...props} />;
    case 'analyze':
      return <BarChart3 {...props} />;
    case 'anticipate':
      return <CalendarClock {...props} />;
    case 'optimize':
      return <Settings {...props} />;
    case 'verify':
      return <CheckCircle2 {...props} />;
  }
}

function OutcomeIcon({ id }: { id: OutcomeId }) {
  if (id === 'economic') {
    return <Coins className="h-8 w-8 text-[#008B94]" strokeWidth={1.6} aria-hidden="true" />;
  }
  if (id === 'biological') {
    return <SalmonLineIcon className="h-8 w-11 text-[#008B94]" strokeWidth={2} />;
  }
  return <Leaf className="h-8 w-8 text-[#008B94]" strokeWidth={1.6} aria-hidden="true" />;
}

export function CycleSection({ content }: CycleSectionProps) {
  const [activeStepId, setActiveStepId] = useState<CycleStepId>('measure');
  const [activeOutcomeId, setActiveOutcomeId] = useState<OutcomeId>('economic');
  const activeStep =
    content.cycle.steps.find((s) => s.id === activeStepId) ?? content.cycle.steps[0];
  const activeOutcome =
    content.cycle.outcomes.find((o) => o.id === activeOutcomeId) ?? content.cycle.outcomes[0];

  return (
    <section
      id="ciclo"
      className="scroll-mt-16 bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[#0B2540]">
            {content.cycle.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3B556E] sm:text-base">
            {content.cycle.subtitle}
          </p>
        </div>

        {/* Diagram + 3 outcomes with identically aligned description boxes */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[1.55fr_auto_1.05fr] lg:gap-x-6 lg:gap-y-5">
          {/* Row 1, Col 1: 5-step closed loop diagram */}
          <div className="lg:col-start-1 lg:row-start-1">
            {/* Desktop/tablet horizontal row with responsive pixel-aligned return loop */}
            <div className="hidden sm:block">
              <div className="flex items-center justify-between">
                {content.cycle.steps.map((step, index) => {
                  const isActive = step.id === activeStepId;
                  return (
                    <div
                      key={step.id}
                      className={`flex items-center ${index < content.cycle.steps.length - 1 ? 'flex-1' : ''}`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveStepId(step.id)}
                        aria-pressed={isActive}
                        className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-1 rounded-full border-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008B94] md:h-28 md:w-28 lg:h-[100px] lg:w-[100px] xl:h-[112px] xl:w-[112px] ${
                          isActive
                            ? 'border-[#0B2540] bg-[#F4FAFB] text-[#0B2540]'
                            : 'border-[#008B94] bg-white text-[#0B2540] hover:bg-[#F4FAFB]/70'
                        }`}
                      >
                        <StepIcon id={step.id} active={isActive} />
                        <span className="font-display text-xs font-semibold leading-tight lg:text-[13px]">
                          {step.label}
                        </span>
                      </button>

                      {index < content.cycle.steps.length - 1 && (
                        <div className="flex flex-1 items-center justify-center px-1">
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[#008B94] md:h-5 md:w-5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pixel-aligned return loop arrow from Verificar back to Medir */}
              <div
                aria-hidden="true"
                className="relative mx-12 mt-2 h-8 md:mx-14 lg:mx-[50px] xl:mx-[56px]"
              >
                <div className="h-full w-full rounded-b-xl border-b-2 border-l-2 border-r-2 border-[#008B94]" />
                <svg
                  viewBox="0 0 12 10"
                  fill="none"
                  className="absolute -left-[5px] -top-[2px] h-2.5 w-3 text-[#008B94]"
                >
                  <path
                    d="M1 8 L6 2 L11 8"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="mt-2.5 text-center text-xs font-medium text-[#006E76]">
                {content.cycle.returnLabel}
              </p>
            </div>

            {/* Mobile stacked flow */}
            <div className="sm:hidden">
              <div className="grid grid-cols-2 gap-3">
                {content.cycle.steps.map((step, index) => {
                  const isActive = step.id === activeStepId;
                  const isLast = index === content.cycle.steps.length - 1;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStepId(step.id)}
                      aria-pressed={isActive}
                      className={`flex min-h-[76px] items-center gap-3 rounded-full border-2 px-4 py-3 text-left transition-colors duration-200 ${
                        isLast ? 'col-span-2 justify-center' : ''
                      } ${
                        isActive
                          ? 'border-[#0B2540] bg-[#F4FAFB] text-[#0B2540]'
                          : 'border-[#008B94] bg-white text-[#0B2540]'
                      }`}
                    >
                      <StepIcon id={step.id} active={isActive} />
                      <span className="font-display text-sm font-semibold">
                        <span className="mr-1 tabular-nums opacity-70">{index + 1}.</span>
                        {step.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-[#006E76]">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{content.cycle.returnLabel}</span>
              </div>
            </div>

          </div>

          {/* Row 2, Col 1: Selected step explanation */}
          <div
            aria-live="polite"
            className="flex h-full items-center justify-center rounded-md bg-[#F4FAFB] px-4 py-3.5 text-center sm:justify-start sm:text-left lg:col-start-1 lg:row-start-2 lg:min-h-[84px]"
          >
            <p className="text-pretty text-sm leading-snug text-[#3B556E]">
              <strong className="font-display font-semibold text-[#0B2540]">
                {activeStep.label}:
              </strong>{' '}
              {activeStep.description}
            </p>
          </div>

          {/* Row 1, Col 2: Arrow connecting Verificar to the three outcomes */}
          <div
            aria-hidden="true"
            className="my-2 flex items-center justify-center lg:col-start-2 lg:row-start-1 lg:my-0 lg:h-[100px] xl:h-[112px]"
          >
            <svg
              viewBox="0 0 40 32"
              fill="none"
              className="h-8 w-10 rotate-90 text-[#008B94] lg:rotate-0"
            >
              <path
                d="M2 11h20V5l16 11-16 11v-6H2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Row 1, Col 3: Three selectable outcomes aligned with Verificar */}
          <div className="lg:col-start-3 lg:row-start-1 lg:flex lg:h-[100px] lg:items-center xl:h-[112px]">
            <p className="mb-5 text-center text-xs font-semibold tracking-wide text-[#3B556E] lg:hidden">
              {content.cycle.outcomesHeading}
            </p>
            <div className="grid w-full grid-cols-1 divide-y divide-[#E4EDF2] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {content.cycle.outcomes.map((outcome) => {
                const isActive = outcome.id === activeOutcomeId;
                return (
                  <button
                    key={outcome.id}
                    type="button"
                    onClick={() => setActiveOutcomeId(outcome.id)}
                    aria-pressed={isActive}
                    className={`group flex cursor-pointer flex-col items-center px-3 py-4 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94] sm:py-2 sm:first:rounded-l-md sm:last:rounded-r-md ${
                      isActive ? 'bg-[#F4FAFB]' : 'hover:bg-[#F4FAFB]/60'
                    }`}
                  >
                    <div className="mb-2.5 flex h-9 items-center justify-center transition-transform duration-150 group-hover:-translate-y-0.5">
                      <OutcomeIcon id={outcome.id} />
                    </div>
                    <span className="font-display text-sm font-bold leading-snug text-[#0B2540]">
                      {outcome.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2, Col 3: Selected outcome explanation matching the cycle step box */}
          <div
            aria-live="polite"
            className="flex h-full items-center justify-center rounded-md bg-[#F4FAFB] px-4 py-3.5 text-center sm:justify-start sm:text-left lg:col-start-3 lg:row-start-2 lg:min-h-[84px]"
          >
            <p className="text-pretty text-sm leading-snug text-[#3B556E]">
              <strong className="font-display font-semibold text-[#0B2540]">
                {activeOutcome.label}:
              </strong>{' '}
              {activeOutcome.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
