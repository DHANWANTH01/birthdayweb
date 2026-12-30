import { useState, useEffect, useRef } from "react";
import { birthdayContent } from "@/data/birthdayContent";
import {
  FloatingHearts,
  Sparkle,
  ConfettiShower,
  SatinRibbonBowWithJewel,
} from "./decor";

interface ChocolateHamperProps {
  isOpen: boolean;
  onProceedToCake: () => void;
  onClose: () => void;
}

interface ChocolateItem {
  id: number;
  name: string;
  brand: string;
  tier: number;
  image: string;
  tagColor: string;
}

const CHOCOLATE_LIST = birthdayContent.chocolateHamper.chocolates;

const chocoDairyMilk: ChocolateItem = CHOCOLATE_LIST[0] || {
  id: 1,
  name: "Cadbury Dairy Milk",
  brand: "Classic Milk Chocolate",
  tier: 1,
  image: "/images/chocolates/cadbury-dairy-milk.jpg",
  tagColor: "#3F1B66",
};

const chocoKitKat: ChocolateItem = CHOCOLATE_LIST[1] || {
  id: 2,
  name: "KitKat Crisp Wafer",
  brand: "Crisp Wafer in Milk Chocolate",
  tier: 1,
  image: "/images/chocolates/kitkat.jpg",
  tagColor: "#B71C1C",
};

const chocoFerrero: ChocolateItem = CHOCOLATE_LIST[2] || {
  id: 3,
  name: "Ferrero Rocher",
  brand: "Golden Hazelnut Truffles",
  tier: 2,
  image: "/images/chocolates/ferrero-rocher.jpg",
  tagColor: "#B8860B",
};

const chocoSilk: ChocolateItem = CHOCOLATE_LIST[3] || {
  id: 4,
  name: "Cadbury Silk",
  brand: "Velvet Smooth Silk",
  tier: 2,
  image: "/images/chocolates/cadbury-silk.jpg",
  tagColor: "#4A154B",
};

const choco5Star: ChocolateItem = CHOCOLATE_LIST[4] || {
  id: 5,
  name: "Cadbury 5 Star",
  brand: "Caramel & Nougat Bar",
  tier: 3,
  image: "/images/chocolates/cadbury-5-star.jpg",
  tagColor: "#D87D25",
};

const chocoHeartPraline: ChocolateItem = CHOCOLATE_LIST[5] || {
  id: 6,
  name: "Artisan Heart Praline",
  brand: "Dark Chocolate & 24k Gold",
  tier: 3,
  image: "/images/chocolates/chocolate-heart-praline.jpg",
  tagColor: "#880E4F",
};

export function ChocolateHamper({
  isOpen,
  onProceedToCake,
  onClose,
}: ChocolateHamperProps) {
  // Reveal progress:
  // 0 = closed box
  // 1 = box lid opening
  // 2 = hamper basket revealed
  // 3 = choco 1 dropped
  // 4 = choco 2 dropped
  // 5 = choco 3 dropped
  // 6 = choco 4 dropped
  // 7 = choco 5 dropped
  // 8 = choco 6 dropped (all chocolates displayed)
  // 9 = complete celebration & continue button
  const [stage, setStage] = useState<number>(0);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  const startAnimation = () => {
    clearAllTimers();
    setStage(0);

    const t1 = setTimeout(() => setStage(1), 600);   // Lid lifts
    const t2 = setTimeout(() => setStage(2), 1400);  // Hamper revealed
    const t3 = setTimeout(() => setStage(3), 2000);  // Choco 1 (Dairy Milk) drops
    const t4 = setTimeout(() => setStage(4), 2550);  // Choco 2 (KitKat) drops
    const t5 = setTimeout(() => setStage(5), 3100);  // Choco 3 (Ferrero) drops
    const t6 = setTimeout(() => setStage(6), 3650);  // Choco 4 (Silk) drops
    const t7 = setTimeout(() => setStage(7), 4200);  // Choco 5 (5 Star) drops
    const t8 = setTimeout(() => setStage(8), 4750);  // Choco 6 (Heart Praline) drops
    const t9 = setTimeout(() => setStage(9), 5300);  // Full celebration confetti & buttons

    timersRef.current = [t1, t2, t3, t4, t5, t6, t7, t8, t9];
  };

  useEffect(() => {
    if (isOpen) {
      startAnimation();
      document.body.style.overflow = "hidden";
    } else {
      clearAllTimers();
      setStage(0);
      document.body.style.overflow = "";
    }
    return () => {
      clearAllTimers();
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSkip = () => {
    clearAllTimers();
    setStage(9);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-3 sm:px-6 py-4 select-none animate-in fade-in duration-400 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Birthday Chocolate Hamper for Kaavanya"
    >
      {/* Background Floating Hearts */}
      <FloatingHearts count={16} />

      {/* Confetti Shower on Complete Reveal */}
      {stage >= 8 && <ConfettiShower />}

      {/* Top Controls: Close & Skip */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-3">
        {stage < 9 && (
          <button
            onClick={handleSkip}
            className="px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs sm:text-sm font-hand tracking-wide backdrop-blur-xs transition-all cursor-pointer"
            aria-label="Skip hamper animation"
          >
            Skip to All Chocolates ⏩
          </button>
        )}
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-white/25 hover:bg-white/40 text-white flex items-center justify-center text-lg font-bold transition-all cursor-pointer shadow-md"
          aria-label="Close hamper surprise"
        >
          ✕
        </button>
      </div>

      {/* Center Modal Container */}
      <div className="relative w-full max-w-2xl mx-auto flex flex-col items-center justify-center my-auto py-4">
        
        {/* Soft Ambient Spotlight Glow behind the hamper */}
        <div className="absolute w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-tr from-[#FFAEC9]/25 via-[#FFE5A3]/30 to-[#FFD1DC]/20 blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="relative text-center mb-3 sm:mb-5 z-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE5EC]/95 border border-[#F4A8B8] text-[#8A2B43] text-xs font-hand tracking-wider uppercase mb-1.5 shadow-xs">
            <span>✨</span>
            <span>A Sweet Birthday Delivery</span>
            <span>✨</span>
          </div>
          <h2 className="font-display italic text-2xl sm:text-3xl md:text-4xl text-white drop-shadow-md">
            Kaavanya's Chocolate Hamper
          </h2>
          <p className="font-hand text-sm sm:text-base text-[#FFD1DC] mt-0.5">
            {stage === 0 && "Untying the satin ribbons..."}
            {stage === 1 && "Opening the birthday gift hamper..."}
            {stage >= 2 && stage < 8 && "Dropping your favorite chocolates into the hamper..."}
            {stage >= 8 && "All 6 delicious chocolates gifted with lots of love! ♡"}
          </p>
        </div>

        {/* THE HAMPER CONTAINER */}
        <div className="relative w-full max-w-[500px] min-h-[380px] sm:min-h-[440px] flex flex-col items-center justify-center z-20">

          {/* ══════════ STAGE 0 & 1: CLOSED PINK GIFT BOX TOWER ══════════ */}
          {stage < 2 && (
            <div className="relative flex flex-col items-center animate-in zoom-in-95 duration-500 py-6">
              {/* Grand Satin Bow & Gift Tag */}
              <div
                className={`relative z-30 transition-all duration-700 ${
                  stage === 1
                    ? "-translate-y-16 opacity-0 scale-90"
                    : "translate-y-0 opacity-100 scale-100"
                }`}
              >
                <SatinRibbonBowWithJewel className="w-24 sm:w-28 h-auto drop-shadow-[0_8px_16px_rgba(74,18,31,0.4)]" />
                
                {/* Heart Gift Tag */}
                <div className="absolute -bottom-2 -right-4 bg-[#FFF9FA] border border-[#F4C5D0] rounded-xl px-2.5 py-1 shadow-md rotate-12 flex items-center gap-1">
                  <span className="text-[#8A2B43] text-xs font-hand font-bold">For Kaavanya ♡</span>
                </div>
              </div>

              {/* Stacked Pink Hamper Box */}
              <div className="relative z-10 w-64 sm:w-76 h-48 rounded-3xl bg-gradient-to-b from-[#FFAEC9] via-[#F89BB5] to-[#E87593] border-3 border-[#FFEBF0] shadow-[0_12px_36px_rgba(74,18,31,0.4)] flex flex-col items-center justify-center -mt-2">
                {/* Vertical Gold Ribbon Band */}
                <div className="absolute inset-y-0 w-8 bg-gradient-to-r from-[#D4AF37] via-[#FFF3B0] to-[#AA7C11] opacity-90 shadow-xs" />
                {/* Horizontal Gold Ribbon Band */}
                <div className="absolute inset-x-0 h-7 bg-gradient-to-b from-[#D4AF37] via-[#FFF3B0] to-[#AA7C11] opacity-90 shadow-xs" />
                
                <span className="relative z-10 text-white font-display italic text-lg sm:text-xl font-bold tracking-wider drop-shadow-md text-center px-4">
                  Luxury Birthday Hamper
                </span>
                <span className="relative z-10 text-[#FFF9FB] font-hand text-xs sm:text-sm mt-1 drop-shadow-xs">
                  Filled with sweetness for your day ♡
                </span>
              </div>
            </div>
          )}

          {/* ══════════ STAGES 2..9: OPENED HAMPER WITH REAL CHOCOLATE IMAGES ══════════ */}
          {stage >= 2 && (
            <div className="relative w-full flex flex-col items-center animate-in zoom-in-95 duration-600">
              
              {/* Lifted Top Lid Banner */}
              <div className="relative -mb-3 z-30 transition-transform duration-700 -translate-y-2 rotate-[-2deg] opacity-90 scale-95">
                <div className="w-56 sm:w-64 h-9 rounded-t-2xl bg-gradient-to-r from-[#FFAEC9] via-[#FFD1DC] to-[#FFAEC9] border-2 border-[#FFF0F4] shadow-md flex items-center justify-center">
                  <span className="text-[#8A2B43] font-hand text-xs font-bold tracking-wider">
                    ✨ Opened with Love for Kaavanya ✨
                  </span>
                </div>
              </div>

              {/* Hamper Basket Body */}
              <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#FFF8F1] via-[#F6E6DF] to-[#F3DDE3] border-2 border-[#B66D83]/50 p-4 sm:p-5 shadow-[0_18px_48px_rgba(12,3,8,0.52)]">
                
                {/* Golden Hamper Rim Trim */}
                <div className="absolute -top-1.5 inset-x-4 h-3 bg-gradient-to-r from-[#D4AF37] via-[#FFF3B0] to-[#AA7C11] rounded-full shadow-xs" />

                {/* Bow on Hamper Rim */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30">
                  <SatinRibbonBowWithJewel className="w-16 h-auto drop-shadow-sm" />
                </div>

                {/* 3 TIERS, 2-COLUMN ARRANGEMENT OF REAL CHOCOLATE CARDS */}
                <div className="space-y-3.5 mt-2">

                  {/* ── TIER 1: Cadbury Dairy Milk & KitKat ── */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5 px-1">
                      <span className="font-hand font-bold text-xs sm:text-sm text-[#8A2B43] flex items-center gap-1">
                        <span>🍫</span>
                        <span>Tier 1 · Classic Favorites</span>
                      </span>
                      <span className="text-[11px] font-hand text-[#C2185B]">Pure Comfort</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {/* 1. Cadbury Dairy Milk Bar */}
                      <div
                        className={`relative rounded-2xl p-2.5 sm:p-3 bg-white border border-[#F4C5D0] shadow-[0_6px_18px_rgba(74,18,31,0.08)] flex flex-col items-center justify-between transition-all duration-600 ${
                          stage >= 3
                            ? "opacity-100 translate-y-0 scale-100 animate-in zoom-in-90 slide-in-from-top-6"
                            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
                        }`}
                      >
                        <div className="relative w-full h-32 sm:h-36 flex items-center justify-center p-1 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] rounded-xl overflow-hidden">
                          <img
                            src={chocoDairyMilk.image}
                            alt={chocoDairyMilk.name}
                            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(63,27,102,0.3)] transition-transform duration-300 hover:scale-105"
                          />
                          {stage === 3 && (
                            <span className="absolute top-1 right-1 text-sm animate-ping">✨</span>
                          )}
                        </div>
                        <div className="w-full mt-2 text-center">
                          <h4 className="font-display italic text-xs sm:text-sm font-bold text-[#4A121F]">
                            {chocoDairyMilk.name}
                          </h4>
                          <span className="font-hand text-[11px] text-[#8A2B43]">
                            {chocoDairyMilk.brand}
                          </span>
                        </div>
                      </div>

                      {/* 2. KitKat Wafer Bar */}
                      <div
                        className={`relative rounded-2xl p-2.5 sm:p-3 bg-white border border-[#F4C5D0] shadow-[0_6px_18px_rgba(74,18,31,0.08)] flex flex-col items-center justify-between transition-all duration-600 ${
                          stage >= 4
                            ? "opacity-100 translate-y-0 scale-100 animate-in zoom-in-90 slide-in-from-top-6"
                            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
                        }`}
                      >
                        <div className="relative w-full h-32 sm:h-36 flex items-center justify-center p-1 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] rounded-xl overflow-hidden">
                          <img
                            src={chocoKitKat.image}
                            alt={chocoKitKat.name}
                            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(183,28,28,0.25)] transition-transform duration-300 hover:scale-105"
                          />
                          {stage === 4 && (
                            <span className="absolute top-1 right-1 text-sm animate-ping">✨</span>
                          )}
                        </div>
                        <div className="w-full mt-2 text-center">
                          <h4 className="font-display italic text-xs sm:text-sm font-bold text-[#4A121F]">
                            {chocoKitKat.name}
                          </h4>
                          <span className="font-hand text-[11px] text-[#8A2B43]">
                            {chocoKitKat.brand}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ── TIER 2: Ferrero Rocher & Cadbury Silk ── */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5 px-1">
                      <span className="font-hand font-bold text-xs sm:text-sm text-[#8A2B43] flex items-center gap-1">
                        <span>🌟</span>
                        <span>Tier 2 · Golden & Silky Delights</span>
                      </span>
                      <span className="text-[11px] font-hand text-[#C2185B]">Irreplaceable</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {/* 3. Ferrero Rocher */}
                      <div
                        className={`relative rounded-2xl p-2.5 sm:p-3 bg-white border border-[#F4C5D0] shadow-[0_6px_18px_rgba(74,18,31,0.08)] flex flex-col items-center justify-between transition-all duration-600 ${
                          stage >= 5
                            ? "opacity-100 translate-y-0 scale-100 animate-in zoom-in-90 slide-in-from-top-6"
                            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
                        }`}
                      >
                        <div className="relative w-full h-32 sm:h-36 flex items-center justify-center p-1 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] rounded-xl overflow-hidden">
                          <img
                            src={chocoFerrero.image}
                            alt={chocoFerrero.name}
                            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(184,134,11,0.3)] transition-transform duration-300 hover:scale-105"
                          />
                          {stage === 5 && (
                            <span className="absolute top-1 right-1 text-sm animate-ping">✨</span>
                          )}
                        </div>
                        <div className="w-full mt-2 text-center">
                          <h4 className="font-display italic text-xs sm:text-sm font-bold text-[#4A121F]">
                            {chocoFerrero.name}
                          </h4>
                          <span className="font-hand text-[11px] text-[#8A2B43]">
                            {chocoFerrero.brand}
                          </span>
                        </div>
                      </div>

                      {/* 4. Cadbury Silk */}
                      <div
                        className={`relative rounded-2xl p-2.5 sm:p-3 bg-white border border-[#F4C5D0] shadow-[0_6px_18px_rgba(74,18,31,0.08)] flex flex-col items-center justify-between transition-all duration-600 ${
                          stage >= 6
                            ? "opacity-100 translate-y-0 scale-100 animate-in zoom-in-90 slide-in-from-top-6"
                            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
                        }`}
                      >
                        <div className="relative w-full h-32 sm:h-36 flex items-center justify-center p-1 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] rounded-xl overflow-hidden">
                          <img
                            src={chocoSilk.image}
                            alt={chocoSilk.name}
                            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(74,21,75,0.3)] transition-transform duration-300 hover:scale-105"
                          />
                          {stage === 6 && (
                            <span className="absolute top-1 right-1 text-sm animate-ping">✨</span>
                          )}
                        </div>
                        <div className="w-full mt-2 text-center">
                          <h4 className="font-display italic text-xs sm:text-sm font-bold text-[#4A121F]">
                            {chocoSilk.name}
                          </h4>
                          <span className="font-hand text-[11px] text-[#8A2B43]">
                            {chocoSilk.brand}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ── TIER 3: Cadbury 5 Star & Heart Praline ── */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5 px-1">
                      <span className="font-hand font-bold text-xs sm:text-sm text-[#8A2B43] flex items-center gap-1">
                        <span>💖</span>
                        <span>Tier 3 · Caramel & Gold Pralines</span>
                      </span>
                      <span className="text-[11px] font-hand text-[#C2185B]">Sweetest Wishes</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {/* 5. Cadbury 5 Star */}
                      <div
                        className={`relative rounded-2xl p-2.5 sm:p-3 bg-white border border-[#F4C5D0] shadow-[0_6px_18px_rgba(74,18,31,0.08)] flex flex-col items-center justify-between transition-all duration-600 ${
                          stage >= 7
                            ? "opacity-100 translate-y-0 scale-100 animate-in zoom-in-90 slide-in-from-top-6"
                            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
                        }`}
                      >
                        <div className="relative w-full h-32 sm:h-36 flex items-center justify-center p-1 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] rounded-xl overflow-hidden">
                          <img
                            src={choco5Star.image}
                            alt={choco5Star.name}
                            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(216,125,37,0.3)] transition-transform duration-300 hover:scale-105"
                          />
                          {stage === 7 && (
                            <span className="absolute top-1 right-1 text-sm animate-ping">✨</span>
                          )}
                        </div>
                        <div className="w-full mt-2 text-center">
                          <h4 className="font-display italic text-xs sm:text-sm font-bold text-[#4A121F]">
                            {choco5Star.name}
                          </h4>
                          <span className="font-hand text-[11px] text-[#8A2B43]">
                            {choco5Star.brand}
                          </span>
                        </div>
                      </div>

                      {/* 6. Artisan Heart Praline */}
                      <div
                        className={`relative rounded-2xl p-2.5 sm:p-3 bg-white border border-[#F4C5D0] shadow-[0_6px_18px_rgba(74,18,31,0.08)] flex flex-col items-center justify-between transition-all duration-600 ${
                          stage >= 8
                            ? "opacity-100 translate-y-0 scale-100 animate-in zoom-in-90 slide-in-from-top-6"
                            : "opacity-0 translate-y-8 scale-90 pointer-events-none"
                        }`}
                      >
                        <div className="relative w-full h-32 sm:h-36 flex items-center justify-center p-1 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] rounded-xl overflow-hidden">
                          <img
                            src={chocoHeartPraline.image}
                            alt={chocoHeartPraline.name}
                            className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(136,14,79,0.3)] transition-transform duration-300 hover:scale-105"
                          />
                          {stage === 8 && (
                            <span className="absolute top-1 right-1 text-sm animate-ping">✨</span>
                          )}
                        </div>
                        <div className="w-full mt-2 text-center">
                          <h4 className="font-display italic text-xs sm:text-sm font-bold text-[#4A121F]">
                            {chocoHeartPraline.name}
                          </h4>
                          <span className="font-hand text-[11px] text-[#8A2B43]">
                            {chocoHeartPraline.brand}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Sweet Birthday Hamper Note Card */}
                {stage >= 8 && (
                  <div className="mt-4 p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#F4C5D0] shadow-xs text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <p className="font-hand text-sm sm:text-base text-[#4A121F] leading-snug">
                      "{birthdayContent.chocolateHamper.hamperNoteText}"
                    </p>
                    <span className="block font-hand font-bold text-xs text-[#8A2B43] mt-1">
                      {birthdayContent.chocolateHamper.hamperNoteHeading}
                    </span>
                  </div>
                )}

              </div>
            </div>
          )}

        </div>

        {/* ══════════ ACTION BUTTONS (APPEAR AFTER COMPLETE REVEAL) ══════════ */}
        {stage >= 8 && (
          <div className="relative z-30 mt-5 flex flex-col sm:flex-row items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-500">
            {/* Main Progression Button to Cake */}
            <button
              onClick={onProceedToCake}
              className="px-8 sm:px-10 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#D81B60] via-[#E91E63] to-[#880E4F] hover:from-[#C2185B] hover:to-[#AD1457] text-white font-display italic text-sm sm:text-base font-semibold tracking-wide shadow-[0_6px_25px_rgba(216,27,96,0.45)] hover:shadow-[0_8px_30px_rgba(216,27,96,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer border border-[#FFD1DC]"
              aria-label="Proceed to birthday cake surprise"
            >
              <span>{birthdayContent.chocolateHamper.continueButtonText}</span>
            </button>

            {/* Replay Hamper Animation Button */}
            <button
              onClick={startAnimation}
              className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white/90 text-xs font-hand tracking-wider transition-all cursor-pointer"
              aria-label="Replay chocolate drop animation"
            >
              ↺ Replay Chocolate Drop
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
