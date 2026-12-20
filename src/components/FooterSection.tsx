import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  ALL_NAV_ITEMS,
  CONTACT_INFO,
  LOGO_URL,
} from '../data/spaContent';
import { HairlineDivider } from './BotanicalMotifs';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.5 21v-8h2.8l.45-3.2h-3.25V7.75c0-.93.26-1.56 1.6-1.56h1.7V3.33A22.7 22.7 0 0 0 15.32 3c-2.46 0-4.14 1.5-4.14 4.25V9.8H8.35V13h2.83v8h3.32Z" />
    </svg>
  );
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function FooterSection() {
  const { t } = useLanguage();
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(t.footer.whatsappMessage)}`;
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#1D231C] via-[#1B1C1E] to-[#161618] pt-20 pb-10 sm:pt-24"
    >
      {/* Top metallic rose-gold hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-[#D4A387]/55 to-transparent"
      />

      {/* Subtle warm ambient olive glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[640px] -translate-x-1/2 rounded-full bg-[#3D4A3A]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
          {/* Brand Column: Circular Logo + Welcoming Closing Line */}
          <div className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-start">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              aria-label="Back to top — Head Spa by Marwa"
              className="group inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A387]"
            >
              <span className="rosegold-ring block h-24 w-24 rounded-full p-[2px] shadow-[0_14px_34px_rgba(0,0,0,0.48)] transition-transform duration-500 group-hover:scale-[1.03]">
                <span className="block h-full w-full overflow-hidden rounded-full bg-[#202124]">
                  <SafeImage
                    src={LOGO_URL}
                    alt="Head Spa by Marwa logo"
                    className="h-full w-full scale-[1.08] object-cover"
                  />
                </span>
              </span>
            </a>

            <h2
              id="contact-heading"
              lang="en"
              dir="ltr"
              className="en-serif mt-6 font-serif text-[28px] leading-tight font-normal text-[#F9F7F4]"
            >
              Head Spa <span className="italic text-[#E8C5B0]">by Marwa</span>
            </h2>

            <p className="mt-3 max-w-sm text-[14px] leading-[1.85] font-light text-[#D8D2C8]/80">
              {t.footer.thanks}
            </p>
          </div>

          {/* Quick Navigation Summary */}
          <div className="flex flex-col items-center text-center md:col-span-3 md:items-start md:text-start">
            <h3 className="mb-5 text-[11px] font-medium tracking-[0.24em] text-[#D4A387] uppercase">
              {t.footer.explore}
            </h3>
            <ul className="space-y-3">
              {ALL_NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className="inline-block py-0.5 text-[14px] font-light text-[#F9F7F4]/80 transition-colors duration-200 hover:text-[#E8C5B0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A387]"
                  >
                    {t.nav[item.sectionId]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & Social Icons */}
          <div className="flex flex-col items-center text-center md:col-span-4 md:items-start md:text-start">
            <h3 className="mb-5 text-[11px] font-medium tracking-[0.24em] text-[#D4A387] uppercase">
              {t.footer.contact}
            </h3>

            <ul className="space-y-4 text-[13.5px] font-light text-[#F9F7F4]/82">
              <li className="flex items-start justify-center gap-3 md:justify-start">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A387]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="flex flex-col items-center md:items-start">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    dir="ltr"
                    className="tabular-nums transition-colors hover:text-[#E8C5B0]"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-[#8F9E8B] transition-colors hover:text-[#E8C5B0]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{t.footer.whatsapp}</span>
                  </a>
                </div>
              </li>

              <li className="flex items-start justify-center gap-3 md:justify-start">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A387]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="max-w-[240px] leading-[1.6]">
                  {t.footer.location}
                </span>
              </li>

              <li className="flex items-start justify-center gap-3 md:justify-start">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A387]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="space-y-0.5 leading-[1.6]">
                  <p className="tabular-nums">{t.footer.hoursPrimary}</p>
                  <p className="text-[12.5px] text-[#D8D2C8]/70">
                    {t.footer.hoursSecondary}
                  </p>
                </div>
              </li>
            </ul>

            {/* Social Media Links: Instagram & Facebook */}
            <div className="mt-7 flex items-center gap-3.5">
              <a
                href={CONTACT_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Head Spa by Marwa on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A387]/40 bg-[#232821]/70 text-[#E8C5B0] transition-all duration-300 hover:border-[#E8C5B0] hover:bg-[#3D4A3A]/75 hover:text-[#F9F7F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0]"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={CONTACT_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Head Spa by Marwa on Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A387]/40 bg-[#232821]/70 text-[#E8C5B0] transition-all duration-300 hover:border-[#E8C5B0] hover:bg-[#3D4A3A]/75 hover:text-[#F9F7F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0]"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        {/* WhatsApp booking button */}
        <div className="mt-16 flex justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[50px] items-center gap-3 rounded-full border border-[#D4A387]/60 bg-gradient-to-r from-[#3D4A3A]/85 via-[#2F3B2D]/90 to-[#3D4A3A]/85 px-8 py-3 text-[13px] font-medium tracking-[0.18em] text-[#F9F7F4] uppercase whitespace-nowrap shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-[#E8C5B0] hover:shadow-[0_12px_36px_rgba(212,163,135,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0]"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#E8C5B0] transition-transform duration-300 group-hover:scale-110" />
            <span>{t.footer.whatsappButton}</span>
          </a>
        </div>

        <HairlineDivider className="mt-12 mb-7 opacity-65" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-[11.5px] font-light tracking-[0.06em] text-[#D8D2C8]/60 sm:flex-row sm:text-start">
          <p>
            © {new Date().getFullYear()}{' '}
            <span lang="en" dir="ltr" className="en-sans">Head Spa by Marwa.</span>{' '}
            {t.footer.rights}
          </p>
          <p className="text-[#8F9E8B]/80">
            {t.footer.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
