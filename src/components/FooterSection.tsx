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

        <HairlineDivider className="mt-16 mb-7 opacity-65" />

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
