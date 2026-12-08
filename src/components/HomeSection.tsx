import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { PROFILE, SECTIONS, type SectionId } from '../data/portfolioData';
import { ScenicSection } from './ScenicSection';
import { TechCraftShowcase } from './TechCraftShowcase';
import { JourneyChronicle } from './JourneyChronicle';

interface HomeSectionProps {
  onNavigate: (id: SectionId) => void;
  onOpenContact: () => void;
}

const MILESTONE_TARGETS: SectionId[] = [
  'certificates',
  'certificates',
  'projects',
  'hackathons',
];

function CountUpNumber({
  value,
  color,
}: {
  value: string;
  color: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const target = Number.parseInt(value, 10);
  const padLength = value.length;
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion || Number.isNaN(target) ? value : '0'.repeat(padLength)
  );

  useEffect(() => {
    if (Number.isNaN(target) || prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const durationMs = 680;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplayValue(String(current).padStart(padLength, '0'));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, padLength, prefersReducedMotion, target, value]);

  return (
    <span
      ref={ref}
      style={{ color }}
      className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums"
    >
      {displayValue}
    </span>
  );
}

export function HomeSection({ onNavigate, onOpenContact }: HomeSectionProps) {
  const homeMeta = SECTIONS[0];

  return (
    <ScenicSection meta={homeMeta} showVistaBand={false} className="pt-2">
      {/* Split-Screen Editorial Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-10">
        {/* Left Column: Primary Typographic Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#CFE0FA] bg-white/94 backdrop-blur-sm p-7 sm:p-10 shadow-[0_6px_28px_rgba(37,99,235,0.07)]"
        >
          <div>
            <p className="font-mono text-xs text-[#2563EB] tracking-wide">
              {PROFILE.role}
            </p>

            <p className="mt-3 font-bubble text-3xl sm:text-4xl font-bold tracking-normal brand-rainbow-flow inline-block">
              Hi, I’m Alicia
            </p>

            <h1 className="mt-3 text-[clamp(1.95rem,3.4vw,2.95rem)] font-semibold tracking-tight leading-[1.14] text-[#0E1B33] text-balance">
              {PROFILE.headline}
            </h1>

            <p className="mt-4 max-w-[60ch] text-[15px] sm:text-base leading-relaxed text-[#3E4F69]">
              {PROFILE.subtext}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E4EEFF] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 cursor-pointer shadow-xs"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              href={PROFILE.admissionPortfolioPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#BFD3F6] bg-[#F5F9FF] px-4 py-2.5 text-sm font-medium text-[#1D4ED8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E8F0FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <FileText className="w-4 h-4" />
              <span>Admission Portfolio PDF</span>
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#3E4F69] whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB] cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Matching-Height Clean Editorial Quote Card (No Header Picture) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#CFE0FA] bg-gradient-to-br from-white via-[#F9FBFF] to-[#EEF5FF] p-7 sm:p-9 shadow-[0_6px_28px_rgba(37,99,235,0.07)]"
        >
          <div className="flex flex-1 flex-col justify-center">
            <span
              aria-hidden="true"
              className="font-editorial text-5xl leading-none text-[#2563EB]/25 select-none"
            >
              “
            </span>
            <blockquote className="mt-2 font-editorial text-xl sm:text-[22px] leading-snug text-[#0E1B33] italic">
              {PROFILE.quote}
            </blockquote>
          </div>

          <div className="mt-8 pt-5 border-t border-[#D9E7FC] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#3E4F69]">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span aria-hidden="true" className="text-[#BFD3F6]">
                ·
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#0D9488] transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span aria-hidden="true" className="text-[#BFD3F6]">
                ·
              </span>
              <button
                type="button"
                onClick={onOpenContact}
                className="hover:text-[#4F46E5] transition-colors whitespace-nowrap cursor-pointer"
              >
                {PROFILE.email}
              </button>
            </div>
        </motion.div>
      </div>

      {/* Full-Width 4-Column Milestone Row directly below Hero Split */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {PROFILE.milestones.map((item, idx) => {
          const targetId = MILESTONE_TARGETS[idx];
          const targetSection =
            SECTIONS.find((s) => s.id === targetId) ?? SECTIONS[0];
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(targetId)}
              style={{
                backgroundColor: targetSection.surfaceBg,
                borderColor: targetSection.patternStroke,
              }}
              className="group rounded-2xl border p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(14,27,51,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <CountUpNumber
                  value={item.value}
                  color={targetSection.accentHex}
                />
                <span
                  style={{
                    backgroundColor: targetSection.accentSoftBg,
                    color: targetSection.accentHex,
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-lg transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                >
                  <ArrowDownRight className="w-4 h-4" />
                </span>
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#0E1B33]">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-[#4A5A75]">{item.detail}</p>
            </button>
          );
        })}
      </motion.div>

      {/* Clearly Structured Section Cards: About Me, Workplace Experience, Current Direction & Tools I Use */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Three Distinct, Clearly Titled Profile Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#CFE0FA] bg-white/95 p-6 sm:p-8 shadow-[0_4px_20px_rgba(37,99,235,0.05)]"
          >
            <p className="font-mono text-xs font-medium text-[#2563EB]">
              Profile
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#0E1B33]">
              About Me
            </h2>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#3E4F69]">
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#CBE7E2] bg-white/95 p-6 sm:p-8 shadow-[0_4px_20px_rgba(13,148,136,0.05)]"
          >
            <p className="font-mono text-xs font-medium text-[#0D9488]">
              Industry Attachment
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#0E1B33]">
              Workplace Experience
            </h2>
            <p className="mt-2.5 text-sm font-semibold text-[#0F766E]">
              {PROFILE.internship.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#3E4F69]">
              {PROFILE.internship.summary}
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#D4CEF5] bg-white/95 p-6 sm:p-8 shadow-[0_4px_20px_rgba(79,70,229,0.05)]"
          >
            <p className="font-mono text-xs font-medium text-[#4F46E5]">
              Next Chapter
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#0E1B33]">
              Current Direction
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3E4F69]">
              {PROFILE.currentDirection}
            </p>
          </motion.section>
        </div>

        {/* Right Column: Dedicated Tools I Use Card */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 rounded-2xl border border-[#CFE0FA] bg-white/95 p-6 sm:p-8 shadow-[0_4px_20px_rgba(37,99,235,0.05)]"
        >
          <TechCraftShowcase onNavigate={onNavigate} />
        </motion.section>
      </div>

      {/* Interactive 2024 -> 2026 Growth Timeline */}
      <JourneyChronicle onNavigate={onNavigate} />
    </ScenicSection>
  );
}
