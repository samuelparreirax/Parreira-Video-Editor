import { motion } from 'motion/react';
import { BRAND_CONFIG, SKILLS_LIST } from '../config/portfolio';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-[#0B1224]/55 border-y border-[#155EEF]/15 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Visual: Official Mascot Artwork Composition */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-[440px] mx-auto lg:mx-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-[#155EEF]/20 blur-2xl"
              />
              <div className="relative bg-[#050916] border border-[#155EEF]/35 rounded-2xl p-4 sm:p-5">
                <div className="aspect-square rounded-xl overflow-hidden border border-[#155EEF]/20">
                  <img
                    src={BRAND_CONFIG.logoSrc}
                    alt="PARREIRA official mascot character holding a paintbrush"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-mono text-[#9AA7BD]">
                  <span className="text-[#F5F7FF] font-semibold">PARREIRA</span>
                  <span>CREATIVE VIDEO EDITOR</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Copy & Technical Craft */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#267BFF] mb-3">
              ABOUT
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F5F7FF] text-balance leading-[1.08]">
              BEHIND EVERY FRAME, THERE&apos;S A{' '}
              <span className="text-[#FFD21F]">STORY.</span>
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-[#9AA7BD] leading-relaxed max-w-2xl">
              <p>
                I&apos;m a video editor passionate about storytelling, visual creativity, and the
                art of turning raw footage into engaging experiences.
              </p>
              <p>
                My approach combines creative thinking, attention to detail, and purposeful
                editing to create videos that communicate clearly and keep audiences engaged.
              </p>
              <p className="text-[#F5F7FF]/95">
                Whether it&apos;s a YouTube video, a short-form piece, or a commercial project, my
                goal is to make every frame count.
              </p>
            </div>

            {/* Software & Skills Area — Clean Hairline Grid (No Pill Clutter) */}
            <div className="mt-10 pt-8 border-t border-[#155EEF]/25">
              <p className="font-mono text-xs tracking-[0.2em] text-[#9AA7BD] mb-5">
                SOFTWARE &amp; SKILLS
              </p>

              {/* Primary Video Editing Software Highlight */}
              <div className="mb-6 flex items-center gap-4 p-4 rounded-xl bg-[#050916] border border-[#155EEF]/30">
                <svg
                  viewBox="0 0 48 48"
                  aria-label="Adobe Premiere Pro"
                  className="w-11 h-11 shrink-0 rounded-lg"
                >
                  <rect width="48" height="48" rx="9" fill="#00005B" />
                  <rect
                    x="1.5"
                    y="1.5"
                    width="45"
                    height="45"
                    rx="7.5"
                    fill="none"
                    stroke="#9999FF"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <text
                    x="50%"
                    y="54%"
                    dominantBaseline="middle"
                    textAnchor="middle"
                    fill="#9999FF"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="21"
                    letterSpacing="-0.5"
                  >
                    Pr
                  </text>
                </svg>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[#F5F7FF]">
                    Adobe Premiere Pro
                  </p>
                  <p className="font-mono text-xs text-[#FFD21F] tracking-wide mt-0.5">
                    Primary Video Editing Software
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                {SKILLS_LIST.map((skill, idx) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 py-2 border-b border-[#155EEF]/15"
                  >
                    <span className="font-mono text-xs text-[#FFD21F] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#F5F7FF]">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
