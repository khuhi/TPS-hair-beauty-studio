import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BRAND_MEDIA } from '../data/studioData';
import { SafeImage } from './SafeImage';

export function BeforeAfterSlider() {
  const [value, setValue] = useState(50);

  return (
    <section aria-label="Nano Plastia Before and After comparison" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-headline text-[22px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight">
          Nano Plastia Results
        </h2>
        <span className="text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold whitespace-nowrap">
          Drag to compare
        </span>
      </div>

      <div className="relative rounded-[20px] overflow-hidden border border-hairline-border dark:border-luxury-gold/30 bg-royal-midnight aspect-[4/3] shadow-[0_8px_24px_-6px_rgba(12,26,53,0.1)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] select-none touch-none">
        {/* After Layer */}
        <SafeImage
          src={BRAND_MEDIA.local.nanoPlastia}
          fallbackSrc={BRAND_MEDIA.local.heroHair}
          alt="After Nano Plastia mirror shine straight hair"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Before Layer clipped dynamically */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <SafeImage
            src={BRAND_MEDIA.local.beforeFrizzy}
            fallbackSrc={BRAND_MEDIA.local.heroHair}
            alt="Before Nano Plastia frizzy unstyled hair"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-royal-midnight/80 backdrop-blur-md border border-luxury-gold/30 text-editorial-ivory text-[11px] font-semibold tracking-wider pointer-events-none">
          BEFORE
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-luxury-gold text-royal-midnight text-[11px] font-semibold tracking-wider pointer-events-none">
          AFTER
        </span>

        {/* Gold Divider Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-luxury-gold pointer-events-none shadow-sm"
          style={{ left: `${value}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-luxury-gold text-royal-midnight border-2 border-editorial-ivory shadow-md flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
          </div>
        </div>

        <input
          type="range"
          min={8}
          max={92}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Slide to compare before and after Nano Plastia results"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>
    </section>
  );
}
