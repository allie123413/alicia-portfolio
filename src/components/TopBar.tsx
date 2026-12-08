import { SECTIONS, type SectionId } from '../data/portfolioData';

interface TopBarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenContact: () => void;
}

export function TopBar({
  activeSection,
  onNavigate,
  onOpenContact,
}: TopBarProps) {
  const activeMeta =
    SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[0];

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3EE]/90 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-10">
        {/* Zone 1: Single text element wordmark in bubble font with flowing 5-color gradient */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-bubble text-2xl sm:text-[26px] font-bold tracking-normal brand-rainbow-flow whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
        >
          ALicia
        </a>

        {/* Zone 2: Clean rounded active-tab navigation bar (single-line, horizontally scrollable on narrow viewports) */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigate(section.id)}
                aria-current={isActive ? 'page' : undefined}
                style={
                  isActive
                    ? {
                        backgroundColor: section.accentSoftBg,
                        color: section.accentHex,
                      }
                    : undefined
                }
                className={`rounded-lg px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer ${
                  isActive
                    ? 'font-semibold'
                    : 'font-medium text-[#4A5A75] hover:bg-[#F1F5F9] hover:text-[#0E1B33]'
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            style={{ backgroundColor: activeMeta.accentHex }}
            className="rounded-lg px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 cursor-pointer shadow-xs"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
}
