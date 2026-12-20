import { MEDIA } from '../data/elvaraData';
import { useReveal } from '../hooks/useReveal';
import { ElvaraImage } from './ElvaraImage';

export function StorySection() {
  const textReveal = useReveal<HTMLDivElement>();
  const imageReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="our-story"
      className="bg-pearl-white py-20 lg:py-section-lg border-b border-soft-lavender"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div
          ref={textReveal.ref}
          className={`lg:col-span-7 flex flex-col gap-8 elvara-reveal ${
            textReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-champagne-gold" aria-hidden="true" />
            <span className="font-label text-label-lg uppercase text-royal-plum">
              The World of ÉLVARA
            </span>
          </div>

          <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-plum text-balance">
            Not Just Jewellery.
            <br />
            <em className="italic font-normal text-royal-plum">An Expression of Eternity.</em>
          </h2>

          <p className="font-body text-body-lg text-body-text max-w-prose text-pretty">
            Every creation begins with an appreciation for beauty, precision and individuality.
            At ÉLVARA, we celebrate the art of fine jewellery through timeless forms and
            contemporary imagination.
          </p>

          <div className="pt-2 flex items-center gap-6">
            <span className="w-16 h-px bg-champagne-gold" aria-hidden="true" />
            <span className="font-label text-label-md uppercase text-royal-plum">
              Haute Joaillerie Maison
            </span>
          </div>
        </div>

        <div
          ref={imageReveal.ref}
          className={`lg:col-span-5 elvara-reveal ${imageReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="relative p-4 border border-lavender bg-surface">
            <div className="aspect-[3/4] overflow-hidden bg-soft-lavender">
              <ElvaraImage
                src={MEDIA.introSculpture}
                alt="Sculptural platinum diamond ring resting on pearl-white and pale lavender silk"
                className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-body-text">
                Maison Archive
              </span>
              <span className="font-label text-label-sm uppercase text-royal-plum">
                Edition I
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
