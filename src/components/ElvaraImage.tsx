import { useState } from 'react';
import { BrandCrest } from './BrandMark';

interface ElvaraImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTone?: 'light' | 'dark';
  loading?: 'lazy' | 'eager';
}

export function ElvaraImage({
  src,
  alt,
  className = '',
  fallbackTone = 'light',
  loading = 'lazy',
}: ElvaraImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${
          fallbackTone === 'dark'
            ? 'bg-gradient-to-br from-deep-plum via-royal-plum to-deep-plum text-lavender'
            : 'bg-gradient-to-br from-soft-lavender via-surface to-lavender/60 text-royal-plum'
        } ${className}`}
      >
        <BrandCrest className="w-12 h-12" />
        <span className="font-display text-title-md tracking-wider">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
