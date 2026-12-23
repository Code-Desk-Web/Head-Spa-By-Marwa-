import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INFO, SESSION_TYPES } from '../data/spaContent';
import { HairlineDivider, OliveSprig } from './BotanicalMotifs';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

function StarMark({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
    </svg>
  );
}

export function SessionTypesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const bookingHref = (sessionName: string) =>
    `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      `${t.sessions.bookingMessage} ${sessionName}`
    )}`;

  return (
    <section
      id="sessions"
      ref={sectionRef}
      aria-labelledby="sessions-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#1D231C] via-[#222822] to-[#1E1E20] py-16 sm:py-24 lg:py-32"
    >
      <OliveSprig className="pointer-events-none absolute top-24 -left-10 h-80 w-44 -scale-x-100 -rotate-6 text-[#D4A387]/9 lg:left-6" />
      <OliveSprig className="pointer-events-none absolute bottom-40 -right-8 h-80 w-44 rotate-12 text-[#8F9E8B]/10 lg:right-8" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Header */}
        <div
          className={`mx-auto mb-12 max-w-2xl text-center transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] sm:mb-16 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="mb-3 text-[10px] font-medium tracking-[0.26em] text-[#D4A387] uppercase sm:mb-4 sm:text-xs">
            {t.sessions.eyebrow}
          </p>
          <h2
            id="sessions-heading"
            className="font-serif text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.12] font-normal text-[#F9F7F4]"
          >
            {t.sessions.titleStart}{' '}
            <span className="italic text-[#E8C5B0]">{t.sessions.titleAccent}</span>
          </h2>
          <HairlineDivider className="mx-auto my-6 max-w-[180px]" />
          <p className="text-[13px] leading-[1.8] font-light text-[#F9F7F4]/78 sm:text-[15px]">
            {t.sessions.intro}
          </p>
        </div>

        {/* Session cards */}
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-5 lg:gap-6">
          {SESSION_TYPES.map((session, index) => (
            <li
              key={session.id}
              style={{ transitionDelay: `${120 + index * 90}ms` }}
              className={`group relative isolate flex min-h-[230px] w-[calc(50%-6px)] flex-col items-center justify-center overflow-hidden rounded-[18px] border border-[#D4A387]/30 bg-[#1C211B] px-3 pt-6 pb-5 text-center shadow-[0_18px_44px_rgba(0,0,0,0.4)] transition-all sm:min-h-[330px] sm:rounded-[22px] sm:px-6 sm:pt-9 sm:pb-7 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#D4A387]/55 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-16px)] ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              {/* Background photo filling the whole card */}
              <SafeImage
                src={session.image}
                alt={session.alt}
                className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              {/* Blur + dark veil so the text stays readable */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-b from-[#161A15]/55 via-[#161A15]/62 to-[#121512]/85 backdrop-blur-[3px] transition-all duration-700 group-hover:from-[#161A15]/45 group-hover:backdrop-blur-[1.5px]"
              />

              {/* Rose-gold ring with star */}
              <span className="mb-3 flex h-10 w-10 items-center sm:mb-5 sm:h-14 sm:w-14 justify-center rounded-full border border-[#D4A387]/50 bg-[#1C211B]/70 text-[#E8C5B0] shadow-[0_0_0_6px_rgba(212,163,135,0.08)] backdrop-blur-sm transition-colors duration-300 group-hover:border-[#E8C5B0]">
                <StarMark className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>

              <h3
                lang="en"
                dir="ltr"
                className="en-serif font-serif text-[1.15rem] leading-tight sm:text-[clamp(1.55rem,2.5vw,2rem)] font-normal text-[#F9F7F4] [text-shadow:0_2px_12px_rgba(0,0,0,0.55)]"
              >
                <span className="italic text-[#E8C5B0]">{session.name.split(' ')[0]}</span>{' '}
                {session.name.split(' ').slice(1).join(' ')}
              </h3>

              <p className="mt-1.5 text-[12px] leading-snug font-normal sm:mt-2.5 sm:text-[14px] sm:leading-relaxed text-[#F2ECE4] [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] sm:text-[15px]">
                {t.sessions.types[session.id]}
              </p>

              <span aria-hidden="true" className="my-3 h-px w-10 sm:my-5 sm:w-14 bg-gradient-to-r from-transparent via-[#E8C5B0]/70 to-transparent" />

              <a
                href={bookingHref(session.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#D4A387]/45 bg-[#1C211B]/55 px-3 text-[10.5px] whitespace-nowrap backdrop-blur-sm hover:border-[#E8C5B0] font-medium tracking-[0.08em] sm:min-h-[40px] sm:gap-2 sm:px-5 sm:text-[12px] sm:tracking-[0.16em] text-[#E8C5B0] uppercase transition-colors duration-300 hover:text-[#F9F7F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0]"
              >
                <span className="sm:hidden">{t.sessions.bookShort}</span>
                <span className="hidden sm:inline">{t.sessions.book}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Quiet Closing Transition Banner into Booking / Contact */}
        <div className="mx-auto mt-16 max-w-2xl border-t border-[#D4A387]/25 pt-14 text-center sm:mt-20">
          <p className="font-serif text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.3] font-normal text-[#F9F7F4]">
            {t.benefitsSection.closingStart}{' '}
            <span className="italic text-[#E8C5B0]">{t.benefitsSection.closingAccent}</span>
          </p>
          <p className="mt-3 text-sm font-light text-[#D8D2C8]/80">
            {t.benefitsSection.closingText}
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={scrollToContact}
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#D4A387]/60 bg-[#2A3328]/75 px-8 py-3 text-[12px] font-medium tracking-[0.2em] text-[#F9F7F4] uppercase whitespace-nowrap transition-all duration-300 hover:border-[#E8C5B0] hover:bg-[#3D4A3A]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0] cursor-pointer"
            >
              <span>{t.benefitsSection.closingButton}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#E8C5B0] transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
