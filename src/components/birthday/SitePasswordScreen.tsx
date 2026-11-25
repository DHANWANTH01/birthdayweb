import { useState, useRef, useEffect, type FormEvent } from "react";
import { Eye, EyeOff, Lock, Sparkles, Heart } from "lucide-react";
import { loginServerFn } from "@/lib/auth";
import {
  FloatingHearts,
  PinkWaxSeal,
  GinghamWashiTape,
  SatinRibbonBowWithJewel,
} from "./decor";

interface SitePasswordScreenProps {
  onSuccess: () => void;
}

export function SitePasswordScreen({ onSuccess }: SitePasswordScreenProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!password.trim() || isLoading) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await loginServerFn({ data: { password: password.trim() } });

      if (response && response.success) {
        setIsLoading(false);
        onSuccess();
      } else {
        setIsLoading(false);
        setErrorMessage(response?.error || "Oops! That's not the right secret. Try again ♡");
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 600);
        inputRef.current?.select();
      }
    } catch (err) {
      setIsLoading(false);
      setErrorMessage("Oops! That's not the right secret. Try again ♡");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF5F7] via-[#FCE9E9] to-[#F8DDE5] px-4 select-none">
      {/* Floating background ambient hearts & sparkles */}
      <FloatingHearts count={16} />

      {/* Decorative ambient background blur orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#FAD2E1]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#F7C1D1]/40 blur-3xl" />

      {/* Central Romantic Scrapbook Password Card */}
      <div
        className={`relative z-10 w-full max-w-[440px] rounded-2xl border-2 border-[#E8B8C2] bg-[#FFFDFB]/95 p-6 sm:p-10 shadow-[0_16px_40px_rgba(74,21,33,0.12)] backdrop-blur-md transition-all duration-300 ${
          isShaking ? "animate-pin-shake" : ""
        }`}
      >
        {/* Top Decorative Washi Tape */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
          <GinghamWashiTape variant="pink" className="w-32 h-6" />
        </div>

        {/* Decorative Top Center Wax Seal & Bow */}
        <div className="flex flex-col items-center justify-center pt-2 mb-4">
          <div className="relative mb-2">
            <PinkWaxSeal className="w-16 h-16 drop-shadow-md" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
              <SatinRibbonBowWithJewel className="w-16 h-auto" />
            </div>
          </div>
        </div>

        {/* Headings */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F9E2EA] border border-[#DEABB7] text-[#7B1832] text-xs font-semibold tracking-wider uppercase mb-2 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B83855]" />
            <span>Protected Birthday Experience</span>
          </div>
          <h1 className="font-display italic font-bold text-2xl sm:text-3xl text-[#4A0E17] tracking-tight">
            A Little Secret Awaits You ♡
          </h1>
          <p className="mt-2 font-sans text-xs sm:text-sm text-[#7B1832]/85 font-medium leading-relaxed">
            This little world is made for someone special.
          </p>
        </div>

        {/* Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="site-password"
              className="block font-sans text-xs font-semibold text-[#5C1428] tracking-wide"
            >
              Enter the Secret Password
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#DEABB7]">
                <Lock className="w-4 h-4 text-[#A82845]" />
              </div>
              <input
                ref={inputRef}
                id="site-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                disabled={isLoading}
                placeholder="Enter password..."
                autoComplete="current-password"
                className="w-full rounded-xl border border-[#DEABB7] bg-white/90 py-3 pl-10 pr-11 font-sans text-sm text-[#4A0E17] placeholder:text-[#DEABB7] shadow-inner outline-none transition-all focus:border-[#A82845] focus:ring-2 focus:ring-[#F8BBD0]/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#A82845] hover:text-[#7B1832] transition-colors cursor-pointer focus:outline-none"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="flex items-center gap-1.5 rounded-lg border border-[#E57373]/40 bg-[#FFEBEE] px-3 py-2 text-xs text-[#C62828] font-medium animate-fadeIn">
              <Heart className="w-3.5 h-3.5 fill-[#C62828] shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Unlock Button */}
          <button
            type="submit"
            disabled={isLoading || !password.trim()}
            className="w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-[#7B1832] via-[#94203E] to-[#7B1832] py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                <span>Verifying Secret...</span>
              </>
            ) : (
              <>
                <span>Unlock Little World ✨</span>
                <Heart className="w-4 h-4 fill-white" />
              </>
            )}
          </button>
        </form>

        {/* Footer delicate hint */}
        <p className="mt-5 text-center font-hand text-sm text-[#7B1832]/70 italic">
          made with all my heart ♡
        </p>
      </div>
    </div>
  );
}
