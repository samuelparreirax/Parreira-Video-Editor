import { useRef, useState } from 'react';
import { Check, Instagram } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/portfolio';

export function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function DiscordIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

interface SocialActionsProps {
  compactLabelOnMobile?: boolean;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const input = document.createElement('input');
      input.value = text;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(input);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function SocialActions({ compactLabelOnMobile = false }: SocialActionsProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleCopyDiscord = async () => {
    await copyTextToClipboard(CONTACT_CONFIG.discordHandle);
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative flex items-center gap-2 shrink-0">
      {/* Instagram Profile Link */}
      <a
        href={CONTACT_CONFIG.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`PARREIRA on Instagram (${CONTACT_CONFIG.instagramHandle})`}
        title={`Instagram ${CONTACT_CONFIG.instagramHandle}`}
        className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#0B1224]/90 border border-[#155EEF]/35 text-[#F5F7FF] hover:border-[#FFD21F] hover:text-[#FFD21F] hover:-translate-y-0.5 transition-all duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
      >
        <Instagram className="w-4 h-4" />
      </a>

      {/* X (Twitter) Profile Link */}
      <a
        href={CONTACT_CONFIG.xUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`PARREIRA on X (${CONTACT_CONFIG.xHandle})`}
        title={`X ${CONTACT_CONFIG.xHandle}`}
        className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#0B1224]/90 border border-[#155EEF]/35 text-[#F5F7FF] hover:border-[#FFD21F] hover:text-[#FFD21F] hover:-translate-y-0.5 transition-all duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F]"
      >
        <XIcon className="w-4 h-4" />
      </a>

      {/* Discord Copy Button */}
      <button
        type="button"
        onClick={handleCopyDiscord}
        aria-label={`Copy Discord username ${CONTACT_CONFIG.discordHandle}`}
        title={copied ? 'USERNAME COPIED!' : `Copy Discord ${CONTACT_CONFIG.discordHandle}`}
        className={`inline-flex items-center justify-center gap-2 h-9 sm:h-10 px-2.5 sm:px-3 rounded-lg bg-[#0B1224]/90 border transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21F] ${
          copied
            ? 'border-[#FFD21F] text-[#FFD21F] bg-[#0B1D45]/90'
            : 'border-[#155EEF]/35 text-[#F5F7FF] hover:border-[#267BFF] hover:text-[#FFD21F] hover:-translate-y-0.5'
        }`}
      >
        {copied ? (
          <Check className="w-4 h-4 text-[#FFD21F] shrink-0" />
        ) : (
          <DiscordIcon className="w-4 h-4 text-[#267BFF] shrink-0" />
        )}
        <span
          className={`font-mono text-xs ${
            compactLabelOnMobile ? 'hidden md:inline' : 'inline'
          }`}
        >
          {copied ? 'USERNAME COPIED!' : CONTACT_CONFIG.discordHandle}
        </span>
      </button>

      {/* Compact Mobile Confirmation Popover when Discord label is hidden */}
      {compactLabelOnMobile && copied && (
        <span
          role="status"
          className="md:hidden absolute top-full right-0 mt-2 px-3 py-1.5 rounded-lg bg-[#0B1D45] border border-[#FFD21F] text-[#FFD21F] font-mono text-[11px] font-semibold tracking-wider whitespace-nowrap shadow-xl z-50"
        >
          USERNAME COPIED!
        </span>
      )}
    </div>
  );
}
