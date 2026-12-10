import { BRAND_CONFIG, CONTACT_CONFIG, getMailtoHref } from '../config/portfolio';
import SocialActions from './SocialActions';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const mailHref = getMailtoHref(CONTACT_CONFIG.email);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050916] border-t border-[#155EEF]/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#155EEF]/15">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND_CONFIG.logoSrc}
              alt="PARREIRA official mascot logo"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-xl object-cover border border-[#267BFF]/40 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-display text-base font-extrabold tracking-wide text-[#F5F7FF]">
                {BRAND_CONFIG.name} — {BRAND_CONFIG.role}
              </p>
              <p className="font-mono text-xs tracking-[0.14em] text-[#9AA7BD] mt-0.5">
                {BRAND_CONFIG.closingPhrase}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
                className="text-sm text-[#9AA7BD] hover:text-[#FFD21F] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Row: Copyright, Social Icons & Clickable Email */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-xs font-mono text-[#9AA7BD]">
          <p>{BRAND_CONFIG.copyright}</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <SocialActions />
            <a
              href={mailHref}
              className="text-[#FFD21F] hover:underline transition-colors break-all py-1"
            >
              {CONTACT_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
