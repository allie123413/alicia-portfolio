import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Play,
} from 'lucide-react';
import { PROJECTS, SECTIONS, type ProjectItem } from '../data/portfolioData';
import { ScenicSection } from './ScenicSection';
import { MediaFrame } from './MediaFrame';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES = ['All', 'DevOps & Cloud', 'Full-Stack', 'Frontend'] as const;
type ProjectFilter = (typeof CATEGORIES)[number];

function ProjectCard({
  project,
  idx,
  onSelectProject,
}: {
  project: ProjectItem;
  idx: number;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const projectImages =
    project.images && project.images.length > 0
      ? project.images
      : project.image
        ? [project.image]
        : [];
  const totalPhotos = projectImages.length;

  const goPrev = () => {
    setActivePhotoIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const goNext = () => {
    setActivePhotoIndex((prev) => (prev + 1) % totalPhotos);
  };

  const isDockerProject = project.id === 'game-deployment-docker';
  const useContain =
    project.id === 'drama-recommendation-website' ||
    project.id === 'axer-fyp' ||
    isDockerProject;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.42,
        delay: idx * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group overflow-hidden rounded-2xl border border-[#CBE7E2] bg-white shadow-[0_4px_20px_rgba(13,148,136,0.05)] transition-colors duration-200 hover:border-[#0D9488]/60"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Project Copy */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5A6B86] tabular-nums">
              <span className="text-[#0D9488] font-semibold">
                {project.year}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.collaboration}</span>
            </div>

            <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#0E1B33] text-balance">
              {project.title}
            </h3>

            <p className="mt-3 rounded-xl border border-[#BFE6DF] bg-[#ECF8F6] px-4 py-2.5 text-[15px] font-medium leading-snug text-[#0B4F4A]">
              {project.purpose}
            </p>

            <p className="mt-3.5 text-[15px] leading-relaxed text-[#3E4F69]">
              {project.summary}
            </p>

            <div className="mt-4 pt-4 border-t border-[#E6F4F1]">
              <p className="text-xs font-semibold text-[#0F766E]">
                My Contribution
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#3E4F69]">
                {project.personalContribution}
              </p>
            </div>

            <p className="mt-4 font-mono text-xs text-[#0F766E]/80">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {/* Working Actions */}
          <div className="mt-6 pt-5 border-t border-[#E6F4F1] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>View Case Study</span>
            </button>

            {project.fullVideoUrl && (
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#B2DDD6] bg-[#F1F9F8] px-4 py-2 text-xs sm:text-sm font-medium text-[#0F766E] whitespace-nowrap shrink-0 transition-colors hover:bg-[#DCF5F1] cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Watch Full Demo</span>
              </button>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#B2DDD6] bg-[#F1F9F8] px-4 py-2 text-xs sm:text-sm font-medium text-[#0F766E] whitespace-nowrap shrink-0 transition-colors hover:bg-[#DCF5F1]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Project Real Media (Embedded Video, Multi-Photo Gallery, or Single Image) */}
        <div className="lg:col-span-6 bg-[#EDF7F6] border-t lg:border-t-0 lg:border-l border-[#D8EEEA] flex flex-col items-center justify-center p-4 sm:p-6">
          {project.previewVideo ? (
            <div className="w-full overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#0E1B33] aspect-video">
              <video
                controls
                preload="metadata"
                playsInline
                className="h-full w-full object-contain"
              >
                <source src={project.previewVideo} type="video/mp4" />
                <source src={project.previewVideo} type="video/quicktime" />
              </video>
            </div>
          ) : (
            <div
              className={`w-full ${isDockerProject ? 'max-w-[380px] mx-auto' : ''}`}
            >
              <div className="relative">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} preview`}
                  className="w-full overflow-hidden rounded-xl border border-[#DCE3EE] bg-white aspect-video block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                >
                  <MediaFrame
                    src={projectImages[activePhotoIndex] || ''}
                    alt={`${project.title} preview ${activePhotoIndex + 1}`}
                    fallbackTitle={project.title}
                    className="h-full w-full"
                    imgClassName={
                      useContain
                        ? 'object-contain bg-white p-1.5 group-hover:scale-[1.02]'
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
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#CBE7E2] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0D9488] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#CBE7E2] bg-white/92 text-[#0E1B33] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0D9488] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {totalPhotos > 1 && (
                <div className="mt-3 flex items-center justify-center">
                  <span className="font-mono text-[11px] text-[#4A6B67] tabular-nums">
                    Photo {activePhotoIndex + 1} of {totalPhotos}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const projectsMeta = SECTIONS[1];

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <ScenicSection
      meta={projectsMeta}
      heading="Selected Projects"
      subheading="Practical software, cloud-native systems, DevOps automation, and full-stack web applications—each built to sharpen clean engineering fundamentals and real-world usability."
    >
      {/* Interactive Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by track"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#DCE3EE] bg-white/95 p-1"
        >
          {CATEGORIES.map((category) => {
            const isActive = filter === category;
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#0D9488] text-white'
                    : 'text-[#4A5A75] hover:text-[#0E1B33] hover:bg-[#E6F7F5]'
                }`}
              >
                {category}{' '}
                <span className="font-mono text-[11px] opacity-80 tabular-nums">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-[#5A6B86] tabular-nums">
          Showing {visibleProjects.length} of {PROJECTS.length} works
        </p>
      </div>

      {/* Editorial Project Rows */}
      <div className="space-y-7">
        {visibleProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            idx={idx}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </ScenicSection>
  );
}
