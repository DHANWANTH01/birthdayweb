import { useState, useRef, useEffect, useCallback } from "react";
import { birthdayContent } from "@/data/birthdayContent";
import { BirthdayVideoPage } from "./BirthdayVideoPage";

export type OpeningStage = "pin" | "video" | "revealed";

interface OpeningExperienceProps {
  stage: OpeningStage;
  onStageChange: (next: OpeningStage) => void;
  onComplete: () => void;
}

const CORRECT_PIN = birthdayContent.entrance.pin;
const VIDEO_SRC = "/assets/birthday-surprise.mp4";

/* Delicate painted floral corner spray reused across PIN, Video & Hero */
export function BotanicalCornerSpray({
  corner = "top-left",
  className = "",
}: {
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const flip =
    corner === "top-right"
      ? "-scale-x-100"
      : corner === "bottom-left"
        ? "-scale-y-100"
        : corner === "bottom-right"
          ? "-scale-x-100 -scale-y-100"
          : "";

  return (
    <svg
      viewBox="0 0 260 220"
      className={`pointer-events-none select-none ${flip} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Fine champagne-taupe stems */}
      <path d="M-8 14 C46 28, 102 58, 168 112" stroke="#9B7773" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      <path d="M38 28 C58 70, 62 118, 48 168" stroke="#9B7773" strokeWidth="1.4" strokeLinecap="round" opacity="0.58" />
      <path d="M88 52 C126 38, 168 30, 214 42" stroke="#9B7773" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      <path d="M56 96 C88 106, 114 128, 130 154" stroke="#9B7773" strokeWidth="1.1" strokeLinecap="round" opacity="0.45" />

      {/* Muted sage leaves */}
      <ellipse cx="76" cy="40" rx="12" ry="5" fill="#9AA892" opacity="0.58" transform="rotate(-28 76 40)" />
      <ellipse cx="144" cy="70" rx="13" ry="5" fill="#8E9D87" opacity="0.5" transform="rotate(18 144 70)" />
      <ellipse cx="42" cy="116" rx="11" ry="4.5" fill="#9AA892" opacity="0.52" transform="rotate(42 42 116)" />
      <ellipse cx="104" cy="128" rx="10" ry="4" fill="#A6B39F" opacity="0.48" transform="rotate(28 104 128)" />
      <ellipse cx="172" cy="36" rx="10" ry="4" fill="#9AA892" opacity="0.46" transform="rotate(-12 172 36)" />

      {/* Main layered dusty-rose peony blossom */}
      <g transform="translate(36, 36)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-14" rx="10.5" ry="14" fill="#E8BDC6" stroke="#D39BA8" strokeWidth="0.5" transform={`rotate(${deg})`} />
        ))}
        {[36, 108, 180, 252, 324].map((deg) => (
          <ellipse key={deg} cx="0" cy="-9" rx="7" ry="10" fill="#F6DCE1" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#C9A97E" />
        <circle cx="-1.5" cy="-1.5" r="1.4" fill="#FFF8F1" />
      </g>

      {/* Secondary blush blossom */}
      <g transform="translate(108, 56) scale(0.78)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-12.5" rx="9" ry="12.5" fill="#F2D2D8" stroke="#D9AAB5" strokeWidth="0.5" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="4.2" fill="#B87B89" />
        <circle cx="0" cy="0" r="1.8" fill="#FFE6C9" />
      </g>

      {/* Lower rose blossom */}
      <g transform="translate(56, 134) scale(0.72)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-12" rx="8.5" ry="12" fill="#E9C2CB" stroke="#CE95A3" strokeWidth="0.5" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="4" fill="#C9A97E" />
      </g>

      {/* Ivory baby's breath clusters */}
      {[
        [142, 36, 4.2], [154, 28, 3.2], [160, 42, 3.6], [192, 46, 4],
        [204, 38, 3.2], [122, 136, 3.6], [134, 148, 3.2], [48, 170, 3.6],
        [176, 98, 4.2], [188, 108, 3], [22, 84, 3.8],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#FFFDF9" opacity="0.92" />
          <circle cx={cx} cy={cy} r={Number(r) * 0.36} fill="#D9B98C" />
        </g>
      ))}
    </svg>
  );
}

/* Soft drifting rose petals (subtle, minimal — 5 petals only) */
const PETALS = [
  { left: "12%", dur: "14s", delay: "0s", size: "w-3 h-4", rot: "rotate-12" },
  { left: "34%", dur: "17s", delay: "3s", size: "w-2.5 h-3.5", rot: "-rotate-20" },
  { left: "58%", dur: "15s", delay: "1.5s", size: "w-3 h-4", rot: "rotate-45" },
  { left: "78%", dur: "18s", delay: "4s", size: "w-2.5 h-3.5", rot: "-rotate-12" },
  { left: "90%", dur: "16s", delay: "2s", size: "w-3 h-3.5", rot: "rotate-30" },
];

/* Celebration burst particles shown on correct PIN 1126 */
const BURST_ITEMS = [
  { bx: "-92px", by: "-68px", color: "#C9A97E", sym: "✦" },
  { bx: "88px", by: "-74px", color: "#B87B89", sym: "✦" },
  { bx: "-116px", by: "8px", color: "#E8C5CC", sym: "✧" },
  { bx: "118px", by: "12px", color: "#C9A97E", sym: "✧" },
  { bx: "-72px", by: "82px", color: "#6B283A", sym: "✦" },
  { bx: "76px", by: "80px", color: "#D99AA8", sym: "✦" },
  { bx: "0px", by: "-105px", color: "#C9A97E", sym: "✦" },
  { bx: "-36px", by: "-92px", color: "#E8C5CC", sym: "·" },
  { bx: "38px", by: "-92px", color: "#E8C5CC", sym: "·" },
  { bx: "-48px", by: "98px", color: "#C9A97E", sym: "·" },
  { bx: "48px", by: "98px", color: "#B87B89", sym: "·" },
  { bx: "0px", by: "108px", color: "#6B283A", sym: "✧" },
];

/* ─────────────────────────────────────────────────────────────
   STEP 1: DECORATIVE FLORAL BIRTHDAY PIN SCREEN (Correct PIN: 1126)
───────────────────────────────────────────────────────────── */
export function PinScreen({ onSuccess }: { onSuccess: () => void }) {
  const [pin, setPin] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const verifyPin = useCallback(
    (candidate: string) => {
      if (candidate === CORRECT_PIN) {
        setIsSuccess(true);
        setIsError(false);
        // Play lovely celebration animation before revealing the birthday video
        setTimeout(() => {
          onSuccess();
        }, 880);
      } else {
        setIsError(true);
        setTimeout(() => {
          setPin("");
        }, 850);
      }
    },
    [onSuccess],
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (isSuccess) return;
      if (isError) setIsError(false);

      setPin((prev) => {
        if (prev.length >= 4) return prev;
        const nextPin = prev + digit;
        if (nextPin.length === 4) {
          setTimeout(() => verifyPin(nextPin), 45);
        }
        return nextPin;
      });
    },
    [isError, isSuccess, verifyPin],
  );

  const handleBackspace = useCallback(() => {
    if (isSuccess) return;
    if (isError) setIsError(false);
    setPin((prev) => prev.slice(0, -1));
  }, [isError, isSuccess]);

  const handleClear = useCallback(() => {
    if (isSuccess) return;
    setIsError(false);
    setPin("");
  }, [isSuccess]);

  const handleUnlockClick = useCallback(() => {
    if (isSuccess) return;
    if (pin.length === 4) {
      verifyPin(pin);
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 800);
    }
  }, [isSuccess, pin, verifyPin]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target === inputRef.current) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === "Delete" || e.key === "Escape") {
        e.preventDefault();
        handleClear();
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleUnlockClick();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleDigit, handleBackspace, handleClear, handleUnlockClick]);

  return (
    <div className="bg-silk-paper fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-6 sm:py-8 select-none bg-[#FBF6F0]">
      {/* Soft watercolor blush & champagne atmosphere */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 54% at 22% 18%, rgba(232,197,204,0.46) 0%, transparent 65%), radial-gradient(ellipse 56% 52% at 80% 84%, rgba(234,220,200,0.62) 0%, transparent 65%), radial-gradient(ellipse 40% 38% at 78% 18%, rgba(243,228,230,0.5) 0%, transparent 68%)",
        }}
        aria-hidden="true"
      />

      {/* Double champagne ornamental frame */}
      <div className="pointer-events-none fixed inset-3 sm:inset-5 rounded-[6px] border border-[#C9A97E]/38" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-4.5 sm:inset-7 rounded-[4px] border border-[#B87B89]/16 hidden sm:block" aria-hidden="true" />

      {/* Four delicate floral corner sprays */}
      <BotanicalCornerSpray corner="top-left" className="fixed top-0 left-0 w-36 sm:w-52 lg:w-64 opacity-95 z-10" />
      <BotanicalCornerSpray corner="top-right" className="fixed top-0 right-0 w-32 sm:w-44 lg:w-56 opacity-80 z-10" />
      <BotanicalCornerSpray corner="bottom-left" className="fixed bottom-0 left-0 w-32 sm:w-44 lg:w-56 opacity-75 z-10 hidden sm:block" />
      <BotanicalCornerSpray corner="bottom-right" className="fixed bottom-0 right-0 w-36 sm:w-52 lg:w-64 opacity-90 z-10" />

      {/* Subtle drifting petals */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
        {PETALS.map((p, i) => (
          <span
            key={i}
            className={`absolute -top-6 rounded-[70%_30%_65%_35%] bg-[#E8BAC5]/65 ${p.size} ${p.rot} animate-petal-drift`}
            style={{ left: p.left, animationDuration: p.dur, animationDelay: p.delay }}
          />
        ))}
      </div>

      {/* Central Ornamental Invitation-Style PIN Card */}
      <div className="relative z-20 my-auto w-full max-w-[440px]">
        {/* Unlock Celebration Sparkle Burst */}
        {isSuccess && (
          <div className="pointer-events-none absolute inset-0 z-40" aria-hidden="true">
            {BURST_ITEMS.map((item, idx) => (
              <span
                key={idx}
                className="absolute left-1/2 top-1/2 text-lg sm:text-xl font-bold animate-unlock-burst"
                style={
                  {
                    color: item.color,
                    "--bx": item.bx,
                    "--by": item.by,
                    animationDelay: `${(idx % 4) * 35}ms`,
                  } as React.CSSProperties
                }
              >
                {item.sym}
              </span>
            ))}
          </div>
        )}

        {/* Offset champagne arch silhouette behind card */}
        <div
          className="pointer-events-none hidden sm:block absolute -inset-3 rounded-t-[220px] rounded-b-[24px] border border-[#C9A97E]/48"
          aria-hidden="true"
        />

        <div
          className={`relative rounded-t-[180px] sm:rounded-t-[210px] rounded-b-[22px] bg-white/94 backdrop-blur-sm px-6 sm:px-10 pt-11 sm:pt-13 pb-8 sm:pb-9 text-center border border-[#E6D4CC] shadow-[0_26px_68px_-18px_rgba(47,32,36,0.18)] transition-colors duration-300 ${
            isError ? "animate-pin-shake border-[#A63A4E]/60" : ""
          } ${isSuccess ? "animate-pin-unlock border-[#C9A97E]" : ""}`}
        >
          {/* Embossed Burgundy Wax Seal Monogram */}
          <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full wax-seal text-[#FFFBF7] border border-[#E9D1B0]/65">
            <span className="font-display italic text-xl font-medium tracking-tight">
              {isSuccess ? "✓" : birthdayContent.home.recipientName.charAt(0)}
            </span>
          </div>

          <div className="inline-flex items-center gap-2.5 mb-2">
            <span className="h-px w-6 bg-[#C9A97E]/80" aria-hidden="true" />
            <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#8E5B66]">
              Private Invitation
            </span>
            <span className="h-px w-6 bg-[#C9A97E]/80" aria-hidden="true" />
          </div>

          <h1 className="font-display italic font-medium text-[28px] sm:text-[32px] text-[#2F2024] leading-[1.15] tracking-tight">
            {birthdayContent.entrance.welcomeHeading}
          </h1>

          <p className="mt-2 font-sans text-xs sm:text-[13px] text-[#6E555B] leading-relaxed max-w-[280px] mx-auto">
            {birthdayContent.entrance.instructions}
          </p>

          {/* Accessible Hidden Input */}
          <input
            ref={inputRef}
            type="tel"
            pattern="[0-9]*"
            maxLength={4}
            value={pin}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "").slice(0, 4);
              setPin(val);
              if (val.length === 4) verifyPin(val);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleUnlockClick();
            }}
            className="sr-only"
            aria-label="Enter 4-digit PIN"
            autoFocus
          />

          {/* 4 Refined Ivory & Champagne Digit Slots */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="mt-6 flex justify-center gap-3 cursor-pointer"
          >
            {[0, 1, 2, 3].map((index) => {
              const hasDigit = pin.length > index;
              const isCurrent = pin.length === index;
              return (
                <div
                  key={index}
                  className={`h-14 w-12 sm:h-15 sm:w-13 rounded-xl border flex items-center justify-center transition-all duration-250 ${
                    isSuccess
                      ? "border-[#C9A97E] bg-[#FCF7EE] scale-105"
                      : isError
                        ? "border-[#A63A4E] bg-[#FCEEF1]"
                        : isCurrent
                          ? "border-[#6B283A] bg-[#FBF6F0] ring-2 ring-[#E8C5CC]/70 shadow-xs"
                          : hasDigit
                            ? "border-[#C9A97E] bg-[#FBF6F0]"
                            : "border-[#E6D6CE] bg-[#FDFAF7]"
                  }`}
                >
                  {hasDigit ? (
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isSuccess ? "bg-[#C9A97E]" : "bg-[#6B283A]"
                      }`}
                    />
                  ) : (
                    <span className="h-px w-3 bg-[#CDB9B2]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Feedback line */}
          <div className="h-6 mt-3 flex items-center justify-center">
            {isError && (
              <p className="font-sans text-xs text-[#A63A4E] font-medium">
                {birthdayContent.entrance.errorMessage}
              </p>
            )}
            {isSuccess && (
              <p className="font-display italic text-sm text-[#6B283A] font-medium">
                {birthdayContent.entrance.successMessage}
              </p>
            )}
          </div>

          {/* Sculptural Burgundy Unlock Button */}
          <button
            type="button"
            onClick={handleUnlockClick}
            disabled={isSuccess}
            className="mt-1.5 w-full btn-editorial !py-3.5 disabled:opacity-75"
          >
            <span>{isSuccess ? "Opening your film…" : birthdayContent.entrance.unlockButtonText}</span>
          </button>

          {/* Refined Hairline Numeric Keypad */}
          <div className="mt-6 pt-5 border-t border-[#F0E5DE] grid grid-cols-3 gap-2 max-w-[266px] mx-auto">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handleDigit(digit)}
                disabled={isSuccess}
                className="h-11 rounded-xl bg-[#FBF6F0]/85 hover:bg-[#F3E4E6] border border-[#E8DAD3] text-[#2F2024] font-display font-medium text-lg active:scale-95 transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              disabled={isSuccess}
              className="h-11 rounded-xl bg-white hover:bg-[#F7ECEB] border border-[#E8DAD3] text-[#6E555B] font-sans text-xs font-medium active:scale-95 transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              {birthdayContent.entrance.keypadClearText}
            </button>
            <button
              type="button"
              onClick={() => handleDigit("0")}
              disabled={isSuccess}
              className="h-11 rounded-xl bg-[#FBF6F0]/85 hover:bg-[#F3E4E6] border border-[#E8DAD3] text-[#2F2024] font-display font-medium text-lg active:scale-95 transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              disabled={isSuccess}
              aria-label="Backspace"
              className="h-11 rounded-xl bg-white hover:bg-[#F7ECEB] border border-[#E8DAD3] text-[#6E555B] font-sans text-sm font-medium active:scale-95 transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              ⌫
            </button>
          </div>

          <p className="mt-5 font-hand text-base text-[#8E5B66]">
            for {birthdayContent.home.recipientName} · keepsake edition
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   EXACT OPENING ORDER:
   1. PIN Screen (1126) -> 2. Birthday Video -> 3. Main Landing Page
───────────────────────────────────────────────────────────── */
export function OpeningExperience({
  stage,
  onStageChange,
  onComplete,
}: OpeningExperienceProps) {
  if (stage === "pin") {
    return <PinScreen onSuccess={() => onStageChange("video")} />;
  }

  if (stage === "video") {
    return (
      <BirthdayVideoPage
        videoSrc={VIDEO_SRC}
        onBack={() => onStageChange("pin")}
        onContinue={onComplete}
      />
    );
  }

  return null;
}
