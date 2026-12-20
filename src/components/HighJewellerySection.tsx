import { Heart } from 'lucide-react';
import {
  CollectionKey,
  HIGH_JEWELLERY,
  JewelleryCreation,
} from '../data/elvaraData';
import { useReveal } from '../hooks/useReveal';
import { ElvaraImage } from './ElvaraImage';

interface HighJewellerySectionProps {
  activeFilter: CollectionKey;
  onFilterChange: (filter: CollectionKey) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onOpenCreation: (creation: JewelleryCreation) => void;
  onQuickAdd: (creation: JewelleryCreation) => void;
}

const FILTERS: CollectionKey[] = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];

export function HighJewellerySection({
  activeFilter,
  onFilterChange,
  wishlistIds,
  onToggleWishlist,
  onOpenCreation,
  onQuickAdd,
}: HighJewellerySectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();

  const filtered =
    activeFilter === 'All'
      ? HIGH_JEWELLERY
      : HIGH_JEWELLERY.filter((item) => item.category === activeFilter);

  return (
    <section
      id="high-jewellery"
      className="bg-pearl-white py-20 lg:py-section-lg border-t border-lavender"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div
          ref={headerReveal.ref}
          className={`text-center max-w-2xl mx-auto flex flex-col items-center gap-4 mb-12 elvara-reveal ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <span className="font-label text-label-lg uppercase text-royal-plum">
            Haute Joaillerie
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-plum">
            Exceptional by Design.
          </h2>
          <p className="font-body text-body-lg text-body-text text-pretty">
            A celebration of brilliance, artistry and individuality.
          </p>
        </div>

        {/* Minimalist hairline filter bar */}
        <div
          role="tablist"
          aria-label="Filter high jewellery creations"
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pb-10 mb-12 border-b border-soft-lavender"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(filter)}
                className={`relative pb-2 font-label text-label-md uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 ${
                  active
                    ? 'text-deep-plum font-semibold'
                    : 'text-outline hover:text-royal-plum'
                }`}
              >
                <span>{filter === 'All' ? 'All Creations' : filter}</span>
                {active && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-px bg-champagne-gold"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {filtered.map((item) => {
            const saved = wishlistIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="tilt-frame group bg-surface border border-lavender rounded-none p-6 sm:p-8 flex flex-col justify-between hover:border-champagne-gold"
              >
                <div>
                  <div className="relative aspect-square w-full bg-pearl-white overflow-hidden mb-8">
                    <button
                      type="button"
                      onClick={() => onOpenCreation(item)}
                      aria-label={`Inspect ${item.name}`}
                      className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
                    >
                      <ElvaraImage
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      aria-label={
                        saved
                          ? `Remove ${item.name} from saved pieces`
                          : `Save ${item.name}`
                      }
                      aria-pressed={saved}
                      className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold ${
                        saved
                          ? 'bg-royal-plum text-pearl-white border-royal-plum'
                          : 'bg-pearl-white/90 text-royal-plum border-lavender hover:border-champagne-gold'
                      }`}
                    >
                      <Heart
                        className="w-[17px] h-[17px]"
                        strokeWidth={1.6}
                        fill={saved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-baseline justify-between gap-4 border-b border-lavender pb-3">
                      <button
                        type="button"
                        onClick={() => onOpenCreation(item)}
                        className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
                      >
                        <h3 className="font-headline text-headline-sm text-deep-plum group-hover:text-royal-plum transition-colors">
                          {item.name}
                        </h3>
                      </button>
                      <span className="font-body text-title-md text-royal-plum tabular-nums shrink-0">
                        {item.priceFormatted}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-body-text text-pretty">
                      {item.shortDescription}
                    </p>
                    <p className="font-body text-body-sm text-outline">
                      {item.metal} · {item.caratWeight}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-lavender/70 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenCreation(item)}
                    className="nav-link-elvara font-label text-label-sm uppercase text-royal-plum hover:text-deep-plum cursor-pointer whitespace-nowrap"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item)}
                    className="px-5 py-2.5 bg-pearl-white text-deep-plum border border-lavender hover:bg-royal-plum hover:text-pearl-white hover:border-royal-plum rounded-sm font-label text-label-sm uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
