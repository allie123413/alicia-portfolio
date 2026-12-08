import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import type { PatternVariant, SectionMeta } from '../data/portfolioData';

interface ScenicSectionProps {
  meta: SectionMeta;
  heading?: string;
  subheading?: string;
  showVistaBand?: boolean;
  children: ReactNode;
  className?: string;
}

function SectionPatternSvg({
  variant,
  id,
  strokeColor,
}: {
  variant: PatternVariant;
  id: string;
  strokeColor: string;
}) {
  const patternId = `pattern-${variant}-${id}`;

  switch (variant) {
    case 'architectural-grid':
      return (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.42]"
        >
          <defs>
            <pattern
              id={patternId}
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.8"
              />
              <circle cx="0" cy="0" r="1.4" fill={strokeColor} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      );

    case 'blueprint-dots':
      return (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.48]"
        >
          <defs>
            <pattern
              id={patternId}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.25" fill={strokeColor} />
              <path
                d="M 14 0 L 14 28 M 0 14 L 28 14"
                stroke={strokeColor}
                strokeWidth="0.55"
                strokeDasharray="2 6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      );

    case 'radial-meridian':
      return (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.45]"
        >
          <defs>
            <pattern
              id={patternId}
              width="96"
              height="96"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="48"
                cy="48"
                r="44"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.8"
              />
              <circle
                cx="48"
                cy="48"
                r="22"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.65"
                strokeDasharray="3 5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      );

    case 'topographic-contours':
      return (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.46]"
        >
          <defs>
            <pattern
              id={patternId}
              width="140"
              height="70"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 35 Q 35 12, 70 35 T 140 35"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.9"
              />
              <path
                d="M0 58 Q 35 38, 70 58 T 140 58"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.7"
              />
              <path
                d="M0 12 Q 35 -4, 70 12 T 140 12"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      );

    case 'constellation-mesh':
      return (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.45]"
        >
          <defs>
            <pattern
              id={patternId}
              width="84"
              height="84"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 84 L 42 28 L 84 62 M 42 28 L 70 0"
                fill="none"
                stroke={strokeColor}
                strokeWidth="0.8"
              />
              <circle cx="42" cy="28" r="1.9" fill={strokeColor} />
              <circle cx="84" cy="62" r="1.5" fill={strokeColor} />
              <circle cx="70" cy="0" r="1.3" fill={strokeColor} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      );
  }
}

export function ScenicSection({
  meta,
  heading,
  subheading,
  showVistaBand = true,
  children,
  className = '',
}: ScenicSectionProps) {
  return (
    <section
      id={meta.id}
      data-section={meta.id}
      style={{ backgroundColor: meta.surfaceBg }}
      className={`relative min-h-[calc(100vh-11rem)] overflow-hidden scroll-mt-16 ${className}`}
    >
      {/* Unique geometric architectural pattern per page */}
      <SectionPatternSvg
        variant={meta.pattern}
        id={meta.id}
        strokeColor={meta.patternStroke}
      />

      {/* Balanced Centered Tab Page Container */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10 py-10 md:py-14">
        {showVistaBand && heading && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            style={{ borderColor: meta.patternStroke }}
            className="mb-9 md:mb-11 pb-6 border-b"
          >
            <h1 className="text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-tight text-[#0E1B33] text-balance leading-[1.12]">
              {heading}
            </h1>

            {subheading && (
              <p className="mt-3 max-w-2xl text-[15px] md:text-base leading-relaxed text-[#3E4F69]">
                {subheading}
              </p>
            )}
          </motion.div>
        )}

        {children}
      </div>
    </section>
  );
}
