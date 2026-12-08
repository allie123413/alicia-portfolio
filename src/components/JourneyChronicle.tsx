import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  JOURNEY_YEARS,
  SECTIONS,
  type SectionId,
} from '../data/portfolioData';

interface JourneyChronicleProps {
  onNavigate: (id: SectionId) => void;
}

export function JourneyChronicle({ onNavigate }: JourneyChronicleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeYearIdx, setActiveYearIdx] = useState(JOURNEY_YEARS.length - 1);

  const currentYear = JOURNEY_YEARS[activeYearIdx];

  const handlePrev = () => {
    setActiveYearIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveYearIdx((prev) => Math.min(JOURNEY_YEARS.length - 1, prev + 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8 rounded-2xl border border-[#CFE0FA] bg-white/95 p-7 sm:p-10 shadow-[0_4px_20px_rgba(37,99,235,0.05)]"
    >
      {/* Header & Interactive Year Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E4EEFF]">
        <div>
          <p className="font-mono text-xs font-medium text-[#2563EB]">
            2024 — 2026 · Academic & Technical Progression
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0E1B33]">
            Growth Timeline
          </h2>
          <p className="mt-1.5 max-w-[58ch] text-sm text-[#3E4F69]">
            Trace how classroom foundations evolved into full-stack builds,
            cloud & networking credentials, hackathons, and enterprise IT.
          </p>
        </div>

        {/* Year Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Select year in Alicia's journey"
          className="inline-flex items-center gap-1 rounded-xl border border-[#CFE0FA] bg-[#F3F7FE] p-1 self-start md:self-auto"
        >
          {JOURNEY_YEARS.map((entry, idx) => {
            const isSelected = idx === activeYearIdx;
            return (
              <button
                key={entry.year}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveYearIdx(idx)}
                className={`relative rounded-lg px-4 py-2 font-mono text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isSelected
                    ? 'text-white'
                    : 'text-[#3E4F69] hover:text-[#0E1B33]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="journey-year-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#2563EB] shadow-xs"
                  />
                )}
                <span className="relative z-10">{entry.year}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Year Spread */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentYear.year}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#2563EB] tabular-nums">
                  {currentYear.year}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0E1B33]">
                  {currentYear.theme}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#5A6B86] tabular-nums">
                {currentYear.milestones.length} key milestones
              </span>
            </div>

            <p className="mt-2.5 max-w-[74ch] text-sm leading-relaxed text-[#3E4F69]">
              {currentYear.summary}
            </p>

            {/* Color-Coded Milestone Cards */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentYear.milestones.map((milestone) => {
                const sectionMeta =
                  SECTIONS.find((s) => s.id === milestone.targetSection) ??
                  SECTIONS[0];
                return (
                  <button
                    key={`${currentYear.year}-${milestone.title}`}
                    type="button"
                    onClick={() => onNavigate(milestone.targetSection)}
                    style={{
                      backgroundColor: sectionMeta.surfaceBg,
                      borderColor: sectionMeta.patternStroke,
                    }}
                    className="group flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(14,27,51,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ color: sectionMeta.accentHex }}
                          className="font-mono text-xs font-semibold tabular-nums"
                        >
                          {milestone.month} · {sectionMeta.label}
                        </span>
                        <span
                          style={{
                            backgroundColor: sectionMeta.accentSoftBg,
                            color: sectionMeta.accentHex,
                          }}
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        >
                          <ArrowDownRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <h4 className="mt-2 text-base font-semibold text-[#0E1B33]">
                        {milestone.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#3E4F69]">
                        {milestone.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Step Controls */}
      <div className="mt-6 pt-4 border-t border-[#E4EEFF] flex items-center justify-between gap-3 text-xs">
        <span className="text-[#5A6B86]">
          Click any milestone card to jump directly to its chapter
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={activeYearIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[#CFE0FA] bg-white px-2.5 py-1.5 font-medium text-[#243757] whitespace-nowrap transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev Year</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={activeYearIdx === JOURNEY_YEARS.length - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-[#CFE0FA] bg-white px-2.5 py-1.5 font-medium text-[#243757] whitespace-nowrap transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <span>Next Year</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
