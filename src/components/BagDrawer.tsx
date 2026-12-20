import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BagItem, formatEur, HIGH_JEWELLERY } from '../data/elvaraData';
import { ElvaraImage } from './ElvaraImage';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (creationId: string, size: string, delta: number) => void;
  onRemoveItem: (creationId: string, size: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setOrderRef(null);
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

  const enriched = items
    .map((entry) => {
      const product = HIGH_JEWELLERY.find((p) => p.id === entry.creationId);
      if (!product) return null;
      return { ...entry, product };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = enriched.reduce(
    (sum, item) => sum + item.product.priceEur * item.quantity,
    0
  );

  const handleCheckout = () => {
    const ref = `ELV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(ref);
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="absolute inset-0 bg-deep-plum/65 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md h-full bg-pearl-white border-l border-lavender flex flex-col animate-slide-right">
        <div className="px-6 py-6 border-b border-lavender flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm uppercase text-royal-plum">
              ÉLVARA Boutique
            </span>
            <h2 className="font-headline text-headline-sm text-deep-plum">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-soft-lavender text-deep-plum cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderRef ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-5 py-12">
              <CheckCircle2 className="w-11 h-11 text-royal-plum" strokeWidth={1.3} />
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-deep-plum">
                  Reservation Confirmed
                </h3>
                <p className="font-label text-label-sm uppercase text-royal-plum tabular-nums">
                  Reference {orderRef}
                </p>
              </div>
              <p className="font-body text-body-md text-body-text max-w-xs text-pretty">
                Your selections have been reserved for private atelier presentation and
                insured courier preparation.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-8 py-3.5 bg-royal-plum text-pearl-white border border-champagne-gold rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-deep-plum cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : enriched.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <ShoppingBag className="w-9 h-9 text-outline" strokeWidth={1.2} />
              <p className="font-headline text-title-lg text-deep-plum">
                Your bag is currently empty.
              </p>
              <p className="font-body text-body-sm text-outline max-w-xs">
                Discover signature rings, pendants, earrings and bracelets crafted in our
                atelier.
              </p>
              <a
                href="#high-jewellery"
                onClick={onClose}
                className="mt-3 px-6 py-3 border border-champagne-gold text-deep-plum font-label text-label-sm uppercase hover:bg-surface transition-colors"
              >
                Explore High Jewellery
              </a>
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-lavender">
              {enriched.map(({ creationId, size, quantity, product }) => (
                <li
                  key={`${creationId}-${size}`}
                  className="py-5 first:pt-0 flex gap-4 items-start"
                >
                  <div className="w-20 h-20 bg-surface border border-lavender overflow-hidden shrink-0">
                    <ElvaraImage
                      src={product.image}
                      alt={product.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-headline text-title-md text-deep-plum leading-snug">
                          {product.name}
                        </h3>
                        <p className="font-body text-body-sm text-outline">
                          {product.sizeLabel}: {size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(creationId, size)}
                        aria-label={`Remove ${product.name}`}
                        className="text-outline hover:text-error p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center border border-lavender bg-surface">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(creationId, size, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-deep-plum hover:bg-soft-lavender cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-body text-body-sm text-deep-plum tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(creationId, size, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-deep-plum hover:bg-soft-lavender cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-body text-body-md text-royal-plum tabular-nums">
                        {formatEur(product.priceEur * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {enriched.length > 0 && !orderRef && (
          <div className="px-6 py-6 bg-surface border-t border-lavender flex flex-col gap-4">
            <div className="flex items-center justify-between text-body-sm text-outline">
              <span>Insured Delivery &amp; Signature Box</span>
              <span className="text-deep-plum">Complimentary</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-lavender pt-4">
              <span className="font-label text-label-md uppercase text-deep-plum">
                Subtotal
              </span>
              <span className="font-headline text-headline-sm text-royal-plum tabular-nums">
                {formatEur(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-4 bg-royal-plum text-pearl-white border border-champagne-gold rounded-sm font-label text-label-lg uppercase tracking-widest hover:bg-deep-plum transition-colors cursor-pointer"
            >
              Reserve Creation
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
