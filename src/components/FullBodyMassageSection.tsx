import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INFO, MASSAGE_ENGLISH_NAMES, MASSAGE_MEDIA } from '../data/spaContent';
import type { MassageText } from '../i18n/translations';
import { HairlineDivider } from './BotanicalMotifs';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

function StarMark({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
    </svg>
  );
}

/** Flowing arrow between cards: points down on mobile, sideways on desktop (and flips for Arabic). */
/** Items reveal strictly in order (card → arrow → card → arrow → card): an item waits
 *  until it is on screen AND the item before it has finished appearing. */
const CARD_GAP = 320; // ms before the next item starts after a card
const ARROW_GAP = 180; // ms before the next card starts after an arrow
const REVEAL_GAPS = [CARD_GAP, ARROW_GAP, CARD_GAP, ARROW_GAP];

function useOrderedReveal(count: number, gaps: number[]) {
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const [ready, setReady] = useState<boolean[]>(() => Array(count).fill(false));
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = Number((entry.target as HTMLElement).dataset.revealIndex);
          setReady((prev) => (prev[i] ? prev : prev.map((v, k) => (k === i ? true : v))));
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px 60px 0px' }
    );
    nodes.current.forEach((n) => n && observer.observe(n));
    return () => observer.disconnect();
  }, [count]);

  useEffect(() => {
    if (revealed >= count || !ready[revealed]) return;
    const wait = revealed === 0 ? 0 : gaps[revealed - 1];
    const timer = window.setTimeout(() => setRevealed((r) => r + 1), wait);
    return () => window.clearTimeout(timer);
  }, [ready, revealed, count, gaps]);

  const bind = (i: number) => (el: HTMLDivElement | null) => {
    nodes.current[i] = el;
  };
  return { bind, isShown: (i: number) => i < revealed };
}

function FlowArrow({ refCb, index, shown }: { refCb: (el: HTMLDivElement | null) => void; index: number; shown: boolean }) {
  return (
    <div
      ref={refCb}
      data-reveal-index={index}
      aria-hidden="true"
      style={{ transition: 'opacity 500ms ease-out, transform 500ms ease-out' }}
      className={`flex items-center justify-center py-3 lg:px-3 lg:py-0 ${
        shown ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
      }`}
    >
      <svg
        viewBox="0 0 64 24"
        className="h-7 w-16 rotate-90 text-[#D4A387] lg:h-9 lg:w-20 lg:rotate-0 lg:rtl:rotate-180"
        fill="none"
      >
        <line x1="2" y1="12" x2="52" y2="12" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <line className="fb-flow-line" x1="2" y1="12" x2="52" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="6 10" />
        <circle className="fb-flow-dot" cx="2" cy="12" r="2.6" fill="#E8C5B0" />
        <path d="M50 6.5 L58 12 L50 17.5" stroke="#E8C5B0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

interface CardData {
  key: string;
  title: string;
  items: string[];
  chips: boolean;
}

function RevealCard({
  card,
  refCb,
  index,
  shown,
}: {
  card: CardData;
  refCb: (el: HTMLDivElement | null) => void;
  index: number;
  shown: boolean;
}) {
  return (
    <div
      ref={refCb}
      data-reveal-index={index}
      style={{
        transition: 'opacity 850ms ease-out, transform 1000ms cubic-bezier(0.22,1,0.36,1), border-color 300ms',
      }}
      className={`fb-card group rounded-[22px] border border-[#D4A387]/25 bg-[#1C211B]/65 px-6 py-7 shadow-[0_18px_44px_rgba(0,0,0,0.3)] hover:border-[#D4A387]/55 sm:px-7 sm:py-8 ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      }`}
    >
      <h3 className="mb-5 flex items-center gap-3 font-serif text-[1.35rem] leading-tight text-[#F9F7F4] sm:text-[1.5rem]">
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4A387]/50 text-[#E8C5B0]">
          <span aria-hidden="true" className="fb-ring absolute inset-0 rounded-full border border-[#E8C5B0]/50" />
          <StarMark className="h-3.5 w-3.5" />
        </span>
        {card.title}
      </h3>
      {card.chips ? (
        <ul className="flex flex-wrap gap-2.5">
          {card.items.map((area) => (
            <li
              key={area}
              className="rounded-full border border-[#D4A387]/35 bg-[#232821]/70 px-4 py-2 text-[13px] text-[#F2ECE4]/90 transition-colors duration-300 hover:border-[#E8C5B0]/70 sm:text-[14px]"
            >
              {area}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="space-y-3">
          {card.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-[#F2ECE4]/85 sm:text-[14.5px]">
              <StarMark className="mt-[0.45em] h-2.5 w-2.5 shrink-0 text-[#D4A387]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** One massage type: its title, description, 3 linked cards and booking button.
 *  It is re-mounted on every tab change, so the cards animate in again in order. */
function MassagePanel({ massage }: { massage: MassageText }) {
  const { t } = useLanguage();
  const englishName = MASSAGE_ENGLISH_NAMES[massage.id];
  const sessionName = [massage.titleStart, massage.titleAccent, massage.titleEnd].filter(Boolean).join(' ');
  const bookingHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    t.massages.bookingMessage.replace('{session}', sessionName).replace('{details}', englishName)
  )}`;

  // card, arrow, card, arrow, card
  const { bind, isShown } = useOrderedReveal(5, REVEAL_GAPS);
  const cards: CardData[] = [
    { key: 'benefits', title: massage.benefitsTitle, items: massage.benefits, chips: false },
    { key: 'areas', title: massage.areasTitle, items: massage.areas, chips: true },
    { key: 'techniques', title: massage.techniquesTitle, items: massage.techniques, chips: false },
  ];

  return (
    <div id={`massage-panel-${massage.id}`} role="tabpanel" aria-labelledby={`massage-tab-${massage.id}`} className="fb-panel-in">
      {/* Title + description */}
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="font-serif text-[clamp(1.6rem,3.4vw,2.7rem)] leading-[1.2] font-normal text-[#F9F7F4]">
          {massage.titleStart && <>{massage.titleStart} </>}
          {massage.titleAccent && (
            <>
              <span lang="en" dir="ltr" className="en-serif italic text-[#E8C5B0]">
                {massage.titleAccent}
              </span>{' '}
            </>
          )}
          {massage.titleEnd}
        </h3>
        <p lang="en" dir="ltr" className="en-serif mt-2.5 font-serif text-[clamp(1rem,1.7vw,1.35rem)] leading-snug italic text-[#E8C5B0]">
          {englishName}
        </p>
        <HairlineDivider className="mx-auto my-6 max-w-[160px]" />
        <div className="space-y-4 text-[13.5px] leading-[1.9] font-light text-[#F9F7F4]/85 sm:text-[15px]">
          <p>{massage.p1}</p>
          <p>{massage.p2}</p>
        </div>
      </div>

      {/* Benefits → Target areas → Techniques, linked by flowing arrows */}
      <div className="mt-10 grid grid-cols-1 items-stretch sm:mt-12 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
        {cards.map((card, i) => (
          <Fragment key={card.key}>
            {i > 0 && <FlowArrow refCb={bind(i * 2 - 1)} index={i * 2 - 1} shown={isShown(i * 2 - 1)} />}
            <RevealCard card={card} refCb={bind(i * 2)} index={i * 2} shown={isShown(i * 2)} />
          </Fragment>
        ))}
      </div>

      {/* Closing line + booking */}
      <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-14">
        {massage.closing && (
          <p className="font-serif text-[clamp(1.1rem,1.9vw,1.5rem)] leading-[1.6] italic text-[#E8C5B0]">{massage.closing}</p>
        )}
        <a
          href={bookingHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-7 inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#D4A387]/60 bg-[#2A3328]/75 px-8 py-3 text-[12px] font-medium tracking-[0.18em] text-[#F9F7F4] uppercase transition-all duration-300 hover:border-[#E8C5B0] hover:bg-[#3D4A3A]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0]"
        >
          <span>{t.massages.book}</span>
          <ArrowRight
            className="h-3.5 w-3.5 text-[#E8C5B0] transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}

export function FullBodyMassageSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();
  const ms = t.massages;
  const [activeId, setActiveId] = useState(ms.types[0].id);
  const active = ms.types.find((m) => m.id === activeId) ?? ms.types[0];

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
      { threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectTab = (id: string) => {
    setActiveId(id);
    // keep the tabs in view when switching on small screens
    document.getElementById('massage-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    let next = -1;
    if (e.key === 'ArrowRight') next = index + dir;
    if (e.key === 'ArrowLeft') next = index - dir;
    if (next < 0 || next >= ms.types.length) return;
    e.preventDefault();
    setActiveId(ms.types[next].id);
    document.getElementById(`massage-tab-${ms.types[next].id}`)?.focus();
  };

  return (
    <section
      id="full-body"
      ref={sectionRef}
      aria-labelledby="full-body-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#1E1E20] via-[#1F241E] to-[#1D231C] pb-16 sm:pb-24 lg:pb-32"
    >
      {/* ===== Cover: full-width photo with the section title centered on top ===== */}
      <div className="relative isolate flex min-h-[56vh] items-center justify-center overflow-hidden px-5 py-20 sm:min-h-[62vh] sm:px-8 sm:py-24">
        <SafeImage
          src={MASSAGE_MEDIA.image}
          alt={MASSAGE_MEDIA.alt}
          className="fb-cover-zoom absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#141814]/60 backdrop-blur-[1.5px]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ backgroundImage: 'linear-gradient(to bottom, #1E1E20 0%, rgba(30,30,32,0) 24%, rgba(31,36,30,0) 72%, #1F241E 100%)' }}
        />

        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h2
            id="full-body-heading"
            className="font-serif text-[clamp(2rem,5vw,3.8rem)] leading-[1.12] font-normal text-[#F9F7F4] [text-shadow:0_2px_18px_rgba(0,0,0,0.5)]"
          >
            {ms.sectionTitleStart && <>{ms.sectionTitleStart} </>}
            <span className="italic text-[#E8C5B0]">{ms.sectionAccent}</span>
            {ms.sectionTitleEnd && <> {ms.sectionTitleEnd}</>}
          </h2>
          <HairlineDivider className="mx-auto my-6 max-w-[180px]" />
          <p className="text-[14px] leading-[1.9] font-light text-[#F9F7F4]/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.55)] sm:text-[16px]">
            {ms.intro}
          </p>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* ===== Tabs: choose one of the 3 massage types ===== */}
        <div
          id="massage-tabs"
          role="tablist"
          aria-label={ms.sectionAccent}
          className="mx-auto mt-4 mb-10 grid max-w-3xl scroll-mt-28 grid-cols-3 gap-2 rounded-[22px] border border-[#D4A387]/25 bg-[#1C211B]/70 p-1.5 sm:mb-14 sm:gap-3 sm:rounded-full sm:p-2"
        >
          {ms.types.map((m, i) => {
            const selected = m.id === active.id;
            return (
              <button
                key={m.id}
                id={`massage-tab-${m.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`massage-panel-${m.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(m.id)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-[16px] px-2 py-2 text-center leading-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0] sm:rounded-full sm:px-4 ${
                  selected
                    ? 'bg-gradient-to-b from-[#3D4A3A] to-[#2A3328] text-[#F9F7F4] shadow-[0_8px_22px_rgba(0,0,0,0.35)] ring-1 ring-[#D4A387]/60'
                    : 'text-[#D8D2C8]/75 hover:bg-[#232821] hover:text-[#F9F7F4]'
                }`}
              >
                <span className="text-[12.5px] font-medium sm:text-[14px]">{m.tab}</span>
                <span lang="en" className={`en-sans mt-0.5 hidden text-[10.5px] tracking-[0.06em] sm:block ${selected ? 'text-[#E8C5B0]' : 'text-[#8F9E8B]'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected massage (re-mounted on change so its cards animate in again) */}
        <MassagePanel key={active.id + t.massages.book} massage={active} />

        {/* Quiet Closing Transition Banner into Booking / Contact */}
        <div className="mx-auto mt-16 max-w-2xl border-t border-[#D4A387]/25 pt-14 text-center sm:mt-20">
          <p className="font-serif text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.3] font-normal text-[#F9F7F4]">
            {t.benefitsSection.closingStart}{' '}
            <span className="italic text-[#E8C5B0]">{t.benefitsSection.closingAccent}</span>
          </p>
          <p className="mt-3 text-sm font-light text-[#D8D2C8]/80">{t.benefitsSection.closingText}</p>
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
