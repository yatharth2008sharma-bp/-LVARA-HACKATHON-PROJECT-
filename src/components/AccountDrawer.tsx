import { useEffect } from 'react';
import { Heart, Trash2, X } from 'lucide-react';
import {
  HIGH_JEWELLERY,
  JewelleryCreation,
  SavedEnquiry,
} from '../data/elvaraData';
import { ElvaraImage } from './ElvaraImage';

interface AccountDrawerProps {
  open: boolean;
  wishlistIds: string[];
  enquiries: SavedEnquiry[];
  onClose: () => void;
  onRemoveWishlist: (id: string) => void;
  onInspectCreation: (creation: JewelleryCreation) => void;
}

export function AccountDrawer({
  open,
  wishlistIds,
  enquiries,
  onClose,
  onRemoveWishlist,
  onInspectCreation,
}: AccountDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const savedPieces = HIGH_JEWELLERY.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Client salon"
    >
      <div
        className="absolute inset-0 bg-deep-plum/65 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md h-full bg-pearl-white border-l border-lavender flex flex-col animate-slide-right">
        <div className="px-6 py-6 border-b border-lavender flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm uppercase text-royal-plum">
              Personal Space
            </span>
            <h2 className="font-headline text-headline-sm text-deep-plum">
              Client Salon
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close client salon"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-soft-lavender text-deep-plum cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-10">
          {/* Saved Creations */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-lavender pb-3">
              <span className="font-label text-label-sm uppercase text-deep-plum">
                Saved Creations
              </span>
              <span className="font-body text-body-sm text-outline tabular-nums">
                {savedPieces.length}
              </span>
            </div>

            {savedPieces.length === 0 ? (
              <div className="py-6 flex flex-col items-center text-center gap-2 bg-surface border border-lavender p-6">
                <Heart className="w-6 h-6 text-outline" strokeWidth={1.3} />
                <p className="font-body text-body-sm text-outline">
                  Select the heart on any high jewellery creation to keep it here for private
                  viewing.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-3">
                {savedPieces.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-4 p-3 bg-surface border border-lavender"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onInspectCreation(item);
                      }}
                      className="w-16 h-16 bg-pearl-white overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ElvaraImage
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onInspectCreation(item);
                        }}
                        className="font-headline text-title-md text-deep-plum text-left hover:text-royal-plum truncate block w-full cursor-pointer"
                      >
                        {item.name}
                      </button>
                      <span className="font-body text-body-sm text-royal-plum tabular-nums">
                        {item.priceFormatted}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(item.id)}
                      aria-label={`Remove ${item.name} from saved pieces`}
                      className="text-outline hover:text-error p-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Private Enquiries */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-lavender pb-3">
              <span className="font-label text-label-sm uppercase text-deep-plum">
                Salon Enquiries
              </span>
              <span className="font-body text-body-sm text-outline tabular-nums">
                {enquiries.length}
              </span>
            </div>

            {enquiries.length === 0 ? (
              <p className="font-body text-body-sm text-outline">
                No private consultation requests submitted yet.
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {enquiries.map((enq) => (
                  <li
                    key={enq.id}
                    className="p-4 bg-surface border border-lavender flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[10px] uppercase text-royal-plum tabular-nums">
                        {enq.id}
                      </span>
                      <span className="font-body text-body-sm text-outline">
                        {enq.createdAt}
                      </span>
                    </div>
                    <p className="font-headline text-title-md text-deep-plum">
                      {enq.enquiryType} — {enq.collection}
                    </p>
                    {enq.message && (
                      <p className="font-body text-body-sm text-body-text line-clamp-2">
                        {enq.message}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="px-6 py-5 bg-surface border-t border-lavender">
          <a
            href="#contact"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center py-3.5 bg-royal-plum text-pearl-white border border-champagne-gold rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-deep-plum transition-colors"
          >
            Book Private Consultation
          </a>
        </div>
      </aside>
    </div>
  );
}
