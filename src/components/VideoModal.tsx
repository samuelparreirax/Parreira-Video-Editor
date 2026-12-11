import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Film, Maximize2, Minimize2, Play, X } from 'lucide-react';

export interface ActiveVideoMedia {
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  aspectRatio?: '16:9' | '9:16' | '4:5';
  isPlaceholder?: boolean;
}

interface VideoModalProps {
  media: ActiveVideoMedia | null;
  onClose: () => void;
  onRequestSimilar: () => void;
}

function getEmbedUrl(url: string): { type: 'iframe' | 'video'; src: string } | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  // YouTube patterns
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch && ytMatch[1]) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0&playsinline=1`,
    };
  }

  // Vimeo pattern
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Direct video file fallback
  return {
    type: 'video',
    src: trimmed,
  };
}

export default function VideoModal({ media, onClose, onRequestSimilar }: VideoModalProps) {
  const playerWrapperRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!media) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [media, onClose]);

  const toggleFullscreen = async () => {
    const el = playerWrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore if fullscreen is blocked by iframe permissions
    }
  };

  const resolvedMedia = media ? getEmbedUrl(media.videoUrl) : null;

  return (
    <AnimatePresence>
      {media && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={media.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050916]/90 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0B1224] border border-[#155EEF]/40 rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Modal Top Bar */}
            <div className="px-5 sm:px-6 py-4 border-b border-[#155EEF]/20 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs tracking-[0.16em] text-[#267BFF] truncate">
                  {media.category}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F7FF] truncate">
                  {media.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#050916] border border-[#155EEF]/30 text-[#F5F7FF] hover:border-[#FFD21F] hover:text-[#FFD21F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video modal"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#050916] border border-[#155EEF]/30 text-[#F5F7FF] hover:border-[#FFD21F] hover:text-[#FFD21F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Video Player Area */}
            <div
              ref={playerWrapperRef}
              className="relative w-full aspect-video bg-[#050916] flex items-center justify-center"
            >
              {resolvedMedia?.type === 'iframe' ? (
                <iframe
                  src={resolvedMedia.src}
                  title={media.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : resolvedMedia?.type === 'video' ? (
                <video
                  src={resolvedMedia.src}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                /* Transparent Placeholder Screen (Never pretends to be a fake project) */
                <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 text-center relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(21,94,239,0.22),transparent_65%)]"
                  />
                  <div className="relative z-10 max-w-md space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0B1D45]/70 border border-[#267BFF]/40 text-[#FFD21F] mx-auto">
                      <Film className="w-7 h-7" />
                    </div>
                    <p className="font-mono text-xs tracking-[0.2em] text-[#FFD21F]">
                      VIDEO PLACEHOLDER READY
                    </p>
                    <p className="text-sm sm:text-base text-[#F5F7FF] leading-relaxed">
                      {media.description}
                    </p>
                    <p className="text-xs font-mono text-[#9AA7BD] bg-[#0B1224] border border-[#155EEF]/25 rounded-lg px-4 py-2.5">
                      Add your YouTube, Vimeo, or MP4 link in{' '}
                      <span className="text-[#FFD21F]">src/config/portfolio.ts</span>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-6 py-4 bg-[#050916]/60 border-t border-[#155EEF]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#9AA7BD]">{media.description}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSimilar();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-[#FFD21F] text-[#050916] rounded-lg hover:bg-[#ffe055] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F7FF]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                START A SIMILAR PROJECT
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
