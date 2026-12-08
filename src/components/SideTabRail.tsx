import { motion } from 'motion/react';
import { SECTIONS, type SectionId } from '../data/portfolioData';

interface SideTabRailProps {
  activeSection: SectionId;
  scrollProgress: number;
  onNavigate: (id: SectionId) => void;
}

export function SideTabRail({
  activeSection,
  scrollProgress,
  onNavigate,
}: SideTabRailProps) {
  const activeMeta =
    SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[0];

  return (
    <>
      {/* Desktop Persistent Floating Side Tab Rail */}
      <aside
        aria-label="Page section tabs"
        className="hidden lg:flex fixed right-5 xl:right-7 top-1/2 -translate-y-1/2 z-40 flex-col"
      >
        <div className="relative rounded-2xl border border-[#DCE3EE] bg-white/92 p-2 shadow-[0_8px_30px_rgba(14,27,51,0.08)] backdrop-blur-md">
          {/* Subtle vertical reading progress track synced with section color */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-3 bottom-3 w-[2.5px] rounded-full bg-[#E6ECF5] overflow-hidden"
          >
            <div
              className="h-full w-full origin-top transition-all duration-200 ease-out"
              style={{
                transform: `scaleY(${Math.max(0.06, Math.min(1, scrollProgress))})`,
                backgroundColor: activeMeta.accentHex,
              }}
            />
          </div>

          <nav className="flex flex-col gap-1 pl-3" aria-label="Chapter quick jump">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => onNavigate(section.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer ${
                    isActive
                      ? 'text-[#0E1B33]'
                      : 'text-[#5A6B86] hover:text-[#0E1B33]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-side-tab-bg"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      style={{
                        backgroundColor: section.accentSoftBg,
                        borderColor: `${section.accentHex}33`,
                      }}
                      className="absolute inset-0 rounded-xl border"
                    />
                  )}
                  <span
                    style={isActive ? { color: section.accentHex } : undefined}
                    className={`relative z-10 font-mono text-[11px] tabular-nums transition-colors ${
                      isActive ? 'font-semibold' : 'text-[#8697B2]'
                    }`}
                  >
                    {section.index}
                  </span>
                  <span
                    className={`relative z-10 text-xs font-medium whitespace-nowrap shrink-0 ${
                      isActive ? 'font-semibold text-[#0E1B33]' : ''
                    }`}
                  >
                    {section.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
