import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ChevronDown, Globe, Play } from 'lucide-react';
import { BRAND_CONFIG } from '../config/portfolio';

export default function Hero() {
  const { scrollY } = useScroll();
  const coverY = useTransform(scrollY, [0, 700], [0, 80]);
  const coverOpacity = useTransform(scrollY, [0, 600], [0.28, 0.08]);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#050916] pt-24 pb-16 md:pt-28 md:pb-20"
    >
      {/* Subtle Parallax Panoramic Cover Artwork Layer */}
      <motion.div
        style={{ y: coverY, opacity: coverOpacity }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={BRAND_CONFIG.coverBannerSrc}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105"
        />
      </motion.div>

      {/* Controlled Dark Navy & Electric Blue Atmospheric Scrims */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050916] via-[#050916]/88 to-[#050916]/65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050916]/85 via-transparent to-[#050916]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[620px] rounded-full bg-[#155EEF]/18 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[16%] w-[460px] h-[460px] rounded-full bg-[#267BFF]/14 blur-[120px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 film-grain opacity-60" aria-hidden="true" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <p className="font-mono text-xs sm:text-sm font-medium tracking-[0.22em] text-[#267BFF] mb-5">
              INDEPENDENT VIDEO EDITOR
            </p>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[68px] font-extrabold tracking-tight leading-[1.04] text-[#F5F7FF] text-balance max-w-3xl">
              I TURN RAW FOOTAGE INTO{' '}
              <span className="text-[#FFD21F]">STORIES</span> PEOPLE{' '}
              <span className="text-[#FFD21F]">CAN&apos;T IGNORE.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#9AA7BD] leading-relaxed max-w-xl">
              Creative video editing for creators, brands, and businesses looking to stand out
              through powerful visual storytelling.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#portfolio')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-display font-bold tracking-wider uppercase bg-[#FFD21F] text-[#050916] rounded-lg hover:bg-[#ffe055] active:scale-[0.98] transition-all duration-150 shadow-[0_0_32px_rgba(255,210,31,0.28)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F7FF]"
              >
                <Play className="w-4 h-4 fill-current" />
                EXPLORE MY WORK
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-display font-bold tracking-wider uppercase bg-[#0B1224]/85 text-[#F5F7FF] border border-[#155EEF]/55 rounded-lg hover:border-[#267BFF] hover:bg-[#0B1D45]/75 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
              >
                LET&apos;S TALK
                <ArrowDownRight className="w-4 h-4 text-[#FFD21F]" />
              </button>
            </div>

            {/* Availability Line */}
            <div className="mt-8 pt-6 border-t border-[#155EEF]/20 flex items-center gap-3 text-xs sm:text-sm font-mono tracking-[0.14em] text-[#9AA7BD]">
              <Globe className="w-4 h-4 text-[#FFD21F] shrink-0" />
              <span>AVAILABLE FOR REMOTE PROJECTS WORLDWIDE</span>
            </div>
          </motion.div>

          {/* Right Column: Personal Portrait over Cover Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[390px]">
              {/* Electric blue rim glow */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-gradient-to-tr from-[#155EEF]/35 via-[#267BFF]/20 to-[#FFD21F]/15 blur-2xl"
                aria-hidden="true"
              />

              {/* Studio Frame Card */}
              <div className="relative bg-[#0B1224]/90 border border-[#267BFF]/45 rounded-2xl p-4 sm:p-5 shadow-[0_0_52px_rgba(21,94,239,0.25)]">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#050916] border border-[#155EEF]/30">
                  <img
                    src={BRAND_CONFIG.personalPhotoSrc}
                    alt="Samuel Parreira — Independent Video Editor"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_65%] scale-[1.52] origin-[98%_58%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050916]/45 via-transparent to-transparent"
                  />
                  {/* Subtle frame corner markers */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#FFD21F]/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#FFD21F]/80"
                  />
                </div>

                {/* Subtle Editing Timeline Graphic Strip */}
                <div className="mt-4 pt-3.5 border-t border-[#155EEF]/20 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-display text-sm font-bold tracking-wide text-[#F5F7FF] truncate">
                      {BRAND_CONFIG.name}
                    </span>
                    <span className="text-[#9AA7BD]/60" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-xs text-[#9AA7BD] truncate">
                      Video &amp; Storytelling
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                    <span className="w-5 h-1.5 rounded-sm bg-[#155EEF]" />
                    <span className="w-8 h-1.5 rounded-sm bg-[#267BFF]" />
                    <span className="w-4 h-1.5 rounded-sm bg-[#FFD21F]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="relative z-10 mt-12 lg:mt-0 lg:absolute lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2 flex justify-center"
      >
        <button
          type="button"
          onClick={() => scrollToSection('#panoramic-showcase')}
          className="inline-flex flex-col items-center gap-1.5 text-xs font-mono tracking-[0.18em] text-[#9AA7BD] hover:text-[#FFD21F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F] rounded px-3 py-1"
          aria-label="Scroll down to view selected work"
        >
          <span>SCROLL</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#FFD21F]" />
        </button>
      </motion.div>
    </section>
  );
}
