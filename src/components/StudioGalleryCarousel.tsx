import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STUDIO_GALLERY_PHOTOS } from '../data/studioData';
import { SafeImage } from './SafeImage';

export function StudioGalleryCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width <= 0) return;
    const idx = Math.round(el.scrollLeft / width);
    setActiveIdx(Math.max(0, Math.min(STUDIO_GALLERY_PHOTOS.length - 1, idx)));
  };

  const scrollToIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(STUDIO_GALLERY_PHOTOS.length - 1, idx));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    setActiveIdx(clamped);
  };

  return (
    <section aria-label="Inside TPS Studio gallery" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-headline text-[21px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight whitespace-nowrap">
          Inside TPS Studio
        </h2>
        <span className="text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold tabular-nums whitespace-nowrap">
          {activeIdx + 1} / {STUDIO_GALLERY_PHOTOS.length}
        </span>
      </div>

      <div className="relative rounded-[20px] overflow-hidden border border-hairline-border dark:border-luxury-gold/30 bg-royal-midnight shadow-[0_8px_24px_-6px_rgba(12,26,53,0.12)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)]">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {STUDIO_GALLERY_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className="relative w-full aspect-[4/3] shrink-0 snap-center bg-royal-midnight"
            >
              <SafeImage
                src={photo.image}
                alt={photo.caption}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-royal-midnight/90 via-royal-midnight/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3.5 left-4 right-14 flex flex-col gap-0.5">
                <p className="font-headline text-[18px] font-semibold text-editorial-ivory leading-tight">
                  {photo.caption}
                </p>
                <p className="text-[11.5px] text-champagne-gold">
                  {photo.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={() => scrollToIndex(activeIdx - 1)}
          disabled={activeIdx === 0}
          aria-label="Previous studio photo"
          className="w-8 h-8 rounded-full bg-royal-midnight/65 backdrop-blur-md border border-luxury-gold/40 text-editorial-ivory flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 disabled:opacity-30 active:scale-95 transition-all"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIdx + 1)}
          disabled={activeIdx === STUDIO_GALLERY_PHOTOS.length - 1}
          aria-label="Next studio photo"
          className="w-8 h-8 rounded-full bg-royal-midnight/65 backdrop-blur-md border border-luxury-gold/40 text-editorial-ivory flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 disabled:opacity-30 active:scale-95 transition-all"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Gold Pagination Dots */}
      <div className="flex items-center justify-center gap-1.5" aria-label="Gallery slides">
        {STUDIO_GALLERY_PHOTOS.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`View ${photo.caption}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIdx
                ? 'w-5 bg-luxury-gold'
                : 'w-1.5 bg-royal-midnight/20 dark:bg-luxury-gold/30 hover:bg-luxury-gold/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
