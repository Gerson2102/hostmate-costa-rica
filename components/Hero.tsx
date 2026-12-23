'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Calendar } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { CALENDLY_URL } from '@/lib/calendly';
import { useIsMobile } from '@/lib/useIsMobile';

// Type extension for Navigator with connection API
interface NavigatorWithConnection extends Navigator {
  connection?: {
    effectiveType?: string;
    saveData?: boolean;
  };
}

// Desktop breakpoint - matches Tailwind's lg: (1024px)
// Video is ONLY shown on desktop (1024px and above)
const DESKTOP_BREAKPOINT = 1024;

export function Hero() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  // Defaults to false so the video never downloads before the client confirms desktop
  const [shouldRenderVideo, setShouldRenderVideo] = useState(false);
  const isMobileViewport = useIsMobile(DESKTOP_BREAKPOINT);

  // Desktop only, and not with reduced motion, a 2G connection or Data Saver
  useEffect(() => {
    if (isMobileViewport !== false) {
      setShouldRenderVideo(false);
      return;
    }

    const connection = (navigator as NavigatorWithConnection).connection;
    const isSlowConnection =
      connection?.effectiveType === '2g' || connection?.effectiveType === 'slow-2g';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setShouldRenderVideo(!prefersReducedMotion && !isSlowConnection && !connection?.saveData);
  }, [isMobileViewport]);

  // Pause the video when scrolled out of view (saves battery/resources)
  useEffect(() => {
    const video = videoRef.current;
    if (!shouldRenderVideo || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay blocked: the poster stays visible
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [shouldRenderVideo]);

  return (
    <section className="relative min-h-svh bg-[#08161c] text-white overflow-hidden">
      {/* First home visit of the session only (html.intro, see layout.tsx + globals.css):
          "host" and "mate" join at the seam, then the two halves open like doors */}
      <div className="intro-doors" aria-hidden="true">
        <div className="intro-door">
          <span className="intro-host text-6xl sm:text-8xl font-bold tracking-tight text-foreground">host</span>
        </div>
        <div className="intro-door">
          <span className="intro-mate text-6xl sm:text-8xl font-bold tracking-tight text-primary">mate</span>
        </div>
      </div>

      {/* BACKGROUND: picture -> video (desktop) */}
      <div className="hero-media absolute inset-0 overflow-hidden">
        {/* Phones/tablets get a managed villa; desktop gets the video's poster frame.
            One <img> so the browser downloads only the image for its breakpoint. */}
        <picture>
          <source media="(min-width: 1024px)" srcSet="/images/hero-poster-new.webp" />
          <img
            src="/images/properties/villa-toscana-1.webp"
            alt=""
            width={1200}
            height={800}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>

        {/* If the video fails to load, it unmounts and the poster picture underneath stays. */}
        {shouldRenderVideo && (
          <video
            ref={videoRef}
            src="/videos/Bg-video-optimized.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            poster="/images/hero-poster-new.webp"
            onError={() => setShouldRenderVideo(false)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>

      {/* Shade only where there is text: under the menu and behind the headline */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(8_22_28/0.55),transparent_24%,transparent_38%,rgb(8_22_28/0.72))]" />

      {/* Each piece comes out of the mist in turn (--i) */}
      <div className="relative min-h-svh max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 flex flex-col items-center justify-end text-center">
        <h1 className="font-medium tracking-[-0.035em] leading-[1.05] text-[length:min(11vw,4.5rem)] lg:text-[length:min(5.9vw,5.75rem)]">
          <span className="hero-mist block lg:inline-block">{t.hero.headline1}</span>{' '}
          <span className="hero-mist block lg:inline-block" style={{ '--i': 1 } as CSSProperties}>{t.hero.headline2}</span>
        </h1>
        <p className="hero-mist mt-5 text-lg lg:text-xl leading-relaxed max-w-2xl text-balance" style={{ '--i': 2 } as CSSProperties}>
          {t.hero.subtitle}
        </p>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-mist group mt-8 inline-flex items-center gap-3 whitespace-nowrap bg-primary-dark text-white pl-6 pr-2 py-2 rounded-full font-semibold text-base lg:text-lg transition-[background-color,scale] duration-300 hover:bg-[#A93A30] active:scale-[0.98]"
          style={{ '--i': 3 } as CSSProperties}
        >
          {t.hero.cta}
          <span className="grid place-items-center w-10 h-10 rounded-full bg-white text-primary-dark transition-transform duration-500 ease-out-expo group-hover:-rotate-12 group-hover:scale-105">
            <Calendar className="w-5 h-5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
