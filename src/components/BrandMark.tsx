export const ELVARA_LOGO_SRC =
  '/assets/aistudio/file_00000000618c82109aa483f6ad5ce617_e2c37dd2.png';

interface BrandCrestProps {
  className?: string;
}

/**
 * Circular medallion framed around the official ÉLVARA EV monogram crest.
 */
export function BrandCrest({ className = 'w-8 h-8' }: BrandCrestProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden bg-[#140a1d] border border-champagne-gold/75 shadow-[0_0_0_1px_rgba(20,10,29,0.35)] shrink-0 ${className}`}
    >
      <img
        src={ELVARA_LOGO_SRC}
        alt="ÉLVARA emblem"
        loading="eager"
        decoding="async"
        className="absolute top-[-2%] left-1/2 -translate-x-1/2 w-[405%] h-auto max-w-none pointer-events-none select-none"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_54%,rgba(20,10,29,0.92)_98%)] pointer-events-none"
      />
    </span>
  );
}

interface BrandLogoShowcaseProps {
  className?: string;
}

/**
 * Full uncropped showcase frame displaying the official ÉLVARA logo artwork.
 */
export function BrandLogoShowcase({
  className = 'w-full max-w-[520px]',
}: BrandLogoShowcaseProps) {
  return (
    <div
      className={`relative aspect-[16/9] overflow-hidden rounded-sm bg-[#140a1d] border border-champagne-gold/65 shadow-[0_18px_48px_-20px_rgba(40,24,51,0.55)] ${className}`}
    >
      <img
        src={ELVARA_LOGO_SRC}
        alt="ÉLVARA — Where Elegance Becomes Eternal."
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center select-none"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 border border-champagne-gold/25 rounded-[1px]"
      />
    </div>
  );
}
