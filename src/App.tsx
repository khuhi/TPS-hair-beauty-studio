import { useEffect, useRef, useState } from 'react';
import {
  BookingRecord,
  BranchId,
  PROMO_CODE,
  ReelItem,
  SERVICES,
  ServiceCategory,
  TabId,
  ThemeMode,
} from './data/studioData';
import { HomeTab, ServicesNavigationOptions } from './components/HomeTab';
import {
  DEFAULT_FILTERS,
  ServiceFiltersState,
  ServicesTab,
} from './components/ServicesTab';
import { OffersTab } from './components/OffersTab';
import { BookTab } from './components/BookTab';
import { BottomDock } from './components/BottomDock';
import { Toast } from './components/Toast';
import {
  AccountSheet,
  BagSheet,
  BranchContactSheet,
  FilterSheet,
  ReceiptModal,
  ReelPreviewSheet,
} from './components/Sheets';

type ActiveSheet = 'none' | 'account' | 'filters' | 'bag' | 'reel' | 'branch';

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    loadLS<ThemeMode>('tps_theme', 'light')
  );
  const [branch, setBranch] = useState<BranchId>(() =>
    loadLS<BranchId>('tps_branch', 'bongaigaon')
  );
  const [bagIds, setBagIds] = useState<string[]>(() =>
    loadLS<string[]>('tps_bag', ['smoothening', 'keratin-treatment'])
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadLS<string[]>('tps_saved', ['reel-nano-plastia', 'nano-plastia'])
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadLS<BookingRecord[]>('tps_bookings', [])
  );

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>('hair');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [keratinFocus, setKeratinFocus] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<ServiceFiltersState>(DEFAULT_FILTERS);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>('none');
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [receipt, setReceipt] = useState<BookingRecord | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('tps_theme', JSON.stringify(theme));
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('tps_branch', JSON.stringify(branch));
    } catch {
      // ignore
    }
  }, [branch]);

  useEffect(() => {
    try {
      localStorage.setItem('tps_bag', JSON.stringify(bagIds));
    } catch {
      // ignore
    }
  }, [bagIds]);

  useEffect(() => {
    try {
      localStorage.setItem('tps_saved', JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('tps_bookings', JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveSheet('none');
        setReceipt(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2400);
  };

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  };

  const switchTab = (tab: TabId) => {
    setActiveTab(tab);
    scrollToTop();
  };

  const handleToggleBag = (serviceId: string) => {
    setBagIds((prev) => {
      const exists = prev.includes(serviceId);
      const next = exists ? prev.filter((id) => id !== serviceId) : [...prev, serviceId];
      showToast(exists ? 'Removed from Bag' : '✓ Added to Bag');
      return next;
    });
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Removed from Saved' : '✓ Saved to Looks');
      return next;
    });
  };

  const handleBookNowService = (serviceId: string) => {
    setBagIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    switchTab('book');
  };

  const handleAddComboToBag = (serviceIds: string[], title: string) => {
    setBagIds((prev) => {
      const merged = Array.from(new Set([...prev, ...serviceIds]));
      return merged;
    });
    showToast(`✓ Added ${title}`);
  };

  const handleBookCombo = (serviceIds: string[]) => {
    setBagIds((prev) => Array.from(new Set([...prev, ...serviceIds])));
    switchTab('book');
  };

  const handleGoToServices = (opts?: ServicesNavigationOptions) => {
    if (opts?.category) setServiceCategory(opts.category);
    setShowAllCategories(Boolean(opts?.showAll));
    setKeratinFocus(Boolean(opts?.keratinFocus));
    if (opts?.gender) {
      setFilters({
        ...DEFAULT_FILTERS,
        gender: opts.gender,
      });
    } else if (opts?.showAll || opts?.keratinFocus || opts?.category) {
      setFilters(DEFAULT_FILTERS);
    }
    setSearchQuery('');
    switchTab('services');
  };

  const handleOpenReel = (reel: ReelItem) => {
    setActiveReel(reel);
    setActiveSheet('reel');
  };

  const handleSaveBooking = (record: BookingRecord, openReceipt: boolean) => {
    setBookings((prev) => [record, ...prev]);
    if (openReceipt) {
      setReceipt(record);
    }
  };

  const totalBagMinutes = bagIds.reduce((acc, id) => {
    const svc = SERVICES.find((s) => s.id === id);
    return acc + (svc ? svc.durationMin : 0);
  }, 0);

  return (
    <div className="min-h-dvh w-full bg-gradient-to-br from-[#EFEAE0] via-editorial-ivory to-[#E8E1D2] dark:from-[#060E1F] dark:via-royal-midnight dark:to-[#112247] sm:flex sm:items-center sm:justify-center sm:py-6 sm:px-4">
      {/* Full 100% width / 100dvh on mobile; sleek centered 390px phone frame on desktop (>= 640px) */}
      <div className="relative w-full h-dvh sm:w-[390px] sm:h-[844px] sm:max-h-[calc(100dvh-48px)] sm:rounded-[40px] sm:border sm:border-royal-midnight/15 dark:sm:border-luxury-gold/25 sm:shadow-[0_32px_80px_-20px_rgba(12,26,53,0.45)] dark:sm:shadow-[0_32px_90px_-16px_rgba(0,0,0,0.75)] bg-editorial-ivory dark:bg-royal-midnight text-charcoal-espresso dark:text-editorial-ivory overflow-hidden flex flex-col">
        {/* Scrollable Screen Viewport */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto no-scrollbar overscroll-contain"
        >
          {activeTab === 'home' && (
            <HomeTab
              theme={theme}
              branch={branch}
              bagIds={bagIds}
              savedIds={savedIds}
              onToggleBag={handleToggleBag}
              onToggleSave={handleToggleSave}
              onBookNowService={handleBookNowService}
              onOpenReel={handleOpenReel}
              onOpenBag={() => setActiveSheet('bag')}
              onOpenContact={() => setActiveSheet('branch')}
              onOpenAccount={() => setActiveSheet('account')}
              onOpenBranch={() => setActiveSheet('branch')}
              onGoToOffers={() => switchTab('offers')}
              onGoToServices={handleGoToServices}
              onToast={showToast}
            />
          )}

          {activeTab === 'services' && (
            <ServicesTab
              branch={branch}
              services={SERVICES}
              category={serviceCategory}
              showAllCategories={showAllCategories}
              keratinFocus={keratinFocus}
              searchQuery={searchQuery}
              filters={filters}
              bagIds={bagIds}
              savedIds={savedIds}
              onCategoryChange={setServiceCategory}
              onClearShowAll={() => setShowAllCategories(false)}
              onClearKeratinFocus={() => setKeratinFocus(false)}
              onSearchChange={setSearchQuery}
              onOpenFilters={() => setActiveSheet('filters')}
              onUpdateFilters={setFilters}
              onToggleBag={handleToggleBag}
              onToggleSave={handleToggleSave}
              onBookNowService={handleBookNowService}
              onOpenBranch={() => setActiveSheet('branch')}
              onOpenBag={() => setActiveSheet('bag')}
              onOpenContact={() => setActiveSheet('branch')}
              onOpenAccount={() => setActiveSheet('account')}
            />
          )}

          {activeTab === 'offers' && (
            <OffersTab
              theme={theme}
              branch={branch}
              bagIds={bagIds}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onAddComboToBag={handleAddComboToBag}
              onBookCombo={handleBookCombo}
              onBookLookService={handleBookNowService}
              onOpenReel={handleOpenReel}
              onOpenBranch={() => setActiveSheet('branch')}
              onOpenBag={() => setActiveSheet('bag')}
              onOpenContact={() => setActiveSheet('branch')}
              onOpenAccount={() => setActiveSheet('account')}
              onToast={showToast}
            />
          )}

          {activeTab === 'book' && (
            <BookTab
              theme={theme}
              branch={branch}
              services={SERVICES}
              bagIds={bagIds}
              onRemoveFromBag={(id) =>
                setBagIds((prev) => prev.filter((item) => item !== id))
              }
              onAddMoreServices={() => switchTab('services')}
              onSaveBooking={handleSaveBooking}
              onOpenBranch={() => setActiveSheet('branch')}
              onOpenBag={() => setActiveSheet('bag')}
              onOpenContact={() => setActiveSheet('branch')}
              onOpenAccount={() => setActiveSheet('account')}
              onToast={showToast}
            />
          )}
        </div>

        {/* Fixed Floating 4-Tab Dock (+ Bag Checkout Bar on Services) */}
        <BottomDock
          activeTab={activeTab}
          onSelectTab={switchTab}
          bagCount={bagIds.length}
          bagMinutes={totalBagMinutes}
          showFloatingBagBar={activeTab === 'services'}
          onCheckoutClick={() => setActiveSheet('bag')}
        />

        {/* Slide-Up Bottom Sheets */}
        {activeSheet === 'account' && (
          <AccountSheet
            theme={theme}
            branch={branch}
            services={SERVICES}
            savedIds={savedIds}
            bookings={bookings}
            onClose={() => setActiveSheet('none')}
            onChangeTheme={setTheme}
            onChangeBranch={setBranch}
            onRemoveSaved={(id) =>
              setSavedIds((prev) => prev.filter((item) => item !== id))
            }
            onBookServiceFromSaved={handleBookNowService}
            onRebook={(ids) => {
              setBagIds(ids);
              switchTab('book');
              showToast(`✓ Loaded ${ids.length} services · Code ${PROMO_CODE}`);
            }}
            onGoToOffers={() => switchTab('offers')}
            onToast={showToast}
          />
        )}

        {activeSheet === 'filters' && (
          <FilterSheet
            services={SERVICES}
            initialFilters={filters}
            onApply={(next) => {
              setFilters(next);
              showToast('Filters applied');
            }}
            onClose={() => setActiveSheet('none')}
          />
        )}

        {activeSheet === 'bag' && (
          <BagSheet
            services={SERVICES}
            bagIds={bagIds}
            onRemove={(id) =>
              setBagIds((prev) => prev.filter((item) => item !== id))
            }
            onAddAnother={() => switchTab('services')}
            onProceedToBook={() => switchTab('book')}
            onClose={() => setActiveSheet('none')}
            onToast={showToast}
          />
        )}

        {activeSheet === 'reel' && activeReel && (
          <ReelPreviewSheet
            reel={activeReel}
            isSaved={savedIds.includes(activeReel.id)}
            onToggleSave={() => handleToggleSave(activeReel.id)}
            onBookLook={handleBookNowService}
            onClose={() => setActiveSheet('none')}
            onToast={showToast}
          />
        )}

        {activeSheet === 'branch' && (
          <BranchContactSheet
            branch={branch}
            onChangeBranch={setBranch}
            onClose={() => setActiveSheet('none')}
            onToast={showToast}
          />
        )}

        {receipt && (
          <ReceiptModal
            record={receipt}
            theme={theme}
            onClose={() => setReceipt(null)}
          />
        )}

        {/* Toast Notification */}
        <Toast message={toastMsg} />
      </div>
    </div>
  );
}
