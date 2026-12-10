import { motion } from 'motion/react';
import { ArrowUpRight, Check, Clapperboard, Film, Smartphone } from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../config/portfolio';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ index }: { index: string }) {
  if (index === '01') return <Film className="w-6 h-6 text-[#FFD21F]" />;
  if (index === '02') return <Smartphone className="w-6 h-6 text-[#FFD21F]" />;
  return <Clapperboard className="w-6 h-6 text-[#FFD21F]" />;
}

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative py-20 md:py-28 bg-[#050916] overflow-hidden"
    >
      {/* Subtle Blue Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[#155EEF]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 md:mb-16"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-[#FFD21F] mb-3">
            SERVICES
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#F5F7FF] text-balance">
            WHAT I CAN DO FOR YOU
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#9AA7BD] leading-relaxed">
            Professional editing designed to make your content stand out.
          </p>
        </motion.div>

        {/* Three Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES_LIST.map((service: ServiceItem, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-[#0B1224] border border-[#155EEF]/25 hover:border-[#267BFF]/70 rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(21,94,239,0.18)]"
            >
              <div>
                {/* Card Header: Icon + Editorial Index */}
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#050916] border border-[#155EEF]/35">
                    <ServiceIcon index={service.index} />
                  </div>
                  <span className="font-mono text-sm font-medium text-[#FFD21F] tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F5F7FF] tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#9AA7BD] leading-relaxed">
                  {service.description}
                </p>

                {/* Feature List */}
                <ul className="mt-6 pt-6 border-t border-[#155EEF]/20 space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-[#F5F7FF]/90">
                      <Check className="w-4 h-4 text-[#FFD21F] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Trigger */}
              <div className="mt-8 pt-5 border-t border-[#155EEF]/15">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center justify-between w-full text-xs font-display font-bold tracking-wider uppercase text-[#F5F7FF] group-hover:text-[#FFD21F] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F] rounded"
                >
                  <span>START THIS SERVICE</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FFD21F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
