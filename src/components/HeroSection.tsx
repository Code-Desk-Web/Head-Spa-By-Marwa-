import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Pause, Play } from 'lucide-react';
import { HERO_MEDIA } from '../data/spaContent';
import { HairlineDivider } from './BotanicalMotifs';
import { SafeImage } from './SafeImage';

interface SteamParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface WaterDroplet {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setMotionPaused(true);
    }
  }, []);

  // Gentle ambient canvas simulating rising spa steam mist and soft shimmering water drops
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || motionPaused) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const steam: SteamParticle[] = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: height * (0.45 + Math.random() * 0.55),
      radius: 70 + Math.random() * 110,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(0.14 + Math.random() * 0.22),
      alpha: 0.025 + Math.random() * 0.04,
      life: Math.random() * 400,
      maxLife: 380 + Math.random() * 260,
    }));

    const drops: WaterDroplet[] = Array.from({ length: 24 }, () => ({
      x: width * (0.28 + Math.random() * 0.2),
      y: height * Math.random(),
      len: 16 + Math.random() * 26,
      speed: 2.2 + Math.random() * 2.1,
      alpha: 0.08 + Math.random() * 0.16,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft warm rising steam plumes
      for (const p of steam) {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        const progress = p.life / p.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const currentAlpha = p.alpha * fade;

        if (currentAlpha > 0.002) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(249, 247, 244, ${currentAlpha})`);
          grad.addColorStop(0.55, `rgba(212, 163, 135, ${currentAlpha * 0.35})`);
          grad.addColorStop(1, 'rgba(30, 30, 32, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.life >= p.maxLife || p.y + p.radius < 0) {
          p.x = width * (0.1 + Math.random() * 0.8);
          p.y = height * (0.65 + Math.random() * 0.35);
          p.life = 0;
        }
      }

      // Delicate warm water-halo shimmer streaks
      ctx.lineWidth = 0.85;
      for (const d of drops) {
        d.y += d.speed;
        const fadeTop = Math.min(1, d.y / (height * 0.25));
        const fadeBot = Math.max(0, 1 - Math.max(0, d.y - height * 0.65) / (height * 0.35));
        const alpha = d.alpha * fadeTop * fadeBot;

        if (alpha > 0.005) {
          const grad = ctx.createLinearGradient(d.x, d.y, d.x, d.y + d.len);
          grad.addColorStop(0, 'rgba(232, 197, 176, 0)');
          grad.addColorStop(0.5, `rgba(232, 197, 176, ${alpha})`);
          grad.addColorStop(1, 'rgba(249, 247, 244, 0)');
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x, d.y + d.len);
          ctx.stroke();
        }

        if (d.y > height * 0.95) {
          d.y = -d.len - Math.random() * 80;
          d.x = width * (0.28 + Math.random() * 0.2);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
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
        <SafeImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          className={`h-full w-full object-cover object-center ${
            motionPaused ? '' : 'animate-hero-drift'
          }`}
        />

        {/* Living steam mist & water shimmer canvas overlay */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            motionPaused ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Subtle dark blur overlay & layered charcoal/olive scrims for effortless text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#18191B]/42 backdrop-blur-[1.5px]"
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
        <p className="mb-5 text-[11px] font-medium tracking-[0.28em] text-[#E8C5B0]/90 uppercase sm:text-xs">
          Head Spa by Marwa
        </p>

        <h1 className="font-serif text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.08] font-normal tracking-[0.015em] text-[#F9F7F4] drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
          A Sanctuary of{' '}
          <span className="italic text-[#E8C5B0]">Quiet Renewal</span>
        </h1>

        <HairlineDivider className="my-7 w-40 sm:w-52" />

        <p className="max-w-xl text-sm leading-[1.85] font-light tracking-[0.02em] text-[#F9F7F4]/88 sm:text-[16px]">
          Surrender to the art of Japanese head spa therapy. Warm mineral water
          cascades, slow acupressure touch, and pure botanical care crafted to
          restore your scalp, hair, and inner stillness.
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
            <span className="relative">Learn More</span>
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
        <span className="text-[10px] tracking-[0.26em] uppercase">Scroll</span>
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
        className="absolute right-5 bottom-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A387]/25 bg-[#1E1E20]/55 text-[#E8C5B0]/80 backdrop-blur-sm transition-colors hover:border-[#D4A387]/65 hover:text-[#F9F7F4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A387] sm:right-8 cursor-pointer"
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
