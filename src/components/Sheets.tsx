import { useState, useEffect } from 'react';
import {
  X,
  ShoppingBag,
  SlidersHorizontal,
  Calendar,
  Bookmark,
  Tag,
  CheckCircle2,
  Circle,
  Sun,
  Moon,
  MapPin,
  Phone,
  Clock,
  ChevronRight,
  Smartphone,
  BadgeCheck,
  Heart,
  Share2,
  ExternalLink,
  MessageCircle,
  Navigation,
  ArrowRight,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BOOKING_LINES,
  BRANCHES,
  BookingRecord,
  BranchId,
  DurationFilter,
  GenderFilter,
  HighlightTag,
  INSTAGRAM_REELS,
  INSTAGRAM_URL,
  LOOKBOOK_ITEMS,
  PROMO_CODE,
  ReelItem,
  ServiceItem,
  SortOption,
  ThemeMode,
  VERIFIED_HOURS,
  formatDuration,
} from '../data/studioData';
import { TpsCrestLogo } from './TpsCrestLogo';
import { SafeImage } from './SafeImage';
import {
  DEFAULT_FILTERS,
  ServiceFiltersState,
  filterAndSortServices,
} from './ServicesTab';

/* ---------- Shared Sheet Wrapper ---------- */
interface BottomSheetFrameProps {
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
  maxHeightClass?: string;
}

function BottomSheetFrame({
  onClose,
  ariaLabel,
  children,
  maxHeightClass = 'max-h-[88%]',
}: BottomSheetFrameProps) {
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <button
        type="button"
        aria-label={`Close ${ariaLabel}`}
        onClick={onClose}
        className="animate-backdrop-in absolute inset-0 bg-royal-midnight/65 backdrop-blur-sm cursor-default"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={`animate-sheet-up relative z-10 w-full ${maxHeightClass} bg-editorial-ivory dark:bg-royal-midnight rounded-t-[28px] border-t border-hairline-border dark:border-luxury-gold/30 shadow-[0_-16px_40px_rgba(12,26,53,0.36)] flex flex-col overflow-hidden`}
      >
        <div className="w-full flex justify-center pt-3 pb-2 shrink-0" aria-hidden="true">
          <span className="w-10 h-1 rounded-full bg-hairline-border dark:bg-luxury-gold/35" />
        </div>
        {children}
      </section>
    </div>
  );
}

/* ---------- 1. Account & Preferences Sheet ---------- */
interface AccountSheetProps {
  theme: ThemeMode;
  branch: BranchId;
  services: ServiceItem[];
  savedIds: string[];
  bookings: BookingRecord[];
  onClose: () => void;
  onChangeTheme: (mode: ThemeMode) => void;
  onChangeBranch: (b: BranchId) => void;
  onRemoveSaved: (id: string) => void;
  onBookServiceFromSaved: (serviceId: string) => void;
  onRebook: (serviceIds: string[]) => void;
  onGoToOffers: () => void;
  onToast: (msg: string) => void;
}

export function AccountSheet({
  theme,
  branch,
  services,
  savedIds,
  bookings,
  onClose,
  onChangeTheme,
  onChangeBranch,
  onRemoveSaved,
  onBookServiceFromSaved,
  onRebook,
  onGoToOffers,
  onToast,
}: AccountSheetProps) {
  const [section, setSection] = useState<'overview' | 'bookings' | 'saved'>('overview');
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [guestPhone, setGuestPhone] = useState('');

  const resolvedSaved = savedIds
    .map((id) => {
      const svc = services.find((s) => s.id === id);
      if (svc) return { id, title: svc.name, subtitle: `${svc.durationMin} min · ${svc.tag}`, serviceId: svc.id };
      const reel = INSTAGRAM_REELS.find((r) => r.id === id);
      if (reel) return { id, title: reel.title, subtitle: `${reel.categoryLabel} Reel`, serviceId: reel.serviceId };
      const look = LOOKBOOK_ITEMS.find((l) => l.id === id);
      if (look) return { id, title: look.title, subtitle: `${look.categoryLabel} Look`, serviceId: look.serviceId };
      return null;
    })
    .filter((x): x is { id: string; title: string; subtitle: string; serviceId: string } => Boolean(x));

  const latestBooking = bookings[0];

  return (
    <BottomSheetFrame onClose={onClose} ariaLabel="Account and Preferences">
      {/* Header */}
      <header className="px-5 pb-3.5 flex items-center justify-between gap-2 border-b border-hairline-border dark:border-luxury-gold/20 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <TpsCrestLogo theme={theme} className="w-10 h-10" />
          <div className="min-w-0">
            <h2 className="font-headline text-[17px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight truncate">
              Welcome, Guest
            </h2>
            <p className="text-[11.5px] text-muted-taupe dark:text-champagne-gold truncate">
              TPS Studio Member
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowSignInModal(true)}
            className="inline-flex items-center gap-1 min-h-[34px] px-3 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[11px] font-semibold"
          >
            <Smartphone className="w-3.5 h-3.5 text-luxury-gold dark:text-royal-midnight" aria-hidden="true" />
            <span>Sign in</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account sheet"
            className="w-8 h-8 rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 flex items-center justify-center text-charcoal-espresso dark:text-editorial-ivory"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="overflow-y-auto px-5 py-4 flex flex-col gap-4 safe-bottom">
        {showSignInModal && (
          <div className="rounded-[18px] bg-white dark:bg-classic-navy border border-luxury-gold/50 p-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
                Optional Phone Verification
              </p>
              <button
                type="button"
                onClick={() => setShowSignInModal(false)}
                className="text-muted-taupe dark:text-champagne-gold"
                aria-label="Dismiss phone sign-in"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-[11.5px] text-muted-taupe dark:text-champagne-gold leading-relaxed">
              No login is required to browse or book. Your saved looks and bookings are already stored safely on this device.
            </p>
            <div className="flex gap-2">
              <input
                type="tel"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+91 10-digit mobile"
                className="flex-1 min-w-0 min-h-[38px] px-3 rounded-[10px] bg-editorial-ivory dark:bg-royal-midnight border border-hairline-border dark:border-luxury-gold/25 text-[12px] text-charcoal-espresso dark:text-editorial-ivory tabular-nums"
              />
              <button
                type="button"
                onClick={() => {
                  setShowSignInModal(false);
                  onToast('Continuing as Guest — ready to book');
                }}
                className="px-3.5 rounded-[10px] bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[12px] font-semibold"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* 3 Quick Tiles */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setSection(section === 'bookings' ? 'overview' : 'bookings')}
            className={`flex flex-col items-start gap-1 p-3 rounded-[16px] border text-left transition-colors ${
              section === 'bookings'
                ? 'bg-blush-cream dark:bg-navy-tint border-royal-midnight dark:border-luxury-gold'
                : 'bg-white dark:bg-classic-navy border-hairline-border dark:border-luxury-gold/25'
            }`}
          >
            <Calendar className="w-[17px] h-[17px] text-royal-midnight dark:text-luxury-gold" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-[11px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight">
              My Bookings
            </span>
            <span className="text-[11px] font-semibold text-champagne-gold-deep dark:text-champagne-gold tabular-nums">
              ({bookings.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSection(section === 'saved' ? 'overview' : 'saved')}
            className={`flex flex-col items-start gap-1 p-3 rounded-[16px] border text-left transition-colors ${
              section === 'saved'
                ? 'bg-blush-cream dark:bg-navy-tint border-royal-midnight dark:border-luxury-gold'
                : 'bg-white dark:bg-classic-navy border-hairline-border dark:border-luxury-gold/25'
            }`}
          >
            <Bookmark className="w-[17px] h-[17px] text-royal-midnight dark:text-luxury-gold" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-[11px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight">
              Saved Looks
            </span>
            <span className="text-[11px] font-semibold text-champagne-gold-deep dark:text-champagne-gold tabular-nums">
              ({resolvedSaved.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToOffers();
            }}
            className="flex flex-col items-start gap-1 p-3 rounded-[16px] bg-royal-midnight border border-luxury-gold/45 text-left"
          >
            <Tag className="w-[17px] h-[17px] text-luxury-gold" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-[11px] font-semibold text-editorial-ivory leading-tight">
              VIP Pass
            </span>
            <span className="text-[11px] font-semibold text-champagne-gold tabular-nums">
              {PROMO_CODE}
            </span>
          </button>
        </div>

        {/* Live Saved Looks List */}
        {section === 'saved' && (
          <div className="flex flex-col gap-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
              Saved Looks ({resolvedSaved.length})
            </h3>
            {resolvedSaved.length === 0 ? (
              <p className="text-[12px] text-muted-taupe dark:text-champagne-gold p-3.5 rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20">
                Tap the heart icon on any reel, look, or service to save it here.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {resolvedSaved.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-charcoal-espresso dark:text-editorial-ivory truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-muted-taupe dark:text-champagne-gold">
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onBookServiceFromSaved(item.serviceId);
                          onClose();
                        }}
                        className="min-h-[32px] px-3 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[11px] font-semibold"
                      >
                        Book
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveSaved(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="w-8 h-8 rounded-full bg-blush-cream dark:bg-royal-midnight text-muted-taupe dark:text-champagne-gold flex items-center justify-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Live My Bookings List */}
        {(section === 'bookings' || (section === 'overview' && latestBooking)) && (
          <div className="flex flex-col gap-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
              {section === 'bookings' ? `My Bookings (${bookings.length})` : 'Latest Booking'}
            </h3>
            {bookings.length === 0 ? (
              <p className="text-[12px] text-muted-taupe dark:text-champagne-gold p-3.5 rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20">
                No bookings yet. Your submitted appointments appear here for quick one-tap rebooking.
              </p>
            ) : (
              (section === 'bookings' ? bookings : [latestBooking]).map((bk) => (
                <div
                  key={bk.id}
                  className="p-3.5 rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-status-open-bg dark:bg-dark-status-open-bg text-status-open dark:text-dark-status-open text-[10.5px] font-semibold">
                      {bk.channel === 'whatsapp' ? 'WhatsApp Sent' : 'Request Saved'}
                    </span>
                    <span className="text-[11px] text-muted-taupe dark:text-champagne-gold tabular-nums">
                      {bk.date} · {bk.timeSlot}
                    </span>
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
                      {bk.serviceNames.join(' + ')}
                    </p>
                    <p className="text-[11px] text-muted-taupe dark:text-champagne-gold tabular-nums">
                      {BRANCHES[bk.branch].shortName} · {formatDuration(bk.totalMinutes)} · Ref {bk.id}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onRebook(bk.serviceIds);
                      onClose();
                    }}
                    className="w-full min-h-[36px] rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[12px] font-semibold"
                  >
                    Rebook Services
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Studio Branch Switcher */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
            Studio Branch
          </span>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Select studio branch">
            {(['bongaigaon', 'goalpara'] as BranchId[]).map((bId) => {
              const active = branch === bId;
              const info = BRANCHES[bId];
              return (
                <button
                  key={bId}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    onChangeBranch(bId);
                    onToast(`Switched to ${info.shortName}`);
                  }}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-[14px] border text-left transition-colors ${
                    active
                      ? 'bg-white dark:bg-navy-tint border-royal-midnight dark:border-luxury-gold shadow-sm'
                      : 'bg-white dark:bg-classic-navy border-hairline-border dark:border-luxury-gold/20'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight">
                      {info.shortName}
                    </p>
                    <p className="text-[10.5px] text-champagne-gold-deep dark:text-champagne-gold leading-tight truncate">
                      {active ? 'Active' : info.handle}
                    </p>
                  </div>
                  {active ? (
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="w-4 h-4 text-hairline-border dark:text-navy-border shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Appearance Segmented Toggle: Light | Dark */}
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25">
          <span className="text-[13px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
            Appearance
          </span>
          <div
            className="inline-flex p-0.5 rounded-full bg-blush-cream dark:bg-royal-midnight border border-hairline-border dark:border-luxury-gold/25"
            role="group"
            aria-label="Appearance mode"
          >
            <button
              type="button"
              aria-pressed={theme === 'light'}
              onClick={() => onChangeTheme('light')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${
                theme === 'light'
                  ? 'bg-royal-midnight text-white'
                  : 'text-muted-taupe dark:text-champagne-gold/75'
              }`}
            >
              <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-luxury-gold' : ''}`} aria-hidden="true" />
              Light
            </button>
            <button
              type="button"
              aria-pressed={theme === 'dark'}
              onClick={() => onChangeTheme('dark')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-colors ${
                theme === 'dark'
                  ? 'bg-luxury-gold text-royal-midnight'
                  : 'text-muted-taupe dark:text-champagne-gold/75'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              Dark
            </button>
          </div>
        </div>

        {/* Quick Studio Contact Links */}
        <div className="rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 divide-y divide-hairline-border dark:divide-luxury-gold/15">
          <a
            href={BRANCHES[branch].directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-3 hover:bg-blush-cream/60 dark:hover:bg-royal-midnight/50 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <MapPin className="w-4 h-4 text-royal-midnight dark:text-luxury-gold shrink-0" aria-hidden="true" />
              <span className="text-[12px] text-charcoal-espresso dark:text-editorial-ivory truncate">
                Google Maps Directions
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-taupe dark:text-champagne-gold shrink-0" aria-hidden="true" />
          </a>

          {BOOKING_LINES.map((line) => (
            <a
              key={line.id}
              href={line.tel}
              className="flex items-center justify-between px-3.5 py-3 hover:bg-blush-cream/60 dark:hover:bg-royal-midnight/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-royal-midnight dark:text-luxury-gold shrink-0" aria-hidden="true" />
                <span className="text-[12px] text-charcoal-espresso dark:text-editorial-ivory">
                  {line.label}
                </span>
              </div>
              <span className="text-[12px] font-semibold text-royal-midnight dark:text-champagne-gold tabular-nums">
                {line.display}
              </span>
            </a>
          ))}

          <div className="flex items-center justify-between px-3.5 py-3">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-royal-midnight dark:text-luxury-gold shrink-0" aria-hidden="true" />
              <span className="text-[12px] text-charcoal-espresso dark:text-editorial-ivory">
                Hours
              </span>
            </div>
            <span className="text-[11.5px] font-semibold text-status-open dark:text-dark-status-open tabular-nums whitespace-nowrap">
              {VERIFIED_HOURS}
            </span>
          </div>
        </div>
      </div>
    </BottomSheetFrame>
  );
}

/* ---------- 2. Service Filters Sheet ---------- */
interface FilterSheetProps {
  services: ServiceItem[];
  initialFilters: ServiceFiltersState;
  onApply: (next: ServiceFiltersState) => void;
  onClose: () => void;
}

export function FilterSheet({
  services,
  initialFilters,
  onApply,
  onClose,
}: FilterSheetProps) {
  const [draft, setDraft] = useState<ServiceFiltersState>(initialFilters);

  useEffect(() => {
    setDraft(initialFilters);
  }, [initialFilters]);

  const matchCount = filterAndSortServices(services, {
    query: '',
    filters: draft,
    ignoreCategory: true,
  }).length;

  const toggleHighlight = (tag: HighlightTag) => {
    setDraft((prev) => ({
      ...prev,
      highlights: prev.highlights.includes(tag)
        ? prev.highlights.filter((t) => t !== tag)
        : [...prev.highlights, tag],
    }));
  };

  return (
    <BottomSheetFrame onClose={onClose} ariaLabel="Filter Services">
      <header className="px-5 pb-3.5 flex items-center justify-between gap-2 border-b border-hairline-border dark:border-luxury-gold/20 shrink-0">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-royal-midnight dark:text-luxury-gold" aria-hidden="true" />
          <h2 className="font-headline text-[18px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
            Filter Services
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDraft(DEFAULT_FILTERS)}
            className="px-2.5 py-1.5 rounded-full text-[12px] font-semibold text-champagne-gold-deep dark:text-champagne-gold hover:bg-blush-cream dark:hover:bg-classic-navy"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service filters"
            className="w-8 h-8 rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 flex items-center justify-center text-charcoal-espresso dark:text-editorial-ivory"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="overflow-y-auto px-5 py-4 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
            For
          </span>
          <div className="flex flex-wrap gap-2">
            {(['All', 'Women', 'Men'] as GenderFilter[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setDraft({ ...draft, gender: g })}
                className={`min-h-[38px] px-4 rounded-full text-[12.5px] font-semibold border transition-colors ${
                  draft.gender === g
                    ? 'bg-royal-midnight text-white border-royal-midnight dark:bg-luxury-gold dark:text-royal-midnight dark:border-luxury-gold'
                    : 'bg-white dark:bg-classic-navy text-charcoal-espresso dark:text-editorial-ivory border-hairline-border dark:border-luxury-gold/25'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
            Highlights
          </span>
          <div className="flex flex-wrap gap-2">
            {(['20% OFF', 'Popular', 'Signature', 'New'] as HighlightTag[]).map((tag) => {
              const active = draft.highlights.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleHighlight(tag)}
                  className={`min-h-[38px] px-4 rounded-full text-[12.5px] font-semibold border transition-colors ${
                    active
                      ? 'bg-royal-midnight text-white border-royal-midnight dark:bg-luxury-gold dark:text-royal-midnight dark:border-luxury-gold'
                      : 'bg-white dark:bg-classic-navy text-charcoal-espresso dark:text-editorial-ivory border-hairline-border dark:border-luxury-gold/25'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
            Duration
          </span>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'under60', label: 'Under 60 min' },
                { id: '1to2', label: '1–2 hrs' },
                { id: 'over2', label: '2+ hrs' },
              ] as { id: DurationFilter; label: string }[]
            ).map((d) => {
              const active = draft.duration === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      duration: active ? 'all' : d.id,
                    })
                  }
                  className={`min-h-[38px] px-4 rounded-full text-[12.5px] font-semibold border transition-colors ${
                    active
                      ? 'bg-royal-midnight text-white border-royal-midnight dark:bg-luxury-gold dark:text-royal-midnight dark:border-luxury-gold'
                      : 'bg-white dark:bg-classic-navy text-charcoal-espresso dark:text-editorial-ivory border-hairline-border dark:border-luxury-gold/25'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
            Sort By
          </span>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'recommended', label: 'Recommended' },
                { id: 'shortest', label: 'Shortest First' },
                { id: 'popular', label: 'Most Popular' },
              ] as { id: SortOption; label: string }[]
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setDraft({ ...draft, sort: s.id })}
                className={`min-h-[38px] px-4 rounded-full text-[12.5px] font-semibold border transition-colors ${
                  draft.sort === s.id
                    ? 'bg-luxury-gold text-royal-midnight border-luxury-gold'
                    : 'bg-white dark:bg-classic-navy text-charcoal-espresso dark:text-editorial-ivory border-hairline-border dark:border-luxury-gold/25'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pt-3 safe-bottom border-t border-hairline-border dark:border-luxury-gold/20 bg-white dark:bg-classic-navy shrink-0">
        <button
          type="button"
          onClick={() => {
            onApply(draft);
            onClose();
          }}
          className="w-full min-h-[48px] rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[13.5px] font-semibold tabular-nums transition-transform active:scale-[0.98]"
        >
          Show {matchCount} {matchCount === 1 ? 'Service' : 'Services'}
        </button>
      </div>
    </BottomSheetFrame>
  );
}

/* ---------- 3. Booking Bag (Cart) Sheet ---------- */
interface BagSheetProps {
  services: ServiceItem[];
  bagIds: string[];
  onRemove: (serviceId: string) => void;
  onAddAnother: () => void;
  onProceedToBook: () => void;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function BagSheet({
  services,
  bagIds,
  onRemove,
  onAddAnother,
  onProceedToBook,
  onClose,
  onToast,
}: BagSheetProps) {
  const [promoInput, setPromoInput] = useState(PROMO_CODE);
  const items = bagIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));
  const totalMinutes = items.reduce((sum, s) => sum + s.durationMin, 0);

  return (
    <BottomSheetFrame onClose={onClose} ariaLabel="Your Booking Bag">
      <header className="px-5 pb-3.5 flex items-center justify-between gap-2 border-b border-hairline-border dark:border-luxury-gold/20 shrink-0">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-[18px] h-[18px] text-royal-midnight dark:text-luxury-gold" aria-hidden="true" />
          <h2 className="font-headline text-[18px] font-semibold text-charcoal-espresso dark:text-editorial-ivory tabular-nums">
            Your Booking Bag ({items.length})
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking bag"
          className="w-8 h-8 rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 flex items-center justify-center text-charcoal-espresso dark:text-editorial-ivory"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      <div className="overflow-y-auto px-5 py-4 flex flex-col gap-3">
        {items.length === 0 ? (
          <div className="p-6 rounded-[18px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 text-center flex flex-col gap-2">
            <p className="font-headline text-[17px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Your bag is empty
            </p>
            <p className="text-[12px] text-muted-taupe dark:text-champagne-gold">
              Browse Hair Care, Skin &amp; Facials, or Bridal treatments to build your visit.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-3 rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/20"
            >
              <div className="flex items-center gap-3 min-w-0">
                <SafeImage
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.name}
                  className="w-12 h-12 rounded-[12px] object-cover shrink-0 border border-hairline-border dark:border-luxury-gold/20"
                />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-charcoal-espresso dark:text-editorial-ivory truncate">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-muted-taupe dark:text-champagne-gold tabular-nums">
                    {item.shortSubtitle} · {item.durationMin} min
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.name}`}
                onClick={() => onRemove(item.id)}
                className="w-8 h-8 rounded-full text-muted-taupe dark:text-champagne-gold hover:bg-blush-cream dark:hover:bg-royal-midnight flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))
        )}

        <div className="p-3.5 rounded-[16px] bg-blush-cream dark:bg-navy-tint border border-hairline-border dark:border-luxury-gold/25 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] text-charcoal-espresso dark:text-editorial-ivory">
              Estimated Duration
            </span>
            <span className="text-[13px] font-bold text-royal-midnight dark:text-luxury-gold tabular-nums">
              {formatDuration(totalMinutes)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
              aria-label="Promo code"
              className="flex-1 min-w-0 min-h-[36px] px-3 rounded-full bg-white dark:bg-royal-midnight border border-hairline-border dark:border-luxury-gold/30 text-[12px] font-semibold tracking-wider text-charcoal-espresso dark:text-luxury-gold uppercase"
            />
            <button
              type="button"
              onClick={() => {
                if (promoInput.trim() === PROMO_CODE) {
                  onToast('TPS20 — Flat 20% OFF Applied');
                } else {
                  setPromoInput(PROMO_CODE);
                  onToast('Applied active promo TPS20');
                }
              }}
              className="min-h-[36px] px-3.5 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[11.5px] font-semibold whitespace-nowrap"
            >
              Apply
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-status-open-bg dark:bg-dark-status-open-bg text-status-open dark:text-dark-status-open text-[11px] font-semibold">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
              {PROMO_CODE} — Flat 20% OFF Applied
            </span>
            <span className="text-[11px] text-muted-taupe dark:text-champagne-gold">
              Pay at studio
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onAddAnother();
          }}
          className="w-full min-h-[42px] rounded-full border border-royal-midnight dark:border-luxury-gold/50 bg-white dark:bg-classic-navy text-royal-midnight dark:text-luxury-gold text-[12.5px] font-semibold"
        >
          + Add Another Service
        </button>
      </div>

      <div className="px-5 pt-3 safe-bottom border-t border-hairline-border dark:border-luxury-gold/20 bg-white dark:bg-classic-navy shrink-0">
        <button
          type="button"
          onClick={() => {
            onClose();
            onProceedToBook();
          }}
          className="w-full min-h-[48px] rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
        >
          <span>Proceed to Book</span>
          <ArrowRight className="w-4 h-4 text-luxury-gold dark:text-royal-midnight" aria-hidden="true" />
        </button>
      </div>
    </BottomSheetFrame>
  );
}

/* ---------- 4. Reel / Look Preview Sheet ---------- */
interface ReelPreviewSheetProps {
  reel: ReelItem;
  isSaved: boolean;
  onToggleSave: () => void;
  onBookLook: (serviceId: string) => void;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function ReelPreviewSheet({
  reel,
  isSaved,
  onToggleSave,
  onBookLook,
  onClose,
  onToast,
}: ReelPreviewSheetProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
    setIsMuted(true);
  }, [reel.id]);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${reel.title} — TPS Hair & Beauty Studio`,
          text: reel.caption,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // ignore cancel/sandbox
    }
    onToast('Link copied to share');
  };

  return (
    <BottomSheetFrame onClose={onClose} ariaLabel={reel.title} maxHeightClass="max-h-[92%]">
      <div className="px-5 pb-3 flex items-center justify-between gap-2 shrink-0">
        <div>
          <p className="text-[11px] font-semibold text-champagne-gold-deep dark:text-champagne-gold">
            @tps.bongaigaon · {reel.categoryLabel}
          </p>
          <h2 className="font-headline text-[19px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
            {reel.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reel preview"
          className="w-8 h-8 rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 flex items-center justify-center text-charcoal-espresso dark:text-editorial-ivory"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-y-auto px-5 pb-5 safe-bottom flex flex-col gap-3">
        <div className="relative w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-royal-midnight border border-luxury-gold/35">
          {reel.videoUrl && !videoError ? (
            <video
              src={reel.videoUrl}
              controls
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <SafeImage
              src={reel.fallbackImage}
              alt={reel.title}
              className="w-full h-full object-cover object-center"
            />
          )}

          {reel.videoUrl && !videoError && (
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? 'Unmute reel video' : 'Mute reel video'}
              aria-pressed={!isMuted}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-royal-midnight/75 backdrop-blur-md border border-luxury-gold/45 text-editorial-ivory flex items-center justify-center active:scale-95 transition-transform"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
              )}
            </button>
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 pb-12 bg-gradient-to-t from-royal-midnight/95 via-royal-midnight/45 to-transparent">
            <p className="text-[12.5px] text-editorial-ivory leading-relaxed">
              {reel.caption}
            </p>
            <p className="text-[11px] text-champagne-gold mt-1 tabular-nums">
              {reel.likesLabel} saves on Instagram
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onToggleSave}
            className={`min-h-[42px] rounded-full border text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 ${
              isSaved
                ? 'bg-luxury-gold/20 border-luxury-gold text-royal-midnight dark:text-luxury-gold'
                : 'bg-white dark:bg-classic-navy border-hairline-border dark:border-luxury-gold/25 text-charcoal-espresso dark:text-editorial-ivory'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
            {isSaved ? 'Saved Look' : 'Save Look'}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[42px] rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 text-charcoal-espresso dark:text-editorial-ivory text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            Share
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onBookLook(reel.serviceId);
            onClose();
          }}
          className="w-full min-h-[48px] rounded-full bg-luxury-gold text-royal-midnight text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          Book This Look →
        </button>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[40px] inline-flex items-center justify-center gap-1 text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold hover:underline"
        >
          Watch More on @tps.bongaigaon
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </BottomSheetFrame>
  );
}

/* ---------- 5. Branch & Quick Contact Sheet ---------- */
interface BranchContactSheetProps {
  branch: BranchId;
  onChangeBranch: (b: BranchId) => void;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function BranchContactSheet({
  branch,
  onChangeBranch,
  onClose,
  onToast,
}: BranchContactSheetProps) {
  return (
    <BottomSheetFrame onClose={onClose} ariaLabel="Studio Branches and Contact">
      <header className="px-5 pb-3.5 flex items-center justify-between gap-2 border-b border-hairline-border dark:border-luxury-gold/20 shrink-0">
        <h2 className="font-headline text-[19px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
          Branches &amp; Contact
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close branch and contact sheet"
          className="w-8 h-8 rounded-full bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 flex items-center justify-center text-charcoal-espresso dark:text-editorial-ivory"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      <div className="overflow-y-auto px-5 py-4 safe-bottom flex flex-col gap-4">
        <div className="flex flex-col gap-2.5">
          {(['bongaigaon', 'goalpara'] as BranchId[]).map((bId) => {
            const info = BRANCHES[bId];
            const active = branch === bId;
            return (
              <div
                key={bId}
                className={`p-3.5 rounded-[18px] border flex flex-col gap-2 ${
                  active
                    ? 'bg-white dark:bg-navy-tint border-royal-midnight dark:border-luxury-gold'
                    : 'bg-white dark:bg-classic-navy border-hairline-border dark:border-luxury-gold/20'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[14px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
                      {info.shortName}
                      {active ? ' · Selected' : ''}
                    </p>
                    <p className="text-[11.5px] text-muted-taupe dark:text-champagne-gold mt-0.5 leading-relaxed">
                      {info.address}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onChangeBranch(bId);
                      onToast(`Active branch: ${info.shortName}`);
                    }}
                    className={`min-h-[30px] px-3 rounded-full text-[11px] font-semibold shrink-0 ${
                      active
                        ? 'bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight'
                        : 'bg-blush-cream dark:bg-royal-midnight text-royal-midnight dark:text-champagne-gold'
                    }`}
                  >
                    {active ? 'Active' : 'Select'}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px]">
                  <a
                    href={info.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-royal-midnight dark:text-luxury-gold hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    Directions
                  </a>
                  <span className="text-muted-taupe dark:text-champagne-gold" aria-hidden="true">·</span>
                  <a
                    href={info.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-champagne-gold-deep dark:text-champagne-gold hover:underline"
                  >
                    {info.handle}
                  </a>
                  <span className="text-muted-taupe dark:text-champagne-gold" aria-hidden="true">·</span>
                  <span className="text-status-open dark:text-dark-status-open font-medium">
                    {info.hours}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-taupe dark:text-champagne-gold">
            Direct Lines &amp; WhatsApp
          </span>
          {BOOKING_LINES.map((line) => (
            <div
              key={line.id}
              className="p-3.5 rounded-[16px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 flex items-center justify-between gap-2"
            >
              <div>
                <p className="text-[13px] font-semibold text-charcoal-espresso dark:text-editorial-ivory tabular-nums">
                  {line.display}
                </p>
                <p className="text-[11px] text-muted-taupe dark:text-champagne-gold">
                  {line.label}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={line.tel}
                  aria-label={`Call ${line.label}`}
                  className="w-9 h-9 rounded-full bg-blush-cream dark:bg-royal-midnight text-royal-midnight dark:text-editorial-ivory flex items-center justify-center border border-hairline-border dark:border-luxury-gold/25"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`https://wa.me/${line.waNumber}?text=${encodeURIComponent(
                    `Hello TPS Studio! I have a quick inquiry.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${line.label}`}
                  className="min-h-[36px] px-3 rounded-full bg-luxury-gold text-royal-midnight text-[11.5px] font-semibold inline-flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BottomSheetFrame>
  );
}

/* ---------- 6. Booking Receipt Modal ---------- */
interface ReceiptModalProps {
  record: BookingRecord;
  theme: ThemeMode;
  onClose: () => void;
}

export function ReceiptModal({ record, theme, onClose }: ReceiptModalProps) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-5">
      <button
        type="button"
        aria-label="Close booking confirmation"
        onClick={onClose}
        className="animate-backdrop-in absolute inset-0 bg-royal-midnight/70 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Booking Request Receipt"
        className="relative z-10 w-full rounded-[24px] bg-white dark:bg-classic-navy border border-luxury-gold/50 p-5 shadow-2xl flex flex-col items-center text-center gap-3"
      >
        <TpsCrestLogo theme={theme} className="w-14 h-14" />
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-status-open-bg dark:bg-dark-status-open-bg text-status-open dark:text-dark-status-open text-[11px] font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Booking Request Saved
        </span>
        <h3 className="font-headline text-[21px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
          Thank you, {record.fullName}
        </h3>
        <div className="w-full rounded-[14px] bg-blush-cream dark:bg-royal-midnight/80 border border-hairline-border dark:border-luxury-gold/25 p-3.5 text-left text-[12px] flex flex-col gap-1.5">
          <div className="flex justify-between gap-2">
            <span className="text-muted-taupe dark:text-champagne-gold">Reference</span>
            <span className="font-semibold text-charcoal-espresso dark:text-editorial-ivory tabular-nums">
              {record.id}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted-taupe dark:text-champagne-gold">Branch</span>
            <span className="font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              {BRANCHES[record.branch].shortName}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted-taupe dark:text-champagne-gold">Date &amp; Time</span>
            <span className="font-semibold text-charcoal-espresso dark:text-editorial-ivory tabular-nums">
              {record.date} · {record.timeSlot}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted-taupe dark:text-champagne-gold">Services</span>
            <span className="font-semibold text-charcoal-espresso dark:text-editorial-ivory text-right">
              {record.serviceNames.join(', ')}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted-taupe dark:text-champagne-gold">Promo Code</span>
            <span className="font-semibold text-status-open dark:text-dark-status-open">
              {record.promoCode} (20% OFF)
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight text-[13px] font-semibold"
        >
          Done
        </button>
      </div>
    </div>
  );
}
