import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  Play,
  X,
} from 'lucide-react';
import {
  PROFILE,
  type BuildStage,
  type CertificateItem,
  type EventItem,
  type HackathonItem,
  type ProjectItem,
} from '../data/portfolioData';
import { MediaFrame } from './MediaFrame';

export type ModalState =
  | { type: 'project'; item: ProjectItem }
  | { type: 'event'; item: EventItem }
  | { type: 'certificate'; item: CertificateItem }
  | { type: 'hackathon'; item: HackathonItem }
  | { type: 'contact' }
  | null;

interface DetailModalProps {
  modal: ModalState;
  onClose: () => void;
}

function BuildJourneyStepper({
  stages,
  activeStep,
  onSelectStep,
  accentHex,
  softBg,
  borderHex,
}: {
  stages: BuildStage[];
  activeStep: number;
  onSelectStep: (idx: number) => void;
  accentHex: string;
  softBg: string;
  borderHex: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  if (!stages.length) return null;

  const safeIndex = Math.min(activeStep, stages.length - 1);
  const current = stages[safeIndex];

  return (
    <div
      style={{ backgroundColor: softBg, borderColor: borderHex }}
      className="mt-6 rounded-xl border p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
          How It Was Built · Interactive Walkthrough
        </h4>
        <span
          style={{ color: accentHex }}
          className="font-mono text-xs font-semibold tabular-nums"
        >
          Step {safeIndex + 1} of {stages.length}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Build stages"
        className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        {stages.map((stage, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectStep(idx)}
              style={
                isSelected
                  ? {
                      backgroundColor: accentHex,
                      borderColor: accentHex,
                      color: '#FFFFFF',
                    }
                  : {
                      borderColor: borderHex,
                    }
              }
              className={`rounded-lg border px-3 py-2 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                isSelected
                  ? 'shadow-xs'
                  : 'bg-white text-[#243757] hover:bg-white/80'
              }`}
            >
              <span
                className={`block font-mono text-[11px] font-semibold tabular-nums ${
                  isSelected ? 'text-white/85' : 'text-[#5A6B86]'
                }`}
              >
                {stage.step}
              </span>
              <span className="mt-0.5 block text-xs font-semibold leading-snug line-clamp-2">
                {stage.phase}
              </span>
            </button>
          );
        })}
      </div>

      <div
        style={{ borderColor: borderHex }}
        className="mt-3 rounded-lg border bg-white p-4"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }
            }
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              style={{ color: accentHex }}
              className="font-mono text-xs font-semibold tabular-nums"
            >
              {current.step}. {current.phase}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#3E4F69]">
              {current.detail}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-3 pt-2.5 border-t border-[#EEF2F8] flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onSelectStep(Math.max(0, safeIndex - 1))}
            disabled={safeIndex === 0}
            className="inline-flex items-center gap-1 font-medium text-[#3E4F69] hover:text-[#0E1B33] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Previous step</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onSelectStep(Math.min(stages.length - 1, safeIndex + 1))
            }
            disabled={safeIndex === stages.length - 1}
            style={
              safeIndex < stages.length - 1 ? { color: accentHex } : undefined
            }
            className="inline-flex items-center gap-1 font-semibold hover:underline disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <span>Next step</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function DetailModal({ modal, onClose }: DetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeBuildStep, setActiveBuildStep] = useState(0);
  const [showFullVideo, setShowFullVideo] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setActiveBuildStep(0);
    setShowFullVideo(false);
    setCopiedEmail(false);
  }, [modal]);

  const modalImages =
    modal && (modal.type === 'event' || modal.type === 'hackathon')
      ? modal.item.images
      : modal && modal.type === 'project' && modal.item.images
        ? modal.item.images
        : [];

  const goPrevImage = () => {
    if (modalImages.length <= 1) return;
    setActiveImageIdx(
      (prev) => (prev - 1 + modalImages.length) % modalImages.length
    );
  };

  const goNextImage = () => {
    if (modalImages.length <= 1) return;
    setActiveImageIdx((prev) => (prev + 1) % modalImages.length);
  };

  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (modalImages.length > 1) {
        if (e.key === 'ArrowLeft') {
          setActiveImageIdx(
            (prev) => (prev - 1 + modalImages.length) % modalImages.length
          );
        } else if (e.key === 'ArrowRight') {
          setActiveImageIdx((prev) => (prev + 1) % modalImages.length);
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal, modalImages.length, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1B33]/55 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#DCE3EE] bg-white shadow-2xl"
          >
            {/* High-Contrast Top-Right Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="sticky top-4 float-right mr-4 mt-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3EE] bg-white/95 text-[#0E1B33] shadow-sm transition-colors hover:bg-[#0E1B33] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* PROJECT DETAIL MODAL */}
            {modal.type === 'project' && (
              <div className="p-6 sm:p-8">
                <div className="pr-10">
                  <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    {modal.item.year} · {modal.item.category} ·{' '}
                    {modal.item.collaboration}
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1B33]">
                    {modal.item.title}
                  </h3>
                  <p className="mt-3 rounded-xl border border-[#BFE6DF] bg-[#ECF8F6] px-4 py-2.5 text-[15px] font-medium leading-snug text-[#0B4F4A]">
                    {modal.item.purpose}
                  </p>
                </div>

                {/* Project Media or Demo Video Switcher */}
                <div className="mt-6 overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F2F6FC]">
                  {modal.item.previewVideo ? (
                    <div>
                      <div className="aspect-video w-full bg-[#0E1B33]">
                        <video
                          key={showFullVideo ? 'full' : 'preview'}
                          controls
                          autoPlay={showFullVideo}
                          playsInline
                          className="h-full w-full object-contain"
                        >
                          <source
                            src={
                              showFullVideo && modal.item.fullVideoUrl
                                ? modal.item.fullVideoUrl
                                : modal.item.previewVideo
                            }
                            type="video/mp4"
                          />
                        </video>
                      </div>
                      {modal.item.fullVideoUrl && (
                        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-t border-[#DCE3EE] bg-white text-xs">
                          <span className="text-[#4A5A75]">
                            {showFullVideo
                              ? 'Playing full walkthrough demo'
                              : 'Playing project preview clip'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowFullVideo((v) => !v)}
                            className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>
                              {showFullVideo
                                ? 'Switch to preview clip'
                                : 'Play full demo video'}
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : modal.item.images && modal.item.images.length > 0 ? (
                    <div>
                      <div className="relative bg-white">
                        <MediaFrame
                          src={modal.item.images[activeImageIdx]}
                          alt={`${modal.item.title} visual ${activeImageIdx + 1}`}
                          fallbackTitle={modal.item.title}
                          className="aspect-video w-full"
                          imgClassName="object-contain bg-white p-1"
                        />
                        {modal.item.images.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={goPrevImage}
                              aria-label="Previous photo"
                              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0D9488] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={goNextImage}
                              aria-label="Next photo"
                              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0D9488] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>
                      {modal.item.images.length > 1 && (
                        <div className="flex items-center justify-center px-4 py-2.5 bg-white border-t border-[#DCE3EE]">
                          <span className="font-mono text-xs text-[#5A6B86] tabular-nums">
                            Photo {activeImageIdx + 1} of {modal.item.images.length}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      className={
                        modal.item.id === 'game-deployment-docker'
                          ? 'py-4 px-6 bg-white flex items-center justify-center'
                          : ''
                      }
                    >
                      <MediaFrame
                        src={modal.item.image || ''}
                        alt={modal.item.title}
                        fallbackTitle={modal.item.title}
                        className={
                          modal.item.id === 'game-deployment-docker'
                            ? 'aspect-video w-full max-w-[460px]'
                            : 'aspect-video w-full'
                        }
                        imgClassName="object-contain bg-white"
                      />
                    </div>
                  )}
                </div>

                <BuildJourneyStepper
                  stages={modal.item.buildStages}
                  activeStep={activeBuildStep}
                  onSelectStep={setActiveBuildStep}
                  accentHex="#0D9488"
                  softBg="#F1F9F8"
                  borderHex="#AEDAD4"
                />

                <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#4A5A75]">
                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Overview
                    </h4>
                    <p className="mt-1.5">{modal.item.summary}</p>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Personal Contribution
                    </h4>
                    <p className="mt-1.5">{modal.item.personalContribution}</p>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Key Highlights
                    </h4>
                    <ul className="mt-2 space-y-1.5 list-disc pl-5">
                      {modal.item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      What I Learnt
                    </h4>
                    <p className="mt-1.5">{modal.item.learning}</p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E6ECF5] flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-xs text-[#5A6B86]">
                    {modal.item.technologies.join(' · ')}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {modal.item.liveUrl && (
                      <a
                        href={modal.item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E1B33] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                      >
                        <span>Open Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {modal.item.repoUrl && (
                      <a
                        href={modal.item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E6] px-4 py-2 text-xs font-medium text-[#0E1B33] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                      >
                        <span>View Repository</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* EVENT DETAIL MODAL */}
            {modal.type === 'event' && (
              <div className="p-6 sm:p-8">
                <div className="pr-10">
                  <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    {modal.item.date} · {modal.item.location}
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1B33]">
                    {modal.item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5A6B86]">
                    {modal.item.role}
                  </p>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F2F6FC]">
                  <div className="relative">
                    {modal.item.imageFit === 'contain' ? (
                      <div className="p-4 flex items-center justify-center bg-[#F3F6FB]">
                        <img
                          src={modal.item.images[activeImageIdx]}
                          alt={`${modal.item.title} photo ${activeImageIdx + 1}`}
                          referrerPolicy="no-referrer"
                          className="max-h-[440px] w-auto object-contain rounded-lg border border-[#DCE3EE] bg-white shadow-sm"
                        />
                      </div>
                    ) : (
                      <MediaFrame
                        src={modal.item.images[activeImageIdx]}
                        alt={`${modal.item.title} photo ${activeImageIdx + 1}`}
                        fallbackTitle={modal.item.title}
                        className="aspect-[16/10] w-full"
                        imgClassName="object-cover"
                      />
                    )}

                    {modal.item.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={goPrevImage}
                          aria-label="Previous photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0E1B33] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={goNextImage}
                          aria-label="Next photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0E1B33] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {modal.item.images.length > 1 && (
                    <div className="flex items-center justify-center px-4 py-2.5 bg-white border-t border-[#DCE3EE]">
                      <span className="font-mono text-xs text-[#5A6B86] tabular-nums">
                        Photo {activeImageIdx + 1} of {modal.item.images.length}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#4A5A75]">
                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Experience Overview
                    </h4>
                    <p className="mt-1.5">{modal.item.summary}</p>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Personal Reflection
                    </h4>
                    <p className="mt-1.5">{modal.item.reflection}</p>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Key Takeaways
                    </h4>
                    <ul className="mt-2 space-y-1.5 list-disc pl-5">
                      {modal.item.takeaways.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* CERTIFICATE LIGHTBOX MODAL */}
            {modal.type === 'certificate' && (
              <div className="p-6 sm:p-8">
                <div className="pr-10">
                  <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    {modal.item.date} · {modal.item.issuer}
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1B33]">
                    {modal.item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5A6B86]">
                    {modal.item.group} · {modal.item.focus}
                  </p>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F3F6FB] p-4 flex items-center justify-center">
                  <img
                    src={modal.item.image}
                    alt={`${modal.item.title} full certificate`}
                    referrerPolicy="no-referrer"
                    className="max-h-[440px] w-auto object-contain rounded-lg border border-[#DCE3EE] bg-white shadow-sm"
                  />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#4A5A75]">
                  {modal.item.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E6ECF5] flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#5A6B86]">
                    {modal.item.track}
                  </span>
                  <a
                    href={modal.item.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0E1B33] px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Official Certificate</span>
                  </a>
                </div>
              </div>
            )}

            {/* HACKATHON DETAIL MODAL */}
            {modal.type === 'hackathon' && (
              <div className="p-6 sm:p-8">
                <div className="pr-10">
                  <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    {modal.item.date} · {modal.item.event} ·{' '}
                    {modal.item.institution}
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1B33]">
                    {modal.item.projectName}
                  </h3>
                  <p className="mt-1 font-editorial italic text-base text-[#243757]">
                    {modal.item.tagline}
                  </p>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F2F6FC]">
                  <div className="relative">
                    <MediaFrame
                      src={modal.item.images[activeImageIdx]}
                      alt={`${modal.item.projectName} visual ${activeImageIdx + 1}`}
                      fallbackTitle={modal.item.projectName}
                      className="aspect-[16/10] w-full"
                      imgClassName={
                        modal.item.id === 'astery-dell-2026'
                          ? 'object-contain bg-[#F6F7FA]'
                          : 'object-cover'
                      }
                    />
                    {modal.item.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={goPrevImage}
                          aria-label="Previous photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0E1B33] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={goNextImage}
                          aria-label="Next photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0E1B33] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                  {modal.item.images.length > 1 && (
                    <div className="flex items-center justify-center px-4 py-2.5 bg-white border-t border-[#DCE3EE]">
                      <span className="font-mono text-xs text-[#5A6B86] tabular-nums">
                        Photo {activeImageIdx + 1} of {modal.item.images.length}
                      </span>
                    </div>
                  )}
                </div>

                <BuildJourneyStepper
                  stages={modal.item.buildStages}
                  activeStep={activeBuildStep}
                  onSelectStep={setActiveBuildStep}
                  accentHex="#BE185D"
                  softBg="#FDF2F7"
                  borderHex="#F0BDD4"
                />

                <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#4A5A75]">
                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Challenge & Solution
                    </h4>
                    <p className="mt-1.5">{modal.item.summary}</p>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      My Contribution
                    </h4>
                    <p className="mt-1.5">{modal.item.contribution}</p>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      Key Highlights
                    </h4>
                    <ul className="mt-2 space-y-1.5 list-disc pl-5">
                      {modal.item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-sans text-xs font-semibold text-[#0E1B33]">
                      What I Learnt
                    </h4>
                    <p className="mt-1.5">{modal.item.learning}</p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E6ECF5] flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs text-[#5A6B86]">
                    {modal.item.technologies.join(' · ')}
                  </p>
                  <span className="text-xs text-[#5A6B86]">
                    {modal.item.teamContext}
                  </span>
                </div>
              </div>
            )}

            {/* CONTACT MODAL */}
            {modal.type === 'contact' && (
              <div className="p-6 sm:p-8">
                <div className="pr-10">
                  <p className="font-mono text-xs text-[#1D4ED8]">
                    Direct Contact
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1B33]">
                    Let’s connect
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A75]">
                    Open to undergraduate admissions conversations, software engineering internships, cloud/DevOps opportunities, and collaborative builds.
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-[#DCE3EE] bg-[#F7F9FC] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#5A6B86]">Email</p>
                    <p className="mt-0.5 font-mono text-sm sm:text-base font-medium text-[#0E1B33]">
                      {PROFILE.email}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E6] bg-white px-3.5 py-2 text-xs font-medium text-[#0E1B33] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E1B33] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Me</span>
                    </a>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#DCE3EE] bg-white px-4 py-3.5 text-sm font-medium text-[#0E1B33] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#DCE3EE] bg-white px-4 py-3.5 text-sm font-medium text-[#0E1B33] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={PROFILE.admissionPortfolioPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#DCE3EE] bg-white px-4 py-3.5 text-sm font-medium text-[#0E1B33] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="w-4 h-4" />
                      <span>Portfolio PDF</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
