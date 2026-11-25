import { useState, useRef, useEffect, useCallback } from "react";
import { birthdayContent } from "@/data/birthdayContent";
import {
  FloatingHearts,
  Sparkle,
  Heart,
  GinghamWashiTape,
  SatinRibbonBowWithJewel,
  FairyLights,
  CherryBlossomBranch,
  PinkWaxSeal,
  FlyingButterflyAccent,
} from "./decor";

export type OpeningStage = "pin" | "heart" | "exploding" | "video" | "transition" | "revealed";

interface OpeningExperienceProps {
  stage: OpeningStage;
  onStageChange: (next: OpeningStage) => void;
  onComplete: () => void;
}

const CORRECT_PIN = birthdayContent.entrance.pin;

/* ─────────────────────────────────────────────────────────────
   STAGE 1 — PIN ENTRY SCREEN
───────────────────────────────────────────────────────────── */
export function PinScreen({ onSuccess }: { onSuccess: () => void }) {
  const [pin, setPin] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus physical input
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
        }, 700);
      } else {
        setIsError(true);
        setTimeout(() => {
          setPin("");
        }, 850);
      }
    },
    [onSuccess]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (isSuccess) return;
      if (isError) setIsError(false);

      setPin((prev) => {
        if (prev.length >= 4) return prev;
        const nextPin = prev + digit;
        if (nextPin.length === 4) {
          setTimeout(() => verifyPin(nextPin), 40);
        }
        return nextPin;
      });
    },
    [isError, isSuccess, verifyPin]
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

  const handleUnlockClick = () => {
    if (pin.length === 4) {
      verifyPin(pin);
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#FFF8F2] via-[#F9E8E1] to-[#F3D9DF] px-4 py-4 sm:py-6 overflow-y-auto select-none">
      {/* 1. Delicate Outer Stitched Scrapbook Border in Dusty Rose */}
      <div className="absolute inset-2 sm:inset-4 rounded-3xl border-2 border-dashed border-[#DFA9B7]/40 pointer-events-none z-10" />

      {/* 2. Small Floating Bokeh Hearts near outer edges */}
      <FloatingHearts count={8} />

      {/* 3. Tiny Rose Petals Drifting Gently */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { left: "8%", delay: "0s", dur: "4.2s", size: "w-3.5 h-4.5" },
          { left: "22%", delay: "1.4s", dur: "4.8s", size: "w-4 h-5" },
          { left: "78%", delay: "0.8s", dur: "4.4s", size: "w-3.5 h-4.5" },
          { left: "92%", delay: "2.1s", dur: "5.1s", size: "w-4 h-5" },
        ].map((p, idx) => (
          <div
            key={idx}
            className={`absolute -top-6 ${p.size} rounded-[50%_0_50%_50%] bg-gradient-to-br from-[#E9A7B8]/45 to-[#DFA9B7]/35 shadow-xs blur-[0.4px] animate-float-slow`}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.dur,
              transform: `rotate(${idx * 45}deg)`,
            }}
          />
        ))}
      </div>

      {/* 4. Small Delicate Butterflies in the Corners */}
      <div className="absolute top-6 left-6 pointer-events-none select-none hidden sm:block">
        <FlyingButterflyAccent direction="right" className="w-9 sm:w-11 h-auto opacity-70" />
      </div>
      <div className="absolute top-8 right-8 pointer-events-none select-none hidden sm:block">
        <FlyingButterflyAccent direction="left" className="w-9 sm:w-11 h-auto opacity-70" />
      </div>

      {/* 5. Delicate Miniature Rose Illustrations near lower corners */}
      <div className="absolute bottom-6 left-6 pointer-events-none select-none opacity-55 hidden sm:block">
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#DFA9B7]" fill="currentColor" aria-hidden="true">
          <path d="M16 4 C13 4 10 7 11 11 C8 11 6 13 6 16 C6 19 8 21 11 22 C11 26 14 28 16 29 C18 28 21 26 21 22 C24 21 26 19 26 16 C26 13 24 11 21 11 C22 7 19 4 16 4 Z" />
        </svg>
      </div>
      <div className="absolute bottom-6 right-6 pointer-events-none select-none opacity-55 hidden sm:block">
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-[#DFA9B7] -scale-x-100" fill="currentColor" aria-hidden="true">
          <path d="M16 4 C13 4 10 7 11 11 C8 11 6 13 6 16 C6 19 8 21 11 22 C11 26 14 28 16 29 C18 28 21 26 21 22 C24 21 26 19 26 16 C26 13 24 11 21 11 C22 7 19 4 16 4 Z" />
        </svg>
      </div>

      {/* 6. Subtle Golden Sparkles along borders */}
      <div className="absolute top-8 left-16 pointer-events-none select-none text-[#D6B16D]/60 text-lg animate-pulse">✦</div>
      <div className="absolute top-10 right-20 pointer-events-none select-none text-[#D6B16D]/60 text-base animate-pulse" style={{ animationDelay: "0.8s" }}>✨</div>
      <div className="absolute bottom-12 left-18 pointer-events-none select-none text-[#DFA9B7]/50 text-xl">♡</div>
      <div className="absolute bottom-8 right-16 pointer-events-none select-none text-[#D6B16D]/60 text-lg animate-pulse" style={{ animationDelay: "1.4s" }}>✦</div>

      {/* 7. Central Scrapbook Stationery Card with Subtle Rosy Glow & Washi Tape */}
      <div
        className={`relative w-full max-w-[420px] bg-[#FFFDF9] shadow-[0_16px_40px_rgba(100,37,54,0.12),0_0_24px_rgba(244,168,184,0.35)] border-2 border-[#DFA9B7] rounded-2xl sm:rounded-3xl px-5 sm:px-8 py-5 sm:py-7 text-center transition-all duration-300 z-20 ${
          isError ? "animate-pin-shake border-[#E0284F]/80 shadow-[0_16px_40px_rgba(224,40,79,0.25)]" : ""
        } ${isSuccess ? "scale-105 border-[#4CAF50] shadow-[0_20px_50px_rgba(76,175,80,0.3)]" : ""}`}
      >
        {/* Top Washi Tape */}
        <GinghamWashiTape variant="pink" className="-top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 z-20" />

        {/* Top Satin Ribbon Bow */}
        <div className="flex justify-center -mt-2 mb-1.5 pointer-events-none">
          <SatinRibbonBowWithJewel className="w-16 h-auto drop-shadow-xs" />
        </div>

        {/* Card Heading with Dainty Hearts */}
        <h1 className="font-display italic font-bold text-2xl sm:text-3xl text-[#642536] tracking-tight flex items-center justify-center gap-1.5">
          <span className="text-[#E9A7B8] font-hand text-xl">♡</span>
          <span>{birthdayContent.entrance.welcomeHeading}</span>
          <span className="text-[#E9A7B8] font-hand text-xl">♡</span>
        </h1>

        {/* Card Subtitle */}
        <p className="mt-1 font-sans text-xs sm:text-sm text-[#642536]/80 leading-relaxed">
          {birthdayContent.entrance.instructions}
        </p>

        {/* Hidden physical input for keyboard typing */}
        <input
          ref={inputRef}
          type="tel"
          pattern="[0-9]*"
          maxLength={4}
          value={pin}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "").slice(0, 4);
            setPin(val);
            if (val.length === 4) {
              verifyPin(val);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleUnlockClick();
            }
          }}
          className="sr-only"
          aria-label="Enter 4-digit PIN"
          autoFocus
        />

        {/* 4 Digit Boxes Display */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="mt-4 flex justify-center gap-2.5 sm:gap-3.5 cursor-pointer"
        >
          {[0, 1, 2, 3].map((index) => {
            const hasDigit = pin.length > index;
            const isCurrent = pin.length === index;
            return (
              <div
                key={index}
                className={`w-12 h-14 sm:w-14 sm:h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-200 ${
                  isSuccess
                    ? "border-[#4CAF50] bg-[#E8F5E9] text-[#2E7D32]"
                    : isError
                    ? "border-[#E0284F] bg-[#FFEBEE] text-[#C2185B]"
                    : isCurrent
                    ? "border-[#642536] bg-white ring-2 ring-[#642536]/20 shadow-xs"
                    : hasDigit
                    ? "border-[#DFA9B7] bg-white shadow-xs"
                    : "border-[#E5C2CC] bg-[#FFF8F2]"
                }`}
              >
                {hasDigit ? (
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#642536]">
                    ●
                  </span>
                ) : (
                  <span className="text-[#C4A4A0] text-sm font-bold">―</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Error / Status Feedback */}
        <div className="h-5 mt-2 flex items-center justify-center">
          {isError && (
            <p className="font-hand text-sm sm:text-base text-[#C2185B] animate-pulse">
              {birthdayContent.entrance.errorMessage}
            </p>
          )}
          {isSuccess && (
            <p className="font-hand text-base sm:text-lg text-[#2E7D32] font-bold animate-bounce">
              {birthdayContent.entrance.successMessage}
            </p>
          )}
        </div>

        {/* Unlock Button */}
        <button
          onClick={handleUnlockClick}
          disabled={isSuccess}
          className="mt-1 w-full py-3 sm:py-3.5 px-6 rounded-full bg-gradient-to-r from-[#642536] via-[#7B2E42] to-[#642536] text-white font-display italic text-lg sm:text-xl font-bold border border-[#D6B16D]/50 shadow-[0_4px_16px_rgba(100,37,54,0.3)] hover:shadow-[0_6px_22px_rgba(100,37,54,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
        >
          {birthdayContent.entrance.unlockButtonText}
        </button>

        {/* Touch-Friendly On-Screen Keypad for Mobile & Desktop */}
        <div className="mt-4 pt-3.5 border-t border-[#F0D5C5]/60 grid grid-cols-3 gap-2 max-w-[270px] mx-auto">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              className="h-10 sm:h-11 rounded-lg bg-white/95 hover:bg-[#FFF5F7] border border-[#ECD3CA] text-[#642536] font-display font-bold text-lg sm:text-xl shadow-2xs hover:border-[#DFA9B7] active:scale-95 transition-all cursor-pointer flex items-center justify-center"
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            onClick={handleClear}
            className="h-10 sm:h-11 rounded-lg bg-[#FAF0ED] hover:bg-[#F5E2DC] border border-[#ECD3CA] text-[#642536] font-sans text-xs font-semibold shadow-2xs active:scale-95 transition-all cursor-pointer flex items-center justify-center"
          >
            {birthdayContent.entrance.keypadClearText}
          </button>
          <button
            type="button"
            onClick={() => handleDigit("0")}
            className="h-10 sm:h-11 rounded-lg bg-white/95 hover:bg-[#FFF5F7] border border-[#ECD3CA] text-[#642536] font-display font-bold text-lg sm:text-xl shadow-2xs hover:border-[#D98297] active:scale-95 transition-all cursor-pointer flex items-center justify-center"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            aria-label="Backspace"
            className="h-10 sm:h-11 rounded-lg bg-[#FAF0ED] hover:bg-[#F5E2DC] border border-[#ECD3CA] text-[#642536] font-sans text-base font-bold shadow-2xs active:scale-95 transition-all cursor-pointer flex items-center justify-center"
          >
            ⌫
          </button>
        </div>

        {/* Scrapbook Pink Wax Seal flourish at bottom */}
        <div className="mt-3.5 flex justify-center pointer-events-none select-none">
          <PinkWaxSeal className="w-10 h-10 drop-shadow-xs" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STAGE 2 — INTERACTIVE GLOWING HEART WITH ANIMATED ARROW
───────────────────────────────────────────────────────────── */
export function GlowingHeartScreen({ onExplode }: { onExplode: () => void }) {
  const [isExploding, setIsExploding] = useState(false);

  // Particles for the heart explosion animation
  const particles = useRef(
    Array.from({ length: 48 }).map((_, i) => {
      const angle = (i / 48) * 2 * Math.PI + (Math.random() * 0.2 - 0.1);
      const distance = 140 + Math.random() * 260;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const size = 10 + Math.random() * 20;
      const colors = ["#FF69B4", "#FF1493", "#FFB6C1", "#FFD700", "#FFF0F5", "#FF3366"];
      const color = colors[i % colors.length];
      const isHeart = i % 2 === 0;
      const rotation = Math.random() * 720 - 360;
      return { id: i, tx, ty, size, color, isHeart, rotation };
    })
  ).current;

  const triggerSurprise = () => {
    if (isExploding) return;
    setIsExploding(true);
    // Let explosion animation play for 950ms before switching to video
    setTimeout(() => {
      onExplode();
    }, 950);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-radial from-[#2E0B20] via-[#1A0514] to-[#0D020A] px-4 overflow-hidden select-none">
      {/* Delicate floating golden stars and nebula glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#FF3366]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#FFD700]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Small floating twinkling hearts */}
        {[
          { top: "12%", left: "18%", size: "text-rose/50", delay: "0s" },
          { top: "22%", right: "20%", size: "text-amber-200/50", delay: "1.2s" },
          { bottom: "25%", left: "22%", size: "text-pink-300/40", delay: "2.1s" },
          { bottom: "18%", right: "16%", size: "text-rose/50", delay: "0.7s" },
          { top: "45%", left: "10%", size: "text-amber-200/40", delay: "1.8s" },
          { top: "50%", right: "12%", size: "text-pink-300/50", delay: "2.6s" },
        ].map((star, idx) => (
          <div
            key={idx}
            style={{ top: star.top, left: star.left, right: star.right, animationDelay: star.delay }}
            className={`absolute ${star.size} text-xl animate-pulse pointer-events-none select-none`}
          >
            ✦
          </div>
        ))}
      </div>

      {/* Top Heading */}
      <div className="relative z-20 text-center mb-14 sm:mb-20 transition-opacity duration-300">
        <h2 className="font-display italic font-bold text-2xl sm:text-4xl md:text-5xl text-[#FFE5EC] tracking-wide drop-shadow-[0_2px_16px_rgba(255,105,180,0.6)]">
          {birthdayContent.openingHeartAndVideo.glowingHeartHeading}
        </h2>
        <p className="mt-3 font-hand text-lg sm:text-2xl text-[#FFD6A5] tracking-wide drop-shadow-xs">
          {birthdayContent.openingHeartAndVideo.glowingHeartSubtitle}
        </p>
      </div>

      {/* Heart Container with Animated Arrow */}
      <div className="relative flex items-center justify-center">
        {/* Animated Arrow pointing directly at the heart from upper-left */}
        <div
          onClick={triggerSurprise}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") triggerSurprise();
          }}
          aria-label="Click arrow to activate surprise"
          className={`absolute -top-12 -left-20 sm:-top-16 sm:-left-28 z-30 flex flex-col items-center cursor-pointer group transition-all duration-300 ${isExploding ? "opacity-0 scale-50" : "animate-arrow-nudge"
            }`}
        >
          {/* Handwritten Helper Callout Badge */}
          <div className="bg-[#FFE4EC] text-[#7B1832] font-hand text-sm sm:text-base font-bold px-3 py-1 rounded-full shadow-[0_4px_12px_rgba(255,105,180,0.4)] border border-[#FF8DA8] mb-1 group-hover:scale-105 transition-transform whitespace-nowrap">
            {birthdayContent.openingHeartAndVideo.arrowHelperBadge}
          </div>

          {/* SVG Arrow pointing down-right directly at heart */}
          <svg
            viewBox="0 0 64 64"
            className="w-14 h-14 sm:w-18 sm:h-18 drop-shadow-[0_0_12px_rgba(255,215,0,0.8)] filter group-hover:drop-shadow-[0_0_18px_rgba(255,215,0,1)] transition-all"
            fill="none"
          >
            <path
              d="M12 12 Q28 28, 48 48"
              stroke="#FFD700"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Arrowhead */}
            <path
              d="M32 48 L48 48 L48 32"
              stroke="#FFD700"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Central Glowing Heart */}
        {!isExploding && (
          <button
            type="button"
            onClick={triggerSurprise}
            aria-label="Activate Birthday Surprise Heart"
            className="relative cursor-pointer group focus:outline-hidden"
          >
            <div className="relative w-48 h-44 sm:w-64 sm:h-58 flex items-center justify-center animate-heart-pulse group-hover:scale-110 transition-transform duration-300">
              {/* Outer Radiant Glow */}
              <div className="absolute inset-0 bg-[#FF3366]/30 rounded-full blur-2xl pointer-events-none group-hover:bg-[#FF3366]/50 transition-all" />

              {/* Glowing SVG Heart */}
              <svg
                viewBox="0 0 200 180"
                className="w-full h-full drop-shadow-[0_0_25px_rgba(255,105,180,0.9)] group-hover:drop-shadow-[0_0_40px_rgba(255,105,180,1)] transition-all"
              >
                <defs>
                  <radialGradient id="heartInnerGlow" cx="50%" cy="40%" r="55%">
                    <stop offset="0%" stopColor="#FFF0F5" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#FF69B4" stopOpacity="0.85" />
                    <stop offset="85%" stopColor="#FF1493" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#B30047" stopOpacity="1" />
                  </radialGradient>
                  <linearGradient id="heartStrokeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE4E1" />
                    <stop offset="50%" stopColor="#FF69B4" />
                    <stop offset="100%" stopColor="#FFD700" />
                  </linearGradient>
                </defs>

                <path
                  d="M100 165 C20 105, 5 50, 48 18 C78 -4, 98 22, 100 28 C102 22, 122 -4, 152 18 C195 50, 180 105, 100 165 Z"
                  fill="url(#heartInnerGlow)"
                  stroke="url(#heartStrokeGlow)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Sparkling highlight arcs along the upper curves */}
                <path
                  d="M50 35 C65 20, 85 24, 92 34"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <circle cx="56" cy="28" r="3" fill="#FFFFFF" opacity="0.9" />
                <circle cx="144" cy="28" r="2.5" fill="#FFFFFF" opacity="0.8" />
              </svg>
            </div>
          </button>
        )}

        {/* Heart Explosion Particles Stage */}
        {isExploding && (
          <div className="relative w-64 h-58 flex items-center justify-center">
            {/* Bright center burst flash */}
            <div className="absolute w-72 h-72 rounded-full bg-white animate-ping opacity-75" />

            {/* Radial Particles scattering */}
            {particles.map((p) => (
              <div
                key={p.id}
                style={
                  {
                    "--tx": `${p.tx}px`,
                    "--ty": `${p.ty}px`,
                    "--rot": `${p.rotation}deg`,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.isHeart ? "transparent" : p.color,
                    color: p.color,
                    boxShadow: p.isHeart ? "none" : `0 0 12px ${p.color}`,
                    animation: `particle-fade 0.9s cubic-bezier(0.1, 0.8, 0.2, 1) forwards`,
                  } as React.CSSProperties
                }
                className="absolute flex items-center justify-center pointer-events-none rounded-full"
              >
                {p.isHeart && (
                  <span className="text-xl font-bold select-none drop-shadow-[0_0_8px_currentColor]">
                    ♡
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inline styles for particle-fade */}
      <style>{`
        @keyframes particle-fade {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(var(--tx), var(--ty)) scale(0.2) rotate(var(--rot));
          }
        }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STAGE 3 — FULLSCREEN MP4 BIRTHDAY VIDEO PLAYER
───────────────────────────────────────────────────────────── */
export function BirthdayVideoScreen({
  onVideoEnd,
  onSkip,
}: {
  onVideoEnd: () => void;
  onSkip: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  // Play video on mount
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    // Start playing; modern browsers allow unmuted playback after user gesture (heart click)
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // If browser policy blocked unmuted autoplay, mute and retry
          vid.muted = true;
          setIsMuted(true);
          vid.play().then(() => setIsPlaying(true)).catch(() => setHasError(true));
        });
    }
  }, []);

  const toggleSound = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isMuted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleReplay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid.play();
    setIsPlaying(true);
  };

  const handleNaturalEnd = () => {
    setFadingOut(true);
    setTimeout(() => {
      onVideoEnd();
    }, 700);
  };

  const handleSkipNow = () => {
    setFadingOut(true);
    setTimeout(() => {
      onSkip();
    }, 400);
  };

  return (
    <div
      className={`fixed inset-0 z-50 w-screen h-screen flex flex-col items-center justify-center bg-black transition-opacity duration-700 select-none overflow-hidden ${fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
    >
      {/* Top Floating Control Bar */}
      <div className="absolute top-4 inset-x-4 sm:inset-x-8 z-30 flex items-center justify-between">
        {/* Sound Toggle Button */}
        <button
          onClick={toggleSound}
          type="button"
          aria-label={isMuted ? "Unmute sound" : "Mute sound"}
          className="inline-flex items-center gap-2 bg-black/60 hover:bg-black/80 text-white font-sans text-xs sm:text-sm px-4 py-2 rounded-full border border-white/20 backdrop-blur-md shadow-lg cursor-pointer transition-all hover:scale-105 active:scale-95"
        >
          <span className="text-base">{isMuted ? "🔇" : "🔊"}</span>
          <span className="font-medium">
            {isMuted
              ? birthdayContent.openingHeartAndVideo.soundOffLabel
              : birthdayContent.openingHeartAndVideo.soundOnLabel}
          </span>
        </button>

        {/* Action Controls: Replay & Skip to Scrapbook */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={handleReplay}
            type="button"
            aria-label="Replay video"
            className="inline-flex items-center gap-1.5 bg-black/60 hover:bg-black/80 text-white font-sans text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-full border border-white/20 backdrop-blur-md shadow-lg cursor-pointer transition-all hover:scale-105 active:scale-95"
          >
            <span>↻</span>
            <span className="hidden sm:inline font-medium">
              {birthdayContent.openingHeartAndVideo.replayButtonText}
            </span>
          </button>

          <button
            onClick={handleSkipNow}
            type="button"
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#7B1832] to-[#B83253] text-white font-display italic text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-full border border-[#FFD700]/50 backdrop-blur-md shadow-[0_4px_16px_rgba(184,50,83,0.5)] cursor-pointer transition-all hover:scale-105 active:scale-95"
          >
            <span>{birthdayContent.openingHeartAndVideo.continueButtonText}</span>
          </button>
        </div>
      </div>

      {/* Error Fallback */}
      {hasError ? (
        <div className="text-center p-8 bg-[#1A0514] border border-[#FF3366]/40 rounded-2xl max-w-md mx-auto">
          <p className="font-display italic text-2xl text-[#FFE5EC] mb-4">
            {birthdayContent.openingHeartAndVideo.errorHeading}
          </p>
          <p className="font-sans text-sm text-[#FFB6C1] mb-6">
            {birthdayContent.openingHeartAndVideo.errorSubtitle}
          </p>
          <button
            onClick={handleSkipNow}
            className="btn-burgundy !py-2.5 !px-6 cursor-pointer"
          >
            {birthdayContent.openingHeartAndVideo.errorButtonText}
          </button>
        </div>
      ) : (
        /* Video Player occupying full viewport (100vw × 100vh) maintaining exact aspect ratio without distortion */
        <div className="w-full h-full max-w-[100vw] max-h-[100vh] flex items-center justify-center overflow-hidden">
          <video
            ref={videoRef}
            src={birthdayContent.openingHeartAndVideo.videoSrc}
            playsInline
            controls={false}
            onEnded={handleNaturalEnd}
            onError={() => setHasError(true)}
            className="w-full h-full object-contain"
          />
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STAGE 3.5 — CINEMATIC VIDEO-TO-LANDING-PAGE TRANSITION
───────────────────────────────────────────────────────────── */
export function CinematicTransitionScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"in" | "hold" | "out">("in");
  const completedRef = useRef(false);

  const safeComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // Check reduced-motion setting
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const quickTimer = setTimeout(safeComplete, 1200);
      return () => clearTimeout(quickTimer);
    }

    // Step 1: Smooth fade in (0 -> 400ms)
    const holdTimer = setTimeout(() => {
      setPhase("hold");
    }, 400);

    // Step 2: Hold message until 2100ms, then begin smooth fade out
    const fadeOutTimer = setTimeout(() => {
      setPhase("out");
    }, 2100);

    // Step 3: Complete transition at 2700ms (approx 2.7 seconds total)
    const endTimer = setTimeout(() => {
      safeComplete();
    }, 2700);

    // Safety fallback (ensures landing page always displays)
    const fallbackTimer = setTimeout(() => {
      safeComplete();
    }, 3200);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(fadeOutTimer);
      clearTimeout(endTimer);
      clearTimeout(fallbackTimer);
    };
  }, [safeComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF2F4] via-[#FCEAE6] to-[#F9DDE3] px-6 text-center select-none overflow-hidden transition-opacity duration-700 ${
        phase === "out" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="region"
      aria-label="Welcome transition"
    >
      {/* Subtle Floating Hearts */}
      <FloatingHearts count={10} />

      {/* Gentle Floating Rose Petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { left: "15%", delay: "0s", dur: "3.5s", size: "w-4 h-5" },
          { left: "30%", delay: "0.8s", dur: "4s", size: "w-5 h-6" },
          { left: "55%", delay: "0.4s", dur: "3.8s", size: "w-4 h-5" },
          { left: "75%", delay: "1.2s", dur: "4.2s", size: "w-5 h-6" },
          { left: "85%", delay: "0.2s", dur: "3.6s", size: "w-3.5 h-4.5" },
        ].map((p, idx) => (
          <div
            key={idx}
            className={`absolute -top-6 ${p.size} rounded-[50%_0_50%_50%] bg-gradient-to-br from-[#FFA8BA]/60 to-[#F26D85]/50 shadow-xs blur-[0.5px] animate-float-slow`}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.dur,
              transform: `rotate(${idx * 45}deg)`,
            }}
          />
        ))}
      </div>

      {/* Golden Sparkles */}
      <div className="absolute top-1/4 left-1/5 text-[#E68A2E]/60 text-2xl animate-pulse pointer-events-none">✨</div>
      <div className="absolute bottom-1/4 right-1/5 text-[#E68A2E]/60 text-xl animate-pulse pointer-events-none" style={{ animationDelay: "0.5s" }}>✦</div>
      <div className="absolute top-1/3 right-1/4 text-[#FF699E]/50 text-xl animate-pulse pointer-events-none" style={{ animationDelay: "0.9s" }}>✨</div>
      <div className="absolute bottom-1/3 left-1/4 text-[#E68A2E]/50 text-base animate-pulse pointer-events-none" style={{ animationDelay: "1.2s" }}>✦</div>

      {/* Center Cinematic Message Card */}
      <div className="relative max-w-xl mx-auto flex flex-col items-center">
        {/* Gentle Animated Heart */}
        <div className="mb-6 relative flex items-center justify-center">
          <div className="absolute w-16 h-16 rounded-full bg-[#FF8DA1]/25 blur-md animate-ping" style={{ animationDuration: "2s" }} />
          <svg
            className="w-12 h-12 text-[#9B2544] animate-pulse drop-shadow-[0_4px_12px_rgba(155,37,68,0.3)] transition-transform duration-500"
            style={{ animationDuration: "1.6s" }}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* Exact Message */}
        <h2 className="font-display italic text-2xl sm:text-3xl md:text-4xl text-[#4A1521] font-bold tracking-wide leading-relaxed drop-shadow-xs px-4">
          {birthdayContent.openingHeartAndVideo.cinematicMessage}
        </h2>

        {/* Delicate decorative underline */}
        <div className="mt-4 flex items-center gap-2 text-[#9B2544]/40 text-sm">
          <span>—</span>
          <span>✦</span>
          <span>♡</span>
          <span>✦</span>
          <span>—</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   OPENING EXPERIENCE ORCHESTRATOR
───────────────────────────────────────────────────────────── */
export function OpeningExperience({
  stage,
  onStageChange,
  onComplete,
}: OpeningExperienceProps) {
  if (stage === "pin") {
    return <PinScreen onSuccess={() => onStageChange("heart")} />;
  }

  if (stage === "heart" || stage === "exploding") {
    return <GlowingHeartScreen onExplode={() => onStageChange("video")} />;
  }

  if (stage === "video") {
    return (
      <BirthdayVideoScreen
        onVideoEnd={() => onStageChange("transition")}
        onSkip={() => onStageChange("transition")}
      />
    );
  }

  if (stage === "transition") {
    return <CinematicTransitionScreen onComplete={onComplete} />;
  }

  return null;
}
