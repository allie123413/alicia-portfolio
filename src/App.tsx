import { useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE, SECTIONS, type SectionId } from './data/portfolioData';
import { TopBar } from './components/TopBar';
import { HomeSection } from './components/HomeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EventsSection } from './components/EventsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { HackathonsSection } from './components/HackathonsSection';
import { DetailModal, type ModalState } from './components/DetailModal';

function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [modal, setModal] = useState<ModalState>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeMeta =
    SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[0];

  const navigateToSection = useCallback((id: SectionId) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div
      style={{ backgroundColor: activeMeta.surfaceBg }}
      className="min-h-screen flex flex-col text-[#0E1B33] transition-colors duration-300"
    >
      <TopBar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenContact={() => setModal({ type: 'contact' })}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'home' && (
              <HomeSection
                onNavigate={navigateToSection}
                onOpenContact={() => setModal({ type: 'contact' })}
              />
            )}

            {activeSection === 'projects' && (
              <ProjectsSection
                onSelectProject={(item) => setModal({ type: 'project', item })}
              />
            )}

            {activeSection === 'events' && (
              <EventsSection
                onSelectEvent={(item) => setModal({ type: 'event', item })}
              />
            )}

            {activeSection === 'certificates' && (
              <CertificatesSection
                onSelectCertificate={(item) =>
                  setModal({ type: 'certificate', item })
                }
              />
            )}

            {activeSection === 'hackathons' && (
              <HackathonsSection
                onSelectHackathon={(item) =>
                  setModal({ type: 'hackathon', item })
                }
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Editorial Footer shared across all tabs */}
      <footer
        style={{
          backgroundColor: activeMeta.surfaceBg,
          borderColor: activeMeta.patternStroke,
        }}
        className="border-t transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-[#4A5A75]">
          <div>
            <p className="font-bubble text-xl font-bold brand-rainbow-flow inline-block">
              {PROFILE.displayName}
            </p>
            <p className="mt-1 text-xs text-[#5A6B86]">
              Diploma in Information Technology · Republic Polytechnic ·
              Singapore
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => setModal({ type: 'contact' })}
              className="inline-flex items-center gap-1.5 text-[#0E1B33] hover:text-[#2563EB] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0E1B33] hover:text-[#2563EB] transition-colors whitespace-nowrap"
            >
              <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0E1B33] hover:text-[#2563EB] transition-colors whitespace-nowrap"
            >
              <GitHubIcon className="w-4 h-4 text-[#0E1B33]" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </footer>

      <DetailModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
