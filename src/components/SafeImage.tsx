import { useState, useEffect } from 'react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  ariaHidden?: boolean;
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  ariaHidden = false,
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailedAll(false);
  }, [src]);

  if (failedAll) {
    return (
      <div
        aria-hidden={ariaHidden}
        className={`flex items-center justify-center bg-gradient-to-br from-royal-midnight via-classic-navy to-royal-midnight text-champagne-gold ${className}`}
      >
        <span className="font-display italic text-xl font-bold tracking-wide opacity-80">
          TPS
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      aria-hidden={ariaHidden}
      referrerPolicy="no-referrer"
      loading="lazy"
      className={className}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailedAll(true);
        }
      }}
    />
  );
}
