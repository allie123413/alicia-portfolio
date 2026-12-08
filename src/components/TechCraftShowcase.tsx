import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  ChevronDown,
  Cloud,
  Container,
  Database,
  Layout,
  Network,
  Server,
  Shield,
  Smartphone,
  Terminal,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import {
  SECTIONS,
  TECH_CRAFT_ITEMS,
  type SectionId,
  type TechCraftItem,
} from '../data/portfolioData';

type CategoryFilter = 'All' | TechCraftItem['category'];

const CATEGORY_TABS: CategoryFilter[] = [
  'All',
  'Software & Web',
  'Cloud & DevOps',
  'Infrastructure',
];

const CATEGORY_STYLES: Record<
  TechCraftItem['category'],
  { accent: string; softBg: string; border: string }
> = {
  'Software & Web': {
    accent: '#2563EB',
    softBg: '#EBF2FF',
    border: '#BFD3F6',
  },
  'Cloud & DevOps': {
    accent: '#0D9488',
    softBg: '#E2F7F4',
    border: '#AEDAD4',
  },
  Infrastructure: {
    accent: '#4F46E5',
    softBg: '#ECEAFE',
    border: '#C9C2F0',
  },
};

const ICON_MAP: Record<string, LucideIcon> = {
  'typescript-expo': Smartphone,
  'nodejs-express': Server,
  mysql: Database,
  python: Terminal,
  'html-css-js': Layout,
  'docker-actions': Container,
  'aws-cloud': Cloud,
  'redhat-linux': Shield,
  'cisco-networking': Network,
  'enterprise-it': Wrench,
};

interface TechCraftShowcaseProps {
  onNavigate: (id: SectionId) => void;
}

export function TechCraftShowcase({ onNavigate }: TechCraftShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return TECH_CRAFT_ITEMS;
    return TECH_CRAFT_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category: CategoryFilter) => {
    setActiveCategory(category);
    setHoveredId(null);
    setPinnedId(null);
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-medium text-[#2563EB]">
              Technical Stack
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#0E1B33]">
              Tools I Use
            </h2>
          </div>
          <span className="font-mono text-xs text-[#5A6B86] tabular-nums">
            {filteredItems.length} tools · hover to inspect
          </span>
        </div>

        <p className="mt-2 text-sm text-[#3E4F69]">
          Hover over or tap any tool card to see where I applied it across
          projects, certifications, hackathons, and enterprise IT.
        </p>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter tools by technical domain"
          className="mt-5 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DCE7FA] bg-[#F5F8FE] p-1"
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(tab)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isSelected
                    ? 'text-[#0E1B33]'
                    : 'text-[#4A5A75] hover:text-[#0E1B33]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="craft-category-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs border border-[#CFE0FA]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Tool Tiles with Inline Hover Description Inside Each Box */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 items-start gap-3">
          {filteredItems.map((item) => {
            const isExpanded = hoveredId === item.id || pinnedId === item.id;
            const style = CATEGORY_STYLES[item.category];
            const Icon = ICON_MAP[item.id] ?? Terminal;
            const targetSectionMeta =
              SECTIONS.find((s) => s.id === item.targetSection) ?? SECTIONS[0];

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() =>
                  setHoveredId((prev) => (prev === item.id ? null : prev))
                }
                style={
                  isExpanded
                    ? {
                        backgroundColor: style.softBg,
                        borderColor: style.accent,
                      }
                    : undefined
                }
                className={`rounded-xl border transition-colors duration-150 ${
                  isExpanded
                    ? 'shadow-xs'
                    : 'border-[#E4EEFF] bg-white hover:border-[#BFD3F6] hover:bg-[#F8FBFF]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setPinnedId((prev) => (prev === item.id ? null : item.id))
                  }
                  className="flex w-full items-center gap-3 px-3.5 py-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
                >
                  <span
                    style={{
                      backgroundColor: isExpanded ? style.accent : style.softBg,
                      color: isExpanded ? '#FFFFFF' : style.accent,
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-150"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-[#0E1B33]">
                      {item.name}
                    </span>
                    <span className="block truncate text-[11px] text-[#5A6B86]">
                      {item.category}
                    </span>
                  </span>
                  <ChevronDown
                    style={isExpanded ? { color: style.accent } : undefined}
                    className={`h-4 w-4 shrink-0 text-[#8697B2] transition-transform duration-150 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Description Revealed Directly Inside the Tool Box on Hover / Tap */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        style={{ borderColor: style.border }}
                        className="mx-3.5 mb-3.5 pt-2.5 border-t"
                      >
                        <p
                          style={{ color: style.accent }}
                          className="font-mono text-[11px] font-semibold"
                        >
                          Applied in · {item.appliedIn}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#2F405B]">
                          {item.context}
                        </p>
                        {item.targetSection !== 'home' && (
                          <button
                            type="button"
                            onClick={() => onNavigate(item.targetSection)}
                            style={{
                              color: targetSectionMeta.accentHex,
                              borderColor: targetSectionMeta.patternStroke,
                            }}
                            className="mt-2.5 inline-flex items-center gap-1 rounded-lg border bg-white px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                          >
                            <span>See {targetSectionMeta.label}</span>
                            <ArrowDownRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-[#E4EEFF] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A6B86]">
        <span>Diploma in Information Technology · Republic Polytechnic</span>
        <button
          type="button"
          onClick={() => onNavigate('certificates')}
          className="font-semibold text-[#4F46E5] hover:underline whitespace-nowrap cursor-pointer"
        >
          View all 11 awards & certs
        </button>
      </div>
    </div>
  );
}
