import React, { useRef, useState } from "react";
import { BotanicalCornerSpray } from "./OpeningExperience";

interface BirthdayVideoPageProps {
  videoSrc: string;
  onContinue: () => void;
  onBack?: () => void;
}

export function BirthdayVideoPage({
  videoSrc,
  onContinue,
  onBack,
}: BirthdayVideoPageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasEnded, setHasEnded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const handleReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setHasEnded(false);
    void el.play().catch(() => {});
  };

  return (
    <section
      aria-label="Birthday surprise video"
      className="bg-silk-paper bg-editorial-video relative min-h-[100svh] w-full flex flex-col justify-between overflow-x-clip px-5 sm:px-10 py-6 sm:py-8 select-none animate-cinema-reveal"
    >
      {/* Double champagne frame */}
      <div className="pointer-events-none fixed inset-3 sm:inset-5 rounded-[6px] border border-[#C9A97E]/34" aria-hidden="true" />
      <BotanicalCornerSpray corner="top-right" className="fixed top-0 right-0 w-28 sm:w-44 lg:w-52 opacity-75 pointer-events-none" />
      <BotanicalCornerSpray corner="bottom-left" className="fixed bottom-0 left-0 w-28 sm:w-44 lg:w-52 opacity-70 pointer-events-none hidden sm:block" />

      {/* Minimal Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between pb-4 border-b border-[#E3D3CD]/85">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="font-sans text-xs uppercase tracking-[0.2em] text-[#6E555B] hover:text-[#6B283A] transition-colors cursor-pointer"
          >
            ← Lock
          </button>
        ) : (
          <span />
        )}
        <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#8E5B66]">
          A Short Film · For You
        </span>
      </header>

      {/* Main Cinematic Video Stage */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-4xl py-6 sm:py-8 text-center">
        <div className="inline-flex items-center gap-3 mb-2.5">
          <span className="h-px w-8 bg-[#C9A97E]" aria-hidden="true" />
          <span className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#8E5B66]">
            Unlocked With Love
          </span>
          <span className="h-px w-8 bg-[#C9A97E]" aria-hidden="true" />
        </div>

        <h1 className="font-display italic font-medium text-3xl sm:text-5xl text-[#2F2024] tracking-tight">
          A Little Surprise Just for You
        </h1>

        <p className="mt-2.5 font-sans text-sm sm:text-base text-[#654F54] max-w-md mx-auto">
          {hasEnded
            ? "Ready whenever you are — step inside your birthday keepsake."
            : isPlaying
              ? "Enjoy the film — your Continue button appears at the end."
              : "Press play with your sound on when you're ready."}
        </p>

        {/* Museum Matboard Video Frame */}
        <div className="relative mx-auto mt-7 sm:mt-8 max-w-3xl">
          <div
            className="pointer-events-none absolute -inset-2.5 sm:-inset-3.5 rounded-[12px] border border-[#C9A97E]/48"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -inset-6 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(232,197,204,0.34)_0%,transparent_72%)] blur-xl"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[8px] bg-white p-2.5 sm:p-3.5 shadow-[0_28px_70px_-20px_rgba(47,32,36,0.28)] border border-[#E6D6CF]">
            {!videoError ? (
              <video
                ref={videoRef}
                src={videoSrc}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => {
                  setIsPlaying(false);
                  setHasEnded(true);
                }}
                onError={() => setVideoError(true)}
                className="block w-full aspect-video rounded-[4px] bg-[#211519] object-contain"
              >
                Your browser does not support video playback.
              </video>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center rounded-[4px] bg-[#FBF6F0] px-6 text-center">
                <p className="font-display italic text-xl text-[#2F2024]">
                  The birthday film couldn&apos;t load right now.
                </p>
                <p className="mt-2 font-sans text-sm text-[#6E555B]">
                  Continue below to open your birthday website.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Continue Button revealed after video ends */}
        <div className="mt-8 min-h-[58px] flex flex-col sm:flex-row items-center justify-center gap-3">
          {hasEnded || videoError ? (
            <>
              <button
                type="button"
                onClick={onContinue}
                className="btn-editorial animate-rise"
              >
                <span>Continue</span>
                <span aria-hidden="true">→</span>
              </button>
              {!videoError && (
                <button
                  type="button"
                  onClick={handleReplay}
                  className="btn-secondary !py-2.5 !px-5 animate-rise"
                >
                  Replay Film
                </button>
              )}
            </>
          ) : (
            <p className="font-hand text-xl text-[#8E5B66]">
              watch till the end to continue inside
            </p>
          )}
        </div>
      </div>

      {/* Minimal Bottom Caption */}
      <footer className="relative z-20 mx-auto w-full max-w-5xl pt-4 border-t border-[#E3D3CD]/85 flex items-center justify-between font-sans text-[11px] text-[#6E555B]">
        <span>No autoplay · full sound controls enabled</span>
        <span className="uppercase tracking-[0.2em] text-[#8E5B66]">Keepsake Film</span>
      </footer>
    </section>
  );
}
