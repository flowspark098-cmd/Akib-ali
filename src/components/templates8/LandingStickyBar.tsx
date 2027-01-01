import { Phone, ShoppingBag } from 'lucide-react';

interface LandingStickyBarProps {
  priceText: string;
  subText: string;
  bgClass: string;
  btnClass: string;
  onOrderClick: () => void;
  phone?: string;
}

export default function LandingStickyBar({
  priceText,
  subText,
  bgClass,
  btnClass,
  onOrderClick,
  phone = '01804983626',
}: LandingStickyBarProps) {
  const cleanPhone = phone.replace(/[^\d+]/g, '') || '01804983626';
  return (
    <div
      data-no-inline-edit="true"
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 ${bgClass} border-t-2 border-[#fde047] px-3 py-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.22)] flex items-center justify-between gap-2.5`}
    >
      <div className="min-w-0">
        <p className="font-headline text-sm font-bold text-[#fde047] tabular-nums leading-tight truncate">
          {priceText}
        </p>
        <p className="text-[11px] text-white/90 truncate">{subText}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <a
          href={`tel:${cleanPhone}`}
          aria-label="সরাসরি কল করুন"
          className="w-10 h-10 rounded-none bg-white/15 text-white flex items-center justify-center shrink-0"
        >
          <Phone className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={onOrderClick}
          className={`${btnClass} font-headline font-bold text-xs px-4 py-2.5 rounded-none inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap min-h-[40px]`}
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>অর্ডার করুন</span>
        </button>
      </div>
    </div>
  );
}
