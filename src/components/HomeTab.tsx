import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Heart,
  Volume2,
  VolumeX,
  ShoppingCart,
  Check,
  Award,
  Star,
  BadgeCheck,
  Store,
  MapPin,
  Clock,
  Accessibility,
  Navigation,
  Phone,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import {
  BRANCHES,
  BRAND_MEDIA,
  BranchId,
  FAQS,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_REVIEWS_URL,
  HERO_SLIDES,
  INSTAGRAM_REELS,
  INSTAGRAM_URL,
  ReelItem,
  SERVICES,
  ServiceCategory,
  ThemeMode,
  VERIFIED_RATING_LABEL,
} from '../data/studioData';
import { HeroOverlayHeader } from './Header';
import { SafeImage, VideoThumb } from './SafeImage';
import { StudioGalleryCarousel } from './StudioGalleryCarousel';
import { TpsCrestLogo } from './TpsCrestLogo';

export interface ServicesNavigationOptions {
  category?: ServiceCategory;
  gender?: 'All' | 'Women' | 'Men';
  showAll?: boolean;
  keratinFocus?: boolean;
}

interface HomeTabProps {
  theme: ThemeMode;
  branch: BranchId;
  bagIds: string[];
  savedIds: string[];
  onToggleBag: (serviceId: string) => void;
  onToggleSave: (id: string) => void;
  onBookNowService: (serviceId: string) => void;
  onOpenReel: (reel: ReelItem) => void;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
  onOpenBranch: () => void;
  onGoToOffers: () => void;
  onGoToServices: (opts?: ServicesNavigationOptions) => void;
  onToast: (msg: string) => void;
}

interface CircularCategoryTile {
  id: string;
  label: string;
  kind: 'crest' | 'photo' | 'offer';
  image?: string;
  fallbackImage?: string;
  objectPositionClass?: string;
  action: 'offers' | 'services';
  opts?: ServicesNavigationOptions;
}

const CIRCULAR_CATEGORY_TILES: CircularCategoryTile[] = [
  {
    id: 'cat-all',
    label: 'All',
    kind: 'crest',
    action: 'services',
    opts: { showAll: true, gender: 'All', keratinFocus: false },
  },
  {
    id: 'cat-hair',
    label: 'Hair',
    kind: 'photo',
    image: BRAND_MEDIA.categoryTiles.hair,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_2,
    objectPositionClass: 'object-center',
    action: 'services',
    opts: { category: 'hair', showAll: false, gender: 'All', keratinFocus: false },
  },
  {
    id: 'cat-keratin',
    label: 'Keratin',
    kind: 'photo',
    image: BRAND_MEDIA.categoryTiles.keratin,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SHELF,
    objectPositionClass: 'object-center',
    action: 'services',
    opts: { category: 'hair', showAll: false, gender: 'All', keratinFocus: true },
  },
  {
    id: 'cat-skin',
    label: 'Skin',
    kind: 'photo',
    image: BRAND_MEDIA.categoryTiles.skin,
    fallbackImage: BRAND_MEDIA.images.FACIAL_1,
    objectPositionClass: 'object-center',
    action: 'services',
    opts: { category: 'skin', showAll: false, gender: 'All', keratinFocus: false },
  },
  {
    id: 'cat-nails',
    label: 'Nails',
    kind: 'photo',
    image: BRAND_MEDIA.categoryTiles.nails,
    fallbackImage: BRAND_MEDIA.images.RECEPTION,
    objectPositionClass: 'object-center',
    action: 'services',
    opts: { category: 'bridal', showAll: false, gender: 'All', keratinFocus: false },
  },
  {
    id: 'cat-bridal',
    label: 'Bridal',
    kind: 'photo',
    image: BRAND_MEDIA.categoryTiles.bridal,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    objectPositionClass: 'object-center',
    action: 'services',
    opts: { category: 'bridal', showAll: false, gender: 'All', keratinFocus: false },
  },
  {
    id: 'cat-men',
    label: 'Men',
    kind: 'photo',
    image: BRAND_MEDIA.categoryTiles.men,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    objectPositionClass: 'object-center',
    action: 'services',
    opts: { showAll: true, gender: 'Men', keratinFocus: false },
  },
  {
    id: 'cat-offer',
    label: '20% OFF',
    kind: 'offer',
    action: 'offers',
  },
];

export function HomeTab({
  theme,
  branch,
  bagIds,
  savedIds,
  onToggleBag,
  onToggleSave,
  onBookNowService,
  onOpenReel,
  onOpenBag,
  onOpenContact,
  onOpenAccount,
  onOpenBranch,
  onGoToOffers,
  onGoToServices,
  onToast,
}: HomeTabProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [heroVideoErrors, setHeroVideoErrors] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const heroVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Autoplay ONLY the active hero video slide; pause inactive slides cleanly
  useEffect(() => {
    heroVideoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      vid.muted = isMuted;
      if (idx === heroIdx) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [heroIdx, isMuted]);

  const currentSlide = HERO_SLIDES[heroIdx];
  const currentBranch = BRANCHES[branch];

  const visibleSignatures = SERVICES.filter((s) => s.signature);

  const handleSlideCta = () => {
    if (currentSlide.ctaAction === 'offers') {
      onGoToOffers();
    } else if (currentSlide.ctaAction === 'services-hair' || currentSlide.ctaAction === 'services-color') {
      onGoToServices({ category: 'hair', gender: 'All' });
    } else {
      onGoToServices({ category: 'hair', gender: 'All' });
    }
  };

  const handleWatchTransformation = () => {
    const found = INSTAGRAM_REELS.find((r) => r.id === currentSlide.reelId) || INSTAGRAM_REELS[0];
    onOpenReel(found);
  };

  return (
    <div className="flex flex-col pb-36">
      {/* 1. Seamless Full-Bleed Hero Showcase */}
      <section
        aria-label="Featured studio showcase"
        className="relative w-full min-h-[438px] rounded-b-[20px] overflow-hidden bg-royal-midnight border-b border-transparent dark:border-luxury-gold/25 shadow-[0_16px_36px_-12px_rgba(12,26,53,0.28)] dark:shadow-[0_16px_36px_-12px_rgba(0,0,0,0.5)] flex flex-col justify-between"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === heroIdx;
          const hasError = Boolean(heroVideoErrors[slide.id]);
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-500 ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {!hasError ? (
                <video
                  ref={(el) => {
                    heroVideoRefs.current[idx] = el;
                  }}
                  src={slide.videoUrl}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onError={() =>
                    setHeroVideoErrors((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <SafeImage
                  src={slide.fallbackImage}
                  alt={slide.headline}
                  className="w-full h-full object-cover object-center"
                />
              )}
            </div>
          );
        })}
        <div
          className="absolute inset-0 bg-gradient-to-b from-royal-midnight/60 via-royal-midnight/15 to-royal-midnight/95"
          aria-hidden="true"
        />

        <HeroOverlayHeader
          theme={theme}
          branch={branch}
          bagCount={bagIds.length}
          onOpenBranch={onOpenBranch}
          onOpenBag={onOpenBag}
          onOpenContact={onOpenContact}
          onOpenAccount={onOpenAccount}
        />

        {/* Bottom Hero Content Overlay */}
        <div className="relative z-10 px-5 pb-5 pt-10 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleWatchTransformation}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-royal-midnight/65 backdrop-blur-md border border-luxury-gold/35 text-editorial-ivory text-[11px] font-medium hover:bg-royal-midnight/85 transition-colors whitespace-nowrap"
            >
              <Play className="w-3 h-3 text-luxury-gold fill-luxury-gold" aria-hidden="true" />
              <span>Watch Transformation</span>
            </button>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-royal-midnight/65 backdrop-blur-md border border-luxury-gold/35 text-editorial-ivory text-[11px] font-medium tabular-nums whitespace-nowrap">
              <span className="text-luxury-gold" aria-hidden="true">★</span>
              <span>4.8 (229+)</span>
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-status-open-bg dark:bg-dark-status-open-bg border border-status-open/20 dark:border-dark-status-open/30 text-status-open dark:text-dark-status-open text-[11px] font-semibold whitespace-nowrap">
              <span>Open until 9 PM</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-0.5">
              <h1 className="font-display text-[32px] leading-[1.12] font-semibold text-editorial-ivory tracking-tight tabular-nums">
                {currentSlide.headline}
              </h1>
              <p className="text-[13px] text-champagne-gold font-normal">
                {currentSlide.subline}
              </p>
            </div>

            <div className="w-full flex items-end justify-between gap-3">
              <button
                type="button"
                onClick={handleSlideCta}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-luxury-gold text-royal-midnight text-[13px] font-semibold shadow-[0_8px_20px_-6px_rgba(212,175,55,0.45)] transition-transform active:scale-95 hover:opacity-95 whitespace-nowrap"
              >
                {currentSlide.ctaLabel}
              </button>

              <div className="flex flex-col items-end gap-2 pr-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsMuted((prev) => !prev);
                    onToast(isMuted ? 'Sound enabled for reels' : 'Muted');
                  }}
                  aria-label="Toggle transformation video sound"
                  aria-pressed={!isMuted}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-royal-midnight/70 backdrop-blur-md border border-luxury-gold/40 text-editorial-ivory active:scale-95 transition-transform"
                >
                  {isMuted ? (
                    <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-luxury-gold" aria-hidden="true" />
                  )}
                </button>

                <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === heroIdx}
                      aria-label={`View slide ${idx + 1}: ${s.headline}`}
                      onClick={() => setHeroIdx(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === heroIdx
                          ? 'w-5 bg-luxury-gold'
                          : 'w-1.5 bg-luxury-gold/40 hover:bg-luxury-gold/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-5 pt-5 flex flex-col gap-6">
        {/* 2. Luxury Double-Ring Circular Beauty Photography Row */}
        <section
          aria-label="Quick treatment categories"
          className="-mx-5 px-4 overflow-x-auto no-scrollbar scroll-smooth"
        >
          <div className="flex items-start gap-3 w-max py-1">
            {CIRCULAR_CATEGORY_TILES.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  if (tile.action === 'offers') {
                    onGoToOffers();
                  } else {
                    onGoToServices(tile.opts);
                  }
                }}
                aria-label={
                  tile.kind === 'offer'
                    ? 'View 20% OFF seasonal VIP offer'
                    : `Browse ${tile.label} services`
                }
                className="flex flex-col items-center gap-2 shrink-0 group active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold rounded-2xl"
              >
                {/* Double-ring frame: 1.5px Luxury Gold outer ring + 2px theme inner gap */}
                <span className="rounded-full border-[1.5px] border-luxury-gold p-[2px] bg-white dark:bg-royal-midnight shadow-[0_6px_16px_-6px_rgba(12,26,53,0.18)] dark:shadow-[0_8px_18px_-6px_rgba(0,0,0,0.5)] transition-shadow group-hover:shadow-[0_8px_20px_-4px_rgba(212,175,55,0.42)]">
                  {tile.kind === 'crest' && (
                    <span className="w-[62px] h-[62px] rounded-full bg-royal-midnight flex items-center justify-center overflow-hidden">
                      <TpsCrestLogo theme="dark" className="w-[54px] h-[54px]" />
                    </span>
                  )}

                  {tile.kind === 'photo' && tile.image && (
                    <span className="block w-[62px] h-[62px] rounded-full overflow-hidden bg-blush-cream dark:bg-classic-navy">
                      <SafeImage
                        src={tile.image}
                        fallbackSrc={tile.fallbackImage}
                        alt={tile.label}
                        className={`w-full h-full object-cover ${tile.objectPositionClass || 'object-center'} transition-transform duration-300 group-hover:scale-105`}
                      />
                    </span>
                  )}

                  {tile.kind === 'offer' && (
                    <span className="w-[62px] h-[62px] rounded-full bg-gradient-to-br from-[#F2D578] via-luxury-gold to-[#B88D22] flex flex-col items-center justify-center text-royal-midnight">
                      <span className="font-display text-[20px] font-bold leading-none tracking-tight tabular-nums">
                        20%
                      </span>
                      <span className="text-[9px] font-bold tracking-[0.12em] leading-none mt-0.5">
                        OFF
                      </span>
                    </span>
                  )}
                </span>

                <span
                  className={`text-[12px] font-medium leading-none text-center whitespace-nowrap ${
                    tile.kind === 'offer'
                      ? 'font-semibold text-champagne-gold-deep dark:text-luxury-gold'
                      : 'text-charcoal-espresso dark:text-editorial-ivory'
                  }`}
                >
                  {tile.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Real Transformations (@tps.bongaigaon) 9:16 Reels Row (6 Playable Videos) */}
        <section aria-label="Real Transformations Reels" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-headline text-[18px] sm:text-[20px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight whitespace-nowrap">
              Real Transformations
            </h2>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold whitespace-nowrap shrink-0 hover:underline"
            >
              @tps.bongaigaon →
            </a>
          </div>

          <div className="-mx-5 px-5 overflow-x-auto no-scrollbar">
            <div className="flex items-stretch gap-3 w-max pb-1">
              {INSTAGRAM_REELS.map((reel) => {
                const isSaved = savedIds.includes(reel.id);
                return (
                  <article
                    key={reel.id}
                    className="relative w-[132px] aspect-[9/16] rounded-[18px] overflow-hidden border border-luxury-gold/45 bg-royal-midnight dark:bg-classic-navy shrink-0 shadow-[0_8px_20px_-6px_rgba(12,26,53,0.16)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] cursor-pointer group"
                    onClick={() => onOpenReel(reel)}
                  >
                    <VideoThumb
                      src={reel.videoUrl}
                      alt={reel.title}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-royal-midnight/95 via-royal-midnight/35 to-royal-midnight/20"
                      aria-hidden="true"
                    />

                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={isSaved ? `Remove ${reel.title} from saved looks` : `Save ${reel.title} look`}
                        aria-pressed={isSaved}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSave(reel.id);
                        }}
                        className={`w-7 h-7 rounded-full bg-royal-midnight/65 backdrop-blur-md border flex items-center justify-center active:scale-95 transition-colors ${
                          isSaved
                            ? 'border-luxury-gold/60 text-luxury-gold'
                            : 'border-editorial-ivory/30 text-editorial-ivory'
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${isSaved ? 'fill-luxury-gold' : ''}`}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </button>

                      <span className="w-7 h-7 rounded-full bg-royal-midnight/65 backdrop-blur-md border border-luxury-gold/40 flex items-center justify-center text-luxury-gold">
                        <Play className="w-3.5 h-3.5 fill-luxury-gold ml-0.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-col gap-0.5">
                      <span className="text-[11px] font-medium text-champagne-gold">
                        {reel.categoryLabel}
                      </span>
                      <p className="text-[13px] font-semibold text-editorial-ivory leading-tight">
                        {reel.title}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Uniform 4:3 Signature Services 2x2 Grid */}
        <section aria-label="Signature Services" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-headline text-[22px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight">
              Signature Services
            </h2>
            <button
              type="button"
              onClick={() => onGoToServices({ showAll: true, gender: 'All', keratinFocus: false })}
              className="text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold whitespace-nowrap hover:underline"
            >
              View all 14 →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {visibleSignatures.map((service) => {
              const inBag = bagIds.includes(service.id);
              return (
                <article
                  key={service.id}
                  className="rounded-[18px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20 overflow-hidden shadow-[0_8px_24px_-6px_rgba(12,26,53,0.06)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] flex flex-col"
                >
                  <div className="w-full aspect-[4/3] overflow-hidden bg-blush-cream dark:bg-royal-midnight">
                    {service.id === 'nano-plastia' && service.videoPreview ? (
                      <VideoThumb
                        src={service.videoPreview}
                        alt={service.name}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <SafeImage
                        src={service.image}
                        fallbackSrc={service.fallbackImage}
                        alt={service.name}
                        className="w-full h-full object-cover object-center"
                      />
                    )}
                  </div>
                  <div className="p-3 flex flex-col justify-between gap-2.5 flex-1">
                    <div className="flex flex-col gap-0.5">
                      <h3 className="text-[14px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-snug">
                        {service.name
                          .replace('Bridal / Party Makeup', 'Bridal & Glam')
                          .replace('Keratin Treatment', 'Keratin & Spa')}
                      </h3>
                      <p className="text-[12px] text-muted-taupe dark:text-champagne-gold leading-snug">
                        {service.shortSubtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => onBookNowService(service.id)}
                        className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[12px] font-semibold whitespace-nowrap transition-transform active:scale-95"
                      >
                        Book Now
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleBag(service.id)}
                        aria-label={inBag ? `Remove ${service.name} from bag` : `Add ${service.name} to bag`}
                        aria-pressed={inBag}
                        className={`w-[38px] h-[38px] shrink-0 rounded-full border inline-flex items-center justify-center transition-colors active:scale-95 ${
                          inBag
                            ? 'bg-luxury-gold/25 border-luxury-gold text-royal-midnight dark:text-luxury-gold'
                            : 'bg-blush-cream dark:bg-royal-midnight/75 border-hairline-border dark:border-luxury-gold/35 text-royal-midnight dark:text-editorial-ivory hover:bg-luxury-gold hover:text-royal-midnight'
                        }`}
                      >
                        {inBag ? (
                          <Check className="w-4 h-4" strokeWidth={2.4} aria-hidden="true" />
                        ) : (
                          <ShoppingCart className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 5. Brand Trust Strip (4 Mini Tiles) */}
        <section aria-label="Studio credentials" className="grid grid-cols-2 gap-2.5">
          {[
            { icon: Award, title: 'Est. 2021', sub: 'Trusted Studio' },
            { icon: Star, title: '4.8 ★ Google', sub: '229+ Reviews' },
            { icon: BadgeCheck, title: "L'Oréal Partner", sub: 'Authentic Care' },
            { icon: Store, title: '2 Branches', sub: 'Bongaigaon & Goalpara' },
          ].map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20 p-3 flex items-center gap-2.5"
            >
              <span className="w-9 h-9 rounded-full bg-blush-cream dark:bg-royal-midnight/70 border border-transparent dark:border-luxury-gold/25 flex items-center justify-center text-champagne-gold-deep dark:text-luxury-gold shrink-0">
                <Icon className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-charcoal-espresso dark:text-editorial-ivory tabular-nums leading-tight truncate">
                  {title}
                </p>
                <p className="text-[11px] text-muted-taupe dark:text-champagne-gold tabular-nums leading-tight truncate">
                  {sub}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* 6. Inside TPS Studio Real Gallery Carousel */}
        <StudioGalleryCarousel />

        {/* 7. Unisex Split Cards: For Her | For Him */}
        <section aria-label="Unisex salon experiences" className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onGoToServices({ category: 'hair', gender: 'Women' })}
            className="relative rounded-[20px] overflow-hidden aspect-[4/5] border border-hairline-border dark:border-luxury-gold/25 bg-royal-midnight dark:bg-classic-navy shadow-[0_8px_24px_-6px_rgba(12,26,53,0.1)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] text-left group"
          >
            <SafeImage
              src={BRAND_MEDIA.images.FACIAL_2}
              fallbackSrc={BRAND_MEDIA.images.RECEPTION}
              alt="For Her hair, skin and bridal services"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-midnight/95 via-royal-midnight/45 to-transparent" aria-hidden="true" />
            <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-0.5">
              <span className="text-[11px] font-medium text-champagne-gold">
                Hair · Skin · Bridal
              </span>
              <h3 className="font-headline text-[21px] font-semibold text-editorial-ivory leading-tight">
                For Her
              </h3>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onGoToServices({ category: 'hair', gender: 'Men' })}
            className="relative rounded-[20px] overflow-hidden aspect-[4/5] border border-hairline-border dark:border-luxury-gold/25 bg-royal-midnight dark:bg-classic-navy shadow-[0_8px_24px_-6px_rgba(12,26,53,0.1)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] text-left group"
          >
            <SafeImage
              src={BRAND_MEDIA.images.INTERIOR_2}
              fallbackSrc={BRAND_MEDIA.images.INTERIOR_1}
              alt="For Him precision cuts and spa"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-midnight/95 via-royal-midnight/45 to-transparent" aria-hidden="true" />
            <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-0.5">
              <span className="text-[11px] font-medium text-champagne-gold">
                Cuts · Beard · Spa
              </span>
              <h3 className="font-headline text-[21px] font-semibold text-editorial-ivory leading-tight">
                For Him
              </h3>
            </div>
          </button>
        </section>

        {/* 7b. Meet the Studio Heritage Card */}
        <section
          aria-label="Meet the Studio heritage"
          className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 p-4 shadow-[0_8px_24px_-6px_rgba(12,26,53,0.06)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] flex flex-col gap-3"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-headline text-[20px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight">
              Meet the Studio
            </h2>
            <span className="text-[11px] font-semibold text-champagne-gold-deep dark:text-luxury-gold whitespace-nowrap">
              Est. 2021
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="w-full aspect-[4/3] rounded-[14px] overflow-hidden border border-hairline-border dark:border-luxury-gold/20 bg-blush-cream dark:bg-royal-midnight">
              <SafeImage
                src={BRAND_MEDIA.images.TEAM_OPENING}
                fallbackSrc={BRAND_MEDIA.images.RECEPTION}
                alt="TPS Hair and Beauty Studio grand opening with founder"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="w-full aspect-[4/3] rounded-[14px] overflow-hidden border border-hairline-border dark:border-luxury-gold/20 bg-blush-cream dark:bg-royal-midnight">
              <SafeImage
                src={BRAND_MEDIA.images.TEAM_GROUP}
                fallbackSrc={BRAND_MEDIA.images.INTERIOR_1}
                alt="TPS Hair and Beauty Studio team celebration"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <p className="text-[12px] text-muted-taupe dark:text-champagne-gold leading-relaxed">
            Founded in Bongaigaon as Transform Professional Salon, TPS partners with L&apos;Oréal Professionnel Paris to bring authentic unisex hair, skin, and bridal artistry to Assam.
          </p>
        </section>

        {/* 8. Verified Google Ratings Strip */}
        <section
          aria-label="Verified ratings across platforms"
          className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-[19px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Verified Ratings
            </h2>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold hover:underline whitespace-nowrap"
            >
              Read Reviews
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { rating: '4.8★', source: 'Google', count: '229 reviews' },
              { rating: '4.8★', source: 'Magicpin', count: 'Verified' },
              { rating: '4.7★', source: 'Justdial', count: '228 ratings' },
            ].map((item) => (
              <div
                key={item.source}
                className="rounded-[12px] bg-blush-cream dark:bg-navy-tint border border-hairline-border dark:border-luxury-gold/20 p-2.5 text-center"
              >
                <p className="text-[15px] font-bold text-royal-midnight dark:text-luxury-gold tabular-nums">
                  {item.rating}
                </p>
                <p className="text-[11px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
                  {item.source}
                </p>
                <p className="text-[10px] text-muted-taupe dark:text-champagne-gold/80 tabular-nums">
                  {item.count}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Verified Google Maps Studio Card */}
        <section
          aria-label="Verified Google Maps Studio Location"
          className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 p-4 shadow-[0_8px_24px_-6px_rgba(12,26,53,0.06)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] flex flex-col gap-3"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="text-[16px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-snug">
                {currentBranch.name}
              </h2>
              <p className="text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold">
                {VERIFIED_RATING_LABEL}
              </p>
            </div>
            <BadgeCheck
              className="w-5 h-5 text-champagne-gold-deep dark:text-luxury-gold shrink-0 mt-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </div>

          <div className="w-full aspect-[16/9] rounded-[14px] overflow-hidden border border-hairline-border dark:border-luxury-gold/25 bg-blush-cream dark:bg-royal-midnight">
            <SafeImage
              src={BRAND_MEDIA.images.SALON_OUTSIDE}
              fallbackSrc={BRAND_MEDIA.images.RECEPTION}
              alt="TPS Hair and Beauty Studio Exterior Bongaigaon"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="w-full h-[156px] rounded-[14px] overflow-hidden border border-hairline-border dark:border-luxury-gold/25 bg-blush-cream dark:bg-royal-midnight">
            <iframe
              title="TPS Hair and Beauty Studio Bongaigaon Map"
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-2">
              <MapPin
                className="w-4 h-4 text-champagne-gold-deep dark:text-luxury-gold mt-0.5 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <p className="text-[12px] text-muted-taupe dark:text-champagne-gold leading-relaxed">
                {currentBranch.address}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Clock
                className="w-4 h-4 text-status-open dark:text-dark-status-open shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <p className="text-[12px] font-medium text-charcoal-espresso dark:text-editorial-ivory">
                {currentBranch.hours}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Accessibility
                className="w-4 h-4 text-muted-taupe dark:text-champagne-gold shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <p className="text-[12px] text-muted-taupe dark:text-champagne-gold">
                {currentBranch.accessibility}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <a
              href={currentBranch.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-transform active:scale-95"
            >
              <Navigation className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>Directions</span>
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="min-h-[44px] px-3 py-2 rounded-full bg-luxury-gold dark:bg-royal-midnight text-royal-midnight dark:text-luxury-gold border border-transparent dark:border-luxury-gold/50 text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-transform active:scale-95"
            >
              <Phone className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>Call</span>
            </button>
          </div>
        </section>

        {/* 10. Expandable FAQ Accordion */}
        <section aria-label="Frequently Asked Questions" className="flex flex-col gap-2.5">
          <h2 className="font-headline text-[22px] font-semibold text-charcoal-espresso dark:text-editorial-ivory pb-0.5">
            Salon FAQs
          </h2>
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.question}
                className="rounded-[18px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left"
                >
                  <span className="text-[13px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-champagne-gold-deep dark:text-luxury-gold shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-3.5 text-[12px] text-muted-taupe dark:text-champagne-gold leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
