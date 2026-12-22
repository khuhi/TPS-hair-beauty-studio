import { Search, SlidersHorizontal, Heart, X } from 'lucide-react';
import {
  BranchId,
  DurationFilter,
  GenderFilter,
  HighlightTag,
  ServiceCategory,
  ServiceItem,
  SortOption,
} from '../data/studioData';
import { StandardHeader } from './Header';

export interface ServiceFiltersState {
  gender: GenderFilter;
  highlights: HighlightTag[];
  duration: DurationFilter;
  sort: SortOption;
}

export const DEFAULT_FILTERS: ServiceFiltersState = {
  gender: 'All',
  highlights: [],
  duration: 'all',
  sort: 'recommended',
};

export function countActiveFilters(f: ServiceFiltersState): number {
  let count = 0;
  if (f.gender !== 'All') count += 1;
  count += f.highlights.length;
  if (f.duration !== 'all') count += 1;
  if (f.sort !== 'recommended') count += 1;
  return count;
}

export const KERATIN_SERVICE_IDS = [
  'keratin-treatment',
  'smoothening',
  'kera-smoothening',
  'nano-plastia',
  'hair-botox',
  'hair-spa-ritual',
];

export function filterAndSortServices(
  list: ServiceItem[],
  opts: {
    category?: ServiceCategory;
    query: string;
    filters: ServiceFiltersState;
    ignoreCategory?: boolean;
    keratinFocus?: boolean;
  }
): ServiceItem[] {
  const q = opts.query.trim().toLowerCase();
  const filtered = list.filter((s) => {
    if (opts.keratinFocus && !KERATIN_SERVICE_IDS.includes(s.id)) {
      return false;
    }
    if (
      !opts.ignoreCategory &&
      !opts.keratinFocus &&
      opts.category &&
      !q &&
      s.category !== opts.category
    ) {
      return false;
    }
    if (q) {
      const hay = `${s.name} ${s.benefit} ${s.shortSubtitle} ${s.tag} ${s.gender}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (opts.filters.gender === 'Women' && s.gender === 'Men') return false;
    if (opts.filters.gender === 'Men' && s.gender === 'Women') return false;
    if (
      opts.filters.highlights.length > 0 &&
      !opts.filters.highlights.includes(s.tag)
    ) {
      return false;
    }
    if (opts.filters.duration === 'under60' && s.durationMin > 60) return false;
    if (
      opts.filters.duration === '1to2' &&
      (s.durationMin < 60 || s.durationMin > 120)
    ) {
      return false;
    }
    if (opts.filters.duration === 'over2' && s.durationMin <= 120) return false;
    return true;
  });

  if (opts.filters.sort === 'shortest') {
    return [...filtered].sort((a, b) => a.durationMin - b.durationMin);
  }
  if (opts.filters.sort === 'popular') {
    return [...filtered].sort((a, b) => b.popularity - a.popularity);
  }
  return filtered;
}

const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'hair', label: 'Hair Care' },
  { id: 'skin', label: 'Skin & Facials' },
  { id: 'bridal', label: 'Nails & Bridal' },
];

interface ServicesTabProps {
  branch: BranchId;
  services: ServiceItem[];
  category: ServiceCategory;
  showAllCategories: boolean;
  keratinFocus: boolean;
  searchQuery: string;
  filters: ServiceFiltersState;
  bagIds: string[];
  savedIds: string[];
  onCategoryChange: (cat: ServiceCategory) => void;
  onClearShowAll: () => void;
  onClearKeratinFocus: () => void;
  onSearchChange: (q: string) => void;
  onOpenFilters: () => void;
  onUpdateFilters: (next: ServiceFiltersState) => void;
  onToggleBag: (serviceId: string) => void;
  onToggleSave: (serviceId: string) => void;
  onBookNowService: (serviceId: string) => void;
  onOpenBranch: () => void;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
}

export function ServicesTab({
  branch,
  services,
  category,
  showAllCategories,
  keratinFocus,
  searchQuery,
  filters,
  bagIds,
  savedIds,
  onCategoryChange,
  onClearShowAll,
  onClearKeratinFocus,
  onSearchChange,
  onOpenFilters,
  onUpdateFilters,
  onToggleBag,
  onToggleSave,
  onBookNowService,
  onOpenBranch,
  onOpenBag,
  onOpenContact,
  onOpenAccount,
}: ServicesTabProps) {
  const activeCount = countActiveFilters(filters);
  const visible = filterAndSortServices(services, {
    category,
    query: searchQuery,
    filters,
    ignoreCategory: showAllCategories,
    keratinFocus,
  });

  const durationLabel =
    filters.duration === 'under60'
      ? 'Under 60 min'
      : filters.duration === '1to2'
        ? '1–2 hrs'
        : filters.duration === 'over2'
          ? '2+ hrs'
          : '';

  return (
    <div className="flex flex-col pb-44">
      <StandardHeader
        title="Services"
        branch={branch}
        bagCount={bagIds.length}
        onOpenBranch={onOpenBranch}
        onOpenBag={onOpenBag}
        onOpenContact={onOpenContact}
        onOpenAccount={onOpenAccount}
      >
        {/* Search Pill + Separate Circular Filter Button */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-muted-taupe dark:text-champagne-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Keratin, Hydra Facial..."
              aria-label="Search salon services"
              className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 text-charcoal-espresso dark:text-editorial-ivory placeholder:text-muted-taupe dark:placeholder:text-champagne-gold/70 text-[13px] focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="w-7 h-7 rounded-full absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-muted-taupe dark:text-champagne-gold hover:bg-blush-cream dark:hover:bg-royal-midnight"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenFilters}
            aria-label={`Open service filters${activeCount > 0 ? `, ${activeCount} active` : ''}`}
            className="relative inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/30 text-royal-midnight dark:text-editorial-ivory shadow-[0_4px_14px_-4px_rgba(12,26,53,0.08)] dark:shadow-none transition-transform active:scale-95 hover:border-luxury-gold"
          >
            <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
            {activeCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 inline-flex items-center justify-center rounded-full bg-luxury-gold text-royal-midnight text-[10px] font-bold leading-none tabular-nums">
                {activeCount}
              </span>
            )}
          </button>
        </div>

        {/* iOS Segmented 3-Category Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="grid grid-cols-3 gap-1 p-1 rounded-full bg-blush-cream dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25"
        >
          {CATEGORY_TABS.map((t) => {
            const active =
              category === t.id &&
              !searchQuery.trim() &&
              !showAllCategories &&
              !keratinFocus;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  onCategoryChange(t.id);
                  if (showAllCategories) onClearShowAll();
                  if (keratinFocus) onClearKeratinFocus();
                  if (searchQuery) onSearchChange('');
                }}
                className={`min-h-[38px] px-1.5 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-royal-midnight text-white dark:bg-luxury-gold dark:text-royal-midnight'
                    : 'text-muted-taupe dark:text-champagne-gold hover:text-charcoal-espresso dark:hover:text-editorial-ivory'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Active Filter Micro-Chips */}
        {(activeCount > 0 || showAllCategories || keratinFocus) && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {showAllCategories && (
              <button
                type="button"
                onClick={onClearShowAll}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush-cream dark:bg-navy-tint border border-luxury-gold/45 text-champagne-gold-deep dark:text-champagne-gold text-[11px] font-semibold whitespace-nowrap"
              >
                All Services
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {keratinFocus && (
              <button
                type="button"
                onClick={onClearKeratinFocus}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush-cream dark:bg-navy-tint border border-luxury-gold/45 text-champagne-gold-deep dark:text-champagne-gold text-[11px] font-semibold whitespace-nowrap"
              >
                Keratin &amp; Spa
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {filters.gender !== 'All' && (
              <button
                type="button"
                onClick={() => onUpdateFilters({ ...filters, gender: 'All' })}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush-cream dark:bg-navy-tint border border-luxury-gold/45 text-champagne-gold-deep dark:text-champagne-gold text-[11px] font-semibold whitespace-nowrap"
              >
                {filters.gender}
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {filters.highlights.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() =>
                  onUpdateFilters({
                    ...filters,
                    highlights: filters.highlights.filter((item) => item !== h),
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush-cream dark:bg-navy-tint border border-luxury-gold/45 text-champagne-gold-deep dark:text-champagne-gold text-[11px] font-semibold whitespace-nowrap"
              >
                {h}
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            ))}
            {filters.duration !== 'all' && (
              <button
                type="button"
                onClick={() => onUpdateFilters({ ...filters, duration: 'all' })}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush-cream dark:bg-navy-tint border border-luxury-gold/45 text-champagne-gold-deep dark:text-champagne-gold text-[11px] font-semibold whitespace-nowrap"
              >
                {durationLabel}
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {filters.sort !== 'recommended' && (
              <button
                type="button"
                onClick={() => onUpdateFilters({ ...filters, sort: 'recommended' })}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush-cream dark:bg-navy-tint border border-luxury-gold/45 text-champagne-gold-deep dark:text-champagne-gold text-[11px] font-semibold whitespace-nowrap"
              >
                {filters.sort === 'shortest' ? 'Shortest First' : 'Most Popular'}
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </StandardHeader>

      <div className="px-5 pt-4 flex flex-col gap-3">
        {visible.length === 0 ? (
          <div className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 p-6 text-center flex flex-col items-center gap-3">
            <p className="font-headline text-[18px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              No matching services
            </p>
            <p className="text-[12px] text-muted-taupe dark:text-champagne-gold">
              Try clearing your search or adjusting active filters to browse all 14 treatments.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onClearShowAll();
                onClearKeratinFocus();
                onUpdateFilters(DEFAULT_FILTERS);
              }}
              className="min-h-[40px] px-5 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[12px] font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          visible.map((service) => {
            const inBag = bagIds.includes(service.id);
            const isSaved = savedIds.includes(service.id);
            return (
              <article
                key={service.id}
                className={`rounded-[20px] bg-white dark:bg-classic-navy border p-4 shadow-[0_8px_24px_-6px_rgba(12,26,53,0.06)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] flex flex-col gap-2.5 transition-colors ${
                  inBag
                    ? 'border-luxury-gold/70 dark:border-luxury-gold/65'
                    : 'border-hairline-border dark:border-luxury-gold/20'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <h2 className="text-[15px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-snug">
                      {service.name}
                    </h2>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blush-cream dark:bg-royal-midnight/75 border border-transparent dark:border-luxury-gold/25 text-champagne-gold-deep dark:text-champagne-gold text-[11px] font-semibold tabular-nums whitespace-nowrap">
                      {service.tag}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSave(service.id)}
                    aria-label={isSaved ? `Remove ${service.name} from saved` : `Save ${service.name}`}
                    aria-pressed={isSaved}
                    className={`w-8 h-8 -mt-1 -mr-1 shrink-0 rounded-full inline-flex items-center justify-center transition-colors ${
                      isSaved
                        ? 'text-champagne-gold-deep dark:text-luxury-gold'
                        : 'text-muted-taupe dark:text-champagne-gold/70 hover:text-luxury-gold'
                    }`}
                  >
                    <Heart
                      className={`w-[18px] h-[18px] ${isSaved ? 'fill-current' : ''}`}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p className="text-[12px] text-muted-taupe dark:text-champagne-gold tabular-nums">
                  {service.durationMin} min · {service.gender} · {service.benefit}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <button
                    type="button"
                    aria-pressed={inBag}
                    onClick={() => onToggleBag(service.id)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-full border text-[12px] font-semibold transition-colors active:scale-95 ${
                      inBag
                        ? 'bg-luxury-gold/20 dark:bg-luxury-gold text-royal-midnight border-luxury-gold'
                        : 'bg-blush-cream dark:bg-royal-midnight/75 text-royal-midnight dark:text-editorial-ivory border-hairline-border dark:border-luxury-gold/35 hover:border-luxury-gold'
                    }`}
                  >
                    {inBag ? '✓ In Bag' : '+ Bag'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookNowService(service.id)}
                    className="min-h-[40px] px-3 py-1.5 rounded-full bg-royal-midnight dark:bg-classic-navy border border-transparent dark:border-luxury-gold/50 text-white dark:text-luxury-gold text-[12px] font-semibold transition-transform active:scale-95"
                  >
                    Book Now
                  </button>
                </div>
              </article>
            );
          })
        )}

        {/* Quick cross-category reference note */}
        <aside className="rounded-[18px] bg-blush-cream dark:bg-classic-navy/65 border border-hairline-border dark:border-luxury-gold/20 px-4 py-3 flex flex-col gap-1 mt-1">
          <p className="text-[12px] text-muted-taupe dark:text-champagne-gold">
            <span className="font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Skin &amp; Facials:
            </span>{' '}
            Advance Facial, Hydra Facial
          </p>
          <p className="text-[12px] text-muted-taupe dark:text-champagne-gold">
            <span className="font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Nails &amp; Bridal:
            </span>{' '}
            Nail Extensions, Bridal/Party Makeup, Artistic Tattoos, Hair Removal
          </p>
        </aside>
      </div>
    </div>
  );
}
