import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Pause, Play } from 'lucide-react';
import { HERO_MEDIA } from '../data/spaContent';
import { HairlineDivider } from './BotanicalMotifs';
import { useLanguage } from '../i18n/LanguageContext';

export function HeroSection() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setMotionPaused(true);
    }
  }, []);

  // Play / pause the background video with the motion button
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (motionPaused) {
      video.pause();
    } else {
      video.play().catch(() => {
        // autoplay blocked — the poster frame stays visible
      });
    }
  }, [motionPaused]);

  const scrollToAbout = () => {
    const about = document.getElementById('about');
    if (about) {
      about.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Welcome to Head Spa by Marwa"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#1A1A1C]"
    >
      {/* Full-bleed Ambient Head Spa Visual Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Background video of a real head spa water ritual */}
        <video
          ref={videoRef}
          src={HERO_MEDIA.video}
          poster={HERO_MEDIA.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-[center_35%] md:object-[center_12%]"
        />

        {/* Subtle dark blur overlay & layered charcoal/olive scrims for effortless text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#18191B]/34 md:bg-[#18191B]/26"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#171719]/70 via-[#1E1E20]/25 to-[#1F261E]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(24,25,27,0.48)_0%,rgba(24,25,27,0.18)_52%,rgba(24,25,27,0.72)_100%)]"
        />
      </div>

      {/* Centered Hero Copy */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-24 pb-20 text-center sm:px-10">
        <p lang="en" dir="ltr" className="en-sans mb-5 text-[11px] font-medium tracking-[0.28em] text-[#E8C5B0]/90 uppercase sm:text-xs">
          Head Spa by Marwa
        </p>

        <h1 className="font-serif text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.08] font-normal tracking-[0.015em] text-[#F9F7F4] drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
          {t.hero.titleStart}{' '}
          <span className="italic text-[#E8C5B0]">{t.hero.titleAccent}</span>
        </h1>

        <HairlineDivider className="my-7 w-40 sm:w-52" />

        <p className="max-w-xl text-sm leading-[1.85] font-light tracking-[0.02em] text-[#F9F7F4]/88 sm:text-[16px]">
          {t.hero.text}
        </p>

        <div className="mt-10 flex items-center justify-center">
          <button
            type="button"
            onClick={scrollToAbout}
            className="group relative inline-flex min-h-[48px] items-center justify-center gap-3 overflow-hidden rounded-full border border-[#D4A387]/75 bg-gradient-to-r from-[#3D4A3A]/85 via-[#2F3B2D]/90 to-[#3D4A3A]/85 px-9 py-3.5 text-[12px] font-medium tracking-[0.22em] text-[#F9F7F4] uppercase whitespace-nowrap shadow-[0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-all duration-300 hover:border-[#E8C5B0] hover:shadow-[0_12px_36px_rgba(212,163,135,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C5B0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1E20] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D4A387]/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />
            <span className="relative">{t.hero.button}</span>
            <ChevronDown
              className="relative h-3.5 w-3.5 text-[#E8C5B0] transition-transform duration-300 group-hover:translate-y-0.5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Subtle Scroll Cue at Bottom Center */}
      <button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to About Us"
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#E8C5B0]/75 transition-colors hover:text-[#E8C5B0] focus-visible:outline-none cursor-pointer"
      >
        <span lang="en" className="en-sans text-[10px] tracking-[0.26em] uppercase">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-[#D4A387]/25">
          <span className="animate-scroll-line block h-full w-full bg-gradient-to-b from-transparent via-[#E8C5B0] to-transparent" />
        </span>
      </button>

      {/* Quiet Ambient Motion Control */}
      <button
        type="button"
        onClick={() => setMotionPaused((prev) => !prev)}
        aria-label={motionPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
        title={motionPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
        className="absolute end-5 bottom-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A387]/25 bg-[#1E1E20]/55 text-[#E8C5B0]/80 backdrop-blur-sm transition-colors hover:border-[#D4A387]/65 hover:text-[#F9F7F4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A387] sm:end-8 cursor-pointer"
      >
        {motionPaused ? (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" strokeWidth={1.6} />
        ) : (
          <Pause className="h-3.5 w-3.5" strokeWidth={1.6} />
        )}
      </button>
    </section>
  );
}
