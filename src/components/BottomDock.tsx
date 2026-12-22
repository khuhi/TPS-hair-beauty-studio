import { Home, Sparkles, Tag, Calendar, ArrowRight } from 'lucide-react';
import { TabId, formatDuration } from '../data/studioData';

interface BottomDockProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  bagCount: number;
  bagMinutes: number;
  showFloatingBagBar: boolean;
  onCheckoutClick: () => void;
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'book', label: 'Book', icon: Calendar },
];

export function BottomDock({
  activeTab,
  onSelectTab,
  bagCount,
  bagMinutes,
  showFloatingBagBar,
  onCheckoutClick,
}: BottomDockProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 px-4 pt-4 safe-bottom bg-gradient-to-t from-editorial-ivory via-editorial-ivory/95 dark:from-royal-midnight dark:via-royal-midnight/95 to-transparent pointer-events-none">
      <div className="flex flex-col gap-2 pointer-events-auto">
        {showFloatingBagBar && bagCount > 0 && (
          <button
            type="button"
            onClick={onCheckoutClick}
            className="w-full min-h-[48px] px-5 py-3 rounded-full bg-royal-midnight dark:bg-luxury-gold text-white dark:text-royal-midnight shadow-[0_12px_28px_-8px_rgba(12,26,53,0.38)] dark:shadow-[0_12px_28px_-8px_rgba(212,175,55,0.45)] flex items-center justify-between gap-3 transition-transform duration-150 active:scale-[0.98]"
          >
            <span className="text-[13px] font-semibold tabular-nums whitespace-nowrap">
              {bagCount} in Bag · {formatDuration(bagMinutes)}
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-champagne-gold dark:text-royal-midnight whitespace-nowrap">
              Checkout
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            </span>
          </button>
        )}

        <nav aria-label="Primary navigation">
          <div
            role="tablist"
            aria-label="Primary app tabs"
            className="grid grid-cols-4 items-center px-2 py-1.5 rounded-full bg-white/90 dark:bg-royal-midnight/90 backdrop-blur-xl border border-hairline-border dark:border-luxury-gold/25 shadow-[0_12px_32px_-8px_rgba(12,26,53,0.14)] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)]"
          >
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectTab(id)}
                  className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-full text-[11px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'text-royal-midnight dark:text-luxury-gold font-semibold'
                      : 'text-muted-taupe dark:text-champagne-gold/70 hover:text-royal-midnight dark:hover:text-editorial-ivory'
                  }`}
                >
                  <Icon
                    className={`w-[19px] h-[19px] ${
                      active
                        ? 'text-champagne-gold-deep dark:text-luxury-gold'
                        : ''
                    }`}
                    strokeWidth={active ? 2.2 : 1.7}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center pt-2 pb-0.5" aria-hidden="true">
            <div className="w-28 h-1 rounded-full bg-royal-midnight/20 dark:bg-luxury-gold/30" />
          </div>
        </nav>
      </div>
    </div>
  );
}
