import { CRAFTSMANSHIP_PILLARS, MEDIA } from '../data/elvaraData';
import { useReveal } from '../hooks/useReveal';
import { ElvaraImage } from './ElvaraImage';

export function CraftsmanshipSection() {
  const imageReveal = useReveal<HTMLDivElement>();
  const textReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="craftsmanship"
      className="bg-soft-lavender py-20 lg:py-section-lg border-t border-lavender"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div
            ref={imageReveal.ref}
            className={`lg:col-span-6 overflow-hidden border border-lavender bg-pearl-white p-4 elvara-reveal ${
              imageReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
              <ElvaraImage
                src={MEDIA.craftMacro}
                alt="Master jeweller setting a faceted diamond into platinum with champagne-gold tweezers"
                className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
              />
            </div>
          </div>

          <div
            ref={textReveal.ref}
            className={`lg:col-span-6 flex flex-col gap-10 elvara-reveal ${
              textReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-lg uppercase text-royal-plum">
                The Atelier
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-plum">
                The Art of Perfection.
              </h2>
              <p className="font-headline text-headline-sm italic text-royal-plum">
                Crafted with intention. Designed to endure.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {CRAFTSMANSHIP_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-t border-champagne-gold pt-5 flex flex-col gap-2"
                >
                  <h3 className="font-label text-label-lg uppercase text-deep-plum">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-body-lg text-body-text">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
