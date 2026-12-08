import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import {
  HACKATHONS,
  HACKATHON_CLOSING_QUOTE,
  SECTIONS,
  type HackathonItem,
} from '../data/portfolioData';
import { ScenicSection } from './ScenicSection';
import { MediaFrame } from './MediaFrame';

interface HackathonsSectionProps {
  onSelectHackathon: (hackathon: HackathonItem) => void;
}

function HackathonCard({
  hackathon,
  index,
  onSelect,
}: {
  hackathon: HackathonItem;
  index: number;
  onSelect: (h: HackathonItem) => void;
}) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const totalPhotos = hackathon.images.length;

  const goPrev = () => {
    setActivePhotoIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const goNext = () => {
    setActivePhotoIndex((prev) => (prev + 1) % totalPhotos);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group overflow-hidden rounded-2xl border border-[#F4C9DC] bg-white shadow-[0_4px_20px_rgba(190,24,93,0.06)] transition-colors duration-200 hover:border-[#BE185D]/55"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Visual Showcase */}
        <div className="lg:col-span-6 bg-[#FCF0F6] border-b lg:border-b-0 lg:border-r border-[#F5D6E4] p-5 sm:p-6 flex flex-col justify-between">
          <div className="relative">
            <button
              type="button"
              onClick={() => onSelect(hackathon)}
              aria-label={`Expand ${hackathon.projectName} showcase`}
              className="w-full overflow-hidden rounded-xl border border-[#F4C9DC] bg-white aspect-[16/10] block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D]"
            >
              <MediaFrame
                src={hackathon.images[activePhotoIndex]}
                alt={`${hackathon.projectName} — ${hackathon.event}`}
                fallbackTitle={hackathon.projectName}
                className="h-full w-full"
                imgClassName={
                  hackathon.id === 'astery-dell-2026'
                    ? 'object-contain bg-white group-hover:scale-[1.02]'
                    : 'object-cover group-hover:scale-[1.03]'
                }
              />
            </button>

            {totalPhotos > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4C9DC] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#BE185D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4C9DC] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#BE185D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {totalPhotos > 1 && (
            <div className="mt-3 flex items-center justify-center">
              <span className="font-mono text-[11px] text-[#7D4F65] tabular-nums">
                Photo {activePhotoIndex + 1} of {totalPhotos}
              </span>
            </div>
          )}
        </div>

        {/* Narrative & Engineering Breakdown */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#7D4F65] tabular-nums">
              <span className="text-[#BE185D] font-semibold">
                {hackathon.date}
              </span>
              <span aria-hidden="true">·</span>
              <span>{hackathon.event}</span>
              <span aria-hidden="true">·</span>
              <span>{hackathon.institution}</span>
            </div>

            <h3 className="mt-2.5 text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0E1B33]">
              {hackathon.projectName}
            </h3>

            <p className="mt-1 font-editorial italic text-[15px] text-[#6B2748]">
              {hackathon.tagline}
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-[#3E4F69]">
              {hackathon.summary}
            </p>

            <div className="mt-4 pt-4 border-t border-[#F7DCE8]">
              <p className="text-xs font-semibold text-[#9D174D]">
                Role & Technical Focus
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#3E4F69]">
                {hackathon.contribution}
              </p>
            </div>

            <p className="mt-4 font-mono text-xs text-[#9D174D]/80">
              {hackathon.technologies.join(' · ')}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#F7DCE8] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#7D4F65]">
              {hackathon.teamContext}
            </span>
            <button
              type="button"
              onClick={() => onSelect(hackathon)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#BE185D] px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9D174D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer shadow-xs"
            >
              <Eye className="w-4 h-4" />
              <span>Read Full Story</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function HackathonsSection({
  onSelectHackathon,
}: HackathonsSectionProps) {
  const hackathonsMeta = SECTIONS[4];

  return (
    <ScenicSection
      meta={hackathonsMeta}
      heading="Hackathons"
      subheading="Two Dell InnovateFest journeys—building user-centered prototypes for teens with communication difficulties and stressed caregivers, from problem discovery to industry panel presentation."
      className="border-b-0 pb-12"
    >
      <div className="space-y-8">
        {HACKATHONS.map((hackathon, idx) => (
          <HackathonCard
            key={hackathon.id}
            hackathon={hackathon}
            index={idx}
            onSelect={onSelectHackathon}
          />
        ))}
      </div>

      {/* Editorial Closing Reflection */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 rounded-2xl border border-[#9D174D]/40 bg-gradient-to-br from-[#3B1028] via-[#6B1D46] to-[#831843] p-7 sm:p-10 text-white shadow-[0_10px_32px_rgba(190,24,93,0.16)]"
      >
        <p className="font-mono text-xs text-[#FBCFE8] tracking-wide">
          Why Software Engineering Matters to Me
        </p>
        <blockquote className="mt-3 max-w-3xl font-editorial text-xl sm:text-2xl leading-snug text-white text-balance">
          “{HACKATHON_CLOSING_QUOTE}”
        </blockquote>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FCE7F3]">
          Both Dell InnovateFest projects deepened my interest in how software is designed, engineered, and refined for real people—connecting technical craft with user-centered problem solving.
        </p>
      </motion.div>
    </ScenicSection>
  );
}
