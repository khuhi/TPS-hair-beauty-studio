import { useState } from 'react';
import {
  X,
  BadgeCheck,
  MapPin,
  Clock,
  Navigation,
  MessageCircle,
  Send,
  ExternalLink,
} from 'lucide-react';
import {
  BOOKING_LINES,
  BRANCHES,
  BookingRecord,
  BranchId,
  PROMO_CODE,
  ServiceItem,
  TIME_SLOTS,
  ThemeMode,
  formatDuration,
  getTomorrowISO,
} from '../data/studioData';
import { StandardHeader } from './Header';
import { TpsCrestLogo } from './TpsCrestLogo';

interface BookTabProps {
  theme: ThemeMode;
  branch: BranchId;
  services: ServiceItem[];
  bagIds: string[];
  onRemoveFromBag: (serviceId: string) => void;
  onAddMoreServices: () => void;
  onSaveBooking: (record: BookingRecord, openReceipt: boolean) => void;
  onOpenBranch: () => void;
  onOpenBag: () => void;
  onOpenContact: () => void;
  onOpenAccount: () => void;
  onToast: (msg: string) => void;
}

export function BookTab({
  theme,
  branch,
  services,
  bagIds,
  onRemoveFromBag,
  onAddMoreServices,
  onSaveBooking,
  onOpenBranch,
  onOpenBag,
  onOpenContact,
  onOpenAccount,
  onToast,
}: BookTabProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTomorrowISO());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [lineId, setLineId] = useState<'main' | 'bridal'>('main');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedServices = bagIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));

  const totalMinutes = selectedServices.reduce((acc, s) => acc + s.durationMin, 0);
  const selectedLine = BOOKING_LINES.find((l) => l.id === lineId) || BOOKING_LINES[0];
  const currentBranch = BRANCHES[branch];

  const buildBookingRecord = (channel: 'whatsapp' | 'form'): BookingRecord => ({
    id: `TPS-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString(),
    fullName: fullName.trim() || 'Guest',
    phone: phone.trim(),
    date,
    timeSlot,
    branch,
    lineLabel: `${selectedLine.display} (${selectedLine.label})`,
    serviceIds: selectedServices.map((s) => s.id),
    serviceNames: selectedServices.map((s) => s.name),
    totalMinutes,
    promoCode: PROMO_CODE,
    channel,
  });

  const validate = (): boolean => {
    if (selectedServices.length === 0) {
      setErrorMsg('Please select at least one service to book.');
      return false;
    }
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return false;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit WhatsApp/mobile number.');
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const whatsappText = encodeURIComponent(
    [
      `Hello TPS Hair & Beauty Studio (${currentBranch.shortName})!`,
      `I would like to book an appointment:`,
      `• Name: ${fullName.trim() || 'Guest'}`,
      `• Phone: +91 ${phone.trim()}`,
      `• Services: ${
        selectedServices.length > 0
          ? selectedServices.map((s) => s.name).join(', ')
          : 'Consultation'
      }`,
      `• Estimated Duration: ${formatDuration(totalMinutes)}`,
      `• Date: ${date}`,
      `• Preferred Time: ${timeSlot}`,
      `• Offer Code: ${PROMO_CODE} (Flat 20% OFF)`,
    ].join('\n')
  );

  const whatsappHref = `https://wa.me/${selectedLine.waNumber}?text=${whatsappText}`;

  const handleWhatsAppConfirm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validate()) {
      e.preventDefault();
      return;
    }
    const rec = buildBookingRecord('whatsapp');
    onSaveBooking(rec, false);
    onToast('Booking saved to My Bookings');
  };

  const handleFormSubmit = () => {
    if (!validate()) return;
    const rec = buildBookingRecord('form');
    onSaveBooking(rec, true);
  };

  return (
    <div className="flex flex-col pb-36">
      <StandardHeader
        title="Book Visit"
        branch={branch}
        bagCount={bagIds.length}
        onOpenBranch={onOpenBranch}
        onOpenBag={onOpenBag}
        onOpenContact={onOpenContact}
        onOpenAccount={onOpenAccount}
      />

      <div className="px-5 pt-4 flex flex-col gap-5">
        {/* 1. Selected Services Summary Card */}
        <section
          aria-label="Selected services summary"
          className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 p-4 shadow-[0_8px_24px_-6px_rgba(12,26,53,0.06)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-[18px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Selected Services ({selectedServices.length})
            </h2>
            <button
              type="button"
              onClick={onAddMoreServices}
              className="text-[12px] font-semibold text-champagne-gold-deep dark:text-luxury-gold hover:underline whitespace-nowrap"
            >
              + Add more
            </button>
          </div>

          {selectedServices.length === 0 ? (
            <p className="text-[12px] text-muted-taupe dark:text-champagne-gold py-2">
              Your bag is empty. Tap “+ Add more” to pick hair, skin, or bridal services.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {selectedServices.map((s) => (
                <span
                  key={s.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blush-cream dark:bg-royal-midnight/80 border border-hairline-border dark:border-luxury-gold/30 text-[12px] font-medium text-charcoal-espresso dark:text-editorial-ivory"
                >
                  <span>{s.name}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${s.name}`}
                    onClick={() => onRemoveFromBag(s.id)}
                    className="text-muted-taupe dark:text-champagne-gold hover:text-royal-midnight dark:hover:text-editorial-ivory"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="pt-2 border-t border-hairline-border dark:border-luxury-gold/20 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-open-bg dark:bg-dark-status-open-bg text-status-open dark:text-dark-status-open text-[11px] font-semibold">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Flat 20% OFF ({PROMO_CODE}) Applied
            </span>
            <span className="text-[12px] font-semibold text-royal-midnight dark:text-luxury-gold tabular-nums">
              {formatDuration(totalMinutes)}
            </span>
          </div>
        </section>

        {/* 2. Appointment Form */}
        <section
          aria-label="Appointment details"
          className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 p-4 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="booking-fullname"
              className="text-[12px] font-semibold text-charcoal-espresso dark:text-editorial-ivory"
            >
              Full Name
            </label>
            <input
              id="booking-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full min-h-[44px] px-3.5 rounded-[12px] bg-editorial-ivory dark:bg-royal-midnight/75 border border-hairline-border dark:border-luxury-gold/25 text-charcoal-espresso dark:text-editorial-ivory placeholder:text-muted-taupe/80 dark:placeholder:text-champagne-gold/55 text-[13px] focus:border-luxury-gold focus:outline-none focus:ring-1 focus:ring-luxury-gold"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="booking-phone"
              className="text-[12px] font-semibold text-charcoal-espresso dark:text-editorial-ivory"
            >
              Mobile / WhatsApp Number
            </label>
            <div className="flex items-center gap-2">
              <span className="min-h-[44px] px-3 rounded-[12px] bg-blush-cream dark:bg-royal-midnight border border-hairline-border dark:border-luxury-gold/25 inline-flex items-center text-[13px] font-semibold text-royal-midnight dark:text-champagne-gold tabular-nums">
                +91
              </span>
              <input
                id="booking-phone"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter 10-digit mobile number"
                className="flex-1 min-w-0 min-h-[44px] px-3.5 rounded-[12px] bg-editorial-ivory dark:bg-royal-midnight/75 border border-hairline-border dark:border-luxury-gold/25 text-charcoal-espresso dark:text-editorial-ivory placeholder:text-muted-taupe/80 dark:placeholder:text-champagne-gold/55 text-[13px] tabular-nums focus:border-luxury-gold focus:outline-none focus:ring-1 focus:ring-luxury-gold"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="booking-date"
              className="text-[12px] font-semibold text-charcoal-espresso dark:text-editorial-ivory"
            >
              Preferred Date
            </label>
            <input
              id="booking-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-[12px] bg-editorial-ivory dark:bg-royal-midnight/75 border border-hairline-border dark:border-luxury-gold/25 text-charcoal-espresso dark:text-editorial-ivory text-[13px] tabular-nums focus:border-luxury-gold focus:outline-none focus:ring-1 focus:ring-luxury-gold"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Preferred Time Slot
            </span>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = timeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTimeSlot(slot)}
                    className={`min-h-[38px] px-3.5 rounded-full text-[12px] font-semibold tabular-nums transition-colors ${
                      active
                        ? 'bg-royal-midnight text-white dark:bg-luxury-gold dark:text-royal-midnight'
                        : 'bg-blush-cream dark:bg-royal-midnight/75 text-charcoal-espresso dark:text-editorial-ivory border border-hairline-border dark:border-luxury-gold/25 hover:border-luxury-gold'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              Select Booking Line
            </span>
            <div className="flex flex-col gap-2">
              {BOOKING_LINES.map((line) => {
                const active = lineId === line.id;
                return (
                  <button
                    key={line.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLineId(line.id)}
                    className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-[14px] border flex items-center justify-between gap-2 text-left transition-colors ${
                      active
                        ? 'bg-blush-cream dark:bg-navy-tint border-royal-midnight dark:border-luxury-gold'
                        : 'bg-editorial-ivory/70 dark:bg-royal-midnight/60 border-hairline-border dark:border-luxury-gold/20'
                    }`}
                  >
                    <span className="text-[12.5px] font-semibold text-charcoal-espresso dark:text-editorial-ivory tabular-nums">
                      {line.display}
                    </span>
                    <span className="text-[11px] font-medium text-muted-taupe dark:text-champagne-gold">
                      {line.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-[12px] font-medium text-red-700 dark:text-red-300">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-col gap-2.5 pt-1">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppConfirm}
              className="w-full min-h-[48px] px-5 rounded-full bg-luxury-gold text-royal-midnight text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-8px_rgba(212,175,55,0.5)] transition-transform active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              Confirm on WhatsApp →
            </a>

            <button
              type="button"
              onClick={handleFormSubmit}
              className="w-full min-h-[46px] px-5 rounded-full bg-royal-midnight dark:bg-transparent border border-royal-midnight dark:border-luxury-gold/60 text-white dark:text-luxury-gold text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            >
              <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              Submit Booking Request Form
            </button>
          </div>
        </section>

        {/* 3. Studio Visit Card with centered TPS Crest */}
        <section
          aria-label="Studio visit details"
          className="rounded-[20px] bg-white dark:bg-classic-navy border border-hairline-border dark:border-luxury-gold/25 p-5 flex flex-col items-center text-center gap-3"
        >
          <TpsCrestLogo theme={theme} className="w-16 h-16" />
          <div>
            <h3 className="font-headline text-[18px] font-semibold text-charcoal-espresso dark:text-editorial-ivory">
              {currentBranch.name}
            </h3>
            <p className="text-[12px] text-muted-taupe dark:text-champagne-gold mt-1 leading-relaxed flex items-start justify-center gap-1">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-champagne-gold-deep dark:text-luxury-gold" aria-hidden="true" />
              <span>{currentBranch.address}</span>
            </p>
            <p className="text-[12px] font-medium text-status-open dark:text-dark-status-open mt-1.5 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {currentBranch.hours}
            </p>
          </div>

          <a
            href={currentBranch.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] px-4 rounded-full bg-blush-cream dark:bg-royal-midnight/80 border border-hairline-border dark:border-luxury-gold/30 text-royal-midnight dark:text-editorial-ivory text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            Get Directions on Google Maps
          </a>

          <a
            href={BRANCHES.goalpara.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[12px] font-medium text-champagne-gold-deep dark:text-champagne-gold hover:underline"
          >
            Also visit Goalpara branch (@tps.goalpara)
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}
