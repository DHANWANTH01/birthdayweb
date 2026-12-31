import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowRight, Delete } from "lucide-react";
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

/* Delicate painted floral corner spray reused across PIN & Video */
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
      <path d="M-8 14 C46 28, 102 58, 168 112" stroke="#9B7773" strokeWidth="1.6" strokeLinecap="round" opacity="0.58" />
      <path d="M38 28 C58 70, 62 118, 48 168" stroke="#9B7773" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
      <path d="M88 52 C126 38, 168 30, 214 42" stroke="#9B7773" strokeWidth="1.1" strokeLinecap="round" opacity="0.44" />
      <path d="M56 96 C88 106, 114 128, 130 154" stroke="#9B7773" strokeWidth="1.0" strokeLinecap="round" opacity="0.4" />

      {/* Muted sage leaves */}
      <ellipse cx="76" cy="40" rx="12" ry="5" fill="#9AA892" opacity="0.5" transform="rotate(-28 76 40)" />
      <ellipse cx="144" cy="70" rx="13" ry="5" fill="#8E9D87" opacity="0.44" transform="rotate(18 144 70)" />
      <ellipse cx="42" cy="116" rx="11" ry="4.5" fill="#9AA892" opacity="0.46" transform="rotate(42 42 116)" />
      <ellipse cx="104" cy="128" rx="10" ry="4" fill="#A6B39F" opacity="0.42" transform="rotate(28 104 128)" />
      <ellipse cx="172" cy="36" rx="10" ry="4" fill="#9AA892" opacity="0.4" transform="rotate(-12 172 36)" />

      {/* Main layered dusty-rose peony blossom */}
      <g transform="translate(36, 36)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-14" rx="10.5" ry="14" fill="#E8C4C5" stroke="#C98791" strokeWidth="0.5" transform={`rotate(${deg})`} />
        ))}
        {[36, 108, 180, 252, 324].map((deg) => (
          <ellipse key={deg} cx="0" cy="-9" rx="7" ry="10" fill="#F5E1E2" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#C6A36A" />
        <circle cx="-1.5" cy="-1.5" r="1.4" fill="#FFF8F1" />
      </g>

      {/* Secondary blush blossom */}
      <g transform="translate(108, 56) scale(0.76)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-12.5" rx="9" ry="12.5" fill="#F0D4D6" stroke="#C98791" strokeWidth="0.5" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="4" fill="#C98791" />
        <circle cx="0" cy="0" r="1.7" fill="#FFF8F1" />
      </g>

      {/* Lower rose blossom */}
      <g transform="translate(56, 134) scale(0.7)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-12" rx="8.5" ry="12" fill="#E8C4C5" stroke="#C98791" strokeWidth="0.5" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="4" fill="#C6A36A" />
      </g>

      {/* Ivory baby's breath clusters */}
      {[
        [142, 36, 4], [154, 28, 3], [160, 42, 3.4], [192, 46, 3.8],
        [204, 38, 3], [122, 136, 3.4], [134, 148, 3], [48, 170, 3.4],
        [176, 98, 4], [188, 108, 2.8], [22, 84, 3.5],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#FFF8F1" opacity="0.92" />
          <circle cx={cx} cy={cy} r={Number(r) * 0.36} fill="#C6A36A" />
        </g>
      ))}
    </svg>
  );
}

/* Subtle champagne corner bracket mark on the invitation stationery */
function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pointer-events-none h-4 w-4 text-[#C6A36A]/75 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M2 14 V2 H14" />
      <circle cx="6" cy="6" r="1.2" fill="currentColor" />
    </svg>
  );
}

/* Minimal champagne sparkle burst shown briefly on correct PIN 1126 */
const BURST_ITEMS = [
  { bx: "-88px", by: "-62px", color: "#C6A36A", sym: "✦" },
  { bx: "88px", by: "-66px", color: "#C98791", sym: "✦" },
  { bx: "-108px", by: "8px", color: "#E8C4C5", sym: "✧" },
  { bx: "108px", by: "10px", color: "#C6A36A", sym: "✧" },
  { bx: "-66px", by: "76px", color: "#642D3D", sym: "✦" },
  { bx: "70px", by: "74px", color: "#C98791", sym: "✦" },
  { bx: "0px", by: "-96px", color: "#C6A36A", sym: "✦" },
  { bx: "0px", by: "98px", color: "#642D3D", sym: "✧" },
];

/* ─────────────────────────────────────────────────────────────
   STEP 1: LUXURY PRIVATE BIRTHDAY INVITATION PIN SCREEN (PIN: 1126)
   - Balanced rectangular stationery invitation card (zero awkward tall dome)
   - Exact palette: #FFF8F1, #E8C4C5, #C98791, #C6A36A, #642D3D, #80645D
   - Tasteful botanical corners, embossed wax-seal monogram, fine champagne rules
   - Full keypad + physical keyboard support, touch-friendly on 320px+ phones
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
        setTimeout(() => {
          onSuccess();
        }, 820);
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
    <div className="bg-silk-paper fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-6 sm:py-10 select-none bg-[#F7ECE6]">
      {/* Intentional watercolor blush & champagne paper wash */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 16% 14%, rgba(232,196,197,0.52) 0%, transparent 64%), radial-gradient(ellipse 58% 52% at 86% 88%, rgba(201,135,145,0.22) 0%, transparent 64%), radial-gradient(ellipse 50% 42% at 82% 16%, rgba(198,163,106,0.18) 0%, transparent 65%), linear-gradient(155deg, #FBF4EE 0%, #F5E7E3 55%, #F2E2E0 100%)",
        }}
        aria-hidden="true"
      />

      {/* Fine Outer Folio Frame */}
      <div className="pointer-events-none fixed inset-2.5 sm:inset-5 rounded-md border border-[#C6A36A]/40" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-4 sm:inset-7 rounded-sm border border-[#642D3D]/12 hidden sm:block" aria-hidden="true" />

      {/* Proportionally Scaled Botanical Corner Sprays */}
      <BotanicalCornerSpray corner="top-left" className="fixed top-0 left-0 w-24 sm:w-44 lg:w-56 opacity-90 z-10" />
      <BotanicalCornerSpray corner="top-right" className="fixed top-0 right-0 w-24 sm:w-40 lg:w-52 opacity-75 z-10 hidden sm:block" />
      <BotanicalCornerSpray corner="bottom-left" className="fixed bottom-0 left-0 w-28 sm:w-40 lg:w-52 opacity-75 z-10 hidden sm:block" />
      <BotanicalCornerSpray corner="bottom-right" className="fixed bottom-0 right-0 w-28 sm:w-44 lg:w-56 opacity-88 z-10" />

      {/* Subtle Burgundy Bottom Envelope Accent Strip (desktop/tablet elegance) */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#642D3D] via-[#8F4A5B] to-[#642D3D] opacity-80 z-20"
        aria-hidden="true"
      />

      {/* Central Luxury Invitation Card */}
      <div className="relative z-20 my-auto w-full max-w-[420px]">
        {/* Subtle champagne burst on correct PIN */}
        {isSuccess && (
          <div className="pointer-events-none absolute inset-0 z-40" aria-hidden="true">
            {BURST_ITEMS.map((item, idx) => (
              <span
                key={idx}
                className="absolute left-1/2 top-1/2 text-base sm:text-lg animate-unlock-burst"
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

        {/* Layered back-folio stationery shadow card */}
        <div
          className="pointer-events-none absolute -inset-1.5 sm:-inset-2.5 rounded-2xl bg-[#E8C4C5]/35 border border-[#C6A36A]/35 rotate-[1.2deg] hidden sm:block"
          aria-hidden="true"
        />

        <div
          className={`relative rounded-2xl bg-[#FFFDFB]/96 backdrop-blur-sm px-5 sm:px-9 pt-8 sm:pt-10 pb-6 sm:pb-8 text-center border border-[#D9C0B8] shadow-[0_28px_68px_-22px_rgba(100,45,61,0.28),0_4px_14px_-4px_rgba(100,45,61,0.08)] transition-all duration-300 ${
            isError ? "animate-pin-shake border-[#A63A4E]/70" : ""
          } ${isSuccess ? "animate-pin-unlock border-[#C6A36A]" : ""}`}
        >
          {/* Inner inset champagne frame */}
          <div className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-xl border border-[#C6A36A]/32" aria-hidden="true" />
          <CornerFlourish className="absolute top-2.5 left-2.5" />
          <CornerFlourish className="absolute top-2.5 right-2.5 -scale-x-100" />
          <CornerFlourish className="absolute bottom-2.5 left-2.5 -scale-y-100" />
          <CornerFlourish className="absolute bottom-2.5 right-2.5 -scale-x-100 -scale-y-100" />

          {/* Embossed Burgundy Wax Seal Monogram */}
          <div className="relative z-10 flex items-center justify-center gap-3 mb-4">
            <span className="h-px flex-1 max-w-[64px] bg-gradient-to-r from-transparent to-[#C6A36A]/65" aria-hidden="true" />
            <div className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full wax-seal text-[#FFF8F1] border border-[#E5CFA4]/70 shadow-[0_6px_18px_-4px_rgba(100,45,61,0.42)]">
              <span className="font-display italic text-xl font-medium tracking-tight">
                {isSuccess ? "✓" : birthdayContent.home.recipientName.charAt(0)}
              </span>
            </div>
            <span className="h-px flex-1 max-w-[64px] bg-gradient-to-l from-transparent to-[#C6A36A]/65" aria-hidden="true" />
          </div>

          <p className="relative z-10 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#80645D]">
            Private Birthday Invitation
          </p>

          <h1 className="relative z-10 mt-2 font-display italic font-medium text-[26px] sm:text-[31px] text-[#642D3D] leading-[1.16] tracking-tight">
            {birthdayContent.entrance.welcomeHeading}
          </h1>

          <p className="relative z-10 mt-2 font-sans text-[12.5px] sm:text-[13.5px] text-[#80645D] leading-relaxed max-w-[290px] mx-auto">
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

          {/* 4 Refined Digit Slots */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="relative z-10 mt-5 flex justify-center gap-2.5 sm:gap-3 cursor-pointer"
          >
            {[0, 1, 2, 3].map((index) => {
              const hasDigit = pin.length > index;
              const isCurrent = pin.length === index;
              return (
                <div
                  key={index}
                  className={`h-12.5 w-11.5 sm:h-14 sm:w-13 rounded-lg border flex items-center justify-center transition-all duration-200 ${
                    isSuccess
                      ? "border-[#C6A36A] bg-[#FBF4E8] scale-105"
                      : isError
                        ? "border-[#A63A4E] bg-[#FCEEF1]"
                        : isCurrent
                          ? "border-[#642D3D] bg-[#FFF8F1] ring-2 ring-[#E8C4C5]/80"
                          : hasDigit
                            ? "border-[#C6A36A] bg-[#FFF8F1]"
                            : "border-[#DFCCC5] bg-[#FAF4EE]/70"
                  }`}
                >
                  {hasDigit ? (
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-transform duration-150 scale-100 ${
                        isSuccess ? "bg-[#C6A36A]" : "bg-[#642D3D]"
                      }`}
                    />
                  ) : (
                    <span className="h-[1.5px] w-3 rounded-full bg-[#C9B3AC]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Feedback line (fixed height prevents layout shift) */}
          <div className="relative z-10 min-h-[24px] mt-2.5 flex items-center justify-center px-1">
            {isError && (
              <p role="alert" className="font-sans text-[11.5px] sm:text-xs text-[#A63A4E] font-medium">
                {birthdayContent.entrance.errorMessage}
              </p>
            )}
            {isSuccess && (
              <p role="status" className="font-display italic text-sm text-[#642D3D] font-medium">
                {birthdayContent.entrance.successMessage}
              </p>
            )}
          </div>

          {/* Primary Burgundy Invitation Button */}
          <button
            type="button"
            onClick={handleUnlockClick}
            disabled={isSuccess}
            className="relative z-10 mt-1 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#642D3D] hover:bg-[#4F202E] text-[#FFF8F1] font-sans text-sm font-medium tracking-[0.04em] min-h-[46px] px-6 border border-[#C6A36A]/45 shadow-[0_12px_26px_-10px_rgba(100,45,61,0.48)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75 cursor-pointer"
          >
            <span>{isSuccess ? "Opening your film…" : "Open Invitation"}</span>
            {!isSuccess && <ArrowRight className="h-4 w-4" />}
          </button>

          {/* Refined Touch-Friendly Numeric Keypad */}
          <div className="relative z-10 mt-5 pt-4 border-t border-[#EAE0D8] grid grid-cols-3 gap-2 max-w-[264px] mx-auto">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handleDigit(digit)}
                disabled={isSuccess}
                className="h-11.5 sm:h-12 rounded-lg bg-[#FFF8F1] hover:bg-[#F3DFE0] border border-[#E5D4CD] text-[#642D3D] font-display font-medium text-lg transition-all duration-150 active:scale-95 hover:border-[#C98791]/70 cursor-pointer flex items-center justify-center disabled:opacity-50"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              disabled={isSuccess}
              className="h-11.5 sm:h-12 rounded-lg bg-white hover:bg-[#F7E8E8] border border-[#E5D4CD] text-[#80645D] hover:text-[#642D3D] font-sans text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-150 active:scale-95 cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              {birthdayContent.entrance.keypadClearText}
            </button>
            <button
              type="button"
              onClick={() => handleDigit("0")}
              disabled={isSuccess}
              className="h-11.5 sm:h-12 rounded-lg bg-[#FFF8F1] hover:bg-[#F3DFE0] border border-[#E5D4CD] text-[#642D3D] font-display font-medium text-lg transition-all duration-150 active:scale-95 hover:border-[#C98791]/70 cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              disabled={isSuccess}
              aria-label="Backspace"
              className="h-11.5 sm:h-12 rounded-lg bg-white hover:bg-[#F7E8E8] border border-[#E5D4CD] text-[#80645D] hover:text-[#642D3D] transition-all duration-150 active:scale-95 cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              <Delete className="h-4 w-4" />
            </button>
          </div>

          <p className="relative z-10 mt-4 font-hand text-[17px] text-[#80645D]">
            For {birthdayContent.home.recipientName} · Keepsake Edition 2026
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
