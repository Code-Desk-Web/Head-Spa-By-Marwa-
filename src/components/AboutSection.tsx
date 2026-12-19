import { useEffect, useRef, useState } from 'react';
import { ABOUT_MEDIA } from '../data/spaContent';
import { HairlineDivider, OliveSprig } from './BotanicalMotifs';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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
      { threshold: 0.16 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#1F261E] via-[#273125] to-[#1E1E20] py-14 sm:py-24 lg:py-36"
    >
      {/* Subtle botanical background line art echoing the logo's olive branch */}
      <OliveSprig className="pointer-events-none absolute -left-8 top-10 h-52 w-28 text-[#8F9E8B]/14 sm:left-4 sm:top-16 sm:h-80 sm:w-44 lg:left-10 lg:h-96 lg:w-52" />
      <OliveSprig className="pointer-events-none absolute -right-10 bottom-8 h-48 w-28 -scale-x-100 rotate-12 text-[#D4A387]/12 sm:right-6 sm:bottom-12 sm:h-72 sm:w-40 lg:right-12" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-12 items-center gap-4 sm:gap-8 lg:gap-16">
          {/* Left Column: Brand Story & Holistic Philosophy */}
          <div
            className={`reveal-transition col-span-7 md:col-span-6 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <p className="mb-2 text-[9px] font-medium tracking-[0.22em] text-[#D4A387] uppercase sm:mb-4 sm:text-[11px] sm:tracking-[0.26em] lg:text-xs">
              About Us
            </p>

            <h2
              id="about-heading"
              className="font-serif text-[clamp(1.22rem,3.8vw,3.35rem)] leading-[1.12] font-normal text-[#F9F7F4]"
            >
              Holistic Scalp Care,{' '}
              <span className="italic text-[#E8C5B0]">Guided by Calm</span>
            </h2>

            <HairlineDivider className="my-3 max-w-[96px] sm:my-6 sm:max-w-[160px] lg:my-7 lg:max-w-[200px]" />

            <div className="space-y-2.5 text-[10.5px] leading-[1.58] font-light text-[#F9F7F4]/82 sm:space-y-4 sm:text-[13px] sm:leading-[1.78] lg:space-y-5 lg:text-[15px] lg:leading-[1.85]">
              <p>
                Founded with a quiet devotion to restorative wellness,{' '}
                <span className="font-normal text-[#E8C5B0]">
                  Head Spa by Marwa
                </span>{' '}
                is a serene escape inspired by traditional Japanese head spa
                ceremonies. We believe radiant, resilient hair begins beneath the
                surface—with a balanced scalp and a rested nervous system.
              </p>
              <p>
                Every appointment unfolds at an unhurried pace inside a softly lit
                private sanctuary. Blending gentle scalp diagnostics, rhythmic
                acupressure, warm cascading water therapy, and pure botanical
                infusions, each ritual releases tension from temple to soul while
                nourishing every strand from root to tip.
              </p>
            </div>
          </div>

          {/* Right Column: Arched Sanctuary Portrait with Delicate Offset Rose-Gold Frame */}
          <div
            className={`reveal-transition col-span-5 md:col-span-6 flex justify-end transition-all delay-150 duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="relative w-full max-w-[168px] sm:max-w-[270px] md:max-w-[340px] lg:max-w-[430px]">
              {/* Delicate offset rose-gold hairline arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 top-2 left-2 rounded-t-[240px] rounded-b-[10px] border border-[#D4A387]/45 sm:-right-3.5 sm:-bottom-3.5 sm:top-4 sm:left-4 sm:rounded-b-[16px] lg:-right-5 lg:-bottom-5 lg:top-6 lg:left-6 lg:rounded-b-[18px]"
              />

              {/* Main arched sanctuary image */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[240px] rounded-b-[10px] border border-[#D4A387]/35 bg-[#1C211B] shadow-[0_18px_40px_rgba(0,0,0,0.48)] sm:rounded-b-[16px] lg:rounded-b-[18px] lg:shadow-[0_28px_60px_rgba(0,0,0,0.48)]">
                <SafeImage
                  src={ABOUT_MEDIA.image}
                  alt={ABOUT_MEDIA.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
                {/* Soft bottom olive-charcoal vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1E1E20]/70 via-[#1E1E20]/20 to-transparent sm:h-24 lg:h-28"
                />
              </div>

              {/* Quiet floating four-point rose-gold star motif echoing logo */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute -top-1.5 -left-1.5 h-3.5 w-3.5 text-[#E8C5B0]/85 sm:-top-2.5 sm:-left-2.5 sm:h-5 sm:w-5 lg:-top-3 lg:-left-3 lg:h-6 lg:w-6"
                fill="currentColor"
              >
                <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
