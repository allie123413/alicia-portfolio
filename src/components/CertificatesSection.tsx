import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Maximize2 } from 'lucide-react';
import {
  CERTIFICATES,
  SECTIONS,
  type CertificateItem,
} from '../data/portfolioData';
import { ScenicSection } from './ScenicSection';
import { MediaFrame } from './MediaFrame';

interface CertificatesSectionProps {
  onSelectCertificate: (cert: CertificateItem) => void;
}

const TRACKS = [
  'All',
  'Academic Awards',
  'Cloud & Linux',
  'Networking & Dev',
] as const;

type CertFilter = (typeof TRACKS)[number];

export function CertificatesSection({
  onSelectCertificate,
}: CertificatesSectionProps) {
  const [filter, setFilter] = useState<CertFilter>('All');
  const certMeta = SECTIONS[3];

  const visibleCertificates = useMemo(() => {
    if (filter === 'All') return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.track === filter);
  }, [filter]);

  return (
    <ScenicSection
      meta={certMeta}
      heading="Awards & Technical Certifications"
      subheading="Four Republic Polytechnic academic honours and seven industry certifications reflecting my development across software engineering, cloud computing, Linux administration, networking, and automation."
    >
      {/* Interactive Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#DCE3EE] bg-white/95 p-1"
        >
          {TRACKS.map((track) => {
            const isActive = filter === track;
            const count =
              track === 'All'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.track === track).length;

            return (
              <button
                key={track}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setFilter(track)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#4A5A75] hover:text-[#0E1B33] hover:bg-[#EEECFD]'
                }`}
              >
                {track}{' '}
                <span className="font-mono text-[11px] opacity-80 tabular-nums">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-[#5A6B86] tabular-nums">
          Showing {visibleCertificates.length} of {CERTIFICATES.length} credentials
        </p>
      </div>

      {/* 3-Column Credential Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visibleCertificates.map((cert, idx) => {
          const isAward = cert.group === 'Academic Awards';
          return (
            <motion.article
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.38,
                delay: (idx % 3) * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_4px_18px_rgba(79,70,229,0.05)] transition-all duration-200 hover:-translate-y-0.5 ${
                isAward
                  ? 'border-[#EAD6A8] hover:border-[#B45309]/60'
                  : 'border-[#D7D2F5] hover:border-[#4F46E5]/60'
              }`}
            >
              {/* Clickable Certificate Preview Frame */}
              <button
                type="button"
                onClick={() => onSelectCertificate(cert)}
                aria-label={`Preview ${cert.title} certificate`}
                className={`relative aspect-[4/3] w-full overflow-hidden border-b p-3 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4F46E5] ${
                  isAward
                    ? 'border-[#F2E5C6] bg-[#FDF8EC]'
                    : 'border-[#E6E3FA] bg-[#F3F1FD]'
                }`}
              >
                <MediaFrame
                  src={cert.image}
                  alt={`${cert.title} certificate preview`}
                  fallbackTitle={cert.title}
                  className="h-full w-full rounded-lg bg-white border border-white/80 shadow-xs"
                  imgClassName="object-contain p-1 group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#5A6B86] tabular-nums">
                    <span
                      className={`font-semibold ${
                        isAward ? 'text-[#B45309]' : 'text-[#4F46E5]'
                      }`}
                    >
                      {cert.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isAward ? 'Academic Award' : cert.track}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold leading-snug text-[#0E1B33]">
                    {cert.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-[#5A6B86]">
                    {cert.issuer} · {cert.focus}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#3E4F69] line-clamp-3">
                    {cert.summary}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t flex items-center justify-between gap-3 text-xs font-medium ${
                    isAward ? 'border-[#F4EAD2]' : 'border-[#ECE9FA]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="inline-flex items-center gap-1.5 text-[#0E1B33] hover:text-[#4F46E5] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </button>

                  <a
                    href={cert.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 font-semibold hover:underline whitespace-nowrap ${
                      isAward ? 'text-[#B45309]' : 'text-[#4F46E5]'
                    }`}
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </ScenicSection>
  );
}
