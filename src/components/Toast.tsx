import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in absolute left-1/2 bottom-28 z-50 pointer-events-none"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-royal-midnight dark:bg-luxury-gold text-editorial-ivory dark:text-royal-midnight text-[12px] font-semibold shadow-[0_12px_28px_-6px_rgba(12,26,53,0.45)] border border-luxury-gold/35 dark:border-royal-midnight/10 whitespace-nowrap">
        <Check className="w-3.5 h-3.5 text-luxury-gold dark:text-royal-midnight shrink-0" strokeWidth={2.5} aria-hidden="true" />
        <span>{message.replace(/^✓\s*/, '')}</span>
      </div>
    </div>
  );
}
