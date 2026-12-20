import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HEAD_SPA_BENEFITS, HeadSpaBenefit } from '../data/spaContent';
import { HairlineDivider, OliveSprig } from './BotanicalMotifs';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

interface Point {
  x: number;
  y: number;
  r: number;
}

interface CurveSegment {
  d: string;
  leafPos: { x: number; y: number; angle: number };
}

function buildCurveSegments(points: Point[]): CurveSegment[] {
  const segments: CurveSegment[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];

    // Connect smoothly from bottom-inner side of circle A to top-inner side of circle B
    const startX = a.x + (b.x > a.x ? a.r * 0.35 : -a.r * 0.35);
    const startY = a.y + a.r * 0.96;
    const endX = b.x + (a.x > b.x ? b.r * 0.35 : -b.r * 0.35);
    const endY = b.y - b.r * 0.96;

    const midY = (startY + endY) / 2;
    const cx1 = startX + (endX - startX) * 0.12;
    const cy1 = midY - (endY - startY) * 0.12;
    const cx2 = endX - (endX - startX) * 0.12;
    const cy2 = midY + (endY - startY) * 0.12;

    const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

    // Midpoint on cubic bezier at t = 0.5
    const t = 0.5;
    const mt = 1 - t;
    const mx =
      mt * mt * mt * startX +
      3 * mt * mt * t * cx1 +
      3 * mt * t * t * cx2 +
      t * t * t * endX;
    const my =
      mt * mt * mt * startY +
      3 * mt * mt * t * cy1 +
      3 * mt * t * t * cy2 +
      t * t * t * endY;

    // Tangent vector at t = 0.5 for natural leaf orientation
    const tx =
      3 * mt * mt * (cx1 - startX) +
      6 * mt * t * (cx2 - cx1) +
      3 * t * t * (endX - cx2);
    const ty =
      3 * mt * mt * (cy1 - startY) +
      6 * mt * t * (cy2 - cy1) +
      3 * t * t * (endY - cy2);
    const angle = (Math.atan2(ty, tx) * 180) / Math.PI;

    segments.push({ d, leafPos: { x: mx, y: my, angle } });
  }
  return segments;
}

interface BenefitRowProps {
  benefit: HeadSpaBenefit;
  index: number;
  circleRef: (el: HTMLDivElement | null) => void;
}

function BenefitRow({ benefit, index, circleRef }: BenefitRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();
  const text = t.benefits[benefit.id];

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isImageLeft = benefit.imageSide === 'left';

  return (
    <div
      ref={rowRef}
      className={`relative z-10 grid grid-cols-12 items-center gap-3.5 sm:gap-7 md:gap-8 lg:gap-14 ${
        index < HEAD_SPA_BENEFITS.length - 1
          ? 'pb-14 sm:pb-22 md:pb-32 lg:pb-36'
          : 'pb-4 sm:pb-6'
      }`}
    >
      {/* Descriptive Text Block */}
      <div
        className={`reveal-transition col-span-7 md:col-span-6 text-start transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isImageLeft
            ? 'order-2 ps-1 sm:ps-3 md:ps-4 lg:ps-10'
            : 'order-1 pe-1 sm:pe-3 md:pe-4 lg:pe-10'
        } ${
          visible
            ? 'translate-x-0 translate-y-0 opacity-100'
            : isImageLeft
              ? 'translate-x-5 opacity-0 md:translate-x-8'
              : '-translate-x-5 opacity-0 md:-translate-x-8'
        }`}
      >
        {/* Quiet unboxed benefit metadata */}
        <div className="mb-1.5 flex flex-wrap items-center justify-start gap-1.5 text-[8.5px] font-medium tracking-[0.14em] text-[#D4A387] uppercase sm:mb-3 sm:gap-2.5 sm:text-[10.5px] sm:tracking-[0.22em] lg:mb-4 lg:text-[11px]">
          <span className="tabular-nums">{t.benefitsSection.benefitLabel} {benefit.number}</span>
          <span aria-hidden="true" className="text-[#8F9E8B]/70">
            ·
          </span>
          <span className="text-[#8F9E8B]">{text.pillar}</span>
        </div>

        <h3 className="font-serif text-[clamp(1.05rem,3vw,2.6rem)] leading-[1.14] font-normal text-[#F9F7F4]">
          {text.title}
        </h3>

        <p className="mt-1 font-serif text-[11.5px] leading-[1.32] italic text-[#E8C5B0]/90 sm:mt-2 sm:text-[15.5px] sm:leading-[1.4] lg:text-[19px]">
          {text.subtitle}
        </p>

        <p className="mt-2 me-auto ms-0 max-w-lg text-[10px] leading-[1.55] font-light text-[#F9F7F4]/80 sm:mt-4 sm:text-[12.5px] sm:leading-[1.75] lg:mt-5 lg:text-[14.5px] lg:leading-[1.85]">
          {text.description}
        </p>

        {/* Key Benefits List */}
        <ul className="mt-2.5 space-y-1 border-t border-[#D4A387]/20 pt-2.5 text-start text-[9.5px] leading-[1.38] font-light text-[#D8D2C8]/90 sm:mt-5 sm:space-y-2 sm:pt-4 sm:text-[11.5px] lg:mt-6 lg:space-y-2.5 lg:pt-5 lg:text-[13px]">
          {text.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start justify-start gap-1.5 sm:gap-2.5"
            >
              <svg
                viewBox="0 0 12 12"
                className="mt-[3px] h-1.5 w-1.5 shrink-0 text-[#D4A387] sm:mt-1 sm:h-2 sm:w-2"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Circular Rose-Gold Framed Image */}
      <div
        className={`reveal-transition col-span-5 flex md:col-span-6 transition-all delay-100 duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isImageLeft ? 'order-1 justify-start' : 'order-2 justify-end'
        } ${
          visible
            ? 'scale-100 translate-y-0 opacity-100'
            : 'scale-95 translate-y-6 opacity-0'
        }`}
      >
        <div
          ref={circleRef}
          className="group relative aspect-square w-full max-w-[132px] sm:max-w-[210px] md:max-w-[280px] lg:max-w-[336px]"
        >
          {/* Outer delicate floating hairline halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#D4A387]/22 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:-inset-2.5 lg:-inset-3"
          />

          {/* Metallic rose-gold gradient thin circular border */}
          <div className="rosegold-ring relative h-full w-full rounded-full p-[1.5px] shadow-[0_14px_32px_rgba(0,0,0,0.52)] sm:p-[2px] lg:p-[2.5px] lg:shadow-[0_24px_55px_rgba(0,0,0,0.52)]">
            <div className="h-full w-full overflow-hidden rounded-full bg-[#1E1E20]">
              <SafeImage
                src={benefit.image}
                alt={benefit.alt}
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
              />
            </div>
          </div>

          {/* Small delicate rose-gold number medallion perched gracefully on rim */}
          <span
            aria-hidden="true"
            className={`absolute -top-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#D4A387]/75 bg-[#222720] font-serif text-[11px] tracking-wide text-[#E8C5B0] shadow-[0_6px_14px_rgba(0,0,0,0.45)] tabular-nums sm:h-9 sm:w-9 sm:text-[14px] lg:-top-2 lg:h-11 lg:w-11 lg:text-[16px] ${
              isImageLeft ? 'end-1 sm:end-4 lg:end-6' : 'start-1 sm:start-4 lg:start-6'
            }`}
          >
            {benefit.number}
          </span>

          {/* Tiny four-point sparkle diamond echoing logo artwork */}
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className={`pointer-events-none absolute -bottom-0.5 h-2.5 w-2.5 text-[#E8C5B0]/75 sm:h-3.5 sm:w-3.5 lg:-bottom-1 lg:h-4 lg:w-4 ${
              isImageLeft ? 'start-1.5 sm:start-5 lg:start-7' : 'end-1.5 sm:end-5 lg:end-7'
            }`}
            fill="currentColor"
          >
            <path d="M10 0L12 8L20 10L12 12L10 20L8 12L0 10L8 8L10 0Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function ServicesJourney() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });
  const [segments, setSegments] = useState<CurveSegment[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { t, lang } = useLanguage();

  const measureCurves = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();

    const points: Point[] = [];
    for (const el of circleRefs.current) {
      if (!el) continue;
      const r = el.getBoundingClientRect();
      points.push({
        x: r.left - cRect.left + r.width / 2,
        y: r.top - cRect.top + r.height / 2,
        r: r.width / 2,
      });
    }

    if (points.length === HEAD_SPA_BENEFITS.length) {
      setSvgSize({ width: cRect.width, height: cRect.height });
      setSegments(buildCurveSegments(points));
    }
  }, []);

  useEffect(() => {
    measureCurves();
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      measureCurves();
    });
    ro.observe(container);
    window.addEventListener('resize', measureCurves, { passive: true });
    // Re-measure shortly after font/image settle
    const timer = window.setTimeout(measureCurves, 350);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureCurves);
      window.clearTimeout(timer);
    };
  }, [measureCurves]);

  // Text length and direction change with the language — re-measure the connector curves
  useEffect(() => {
    const timer = window.setTimeout(measureCurves, 60);
    return () => window.clearTimeout(timer);
  }, [lang, measureCurves]);

  // Drive progressive rose-gold path drawing smoothly on scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.72;
      const total = Math.max(1, rect.height - viewportH * 0.15);
      const raw = (start - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToContact = () => {
    const contact = document.getElementById('contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#1E1E20] via-[#222422] to-[#1D231C] py-16 sm:py-24 lg:py-36"
    >
      {/* Ambient botanical background accents */}
      <OliveSprig className="pointer-events-none absolute top-40 -right-8 h-96 w-48 rotate-6 text-[#8F9E8B]/10 lg:right-6" />
      <OliveSprig className="pointer-events-none absolute top-1/2 -left-10 h-96 w-48 -scale-x-100 -rotate-6 text-[#D4A387]/9 lg:left-6" />
      <OliveSprig className="pointer-events-none absolute bottom-52 -right-8 h-80 w-44 rotate-12 text-[#8F9E8B]/10 lg:right-8" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-20 lg:mb-24">
          <p className="mb-3 text-[10px] font-medium tracking-[0.26em] text-[#D4A387] uppercase sm:mb-4 sm:text-xs">
            {t.benefitsSection.eyebrow}{' '}
            <span lang="en" className="en-sans tracking-[0.26em]">Head Spa</span>
          </p>
          <h2
            id="benefits-heading"
            className="font-serif text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.12] font-normal text-[#F9F7F4]"
          >
            {t.benefitsSection.titleStart}{' '}
            <span className="italic text-[#E8C5B0]">{t.benefitsSection.titleAccent}</span>
          </h2>
          <HairlineDivider className="mx-auto my-5 w-32 sm:my-6 sm:w-44" />
          <p className="text-[13px] leading-[1.75] font-light text-[#D8D2C8]/85 sm:text-[15px] sm:leading-[1.85]">
            {t.benefitsSection.intro}
          </p>
        </div>

        {/* Alternating Zig-Zag Journey Container with Animated SVG Connector Paths */}
        <div ref={containerRef} className="relative">
          {/* Curved Botanical Connector SVG — active on both mobile & desktop */}
          {segments.length > 0 && svgSize.width > 0 && (
            <svg
              aria-hidden="true"
              width={svgSize.width}
              height={svgSize.height}
              viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
              fill="none"
              className="pointer-events-none absolute inset-0 block opacity-55 md:opacity-100"
            >
              <defs>
                <linearGradient
                  id="journeyRoseGold"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#8F9E8B" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#D4A387" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#E8C5B0" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {segments.map((seg, i) => {
                // Distribute scroll progress evenly across each connector curve
                const segStart = i / segments.length;
                const segSpan = 1 / segments.length;
                const localProgress = Math.max(
                  0,
                  Math.min(1, (scrollProgress - segStart) / segSpan)
                );
                const isCompact = svgSize.width < 640;

                return (
                  <g key={seg.d}>
                    {/* Soft dashed botanical guide line */}
                    <path
                      d={seg.d}
                      stroke="#8F9E8B"
                      strokeOpacity="0.28"
                      strokeWidth={isCompact ? 1 : 1.25}
                      strokeDasharray={isCompact ? '3 5' : '4 7'}
                      strokeLinecap="round"
                    />

                    {/* Scroll-animated luminous rose-gold handoff curve */}
                    <path
                      d={seg.d}
                      pathLength={1}
                      stroke="url(#journeyRoseGold)"
                      strokeWidth={isCompact ? 1.35 : 1.75}
                      strokeLinecap="round"
                      strokeDasharray="1"
                      strokeDashoffset={1 - localProgress}
                    />

                    {/* Delicate pair of botanical leaves resting at midpoint of the flowing curve */}
                    <g
                      transform={`translate(${seg.leafPos.x}, ${seg.leafPos.y}) rotate(${seg.leafPos.angle}) scale(${isCompact ? 0.65 : 1})`}
                      style={{
                        opacity: 0.25 + localProgress * 0.75,
                        transition: 'opacity 300ms ease-out',
                      }}
                    >
                      <path
                        d="M 0 0 C -6 -10, -14 -12, -20 -6 C -14 0, -6 2, 0 0 Z"
                        fill="#3D4A3A"
                        stroke="#D4A387"
                        strokeWidth="0.9"
                      />
                      <path
                        d="M 0 0 C 6 10, 14 12, 20 6 C 14 0, 6 -2, 0 0 Z"
                        fill="#3D4A3A"
                        stroke="#D4A387"
                        strokeWidth="0.9"
                      />
                      <circle r="2.2" fill="#E8C5B0" />
                    </g>
                  </g>
                );
              })}
            </svg>
          )}

          {/* 6 Alternating Zig-Zag Benefit Blocks */}
          {HEAD_SPA_BENEFITS.map((benefit, index) => (
            <BenefitRow
              key={benefit.id}
              benefit={benefit}
              index={index}
              circleRef={(el) => {
                circleRefs.current[index] = el;
              }}
            />
          ))}
        </div>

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
