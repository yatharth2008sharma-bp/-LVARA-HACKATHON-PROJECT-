import { useEffect, useRef, useState } from 'react';
import { MEDIA } from '../data/elvaraData';
import { ElvaraImage } from './ElvaraImage';

const HERO_VIDEO_SRC = '/assets/aistudio/website_loop_video_cdbad0c3.mp4';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const ensurePlaying = () => {
      if (prefersReducedMotion) {
        video.pause();
        return;
      }
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Gracefully retain poster frame if browser blocks autoplay
          });
        }
      }
    };

    ensurePlaying();

    const handleVisibility = () => {
      if (!document.hidden) ensurePlaying();
    };
    const handleEnded = () => {
      video.currentTime = 0;
      ensurePlaying();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    video.addEventListener('ended', handleEnded);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-[290px] aspect-[16/11] sm:aspect-[16/10] sm:min-h-[420px] lg:aspect-auto lg:min-h-[100svh] overflow-hidden hero-canvas-bg flex items-center"
    >
      {/* Full-bleed continuous looping video filling 100% of the hero background on EVERY viewport */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden hero-canvas-bg">
        {!videoUnavailable ? (
          <video
            ref={videoRef}
            width={1280}
            height={720}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            poster={MEDIA.heroPoster}
            onError={() => setVideoUnavailable(true)}
            aria-label="ÉLVARA high jewellery looping campaign film"
            className="w-full h-full object-cover object-center"
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
        ) : (
          <ElvaraImage
            src={MEDIA.heroPoster}
            alt="ÉLVARA high jewellery diamond creation bathed in deep plum and lavender light"
            fallbackTone="dark"
            loading="eager"
            className="hero-ambient-motion w-full h-full object-cover object-center"
          />
        )}

        {/* Top scrim solely for transparent navbar readability */}
        <div className="absolute inset-x-0 top-0 h-16 sm:h-24 lg:h-28 hero-top-scrim" />

        {/* Left-only deep-plum scrim fading fully transparent before the right-side diamond jewellery */}
        <div className="absolute inset-0 hero-left-scrim" />

        {/* Subtle ambient light sweep restricted to the left negative space */}
        <div className="hidden lg:block hero-light-reflection absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-lavender/12 to-transparent pointer-events-none" />
      </div>

      {/* ALL hero text & buttons positioned directly ON TOP of the LEFT side of the video */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-12 pt-14 pb-5 sm:pt-16 sm:pb-10 lg:py-28">
        <div className="w-[46%] sm:w-[48%] lg:w-[44%] max-w-xl flex flex-col items-start gap-1.5 sm:gap-3.5 lg:gap-7">
          {/* 1. Eyebrow */}
          <div className="hero-seq-eyebrow flex items-center gap-1.5 sm:gap-3">
            <span
              className="hero-gold-line w-3 sm:w-6 lg:w-8 h-px bg-champagne-gold block shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-[6.5px] leading-[9px] tracking-[0.13em] sm:text-[10px] sm:leading-[13px] sm:tracking-[0.18em] lg:text-label-lg uppercase text-lavender">
              The Art of Fine Jewellery
            </span>
          </div>

          {/* 2–3. Main Headline */}
          <h1 className="font-display text-[20px] leading-[21px] sm:text-[42px] sm:leading-[44px] lg:text-display-lg text-pearl-white uppercase tracking-tight">
            <span className="hero-seq-line1 block">Beyond</span>
            <span className="hero-seq-line2 block italic font-normal text-lavender">
              the Ordinary.
            </span>
          </h1>

          {/* 4. Supporting Copy */}
          <p className="hero-seq-copy font-body text-[8.5px] leading-[11.5px] sm:text-body-sm lg:text-body-lg text-pearl-white/95 max-w-[145px] sm:max-w-[290px] lg:max-w-md text-pretty">
            Where timeless artistry meets a new expression of elegance.
          </p>

          {/* 5–6. Brand Name & Official Tagline */}
          <div className="flex flex-col gap-0.5 sm:gap-1 border-l border-champagne-gold pl-2 sm:pl-3.5 lg:pl-4">
            <span className="hero-seq-brand font-display text-[12px] leading-[14px] sm:text-title-md lg:text-title-lg tracking-[0.16em] text-pearl-white uppercase">
              ÉLVARA
            </span>
            <span className="hero-seq-tagline font-label text-[6.5px] leading-[9px] tracking-[0.12em] sm:text-[9px] sm:leading-[12px] sm:tracking-[0.15em] lg:text-label-sm uppercase text-pearl-white/90">
              WHERE ELEGANCE BECOMES ETERNAL.
            </span>
          </div>

          {/* 7. Luxury CTA Buttons */}
          <div className="hero-seq-ctas flex flex-wrap items-center gap-1.5 sm:gap-3 lg:gap-4 pt-1 sm:pt-1.5 lg:pt-2">
            <a
              href="#collections"
              className="hero-cta-glow inline-flex items-center justify-center px-2.5 py-1.5 sm:px-5 sm:py-2.5 lg:px-8 lg:py-4 bg-pearl-white text-deep-plum border border-champagne-gold/80 rounded-sm uppercase tracking-[0.1em] sm:tracking-[0.14em] lg:tracking-widest transition-all duration-300 hover:bg-lavender hover:border-champagne-gold focus-visible:outline-2 focus-visible:outline-champagne-gold whitespace-nowrap shrink-0"
            >
              <span className="font-label text-[7px] sm:text-[10px] lg:text-label-lg">
                Explore Collection
              </span>
            </a>

            <a
              href="#our-story"
              className="hero-cta-glow inline-flex items-center justify-center px-2.5 py-1.5 sm:px-5 sm:py-2.5 lg:px-8 lg:py-4 bg-deep-plum/60 backdrop-blur-[2px] text-pearl-white border border-champagne-gold rounded-sm uppercase tracking-[0.1em] sm:tracking-[0.14em] lg:tracking-widest transition-all duration-300 hover:bg-royal-plum/85 focus-visible:outline-2 focus-visible:outline-champagne-gold whitespace-nowrap shrink-0"
            >
              <span className="font-label text-[7px] sm:text-[10px] lg:text-label-lg">
                Discover Our Story
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Delicate Scroll Indicator directly over bottom-left of video */}
      <a
        href="#our-story"
        className="hero-seq-scroll hidden sm:flex absolute bottom-3 left-8 lg:bottom-8 lg:left-12 z-10 items-center gap-3 lg:gap-4 group focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-4"
      >
        <div className="w-px h-6 lg:h-12 bg-lavender/35 relative overflow-hidden">
          <div className="scroll-hairline w-full h-full bg-champagne-gold" />
        </div>
        <span className="font-label text-[9px] lg:text-label-sm uppercase text-lavender group-hover:text-champagne-gold transition-colors tracking-[0.18em]">
          Scroll to Discover
        </span>
      </a>
    </section>
  );
}
