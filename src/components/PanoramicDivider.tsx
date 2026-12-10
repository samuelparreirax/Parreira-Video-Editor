import { BRAND_CONFIG } from '../config/portfolio';

const MARQUEE_ITEMS = [
  'YOUTUBE EDITING',
  'SHORT-FORM CONTENT',
  'COMMERCIAL VISUALS',
  'CINEMATIC STORYTELLING',
  'SOUND DESIGN',
  'COLOR CORRECTION',
  'MOTION GRAPHICS',
  'WORLDWIDE REMOTE',
];

export default function PanoramicDivider() {
  return (
    <section
      id="panoramic-showcase"
      aria-label="PARREIRA studio banner"
      className="relative bg-[#050916] border-y border-[#155EEF]/20 overflow-hidden"
    >
      {/* Full Panoramic Cover Artwork Preserving Proportions */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-10 md:py-14">
        <div className="relative rounded-2xl overflow-hidden border border-[#155EEF]/30 bg-[#0B1224] shadow-[0_24px_64px_rgba(5,9,22,0.85)]">
          <div className="w-full aspect-[3/1] min-h-[160px]">
            <img
              src={BRAND_CONFIG.coverBannerSrc}
              alt="PARREIRA panoramic studio artwork featuring cinema camera, film strips, editing timeline, and mascot"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Controlled edge vignette for seamless dark integration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050916]/60 via-transparent to-[#050916]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"
          />
        </div>
      </div>

      {/* Editorial Marquee Ribbon */}
      <div className="border-t border-[#155EEF]/20 bg-[#0B1224]/70 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs font-mono tracking-[0.22em] text-[#9AA7BD]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap shrink-0">
              <span className={idx % 2 === 0 ? 'text-[#F5F7FF]' : 'text-[#FFD21F]'}>{item}</span>
              <span aria-hidden="true" className="text-[#155EEF]">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
