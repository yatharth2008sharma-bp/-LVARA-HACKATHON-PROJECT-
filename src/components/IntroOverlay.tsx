import { useCallback, useEffect, useRef, useState } from 'react';

const INTRO_VIDEO_SRC = '/assets/aistudio/website_intro_video_96d6c3f0.mp4';
const REVEAL_DURATION_MS = 1350;
const REDUCED_MOTION_REVEAL_MS = 500;
const STALL_FALLBACK_MS = 6000;

type IntroPhase = 'playing' | 'revealing' | 'done';

export function IntroOverlay() {
  const [phase, setPhase] = useState<IntroPhase>('playing');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const startedRef = useRef(false);
  const revealingRef = useRef(false);
  const revealTimerRef = useRef<number | null>(null);

  const startReveal = useCallback(() => {
    if (revealingRef.current) return;
    revealingRef.current = true;
    setPhase('revealing');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? REDUCED_MOTION_REVEAL_MS : REVEAL_DURATION_MS;

    revealTimerRef.current = window.setTimeout(() => {
      setPhase('done');
    }, duration);
  }, []);

  // Lock page scroll while intro is active and restore immediately once reveal starts.
  useEffect(() => {
    if (phase !== 'playing') {
      document.body.style.overflow = '';
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  // Clear reveal timer on unmount.
  useEffect(() => {
    return () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
    };
  }, []);

  // Allow Escape key to skip straight to the animated reveal.
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        startReveal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, startReveal]);

  // Ensure muted autoplay initiates cleanly; fall back gracefully only if blocked or stalled.
  useEffect(() => {
    if (phase !== 'playing') return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = async () => {
      try {
        await video.play();
      } catch {
        // Autoplay was rejected — reveal the website gracefully so no visitor is stuck.
        startReveal();
      }
    };

    void attemptPlay();

    const stallTimer = window.setTimeout(() => {
      if (!startedRef.current && video.readyState < 2) {
        startReveal();
      }
    }, STALL_FALLBACK_MS);

    return () => {
      window.clearTimeout(stallTimer);
    };
  }, [phase, startReveal]);

  if (phase === 'done') return null;

  const isRevealing = phase === 'revealing';

  return (
    <div
      role="presentation"
      aria-hidden={isRevealing}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(ellipse_at_center,#221030_0%,#0f0717_52%,#08040c_100%)] overflow-hidden select-none ${
        isRevealing ? 'intro-overlay-exit pointer-events-none' : ''
      }`}
    >
      {/* Full-screen intro film container */}
      <div
        className={`relative w-full lg:h-full max-lg:aspect-video flex items-center justify-center ${
          isRevealing ? 'intro-video-dissolve' : ''
        }`}
      >
        <video
          ref={videoRef}
          src={INTRO_VIDEO_SRC}
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          onPlaying={() => {
            startedRef.current = true;
          }}
          onTimeUpdate={() => {
            if (!startedRef.current && videoRef.current && videoRef.current.currentTime > 0) {
              startedRef.current = true;
            }
          }}
          onEnded={startReveal}
          onError={startReveal}
          className="w-full h-full object-contain lg:object-cover pointer-events-none"
        />

        {/* Soft top/bottom feather on portrait viewports so the 16:9 film melts into the velvet canvas */}
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-[#0d0614] via-[#0d0614]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-[#0d0614] via-[#0d0614]/45 to-transparent"
        />

        {/* Soft velvet outer vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_64%,rgba(9,4,13,0.68)_100%)]"
        />
      </div>

      {/* Luminous champagne-gold & lavender bloom during reveal transition */}
      {isRevealing && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 intro-golden-bloom"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px intro-gold-horizon"
          />
        </>
      )}

      {/* Whisper-subtle skip trigger (vanishes as reveal begins) */}
      {!isRevealing && (
        <button
          type="button"
          onClick={startReveal}
          aria-label="Skip intro video"
          className="fixed bottom-5 right-5 sm:bottom-8 sm:right-10 z-[101] px-3 py-1.5 font-label text-[10px] tracking-[0.26em] uppercase text-pearl-white/50 hover:text-champagne-gold transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-champagne-gold/70 cursor-pointer"
        >
          Skip
        </button>
      )}
    </div>
  );
}
