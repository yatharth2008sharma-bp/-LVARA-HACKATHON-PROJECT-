import { useEffect, useRef, useState } from 'react';
import { MEDIA, STORY_STEPS } from '../data/elvaraData';
import { ElvaraImage } from './ElvaraImage';

function lerpColor(t: number): string {
  // Smooth interpolation from Pearl White (#FFFFFF) to Lavender (#DCCCED)
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(255 + (220 - 255) * clamped);
  const g = Math.round(255 + (204 - 255) * clamped);
  const b = Math.round(255 + (237 - 255) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

export function ScrollStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [manualStep, setManualStep] = useState<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Progress from 0 when section top enters at 75% vh to 1 when section bottom reaches 55% vh
      const start = vh * 0.75;
      const distance = rect.height * 0.8 + vh * 0.2;
      const raw = (start - rect.top) / Math.max(1, distance);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const derivedStep = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
  const activeStep = manualStep !== null ? manualStep : derivedStep;

  return (
    <section
      id="scroll-story"
      ref={sectionRef}
      style={{ backgroundColor: lerpColor(progress) }}
      className="relative py-20 lg:py-section-lg transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <span className="font-label text-label-lg uppercase text-royal-plum">
              Cinematic Study
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-plum">
              Beauty in Every Detail.
            </h2>

            <div className="flex flex-col gap-6 border-l border-royal-plum/25 pl-6">
              {STORY_STEPS.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setManualStep(index)}
                    className={`relative text-left flex flex-col gap-1 transition-opacity duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 ${
                      isActive ? 'opacity-100' : 'opacity-65 hover:opacity-90'
                    }`}
                  >
                    <span
                      className={`font-label text-label-md uppercase transition-colors duration-300 ${
                        isActive ? 'text-deep-plum font-semibold' : 'text-royal-plum'
                      }`}
                    >
                      {step.index}
                    </span>
                    <p className="font-body text-body-md text-body-text">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-lavender bg-soft-lavender p-4">
              <div className="aspect-video w-full overflow-hidden relative bg-deep-plum/10">
                <ElvaraImage
                  src={MEDIA.storyReveal}
                  alt="High-jewellery diamond collar necklace emerging from lavender mist and pearl light"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="hero-light-reflection absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-pearl-white/25 to-transparent pointer-events-none" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="font-label text-label-sm uppercase text-royal-plum">
                  {STORY_STEPS[activeStep].index}
                </span>
                <span className="font-body text-body-sm text-body-text tabular-nums">
                  0{activeStep + 1} / 0{STORY_STEPS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
