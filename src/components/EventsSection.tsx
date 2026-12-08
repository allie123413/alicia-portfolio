import { motion } from 'motion/react';
import { ArrowUpRight, Images } from 'lucide-react';
import {
  CLUB_EXPERIENCES,
  EVENTS,
  SECTIONS,
  type EventItem,
} from '../data/portfolioData';
import { ScenicSection } from './ScenicSection';
import { MediaFrame } from './MediaFrame';

interface EventsSectionProps {
  onSelectEvent: (event: EventItem) => void;
}

export function EventsSection({ onSelectEvent }: EventsSectionProps) {
  const eventsMeta = SECTIONS[2];

  return (
    <ScenicSection
      meta={eventsMeta}
      heading="Leadership, Events & Community"
      subheading="Student leadership programmes, outreach facilitation, peer support, and industry networking conferences that shaped how I communicate and collaborate."
    >
      {/* 3-Column Real Event Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {EVENTS.map((event, idx) => (
          <motion.article
            key={event.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: (idx % 3) * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={() => onSelectEvent(event)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectEvent(event);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View details for ${event.title}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#EDD7C8] bg-white shadow-[0_4px_18px_rgba(194,89,43,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2592B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2592B] cursor-pointer"
          >
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#F2E2D6] ${
                event.imageFit === 'contain' ? 'bg-[#FDF5EE] p-3' : ''
              }`}
            >
              <MediaFrame
                src={event.images[0]}
                alt={event.title}
                fallbackTitle={event.title}
                className={
                  event.imageFit === 'contain'
                    ? 'h-full w-full rounded-lg bg-white border border-[#F2E2D6]'
                    : 'h-full w-full'
                }
                imgClassName={
                  event.imageFit === 'contain'
                    ? 'object-contain p-1 group-hover:scale-[1.03]'
                    : 'object-cover group-hover:scale-[1.04]'
                }
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#6B5A50] tabular-nums">
                  <span className="text-[#C2592B] font-semibold">
                    {event.date}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{event.location}</span>
                </div>

                <h3 className="mt-2 text-lg font-semibold leading-snug text-[#0E1B33] group-hover:text-[#C2592B] transition-colors">
                  {event.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#7A6256]">
                  {event.role}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#4A5A75] line-clamp-3">
                  {event.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F4E7DD] flex items-center justify-between text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 text-[#6B5A50]">
                  {event.images.length > 1 ? (
                    <>
                      <Images className="w-3.5 h-3.5 text-[#C2592B]" />
                      <span>{event.images.length} photos</span>
                    </>
                  ) : (
                    <span>Read reflection</span>
                  )}
                </span>
                <span className="inline-flex items-center gap-1 text-[#C2592B] font-semibold">
                  <span>Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Campus & Service Leadership Band */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 rounded-2xl border border-[#EDD7C8] bg-white/95 p-6 sm:p-8 shadow-[0_4px_18px_rgba(194,89,43,0.05)]"
      >
        <p className="font-mono text-xs font-medium text-[#C2592B]">
          Ongoing Campus Involvement
        </p>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-8 md:divide-x md:divide-[#F2E2D6]">
          {CLUB_EXPERIENCES.map((club, idx) => (
            <div key={club.id} className={idx > 0 ? 'md:pl-8' : ''}>
              <h3 className="text-lg font-semibold text-[#0E1B33]">
                {club.organization}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#C2592B]">
                {club.role}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A75]">
                {club.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </ScenicSection>
  );
}
