import {
  ArrowUp,
  BarChart3,
  Bug,
  CheckCircle2,
  Coins,
  Leaf,
  LineChart,
  ShieldPlus,
  Waves,
} from 'lucide-react';
import { useState } from 'react';
import type { OutcomeId, SiteContent, SolutionId } from '../content/siteContent';
import { SalmonLineIcon } from './MarineIcons';

interface IntegratedSystemDiagramProps {
  data: SiteContent['solutions']['integratedSystem'];
  solutions: SiteContent['solutions']['items'];
  statusLabel: string;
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

function CoreIcon({ id }: { id: 'analyze' | 'predict' | 'decide' }) {
  const props = {
    className: 'h-6 w-6 text-[#008B94]',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };
  if (id === 'analyze') {
    return <BarChart3 {...props} />;
  }
  if (id === 'predict') {
    return <LineChart {...props} />;
  }
  return <CheckCircle2 {...props} />;
}

function InputIcon({ id, active }: { id: SolutionId; active: boolean }) {
  const colorClass = active ? 'text-[#0B2540]' : 'text-[#008B94]';
  if (id === 'feeding') {
    return <SalmonLineIcon className={`h-8 w-11 transition-colors duration-150 ${colorClass}`} strokeWidth={2} />;
  }
  if (id === 'fines') {
    return <Coins className={`h-7 w-7 transition-colors duration-150 ${colorClass}`} strokeWidth={1.6} aria-hidden="true" />;
  }
  if (id === 'caligus') {
    return <Bug className={`h-7 w-7 transition-colors duration-150 ${colorClass}`} strokeWidth={1.6} aria-hidden="true" />;
  }
  if (id === 'microalgae') {
    return <Waves className={`h-7 w-7 transition-colors duration-150 ${colorClass}`} strokeWidth={1.6} aria-hidden="true" />;
  }
  return <ShieldPlus className={`h-7 w-7 transition-colors duration-150 ${colorClass}`} strokeWidth={1.6} aria-hidden="true" />;
}

function UpArrowHead() {
  return (
    <svg
      viewBox="0 0 12 8"
      fill="none"
      className="-mb-[1px] h-2 w-3 text-[#008B94]"
      aria-hidden="true"
    >
      <path
        d="M1 7 6 1.5 11 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IntegratedSystemDiagram({
  data,
  solutions,
  statusLabel,
}: IntegratedSystemDiagramProps) {
  const [activeId, setActiveId] = useState<SolutionId>(data.inputs[0]?.id ?? 'feeding');
  const activeInput = data.inputs.find((item) => item.id === activeId) ?? data.inputs[0];
  const activeDetail = solutions.find((item) => item.id === activeId);

  return (
    <div className="mt-10 rounded-lg border border-[#DCE7ED] bg-white px-5 py-8 sm:px-8 sm:py-10">
      {/* Top tier: 3 outcomes */}
      <div className="grid grid-cols-1 divide-y divide-[#E4EDF2] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {data.outcomes.map((item) => (
          <div key={item.id} className="flex flex-col items-center px-4 py-4 text-center sm:py-1">
            <div className="mb-2.5 flex h-9 items-center justify-center">
              <OutcomeIcon id={item.id} />
            </div>
            <span className="font-display text-sm font-bold text-[#0B2540] sm:text-base">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Branching arrows up from central system to the 3 outcomes (desktop/tablet) */}
      <div className="mt-3 hidden sm:block" aria-hidden="true">
        <div className="grid grid-cols-3">
          {data.outcomes.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <UpArrowHead />
              <div className="h-3.5 w-[2px] bg-[#008B94]" />
            </div>
          ))}
        </div>
        <div className="mx-[16.666%] h-[2px] bg-[#008B94]" />
        <div className="mx-auto h-3.5 w-[2px] bg-[#008B94]" />
      </div>

      {/* Mobile upward indicator */}
      <div className="my-3 flex justify-center sm:hidden" aria-hidden="true">
        <ArrowUp className="h-5 w-5 text-[#008B94]" strokeWidth={2} />
      </div>

      {/* Middle tier: Integrated Aquaculture Intelligence System */}
      <div className="mx-auto max-w-lg rounded-lg border border-[#CFE4E9] bg-[#E8F6F8] px-4 py-3.5 sm:px-5 sm:py-4">
        <h3 className="text-center font-display text-lg font-bold tracking-[-0.015em] text-[#0B2540]">
          {data.title}
        </h3>
        <div className="mt-3 grid grid-cols-1 divide-y divide-[#C4DFE5] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {data.core.map((item) => (
            <div key={item.id} className="flex flex-col items-center px-2 py-2.5 text-center sm:py-0.5">
              <div className="mb-1.5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#008B94] bg-white">
                <CoreIcon id={item.id} />
              </div>
              <span className="font-display text-sm font-semibold text-[#0B2540] whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Converging arrows up from the 5 inputs to central system (desktop/tablet) */}
      <div className="mb-3 hidden sm:block" aria-hidden="true">
        <div className="flex flex-col items-center">
          <UpArrowHead />
          <div className="h-3.5 w-[2px] bg-[#008B94]" />
        </div>
        <div className="mx-[10%] h-[2px] bg-[#008B94]" />
        <div className="grid grid-cols-5">
          {data.inputs.map((item) => (
            <div key={item.id} className="flex justify-center">
              <div className="h-3.5 w-[2px] bg-[#008B94]" />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile upward indicator */}
      <div className="my-3 flex justify-center sm:hidden" aria-hidden="true">
        <ArrowUp className="h-5 w-5 text-[#008B94]" strokeWidth={2} />
      </div>

      {/* Bottom tier: 5 selectable solution inputs */}
      <div
        role="tablist"
        aria-label={data.title}
        className="grid grid-cols-2 gap-y-2 sm:grid-cols-5 sm:gap-y-0 sm:divide-x sm:divide-[#DCE7ED]"
      >
        {data.inputs.map((item, idx) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={`group flex flex-col items-center rounded-t-md px-3 py-4 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94] ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              } ${
                isActive ? 'bg-[#E8F6F8]' : 'hover:bg-[#F4FAFB]'
              }`}
            >
              <div className="mb-2.5 flex h-9 items-center justify-center transition-transform duration-150 group-hover:-translate-y-0.5">
                <InputIcon id={item.id} active={isActive} />
              </div>
              <span className="font-display text-sm font-bold leading-snug text-[#0B2540]">
                {item.title}
              </span>
              <span className="mt-1 text-xs leading-snug text-[#3B556E]">
                {item.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive product description panel matching CapabilitiesSection style */}
      {activeDetail && (
        <div
          role="tabpanel"
          aria-live="polite"
          className="border-t border-[#C4DFE5] bg-[#F4FAFB] px-5 py-5 sm:px-8"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div className="shrink-0">
              <h4 className="font-display text-base font-bold text-[#0B2540]">
                {activeInput.title}
              </h4>
              <p className="mt-0.5 text-xs font-medium text-[#3B556E]">
                <span>{activeDetail.focus}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="text-[#006E76]">{statusLabel}</span>
              </p>
            </div>
            <span className="hidden h-8 w-px shrink-0 bg-[#C4DFE5] sm:block" aria-hidden="true" />
            <p className="text-pretty text-sm leading-relaxed text-[#3B556E]">
              {activeDetail.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
