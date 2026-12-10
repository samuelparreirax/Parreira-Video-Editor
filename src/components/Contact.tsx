import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Instagram, Mail } from 'lucide-react';
import { BRAND_CONFIG, CONTACT_CONFIG, getMailtoHref } from '../config/portfolio';
import { DiscordIcon, XIcon, copyTextToClipboard } from './SocialActions';

interface ContactProps {
  onStartProject: () => void;
}

export default function Contact({ onStartProject }: ContactProps) {
  const [discordCopied, setDiscordCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const discordTimerRef = useRef<number | null>(null);
  const emailTimerRef = useRef<number | null>(null);

  const mailHref = getMailtoHref(
    CONTACT_CONFIG.email,
    'Video Editing Inquiry — PARREIRA',
    'Hi Parreira, I would like to discuss a video editing project.'
  );

  const handleCopyDiscord = async () => {
    await copyTextToClipboard(CONTACT_CONFIG.discordHandle);
    setDiscordCopied(true);
    if (discordTimerRef.current) window.clearTimeout(discordTimerRef.current);
    discordTimerRef.current = window.setTimeout(() => setDiscordCopied(false), 2400);
  };

  const handleCopyEmail = async () => {
    await copyTextToClipboard(CONTACT_CONFIG.email);
    setEmailCopied(true);
    if (emailTimerRef.current) window.clearTimeout(emailTimerRef.current);
    emailTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-[#050916] border-t border-[#155EEF]/20 overflow-hidden"
    >
      {/* Subtle Panoramic Cover Backdrop with Controlled Dark Scrim */}
      <div className="pointer-events-none absolute inset-0 opacity-15" aria-hidden="true">
        <img
          src={BRAND_CONFIG.coverBannerSrc}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050916] via-[#050916]/85 to-[#050916]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full bg-[#155EEF]/18 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Main Call to Action Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-[#FFD21F] mb-4">
            GET IN TOUCH
          </p>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F5F7FF] text-balance leading-[1.06]">
            LET&apos;S CREATE SOMETHING{' '}
            <span className="text-[#FFD21F]">WORTH WATCHING.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#9AA7BD] leading-relaxed">
            Have a project in mind? Let&apos;s connect and turn your ideas into engaging visual
            content.
          </p>

          {/* Primary Discord CTA & Secondary Email CTA */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleCopyDiscord}
              className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-4 text-sm font-display font-bold tracking-wider uppercase bg-[#FFD21F] text-[#050916] rounded-lg hover:bg-[#ffe055] active:scale-[0.98] transition-all duration-150 shadow-[0_0_36px_rgba(255,210,31,0.3)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F7FF]"
            >
              {discordCopied ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>USERNAME COPIED!</span>
                </>
              ) : (
                <>
                  <DiscordIcon className="w-4 h-4 shrink-0" />
                  <span>CONNECT ON DISCORD</span>
                </>
              )}
            </button>

            <a
              href={mailHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-4 text-sm font-display font-bold tracking-wider uppercase bg-[#0B1224]/90 text-[#F5F7FF] border border-[#155EEF]/55 rounded-lg hover:border-[#267BFF] hover:bg-[#0B1D45]/75 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
            >
              <Mail className="w-4 h-4 text-[#FFD21F]" />
              <span>EMAIL ME</span>
            </a>
          </div>

          {discordCopied && (
            <p
              role="status"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1D45]/90 border border-[#FFD21F]/60 font-mono text-xs text-[#FFD21F]"
            >
              <Check className="w-3.5 h-3.5" />
              <span>USERNAME COPIED! — {CONTACT_CONFIG.discordHandle}</span>
            </p>
          )}
        </motion.div>

        {/* Contact & Social Channels Grid */}
        <div
          id="contact-channels"
          className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {/* DISCORD — Primary Channel */}
          <div className="bg-[#0B1D45]/45 border border-[#FFD21F]/55 hover:border-[#FFD21F] rounded-2xl p-6 flex flex-col justify-between gap-4 transition-all duration-200 shadow-[0_0_32px_rgba(21,94,239,0.18)]">
            <div>
              <div className="flex items-center justify-between text-xs font-mono tracking-[0.16em] text-[#FFD21F]">
                <span>DISCORD · PRIMARY</span>
                <DiscordIcon className="w-4 h-4 text-[#FFD21F]" />
              </div>
              <p className="mt-3 font-mono text-base font-semibold text-[#F5F7FF] break-all">
                {CONTACT_CONFIG.discordHandle}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#155EEF]/25">
              <button
                type="button"
                onClick={handleCopyDiscord}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold tracking-wider uppercase text-[#FFD21F] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F] rounded py-1"
              >
                {discordCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>USERNAME COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Username</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onStartProject}
                className="text-[11px] font-mono text-[#9AA7BD] hover:text-[#F5F7FF] transition-colors py-1"
              >
                Project Brief
              </button>
            </div>
          </div>

          {/* EMAIL — Secondary Channel */}
          <div className="bg-[#0B1224]/90 border border-[#155EEF]/30 hover:border-[#267BFF]/75 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs font-mono tracking-[0.16em] text-[#267BFF]">
                <span>EMAIL</span>
                <Mail className="w-4 h-4 text-[#FFD21F]" />
              </div>
              <a
                href={mailHref}
                className="mt-3 block text-sm font-medium text-[#F5F7FF] hover:text-[#FFD21F] transition-colors break-all focus-visible:outline-none focus-visible:underline"
              >
                {CONTACT_CONFIG.email}
              </a>
            </div>
            <div className="flex items-center gap-2 pt-3 border-t border-[#155EEF]/15">
              <a
                href={mailHref}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold tracking-wider uppercase text-[#FFD21F] hover:underline py-1"
              >
                <span>Email Me</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={emailCopied ? 'Copied!' : 'Copy email'}
                className="ml-auto inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#050916] border border-[#155EEF]/25 text-[#9AA7BD] hover:text-[#F5F7FF] hover:border-[#267BFF]"
              >
                {emailCopied ? (
                  <Check className="w-3.5 h-3.5 text-[#FFD21F]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* INSTAGRAM */}
          <div className="bg-[#0B1224]/90 border border-[#155EEF]/30 hover:border-[#267BFF]/75 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs font-mono tracking-[0.16em] text-[#267BFF]">
                <span>INSTAGRAM</span>
                <Instagram className="w-4 h-4 text-[#FFD21F]" />
              </div>
              <p className="mt-3 font-mono text-sm font-medium text-[#F5F7FF]">
                {CONTACT_CONFIG.instagramHandle}
              </p>
            </div>
            <div className="flex items-center gap-2 pt-3 border-t border-[#155EEF]/15">
              <a
                href={CONTACT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold tracking-wider uppercase text-[#FFD21F] hover:underline py-1"
              >
                <span>Visit Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* X (TWITTER) */}
          <div className="bg-[#0B1224]/90 border border-[#155EEF]/30 hover:border-[#267BFF]/75 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs font-mono tracking-[0.16em] text-[#267BFF]">
                <span>X (TWITTER)</span>
                <XIcon className="w-4 h-4 text-[#FFD21F]" />
              </div>
              <p className="mt-3 font-mono text-sm font-medium text-[#F5F7FF]">
                {CONTACT_CONFIG.xHandle}
              </p>
            </div>
            <div className="flex items-center gap-2 pt-3 border-t border-[#155EEF]/15">
              <a
                href={CONTACT_CONFIG.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold tracking-wider uppercase text-[#FFD21F] hover:underline py-1"
              >
                <span>Follow on X</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
