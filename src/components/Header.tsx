import { ChevronDown, ShoppingBag, Phone, User } from 'lucide-react';
import { BRANCHES, BranchId, ThemeMode } from '../data/studioData';
import { TpsCrestLogo } from './TpsCrestLogo';

interface UnifiedActionPillProps {
  bagCount: number;
  overHero?: boolean;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
}

export function UnifiedActionPill({
  bagCount,
  overHero = false,
  onOpenBag,
  onOpenContact,
  onOpenAccount,
}: UnifiedActionPillProps) {
  const pillClasses = overHero
    ? 'bg-royal-midnight/40 dark:bg-royal-midnight/45 border-editorial-ivory/30 dark:border-luxury-gold/40 divide-editorial-ivory/20 dark:divide-luxury-gold/25 text-editorial-ivory'
    : 'bg-white/90 dark:bg-classic-navy/90 border-hairline-border dark:border-luxury-gold/35 divide-hairline-border dark:divide-luxury-gold/25 text-royal-midnight dark:text-editorial-ivory shadow-[0_4px_14px_-4px_rgba(12,26,53,0.08)] dark:shadow-[0_6px_18px_-4px_rgba(0,0,0,0.35)]';

  const btnHover = overHero
    ? 'hover:bg-royal-midnight/60'
    : 'hover:bg-blush-cream dark:hover:bg-royal-midnight/50';

  return (
    <div
      role="group"
      aria-label="Booking bag, call, and account"
      className={`inline-flex items-center h-10 rounded-full backdrop-blur-xl border divide-x shrink-0 ${pillClasses}`}
    >
      <button
        type="button"
        onClick={onOpenBag}
        aria-label={`Open Booking Bag with ${bagCount} services`}
        className={`relative inline-flex items-center justify-center w-10 h-10 rounded-l-full transition-colors active:scale-95 ${btnHover}`}
      >
        <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />
        {bagCount > 0 && (
          <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 inline-flex items-center justify-center rounded-full bg-luxury-gold text-royal-midnight text-[9px] font-bold leading-none tabular-nums">
            {bagCount}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={onOpenContact}
        aria-label="Call or message TPS Studio on WhatsApp"
        className={`inline-flex items-center justify-center w-10 h-10 transition-colors active:scale-95 ${btnHover}`}
      >
        <Phone className="w-[16px] h-[16px]" strokeWidth={1.75} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onOpenAccount}
        aria-label="Open Account and Preferences"
        className={`inline-flex items-center justify-center w-10 h-10 rounded-r-full transition-colors active:scale-95 ${btnHover}`}
      >
        <User className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}

interface HeroOverlayHeaderProps {
  theme: ThemeMode;
  branch: BranchId;
  bagCount: number;
  onOpenBranch: () => void;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
}

export function HeroOverlayHeader({
  theme,
  branch,
  bagCount,
  onOpenBranch,
  onOpenBag,
  onOpenContact,
  onOpenAccount,
}: HeroOverlayHeaderProps) {
  return (
    <header className="relative z-20 px-5 safe-top pb-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <TpsCrestLogo theme={theme} className="w-10 h-10" />
          <div className="flex flex-col gap-0.5 min-w-0">
            <p className="font-headline text-[16px] font-semibold leading-tight text-editorial-ivory whitespace-nowrap">
              TPS Studio
            </p>
            <button
              type="button"
              onClick={onOpenBranch}
              aria-label="Switch studio branch or view directions"
              className="inline-flex items-center gap-0.5 text-[12px] font-medium tracking-wide text-champagne-gold leading-tight whitespace-nowrap hover:underline text-left"
            >
              <span>{BRANCHES[branch].shortName}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        <UnifiedActionPill
          bagCount={bagCount}
          overHero
          onOpenBag={onOpenBag}
          onOpenContact={onOpenContact}
          onOpenAccount={onOpenAccount}
        />
      </div>
    </header>
  );
}

interface StandardHeaderProps {
  title: string;
  branch: BranchId;
  bagCount: number;
  onOpenBranch: () => void;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
  children?: React.ReactNode;
}

export function StandardHeader({
  title,
  branch,
  bagCount,
  onOpenBranch,
  onOpenBag,
  onOpenContact,
  onOpenAccount,
  children,
}: StandardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-editorial-ivory/88 dark:bg-royal-midnight/88 backdrop-blur-xl border-b border-hairline-border/80 dark:border-luxury-gold/20 px-5 safe-top pb-3 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h1 className="font-headline text-[22px] font-semibold text-charcoal-espresso dark:text-editorial-ivory leading-tight truncate">
            {title}
          </h1>
          <button
            type="button"
            onClick={onOpenBranch}
            aria-label="Switch studio branch or view directions"
            className="inline-flex items-center gap-0.5 text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold leading-tight whitespace-nowrap hover:underline text-left w-fit"
          >
            <span>{BRANCHES[branch].shortName}</span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <UnifiedActionPill
          bagCount={bagCount}
          onOpenBag={onOpenBag}
          onOpenContact={onOpenContact}
          onOpenAccount={onOpenAccount}
        />
      </div>
      {children}
    </header>
  );
}
