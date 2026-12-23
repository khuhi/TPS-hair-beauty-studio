import { useState } from 'react';
import { Copy, Check, Heart, ArrowRight, MessageCircle, Play } from 'lucide-react';
import {
  BOOKING_LINES,
  BranchId,
  CURATED_COMBOS,
  HIGHLIGHT_STORIES,
  INSTAGRAM_REELS,
  INSTAGRAM_URL,
  LOOKBOOK_ITEMS,
  PROMO_CODE,
  ReelItem,
  ServiceCategory,
  ThemeMode,
} from '../data/studioData';
import { StandardHeader } from './Header';
import { TpsCrestLogo } from './TpsCrestLogo';
import { SafeImage, VideoThumb } from './SafeImage';

interface OffersTabProps {
  theme: ThemeMode;
  branch: BranchId;
  bagIds: string[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onAddComboToBag: (serviceIds: string[], title: string) => void;
  onBookCombo: (serviceIds: string[]) => void;
  onBookLookService: (serviceId: string) => void;
  onOpenReel: (reel: ReelItem) => void;
  onOpenBranch: () => void;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
  onToast: (msg: string) => void;
}

const LOOKBOOK_FILTERS: { id: 'all' | ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Looks' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin', label: 'Skin' },
  { id: 'bridal', label: 'Bridal' },
];

export function OffersTab({
  theme,
  branch,
  bagIds,
  savedIds,
  onToggleSave,
  onAddComboToBag,
  onBookCombo,
  onBookLookService,
  onOpenReel,
  onOpenBranch,
  onOpenBag,
  onOpenContact,
  onOpenAccount,
  onToast,
}: OffersTabProps) {
  const [copied, setCopied] = useState(false);
  const [lookFilter, setLookFilter] = useState<'all' | ServiceCategory>('all');

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
    } catch {
      // Clipboard API may be blocked in sandbox
    }
    setCopied(true);
    onToast(`Code ${PROMO_CODE} Copied`);
    setTimeout(() => setCopied(false), 2200);
  };

  const whatsappOfferUrl = `https://wa.me/${BOOKING_LINES[0].waNumber}?text=${encodeURIComponent(
    `Hello TPS Studio! I would like to claim the Flat 20% OFF seasonal offer using code ${PROMO_CODE}.`
  )}`;

  const filteredLooks =
    lookFilter === 'all'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((l) => l.category === lookFilter);

  return (
    <div className="flex flex-col pb-36">
      <StandardHeader
        title="Offers & Looks"
        branch={branch}
        bagCount={bagIds.length}
        onOpenBranch={onOpenBranch}
        onOpenBag={onOpenBag}
        onOpenContact={onOpenContact}
        onOpenAccount={onOpenAccount}
      />

      <div className="px-5 pt-4 flex flex-col gap-6">
        {/* 1. Royal Midnight Digital VIP Pass */}
        <section
          aria-label="Digital VIP Pass"
          className="relative rounded-[22px] bg-royal-midnight border border-luxury-gold/60 p-5 text-editorial-ivory overflow-hidden shadow-[0_18px_40px_-14px_rgba(12,26,53,0.45)]"
        >
          <div
            className="absolute -right-8 -bottom-8 opacity-15 pointer-events-none"
            aria-hidden="true"
          >
            <TpsCrestLogo theme="dark" className="w-36 h-36" />
          </div>

          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-semibold tracking-[0.18em] text-champagne-gold">
                  ESTABLISHED 2021 · UNISEX SALON
                </span>
                <h2 className="font-display text-[32px] leading-none font-semibold text-editorial-ivory tabular-nums">
                  Flat 20% OFF
                </h2>
                <p className="text-[12px] text-champagne-gold/90 mt-1">
                  Valid on Hair Care, Facials &amp; Bridal Prep in Bongaigaon
                </p>
              </div>
              <TpsCrestLogo theme="dark" className="w-11 h-11" />
            </div>

            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-[14px] border border-dashed border-luxury-gold/70 bg-classic-navy/60">
              <div className="flex flex-col">
                <span className="text-[10px] text-champagne-gold/80 font-medium">
                  VIP Promo Code
                </span>
                <span className="text-[18px] font-bold tracking-[0.14em] text-luxury-gold tabular-nums">
                  {PROMO_CODE}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full bg-luxury-gold text-royal-midnight text-[12px] font-semibold active:scale-95 transition-transform"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={whatsappOfferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-5 rounded-full bg-luxury-gold text-royal-midnight text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              Claim on WhatsApp
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 2. Gold-Ring Instagram Highlight Circles */}
        <section aria-label="Instagram Highlights" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-headline text-[20px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Studio Highlights
            </h2>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold hover:underline"
            >
              @tps.bongaigaon →
            </a>
          </div>

          <div className="-mx-5 px-5 overflow-x-auto no-scrollbar">
            <div className="flex items-start gap-3.5 w-max pb-1">
              {HIGHLIGHT_STORIES.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => {
                    const found = INSTAGRAM_REELS.find((r) => r.id === story.reelId);
                    if (found) onOpenReel(found);
                  }}
                  className="flex flex-col items-center gap-1.5 w-[66px] shrink-0 group"
                >
                  <div className="w-16 h-16 rounded-full p-[2.5px] bg-gradient-to-tr from-luxury-gold via-champagne-gold to-luxury-gold transition-transform group-hover:scale-105">
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-editorial-ivory dark:border-royal-midnight">
                      <SafeImage
                        src={story.image}
                        fallbackSrc={story.fallbackImage}
                        alt={story.label}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-charcoal-espresso dark:text-editorial-ivory text-center leading-tight whitespace-nowrap">
                    {story.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Curated Ritual Combos */}
        <section aria-label="Curated Ritual Combos" className="flex flex-col gap-3">
          <h2 className="font-headline text-[20px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
            Curated Ritual Combos
          </h2>

          <div className="flex flex-col gap-3">
            {CURATED_COMBOS.map((combo) => {
              const allInBag = combo.serviceIds.every((id) => bagIds.includes(id));
              return (
                <article
                  key={combo.id}
                  className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 overflow-hidden shadow-[0_8px_24px_-6px_rgba(12,26,53,0.06)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-stretch gap-3 p-3.5">
                    <div className="w-24 aspect-[4/4] rounded-[14px] overflow-hidden shrink-0 bg-blush-cream dark:bg-royal-midnight">
                      <SafeImage
                        src={combo.image}
                        fallbackSrc={combo.fallbackImage}
                        alt={combo.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-2 min-w-0 flex-1">
                      <div>
                        <span className="inline-block text-[10px] font-bold tracking-wider uppercase text-champagne-gold-deep dark:text-luxury-gold">
                          {combo.badge} · {combo.durationLabel}
                        </span>
                        <h3 className="text-[14px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-snug mt-0.5">
                          {combo.title}
                        </h3>
                        <p className="text-[11.5px] text-muted-taupe dark:text-champagne-gold leading-snug mt-0.5">
                          {combo.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onAddComboToBag(combo.serviceIds, combo.title)}
                          className={`flex-1 min-h-[36px] px-2.5 rounded-full border text-[11.5px] font-semibold transition-colors whitespace-nowrap ${
                            allInBag
                              ? 'bg-luxury-gold/20 dark:bg-luxury-gold/25 border-luxury-gold text-royal-midnight dark:text-luxury-gold'
                              : 'bg-blush-cream dark:bg-royal-midnight/75 border-hairline-border dark:border-luxury-gold/30 text-royal-midnight dark:text-editorial-ivory'
                          }`}
                        >
                          {allInBag ? '✓ In Bag' : '+ Bag'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookCombo(combo.serviceIds)}
                          className="flex-1 min-h-[36px] px-2.5 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[11.5px] font-semibold whitespace-nowrap active:scale-95 transition-transform"
                        >
                          Book Combo
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Filterable @tps.bongaigaon Lookbook Masonry Grid */}
        <section aria-label="Studio Lookbook" className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-headline text-[20px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Lookbook
            </h2>
            <span className="text-[12px] text-muted-taupe dark:text-champagne-gold">
              @tps.bongaigaon
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {LOOKBOOK_FILTERS.map((f) => {
              const active = lookFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setLookFilter(f.id)}
                  className={`min-h-[36px] px-3.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-royal-midnight text-white dark:bg-luxury-gold dark:text-royal-midnight'
                      : 'bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20 text-charcoal-espresso dark:text-editorial-ivory'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="columns-2 gap-3 space-y-3">
            {filteredLooks.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="break-inside-avoid rounded-[18px] overflow-hidden bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20 shadow-[0_8px_20px_-6px_rgba(12,26,53,0.06)] dark:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.35)]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-royal-midnight ${item.tall ? 'aspect-[3/4]' : 'aspect-square'} ${item.reelId ? 'cursor-pointer' : ''}`}
                    onClick={() => {
                      if (!item.reelId) return;
                      const found = INSTAGRAM_REELS.find((r) => r.id === item.reelId);
                      if (found) onOpenReel(found);
                    }}
                  >
                    {item.videoUrl ? (
                      <VideoThumb
                        src={item.videoUrl}
                        alt={item.title}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <SafeImage
                        src={item.image || item.fallbackImage}
                        fallbackSrc={item.fallbackImage}
                        alt={item.title}
                        className="w-full h-full object-cover object-center"
                      />
                    )}

                    {item.videoUrl && (
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-royal-midnight/65 backdrop-blur-md border border-luxury-gold/45 flex items-center justify-center text-luxury-gold"
                      >
                        <Play className="w-3.5 h-3.5 fill-luxury-gold ml-0.5" />
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(item.id);
                      }}
                      aria-label={isSaved ? `Remove ${item.title} from saved looks` : `Save ${item.title}`}
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-royal-midnight/65 backdrop-blur-md border flex items-center justify-center transition-colors ${
                        isSaved
                          ? 'border-luxury-gold text-luxury-gold'
                          : 'border-editorial-ivory/30 text-editorial-ivory'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isSaved ? 'fill-luxury-gold' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <div className="p-3 flex flex-col gap-2">
                    <div>
                      <p className="text-[10.5px] font-medium text-champagne-gold-deep dark:text-champagne-gold">
                        {item.categoryLabel}
                      </p>
                      <h3 className="text-[12.5px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onBookLookService(item.serviceId)}
                      className="w-full min-h-[34px] px-2.5 rounded-full bg-blush-cream dark:bg-royal-midnight/80 border border-hairline-border dark:border-luxury-gold/30 text-royal-midnight dark:text-editorial-ivory text-[11px] font-semibold hover:border-luxury-gold transition-colors"
                    >
                      I Want This Look
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
