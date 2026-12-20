import { useEffect, useState } from 'react';
import { Heart, X } from 'lucide-react';
import { JewelleryCreation } from '../data/elvaraData';
import { ElvaraImage } from './ElvaraImage';

interface CreationDetailModalProps {
  creation: JewelleryCreation | null;
  saved: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (creation: JewelleryCreation, size: string) => void;
  onRequestViewing: (creation: JewelleryCreation, size: string) => void;
}

export function CreationDetailModal({
  creation,
  saved,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onRequestViewing,
}: CreationDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (creation) {
      setSelectedSize(creation.sizes[Math.min(1, creation.sizes.length - 1)] || creation.sizes[0]);
    }
  }, [creation]);

  useEffect(() => {
    if (!creation) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [creation, onClose]);

  if (!creation) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="creation-modal-title"
    >
      <div
        className="absolute inset-0 bg-deep-plum/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-pearl-white border border-lavender animate-modal-up">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close creation details"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-pearl-white/95 border border-lavender text-deep-plum hover:border-champagne-gold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
        >
          <X className="w-5 h-5" strokeWidth={1.5} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 bg-surface p-6 sm:p-8 flex items-center justify-center">
            <div className="aspect-square w-full overflow-hidden bg-pearl-white border border-lavender/70">
              <ElvaraImage
                src={creation.image}
                alt={creation.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between pr-10">
                <span className="font-label text-label-sm uppercase text-royal-plum">
                  {creation.category} · Ref. {creation.reference}
                </span>
              </div>

              <div className="border-b border-lavender pb-5 flex flex-col gap-2">
                <h2
                  id="creation-modal-title"
                  className="font-headline text-headline-md text-deep-plum"
                >
                  {creation.name}
                </h2>
                <span className="font-body text-title-lg text-royal-plum tabular-nums">
                  {creation.priceFormatted}
                </span>
              </div>

              <p className="font-body text-body-md text-body-text text-pretty">
                {creation.editorialNote}
              </p>

              {/* Size Selection */}
              <div className="flex flex-col gap-2.5 pt-1">
                <span className="font-label text-label-sm uppercase text-deep-plum">
                  {creation.sizeLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {creation.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[52px] px-3.5 py-2 rounded-sm border font-body text-body-sm tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'bg-royal-plum text-pearl-white border-royal-plum'
                            : 'bg-surface text-deep-plum border-lavender hover:border-champagne-gold'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specifications */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-lavender/80 text-body-sm">
                <div>
                  <dt className="font-label text-[10px] uppercase text-outline tracking-[0.14em]">
                    Precious Metal
                  </dt>
                  <dd className="text-deep-plum mt-0.5">{creation.metal}</dd>
                </div>
                <div>
                  <dt className="font-label text-[10px] uppercase text-outline tracking-[0.14em]">
                    Stone Weight
                  </dt>
                  <dd className="text-deep-plum mt-0.5 tabular-nums">{creation.caratWeight}</dd>
                </div>
                <div>
                  <dt className="font-label text-[10px] uppercase text-outline tracking-[0.14em]">
                    Cut &amp; Grade
                  </dt>
                  <dd className="text-deep-plum mt-0.5">{creation.cut}</dd>
                </div>
                <div>
                  <dt className="font-label text-[10px] uppercase text-outline tracking-[0.14em]">
                    Atelier Craft
                  </dt>
                  <dd className="text-deep-plum mt-0.5 tabular-nums">{creation.atelierHours}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-label text-[10px] uppercase text-outline tracking-[0.14em]">
                    Setting &amp; Provenance
                  </dt>
                  <dd className="text-deep-plum mt-0.5">
                    {creation.setting} · {creation.origin}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-stretch gap-3">
                <button
                  type="button"
                  onClick={() => onAddToBag(creation, selectedSize)}
                  className="flex-1 py-4 px-6 bg-royal-plum text-pearl-white border border-champagne-gold rounded-sm font-label text-label-lg uppercase tracking-widest hover:bg-deep-plum transition-colors cursor-pointer"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(creation.id)}
                  aria-label={saved ? 'Remove from saved pieces' : 'Save to wishlist'}
                  aria-pressed={saved}
                  className={`w-14 flex items-center justify-center rounded-sm border transition-colors cursor-pointer ${
                    saved
                      ? 'bg-soft-lavender border-champagne-gold text-royal-plum'
                      : 'bg-pearl-white border-lavender text-royal-plum hover:border-champagne-gold'
                  }`}
                >
                  <Heart
                    className="w-5 h-5"
                    strokeWidth={1.6}
                    fill={saved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onRequestViewing(creation, selectedSize)}
                className="w-full py-3.5 px-6 bg-surface text-deep-plum border border-lavender rounded-sm font-label text-label-md uppercase tracking-widest hover:border-champagne-gold transition-colors cursor-pointer"
              >
                Request Private Salon Viewing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
