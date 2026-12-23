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
        className={`flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-royal-midnight via-classic-navy to-royal-midnight text-champagne-gold px-2 text-center ${className}`}
      >
        <span className="font-display italic text-xl font-bold tracking-wide opacity-90">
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

interface VideoThumbProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Renders a fast #t=0.5 thumbnail frame from a local .mp4 file.
 * Uses preload="metadata", muted, playsInline — zero autoplay bloat on scroll rows.
 */
export function VideoThumb({ src, alt, className = '' }: VideoThumbProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-royal-midnight via-classic-navy to-royal-midnight text-champagne-gold ${className}`}
      >
        <span className="font-display italic text-xl font-bold tracking-wide opacity-90">
          TPS
        </span>
      </div>
    );
  }

  const thumbSrc = src.includes('#t=') ? src : `${src}#t=0.5`;

  return (
    <video
      src={thumbSrc}
      preload="metadata"
      muted
      playsInline
      aria-label={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
