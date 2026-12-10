import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { CONTACT_CONFIG, SERVICES_LIST, getMailtoHref } from '../config/portfolio';
import { DiscordIcon, copyTextToClipboard } from './SocialActions';

interface ProjectBriefModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export default function ProjectBriefModal({
  isOpen,
  initialService,
  onClose,
}: ProjectBriefModalProps) {
  const [clientName, setClientName] = useState('');
  const [selectedService, setSelectedService] = useState(
    initialService || SERVICES_LIST[0].title
  );
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const composeMessage = () => {
    const sender = clientName.trim() || 'Potential Client';
    const notes = details.trim() || 'Looking to discuss a video editing project.';
    return `Hi Parreira,\n\nName: ${sender}\nService: ${selectedService}\nProject Details: ${notes}`;
  };

  const handleCopyBrief = async () => {
    const ok = await copyTextToClipboard(composeMessage());
    if (ok) {
      setCopied(true);
      setFeedback(`Project brief copied! Send it to ${CONTACT_CONFIG.discordHandle} on Discord.`);
      setTimeout(() => {
        setCopied(false);
      }, 2400);
    } else {
      setFeedback('Could not copy automatically. Please copy your message manually.');
    }
  };

  const handleCopyDiscordUsername = async () => {
    const ok = await copyTextToClipboard(CONTACT_CONFIG.discordHandle);
    if (ok) {
      setFeedback(`USERNAME COPIED! (${CONTACT_CONFIG.discordHandle})`);
    }
  };

  const handleSendEmail = () => {
    window.location.href = getMailtoHref(
      CONTACT_CONFIG.email,
      `Project Brief: ${selectedService}`,
      composeMessage()
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Start a project with PARREIRA"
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
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#0B1224] border border-[#155EEF]/40 rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#155EEF]/20 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-[#FFD21F]">
                  PROJECT BRIEF
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FF] mt-1">
                  START A PROJECT
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project brief modal"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#050916] border border-[#155EEF]/30 text-[#F5F7FF] hover:border-[#FFD21F] hover:text-[#FFD21F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-xs font-mono tracking-[0.14em] text-[#9AA7BD] mb-2"
                >
                  YOUR NAME OR BRAND
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Alex Morgan / Studio Name"
                  className="w-full px-4 py-3 rounded-xl bg-[#050916] border border-[#155EEF]/30 text-sm text-[#F5F7FF] placeholder:text-[#9AA7BD]/50 focus:outline-none focus:border-[#FFD21F]"
                />
              </div>

              <div>
                <span className="block text-xs font-mono tracking-[0.14em] text-[#9AA7BD] mb-2">
                  EDITING SERVICE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    ...SERVICES_LIST.map((s) => s.title),
                    'Cinematic / Custom Project',
                  ].map((option) => {
                    const active = selectedService === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedService(option)}
                        className={`px-3.5 py-2.5 text-left text-xs font-medium rounded-lg border transition-colors ${
                          active
                            ? 'bg-[#155EEF]/25 border-[#FFD21F] text-[#F5F7FF]'
                            : 'bg-[#050916] border-[#155EEF]/25 text-[#9AA7BD] hover:border-[#267BFF]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-details"
                  className="block text-xs font-mono tracking-[0.14em] text-[#9AA7BD] mb-2"
                >
                  PROJECT VISION &amp; TIMELINE
                </label>
                <textarea
                  id="brief-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell me about your footage, target platform, style references, and timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-[#050916] border border-[#155EEF]/30 text-sm text-[#F5F7FF] placeholder:text-[#9AA7BD]/50 focus:outline-none focus:border-[#FFD21F] resize-none"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  className="text-xs text-[#FFD21F] bg-[#050916] border border-[#FFD21F]/35 rounded-lg px-3.5 py-2.5"
                >
                  {feedback}
                </p>
              )}

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-[#FFD21F] text-[#050916] rounded-lg hover:bg-[#ffe055] transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" />
                  )}
                  {copied ? 'BRIEF COPIED!' : 'COPY BRIEF FOR DISCORD'}
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-[#155EEF] text-[#F5F7FF] rounded-lg hover:bg-[#267BFF] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  EMAIL ME
                </button>
              </div>

              <div className="pt-2 border-t border-[#155EEF]/15 flex items-center justify-between text-xs font-mono text-[#9AA7BD]">
                <span>Discord: {CONTACT_CONFIG.discordHandle}</span>
                <button
                  type="button"
                  onClick={handleCopyDiscordUsername}
                  className="inline-flex items-center gap-1.5 text-[#FFD21F] hover:underline"
                >
                  <DiscordIcon className="w-3.5 h-3.5" />
                  <span>Copy Username</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
