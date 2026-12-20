import { useEffect, useState } from 'react';
import { Languages, Menu, X } from 'lucide-react';
import {
  ALL_NAV_ITEMS,
  LEFT_NAV_ITEMS,
  LOGO_URL,
  RIGHT_NAV_ITEMS,
} from '../data/spaContent';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, toggleLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ALL_NAV_ITEMS.map((item) =>
      document.getElementById(item.sectionId)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const langButton = (extra = '') => (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.switchLabel}
      title={t.switchLabel}
      className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#D4A387]/45 bg-[#1E1E20]/60 px-3.5 text-[13px] font-medium text-[#E8C5B0] transition-colors hover:border-[#E8C5B0] hover:bg-[#293227]/80 hover:text-[#F9F7F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A387] cursor-pointer ${extra}`}
    >
      <Languages className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
      <span lang={t.switchTo === 'EN' ? 'en' : 'ar'}>{t.switchTo}</span>
    </button>
  );

  const renderLink = (item: { href: string; sectionId: string }) => {
    const isActive = activeSection === item.sectionId;
    return (
      <a
        key={item.sectionId}
        href={item.href}
        onClick={(e) => handleNavClick(e, item.sectionId)}
        className={`group relative py-2 text-[12px] font-medium tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A387] ${
          isActive
            ? 'text-[#E8C5B0]'
            : 'text-[#F9F7F4]/85 hover:text-[#E8C5B0]'
        }`}
      >
        {t.nav[item.sectionId]}
        <span
          className={`pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-[#D4A387] to-transparent transition-all duration-300 ${
            isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-80'
          }`}
          aria-hidden="true"
        />
      </a>
    );
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ease-out ${
        isScrolled || mobileMenuOpen
          ? 'border-b border-[#D4A387]/20 bg-[#1A1B1D]/92 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#171719]/80 via-[#171719]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8 md:h-[84px]">
        {/* Left Desktop Links */}
        <nav
          aria-label="Primary Left Navigation"
          className="hidden flex-1 items-center justify-end gap-10 pe-12 md:flex lg:gap-14 lg:pe-16"
        >
          {LEFT_NAV_ITEMS.map(renderLink)}
        </nav>

        {/* Center Brand Logo framed in a delicate metallic rose-gold circle */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Head Spa by Marwa — Home"
          className="group relative flex shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A387] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1E20]"
        >
          <span
            className={`rosegold-ring relative block rounded-full p-[1.5px] shadow-[0_6px_24px_rgba(0,0,0,0.45)] transition-all duration-500 ${
              isScrolled
                ? 'h-14 w-14 md:h-16 md:w-16'
                : 'h-14 w-14 md:h-[70px] md:w-[70px]'
            } group-hover:scale-[1.04]`}
          >
            <span className="block h-full w-full overflow-hidden rounded-full bg-[#202124]">
              <SafeImage
                src={LOGO_URL}
                alt="Head Spa by Marwa"
                loading="eager"
                className="h-full w-full scale-[1.08] object-cover"
              />
            </span>
          </span>
        </a>

        {/* Right Desktop Links */}
        <nav
          aria-label="Primary Right Navigation"
          className="hidden flex-1 items-center justify-start gap-8 ps-12 md:flex lg:gap-14 lg:ps-16"
        >
          {RIGHT_NAV_ITEMS.map(renderLink)}
          {langButton()}
        </nav>

        {/* Mobile: language switch + menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
        {langButton()}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A387]/35 bg-[#1E1E20]/70 text-[#E8C5B0] transition-colors hover:border-[#D4A387] hover:bg-[#293227]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A387] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div
        id="mobile-nav-panel"
        className={`overflow-hidden border-t border-[#D4A387]/15 bg-[#1C1D1F]/96 backdrop-blur-lg transition-all duration-300 ease-out md:hidden ${
          mobileMenuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col items-center gap-1 px-6 py-5"
        >
          {ALL_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className={`flex min-h-[44px] w-full max-w-xs items-center justify-center border-b border-[#D4A387]/10 text-[12px] font-medium tracking-[0.2em] uppercase last:border-b-0 transition-colors ${
                  isActive ? 'text-[#E8C5B0]' : 'text-[#F9F7F4]/85 hover:text-[#E8C5B0]'
                }`}
              >
                {t.nav[item.sectionId]}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
