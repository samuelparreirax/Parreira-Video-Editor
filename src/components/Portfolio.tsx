import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Clapperboard, Maximize2, Play, Sparkles, Video } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../config/portfolio';

interface PortfolioProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ThumbnailFallback({ project }: { project: ProjectItem }) {
  const isVertical = project.aspectRatio === '9:16';

  return (
    <div className="absolute inset-0 bg-[#070E20] flex flex-col justify-between p-5 overflow-hidden">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl ${
          project.category === 'COMMERCIAL'
            ? 'bg-[#FFD21F]/16'
            : project.category === 'CINEMATIC'
              ? 'bg-[#267BFF]/24'
              : 'bg-[#155EEF]/22'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#155EEF]/25 rounded-lg"
      />
      {isVertical && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-1/2 -translate-x-1/2 w-[34%] border border-dashed border-[#FFD21F]/40 rounded-md bg-[#0B1224]/50"
        />
      )}

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-[0.16em] text-[#9AA7BD]">
        <span>{project.slotCode}</span>
        <span>{project.formatLabel}</span>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-1 opacity-55" aria-hidden="true">
        {project.category === 'YOUTUBE' && <Video className="w-6 h-6 text-[#267BFF]" />}
        {project.category === 'SHORT-FORM' && <Sparkles className="w-6 h-6 text-[#FFD21F]" />}
        {project.category === 'COMMERCIAL' && <Clapperboard className="w-6 h-6 text-[#FFD21F]" />}
        {project.category === 'CINEMATIC' && <Clapperboard className="w-6 h-6 text-[#267BFF]" />}
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono text-[#9AA7BD]/85">
        <span>{project.category}</span>
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="w-4 h-1 bg-[#155EEF] rounded-xs" />
          <span className="w-6 h-1 bg-[#267BFF] rounded-xs" />
          <span className="w-3 h-1 bg-[#FFD21F] rounded-xs" />
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({ onSelectProject }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | ProjectCategory>('ALL');
  const [useFallbackThumb, setUseFallbackThumb] = useState<Record<string, boolean>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const publishedProjects = PORTFOLIO_PROJECTS.filter((project) => !project.isPlaceholder)
    .map((project, originalIndex) => ({ project, originalIndex }))
    .sort((a, b) => {
      const aFeatured = Boolean(a.project.isFeatured);
      const bFeatured = Boolean(b.project.isFeatured);
      if (aFeatured !== bFeatured) return aFeatured ? -1 : 1;
      if (aFeatured && bFeatured) {
        const aOrder = a.project.featuredOrder ?? Number.MAX_SAFE_INTEGER;
        const bOrder = b.project.featuredOrder ?? Number.MAX_SAFE_INTEGER;
        if (aOrder !== bOrder) return aOrder - bOrder;
      }
      return a.originalIndex - b.originalIndex;
    })
    .map(({ project }) => project);

  // Keep ALL and YOUTUBE visible; show other categories when they contain published projects
  const availableCategories = PORTFOLIO_CATEGORIES.filter((cat) => {
    if (cat === 'ALL') return publishedProjects.length > 0;
    if (cat === 'YOUTUBE') return true;
    return publishedProjects.some((project) => project.category === cat);
  });

  const safeActiveCategory = availableCategories.includes(activeCategory)
    ? activeCategory
    : 'ALL';

  const filteredProjects =
    safeActiveCategory === 'ALL'
      ? publishedProjects
      : publishedProjects.filter((project) => project.category === safeActiveCategory);

  return (
    <section
      id="portfolio"
      className="relative py-20 md:py-28 bg-[#0B1224]/55 border-b border-[#155EEF]/15 overflow-x-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header Row + Dynamic Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#267BFF] mb-3">
              PORTFOLIO
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F5F7FF] text-balance">
              SELECTED WORK
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#9AA7BD]">
              Different stories. One editing mindset.
            </p>
          </motion.div>

          {/* Only render filter tabs when categories are available */}
          {availableCategories.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#050916] border border-[#155EEF]/25 rounded-xl self-start lg:self-auto"
            >
              {availableCategories.map((category) => {
                const isActive = safeActiveCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-display font-bold tracking-wider rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F] ${
                      isActive
                        ? 'bg-[#FFD21F] text-[#050916] shadow-sm'
                        : 'text-[#9AA7BD] hover:text-[#F5F7FF] hover:bg-[#0B1224]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Responsive Project Gallery Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const activeThumbSrc =
                  useFallbackThumb[project.id] && project.fallbackThumbnailUrl
                    ? project.fallbackThumbnailUrl
                    : project.thumbnailUrl;
                const hasValidThumb = Boolean(activeThumbSrc) && !brokenImages[project.id];

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`group bg-[#050916] border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col ${
                      project.isFeatured
                        ? 'border-[#FFD21F]/40 hover:border-[#FFD21F]/80 hover:shadow-[0_0_40px_rgba(255,210,31,0.16)]'
                        : 'border-[#155EEF]/25 hover:border-[#267BFF]/75 hover:shadow-[0_0_40px_rgba(21,94,239,0.24)]'
                    }`}
                  >
                    {/* Clickable Thumbnail */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Play ${project.title}`}
                      className="relative w-full aspect-video overflow-hidden bg-[#070E20] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFD21F]"
                    >
                      {hasValidThumb ? (
                        <img
                          src={activeThumbSrc}
                          alt={project.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onLoad={(e) => {
                            if (
                              !useFallbackThumb[project.id] &&
                              project.fallbackThumbnailUrl &&
                              e.currentTarget.naturalWidth === 120 &&
                              e.currentTarget.naturalHeight === 90
                            ) {
                              setUseFallbackThumb((prev) => ({ ...prev, [project.id]: true }));
                            }
                          }}
                          onError={() => {
                            if (!useFallbackThumb[project.id] && project.fallbackThumbnailUrl) {
                              setUseFallbackThumb((prev) => ({ ...prev, [project.id]: true }));
                            } else {
                              setBrokenImages((prev) => ({ ...prev, [project.id]: true }));
                            }
                          }}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                          <ThumbnailFallback project={project} />
                        </div>
                      )}

                      {/* Hover Play Icon Overlay */}
                      <div className="absolute inset-0 bg-[#050916]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FFD21F] text-[#050916] shadow-[0_0_28px_rgba(255,210,31,0.45)] transform scale-90 group-hover:scale-100 transition-transform duration-200">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                      </div>

                      {/* Subtle Fullscreen Indicator */}
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#050916]/80 text-[#F5F7FF] border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    {/* Card Details */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-[0.14em] text-[#267BFF]">
                          {project.isFeatured && (
                            <>
                              <span className="text-[#FFD21F] font-semibold">FEATURED</span>
                              <span aria-hidden="true" className="text-[#9AA7BD]/50">
                                ·
                              </span>
                            </>
                          )}
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="text-[#9AA7BD]/50">
                            ·
                          </span>
                          <span className="text-[#9AA7BD]">{project.formatLabel}</span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold text-[#F5F7FF] group-hover:text-[#FFD21F] transition-colors">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-left focus-visible:outline-none focus-visible:underline"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p className="mt-2 text-sm text-[#9AA7BD] leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#155EEF]/15 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-2 text-xs font-display font-bold tracking-wider uppercase text-[#F5F7FF] hover:text-[#FFD21F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F] rounded py-1"
                        >
                          <Play className="w-3.5 h-3.5 text-[#FFD21F] fill-current" />
                          Watch Video
                        </button>
                        <span className="font-mono text-[11px] text-[#9AA7BD]/70 tabular-nums">
                          {project.slotCode}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="bg-[#050916]/80 border border-[#155EEF]/25 rounded-2xl p-10 text-center max-w-2xl mx-auto">
            <p className="font-mono text-xs tracking-[0.2em] text-[#267BFF] mb-2">
              {safeActiveCategory === 'YOUTUBE' ? 'YOUTUBE' : 'PORTFOLIO'}
            </p>
            <p className="font-display text-xl font-bold text-[#F5F7FF]">
              {safeActiveCategory === 'YOUTUBE'
                ? 'New YouTube projects coming soon.'
                : 'New video edits are on the way.'}
            </p>
            <p className="mt-2 text-sm text-[#9AA7BD]">
              {safeActiveCategory === 'YOUTUBE'
                ? 'Long-form YouTube edits will appear here as soon as they are published.'
                : 'Published projects added to your portfolio configuration will appear here automatically.'}
            </p>
            {safeActiveCategory !== 'ALL' && publishedProjects.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveCategory('ALL')}
                className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-[#0B1224] text-[#F5F7FF] border border-[#155EEF]/45 rounded-lg hover:border-[#FFD21F] hover:text-[#FFD21F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
              >
                VIEW ALL PROJECTS
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
