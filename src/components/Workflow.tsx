import { motion } from 'motion/react';
import { WORKFLOW_STEPS } from '../config/portfolio';

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="relative py-20 md:py-28 bg-[#050916] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 md:mb-16"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-[#FFD21F] mb-3">
            PROCESS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F5F7FF] text-balance">
            FROM RAW FOOTAGE TO FINAL CUT
          </h2>
        </motion.div>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-[#0B1D45]"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="w-full h-full bg-gradient-to-r from-[#155EEF] via-[#267BFF] to-[#FFD21F]"
            />
          </div>

          {/* Mobile Vertical Connecting Track */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-7 w-[2px] bg-gradient-to-b from-[#155EEF] via-[#267BFF] to-[#FFD21F]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-[72px] lg:pl-0 lg:pt-0 flex flex-col lg:items-center lg:text-center"
              >
                {/* Step Number Marker */}
                <div className="absolute left-0 top-0 lg:static w-14 h-14 rounded-2xl bg-[#0B1224] border border-[#267BFF]/55 flex items-center justify-center shadow-[0_0_24px_rgba(21,94,239,0.2)] mb-0 lg:mb-6">
                  <span className="font-mono text-base font-bold text-[#FFD21F] tabular-nums">
                    {step.number}
                  </span>
                </div>

                {/* Step Content Card */}
                <div className="bg-[#0B1224]/75 border border-[#155EEF]/25 rounded-2xl p-6 w-full flex-1">
                  <h3 className="font-display text-lg font-bold tracking-wide text-[#F5F7FF]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#9AA7BD] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
