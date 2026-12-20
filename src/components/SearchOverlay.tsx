import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  CollectionKey,
  HIGH_JEWELLERY,
  JewelleryCreation,
  SIGNATURE_COLLECTIONS,
} from '../data/elvaraData';
import { ElvaraImage } from './ElvaraImage';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectCreation: (creation: JewelleryCreation) => void;
  onSelectCollection: (category: Exclude<CollectionKey, 'All'>) => void;
}

export function SearchOverlay({
  open,
  onClose,
  onSelectCreation,
  onSelectCollection,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedCreations = q
    ? HIGH_JEWELLERY.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.metal.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.reference.toLowerCase().includes(q)
      )
    : HIGH_JEWELLERY;

  const matchedCollections = q
    ? SIGNATURE_COLLECTIONS.filter(
        (col) =>
          col.title.toLowerCase().includes(q) ||
          col.category.toLowerCase().includes(q) ||
          col.description.toLowerCase().includes(q)
      )
    : SIGNATURE_COLLECTIONS;

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search ÉLVARA creations"
    >
      <div
        className="absolute inset-0 bg-deep-plum/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full bg-pearl-white border-b border-lavender max-h-[88vh] overflow-y-auto animate-modal-up">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12">
          <div className="flex items-center justify-between gap-4 border-b border-champagne-gold pb-4">
            <div className="flex items-center gap-4 flex-1">
              <Search className="w-5 h-5 text-royal-plum shrink-0" strokeWidth={1.6} />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rings, necklaces, platinum, Celestia..."
                className="w-full bg-transparent font-display text-headline-sm sm:text-headline-md text-deep-plum placeholder:text-outline/70 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-soft-lavender text-deep-plum cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 flex flex-col gap-5">
              <span className="font-label text-label-sm uppercase text-royal-plum">
                Collections
              </span>
              {matchedCollections.length === 0 ? (
                <p className="font-body text-body-sm text-outline">
                  No matching collections.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {matchedCollections.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => {
                        onSelectCollection(col.category);
                        onClose();
                      }}
                      className="group flex items-center justify-between gap-3 py-2 border-b border-soft-lavender text-left hover:border-champagne-gold transition-colors cursor-pointer"
                    >
                      <span className="font-display text-title-lg text-deep-plum group-hover:text-royal-plum">
                        {col.title}
                      </span>
                      <ArrowRight className="w-4 h-4 text-royal-plum transition-transform group-hover:translate-x-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-8 flex flex-col gap-5">
              <span className="font-label text-label-sm uppercase text-royal-plum">
                High Jewellery ({matchedCreations.length})
              </span>
              {matchedCreations.length === 0 ? (
                <p className="font-body text-body-md text-outline">
                  No creations matched &ldquo;{query}&rdquo;. Try searching for Diamond,
                  Platinum, Ring, Pendant, or Earrings.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {matchedCreations.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectCreation(item);
                      }}
                      className="group flex items-center gap-4 p-3 bg-surface border border-lavender hover:border-champagne-gold transition-colors text-left cursor-pointer"
                    >
                      <div className="w-20 h-20 bg-pearl-white overflow-hidden shrink-0">
                        <ElvaraImage
                          src={item.image}
                          alt={item.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="font-label text-[10px] uppercase text-outline tracking-[0.14em]">
                          {item.category}
                        </span>
                        <span className="font-headline text-title-md text-deep-plum truncate">
                          {item.name}
                        </span>
                        <span className="font-body text-body-sm text-royal-plum tabular-nums">
                          {item.priceFormatted}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
