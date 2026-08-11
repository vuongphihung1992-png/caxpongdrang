import React from 'react';
import { ShieldAlert, PhoneCall, ChevronRight, Radio } from 'lucide-react';

interface BannerProps {
  onOpenHotline: () => void;
  onOpenReport: () => void;
}

export const Banner: React.FC<BannerProps> = ({ onOpenHotline, onOpenReport }) => {
  return (
    <div className="max-w-md sm:max-w-2xl mx-auto px-3.5 pt-3">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-red-900 to-red-950 text-white shadow-xs border border-amber-500/30 p-4 sm:p-5">
        {/* Decorative subtle gold accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />

        <div className="flex flex-col justify-between gap-3">
          {/* Top Tag Badges */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-900/90 text-amber-300 border border-amber-400/30 text-[11px] font-bold">
              <Radio className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Xã Pơng Drang • Tỉnh Đắk Lắk</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-200 bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-500/30 font-bold shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Trực ban 24/7</span>
            </div>
          </div>

          {/* Central Headline & Motto */}
          <div className="my-1">
            <h2 className="text-base sm:text-lg font-extrabold text-amber-300 tracking-tight uppercase leading-snug">
              CỔNG THÔNG TIN ĐIỆN TỬ CÔNG AN XÃ
            </h2>
            <p className="text-xs sm:text-sm text-red-100/90 font-medium italic mt-0.5">
              "Vì nước quên thân, vì dân phục vụ"
            </p>
          </div>

          {/* Action Buttons with high contrast & senior-citizen friendly touch targets */}
          <div className="pt-2.5 border-t border-amber-500/20 flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
            <button
              onClick={onOpenHotline}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 text-xs font-bold text-amber-200 hover:text-white bg-red-900/80 hover:bg-red-900 px-3 py-2.5 rounded-xl border border-amber-400/30 active:scale-95 transition-all min-h-[44px]"
            >
              <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Hotline: <strong className="text-amber-300 font-extrabold text-xs">0262.3876.113</strong></span>
            </button>

            <button
              onClick={onOpenReport}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 text-xs font-extrabold text-red-950 bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 px-3.5 py-2.5 rounded-xl shadow-xs active:scale-95 transition-all min-h-[44px]"
            >
              <ShieldAlert className="w-4 h-4 text-red-950 shrink-0" />
              <span>Phản ánh ANTT</span>
              <ChevronRight className="w-4 h-4 text-red-950 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


