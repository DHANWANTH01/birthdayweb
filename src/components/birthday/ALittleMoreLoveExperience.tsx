import React, { useState, useEffect, useRef, useCallback } from "react";
import { birthdayContent } from "@/data/birthdayContent";

interface ALittleMoreLoveExperienceProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Resolves a photo path from birthdayContent.js:
 * If the user enters a simple filename like "photo1.jpg", it prepends "/images/birthday-memories/".
 * If the user enters a full path like "/images/custom.jpg", it uses it directly.
 */
function resolvePhotoPath(path: string | undefined): string {
  if (!path || typeof path !== "string" || path.trim() === "") {
    return "/images/birthday-memories/memory-1.jpg";
  }
  const cleanPath = path.trim();
  if (
    cleanPath.startsWith("/") ||
    cleanPath.startsWith("http://") ||
    cleanPath.startsWith("https://")
  ) {
    return cleanPath;
  }
  return `/images/birthday-memories/${cleanPath}`;
}

export function ALittleMoreLoveExperience({
  isOpen,
  onClose,
}: ALittleMoreLoveExperienceProps) {
  const [currentScreen, setCurrentScreen] = useState<number>(1);
  const [letterOpened, setLetterOpened] = useState<boolean>(false);
  const [galleryIndex, setGalleryIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [forgiveChoice, setForgiveChoice] = useState<"yes" | "no" | null>(null);
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const [songProgress, setSongProgress] = useState<
    Record<string, { current: number; duration: number }>
  >({});
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Touch swipe support for gallery
  const touchStartXRef = useRef<number | null>(null);

  const content = birthdayContent.aLittleMoreLove;
  const photos = content.gallery?.photos || [];

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlayingSongId(null);
  }, []);

  // Reset or lock body scroll when opened
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setCurrentScreen(1);
      setLetterOpened(false);
      setGalleryIndex(0);
      setForgiveChoice(null);
      stopAudio();
    }
    return () => {
      document.body.style.overflow = "";
      stopAudio();
    };
  }, [isOpen, stopAudio]);

  // Stop audio if screen changes away from 8
  useEffect(() => {
    if (currentScreen !== 8) {
      stopAudio();
    }
  }, [currentScreen, stopAudio]);

  // Handle keyboard escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const goToNextScreen = (targetScreen: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentScreen(targetScreen);
      setIsAnimating(false);
    }, 250);
  };

  const handlePrevScreen = () => {
    if (currentScreen > 1) {
      goToNextScreen(currentScreen - 1);
    }
  };

  const restartExperience = () => {
    stopAudio();
    setLetterOpened(false);
    setGalleryIndex(0);
    setForgiveChoice(null);
    goToNextScreen(1);
  };

  const togglePlaySong = (songId: string, songSrc: string) => {
    if (playingSongId === songId && audioRef.current) {
      audioRef.current.pause();
      setPlayingSongId(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const audio = new Audio(songSrc);
    audio.preload = "metadata";
    audioRef.current = audio;
    setPlayingSongId(songId);

    audio.onloadedmetadata = () => {
      setSongProgress((prev) => ({
        ...prev,
        [songId]: {
          current: audio.currentTime,
          duration: audio.duration || 0,
        },
      }));
    };

    audio.ontimeupdate = () => {
      setSongProgress((prev) => ({
        ...prev,
        [songId]: {
          current: audio.currentTime,
          duration: audio.duration || 0,
        },
      }));
    };

    audio.onended = () => {
      setPlayingSongId(null);
      setSongProgress((prev) => ({
        ...prev,
        [songId]: {
          current: 0,
          duration: audio.duration || 0,
        },
      }));
    };

    audio.play().catch((err) => {
      console.warn("Audio playback error:", err);
      setPlayingSongId(null);
    });
  };

  const handleSeek = (songId: string, fraction: number) => {
    if (playingSongId === songId && audioRef.current) {
      const duration = audioRef.current.duration || 0;
      if (duration > 0) {
        audioRef.current.currentTime = fraction * duration;
      }
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const totalScreens = 8;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="A Little More Love"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-black/60 backdrop-blur-md transition-all duration-300"
    >
      {/* Click outside backdrop */}
      <div
        className="fixed inset-0 pointer-events-auto"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main Experience Card */}
      <div
        className={`relative z-10 w-full max-w-lg sm:max-w-xl mx-auto my-auto rounded-3xl bg-gradient-to-b from-[#FFFDFE] via-[#FAF4F8] to-[#F5ECF3] shadow-[0_20px_60px_-15px_rgba(74,21,33,0.35)] border border-white/60 overflow-hidden flex flex-col transition-all duration-300 ${isAnimating ? "opacity-60 scale-[0.98]" : "opacity-100 scale-100"
          }`}
      >
        {/* Ambient Floating Hearts & Sparkles Background in Modal */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <span className="absolute top-[8%] left-[6%] text-[#E87A90]/35 text-xl animate-float">♡</span>
          <span className="absolute top-[18%] right-[8%] text-[#E87A90]/35 text-2xl animate-float" style={{ animationDelay: "1.2s" }}>♡</span>
          <span className="absolute bottom-[14%] left-[8%] text-[#E87A90]/30 text-xl animate-float" style={{ animationDelay: "2s" }}>♡</span>
          <span className="absolute bottom-[10%] right-[6%] text-[#E87A90]/30 text-2xl animate-float" style={{ animationDelay: "0.8s" }}>♡</span>
          <span className="absolute top-[12%] right-[22%] text-[#C59B27]/40 text-xs animate-twinkle">✦</span>
          <span className="absolute top-[32%] left-[10%] text-[#C59B27]/40 text-xs animate-twinkle" style={{ animationDelay: "1.5s" }}>✦</span>
          <span className="absolute bottom-[24%] right-[14%] text-[#D4AF37]/45 text-sm animate-twinkle pointer-events-none">✨</span>
        </div>

        {/* Top Header Bar: Navigation, Progress Dots & Close Button */}
        <div className="relative z-20 flex items-center justify-between px-5 pt-4 pb-2 border-b border-[#F0DDE4]/60">
          {currentScreen > 1 ? (
            <button
              type="button"
              onClick={handlePrevScreen}
              className="text-[#8A2B43] hover:text-[#5E182A] text-sm font-medium flex items-center gap-1 transition-colors px-2 py-1 rounded-full hover:bg-white/60 cursor-pointer"
              aria-label="Previous screen"
            >
              <span>←</span>
              <span className="hidden sm:inline text-xs">Back</span>
            </button>
          ) : (
            <div className="w-12" />
          )}

          {/* Emotional Top Emojis & Screen Progress Dots */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-base sm:text-lg select-none mb-1">
              <span>🥺</span>
              <span>💌</span>
              <span>🩹</span>
            </div>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalScreens }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx + 1 === currentScreen
                    ? "w-5 bg-[#7E2D4A]"
                    : idx + 1 < currentScreen
                      ? "w-2 bg-[#DDA4B3]"
                      : "w-1.5 bg-[#E8CBD4]"
                    }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 hover:bg-white border border-[#EAC8D2] text-[#8A2B43] flex items-center justify-center text-sm font-semibold shadow-xs hover:scale-105 transition-all cursor-pointer"
            aria-label="Close experience"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="relative z-10 flex-1 px-6 sm:px-10 py-6 sm:py-8 flex flex-col items-center justify-center text-center min-h-[440px] sm:min-h-[480px]">
          {/* ─────────────────────────────────────────────────────────────
              SCREEN 1: OPENING (German Shepherd Plush holding "I'm Sorry")
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 1 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 mb-4 drop-shadow-[0_10px_20px_rgba(74,21,33,0.18)] animate-float">
                <img
                  src="/images/placeholders/gs-plush-sorry.png"
                  alt="German Shepherd plush toy holding I'm Sorry sign"
                  className="w-full h-full object-contain rounded-2xl select-none"
                  onError={(e) => {
                    e.currentTarget.src = "/images/placeholders/german-shepherd-clean.png";
                  }}
                />
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3A1423] tracking-tight drop-shadow-xs">
                {content.screen1.heading}
              </h2>

              <p className="font-hand italic text-lg sm:text-xl text-[#8E435E] mt-2 mb-6 sm:mb-8 font-medium">
                {content.screen1.subtitle}
              </p>

              <button
                type="button"
                onClick={() => goToNextScreen(2)}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base sm:text-lg font-medium shadow-[0_8px_20px_rgba(67,35,87,0.35)] hover:shadow-[0_10px_25px_rgba(67,35,87,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>{content.screen1.buttonText}</span>
              </button>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              SCREEN 2: FIRST EMOTIONAL MESSAGE (Two comforting characters)
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 2 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 mb-4 drop-shadow-[0_8px_20px_rgba(74,21,33,0.15)] animate-float">
                <img
                  src="/images/placeholders/comforting-characters.png"
                  alt="Two cute characters comforting each other"
                  className="w-full h-full object-contain rounded-2xl select-none"
                  onError={(e) => {
                    e.currentTarget.src = "/images/placeholders/gs-plush-sorry.png";
                  }}
                />
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3A1423] tracking-tight drop-shadow-xs">
                {content.screen2.heading}
              </h2>

              <p className="font-hand italic text-lg sm:text-xl text-[#7E2D4A] mt-3 mb-6 sm:mb-8 max-w-md leading-relaxed font-medium">
                {content.screen2.message}
              </p>

              <button
                type="button"
                onClick={() => goToNextScreen(3)}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>{content.screen2.buttonText}</span>
              </button>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              SCREEN 3: SECOND EMOTIONAL MESSAGE (Sad Apologetic Panda)
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 3 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 mb-4 drop-shadow-[0_8px_20px_rgba(74,21,33,0.15)] animate-float">
                <img
                  src="/images/placeholders/sad-apologetic-panda.png"
                  alt="Cute sad apologetic panda with puppy eyes"
                  className="w-full h-full object-contain rounded-2xl select-none"
                  onError={(e) => {
                    e.currentTarget.src = "/images/placeholders/gs-plush-sorry.png";
                  }}
                />
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3A1423] tracking-tight drop-shadow-xs">
                {content.screen3.heading}
              </h2>

              <p className="font-hand italic text-lg sm:text-xl text-[#7E2D4A] mt-3 mb-6 sm:mb-8 max-w-md leading-relaxed font-medium">
                {content.screen3.message}
              </p>

              <button
                type="button"
                onClick={() => goToNextScreen(4)}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>{content.screen3.buttonText}</span>
              </button>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              SCREEN 4: THIRD EMOTIONAL MESSAGE (There's No Ego When It Comes to You)
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 4 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 mb-3 drop-shadow-[0_8px_20px_rgba(74,21,33,0.15)] animate-float">
                <img
                  src="/images/placeholders/gentle-character-ego.png"
                  alt="Supportive cute character radiating warmth"
                  className="w-full h-full object-contain rounded-2xl select-none"
                  onError={(e) => {
                    e.currentTarget.src = "/images/placeholders/sad-apologetic-panda.png";
                  }}
                />
              </div>

              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#3A1423] tracking-tight drop-shadow-xs">
                {content.screen4.heading}
              </h2>

              <p className="font-hand italic text-base sm:text-lg text-[#7E2D4A] mt-3 mb-6 sm:mb-7 max-w-md leading-relaxed font-medium">
                {content.screen4.message}
              </p>

              <button
                type="button"
                onClick={() => goToNextScreen(5)}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>{content.screen4.buttonText}</span>
              </button>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              SCREEN 5: PERSONAL LETTER REVEAL (Envelope & Letter with Kitten)
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 5 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in">
              {!letterOpened ? (
                /* Envelope View */
                <div
                  onClick={() => setLetterOpened(true)}
                  className="group cursor-pointer flex flex-col items-center justify-center my-auto transition-transform hover:scale-102"
                >
                  <div className="relative w-64 sm:w-72 aspect-[4/3] rounded-2xl bg-gradient-to-b from-[#FCE8ED] via-[#F8DCE3] to-[#F2CAD5] border-2 border-[#E5B5C1] shadow-[0_15px_35px_rgba(74,21,33,0.18)] p-4 flex flex-col justify-between overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-1/2 border-b border-[#DDA4B3]/40 bg-[#FFF2F5]/40" />

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-[#A0354E] via-[#85253C] to-[#5C1325] border-2 border-[#DDA4B3] shadow-md flex items-center justify-center text-xl text-white group-hover:scale-110 transition-transform">
                      💌
                    </div>

                    <div className="text-right text-xs text-[#8A2B43] font-hand font-semibold">
                      For: Kaavanya ♡
                    </div>
                    <div className="text-center font-hand text-sm text-[#8A2B43] font-bold">
                      Tap to open
                    </div>
                  </div>

                  <p className="mt-4 font-display font-medium text-sm sm:text-base text-[#6E2238] animate-pulse">
                    {content.letter.envelopePrompt}
                  </p>
                </div>
              ) : (
                /* Revealed Letter View */
                <div className="flex flex-col items-center w-full max-w-md animate-fade-in">
                  <div className="relative w-full rounded-2xl bg-[#FFFDF8] border border-[#F2D7DE] shadow-[0_12px_30px_rgba(74,21,33,0.14)] p-6 sm:p-7 text-left">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#3A1423] mb-3">
                      {content.letter.letterHeading}
                    </h3>

                    <div className="space-y-2.5 font-hand text-base sm:text-lg text-[#521C2B] leading-relaxed">
                      {content.letter.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>

                    <div className="mt-4 text-right font-hand font-bold text-base sm:text-lg text-[#8A2B43]">
                      {content.letter.signature}
                    </div>
                  </div>

                  {/* Cute Kitten with Flowers Sitting Underneath Letter */}
                  <div className="relative -mt-3 flex items-center justify-center">
                    <img
                      src="/images/placeholders/kitten-with-flowers.png"
                      alt="Cute kitten holding bouquet of flowers"
                      className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-md animate-float select-none"
                      onError={(e) => {
                        e.currentTarget.src = "/images/placeholders/gs-plush-sorry.png";
                      }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => goToNextScreen(6)}
                    className="mt-3 group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <span>{content.letter.buttonText}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              SCREEN 6: MEMORIES GALLERY (Interactive Polaroid Carousel)
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 6 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3A1423] tracking-tight drop-shadow-xs">
                {content.gallery.heading}
              </h2>

              <p className="font-hand italic text-lg sm:text-xl text-[#8E435E] mt-1 mb-4 font-medium">
                {content.gallery.subtitle}
              </p>

              {/* Layered Polaroid Photo Fan */}
              {photos.length > 0 && (
                <div
                  className="relative w-full max-w-sm sm:max-w-md h-56 sm:h-64 my-2 flex items-center justify-center cursor-grab select-none"
                  onTouchStart={(e) => {
                    const firstTouch = e.touches[0];
                    if (firstTouch) {
                      touchStartXRef.current = firstTouch.clientX;
                    }
                  }}
                  onTouchEnd={(e) => {
                    const lastTouch = e.changedTouches[0];
                    if (touchStartXRef.current !== null && lastTouch) {
                      const deltaX = lastTouch.clientX - touchStartXRef.current;
                      if (deltaX > 40) {
                        setGalleryIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1));
                      } else if (deltaX < -40) {
                        setGalleryIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0));
                      }
                    }
                    touchStartXRef.current = null;
                  }}
                >
                  {photos.map((item, idx) => {
                    const activeIdx = Math.min(galleryIndex, photos.length - 1);
                    const isActive = idx === activeIdx;
                    const offset = idx - activeIdx;

                    let transformClass = "scale-85 opacity-40 z-0 pointer-events-none";
                    let zIndex = 0;
                    if (isActive) {
                      transformClass = "scale-100 opacity-100 z-20 shadow-[0_15px_30px_rgba(74,21,33,0.22)]";
                      zIndex = 20;
                    } else if (Math.abs(offset) === 1) {
                      transformClass = offset > 0
                        ? "translate-x-16 sm:translate-x-20 rotate-6 scale-90 opacity-70 z-10"
                        : "-translate-x-16 sm:-translate-x-20 -rotate-6 scale-90 opacity-70 z-10";
                      zIndex = 10;
                    } else {
                      transformClass = offset > 0
                        ? "translate-x-28 rotate-12 scale-75 opacity-0 pointer-events-none"
                        : "-translate-x-28 -rotate-12 scale-75 opacity-0 pointer-events-none";
                    }

                    return (
                      <div
                        key={idx}
                        onClick={() => setGalleryIndex(idx)}
                        style={{ zIndex }}
                        className={`absolute w-44 sm:w-52 bg-white p-2.5 pb-4 rounded-xl shadow-lg border border-[#F2CAD5] transition-all duration-300 cursor-pointer ${transformClass}`}
                      >
                        <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#FCE8ED]">
                          <img
                            src={resolvePhotoPath(item.image)}
                            alt={item.caption || `Memory photo ${idx + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.src = "/images/birthday-memories/memory-1.jpg";
                            }}
                          />
                        </div>
                        <p className="mt-2 text-center font-hand text-xs sm:text-sm text-[#5E182A] font-semibold truncate px-1">
                          {item.caption}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Gallery Navigation Controls & Dots */}
              {photos.length > 1 && (
                <div className="flex items-center gap-3 mt-3 mb-3">
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryIndex((prev) =>
                        prev > 0 ? prev - 1 : photos.length - 1
                      )
                    }
                    className="w-7 h-7 rounded-full bg-white/80 hover:bg-white border border-[#E5B5C1] text-[#7A1E34] text-xs font-bold shadow-xs hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
                    aria-label="Previous photo"
                  >
                    ◀
                  </button>

                  <div className="flex items-center gap-1.5">
                    {photos.map((_, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => setGalleryIndex(pIdx)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${pIdx === Math.min(galleryIndex, photos.length - 1)
                          ? "w-5 bg-[#7E2D4A]"
                          : "w-2 bg-[#DDA4B3]"
                          }`}
                        aria-label={`View photo ${pIdx + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setGalleryIndex((prev) =>
                        prev < photos.length - 1 ? prev + 1 : 0
                      )
                    }
                    className="w-7 h-7 rounded-full bg-white/80 hover:bg-white border border-[#E5B5C1] text-[#7A1E34] text-xs font-bold shadow-xs hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
                    aria-label="Next photo"
                  >
                    ▶
                  </button>
                </div>
              )}

              {/* Frosted Quote Capsule */}
              {content.gallery.quote && (
                <div className="max-w-md px-4 py-2 rounded-full bg-white/70 border border-[#F0D5DA] shadow-xs text-center mb-5">
                  <p className="font-hand text-xs sm:text-sm text-[#7E2D4A] italic font-medium">
                    "{content.gallery.quote}"
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => goToNextScreen(7)}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>{content.gallery.buttonText}</span>
              </button>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              FINAL SCREEN: CELEBRATION (Warm emotional closing)
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 7 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in">
              <div className="flex items-center gap-2 text-3xl sm:text-4xl mb-3 animate-bounce">
                <span>🎂</span>
                <span>✨</span>
                <span>💖</span>
                <span>🎉</span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3A1423] tracking-tight drop-shadow-xs mb-3">
                {content.finalScreen.heading}
              </h2>

              <div className="max-w-md bg-white/75 border border-[#F0D5DA] rounded-2xl p-5 sm:p-6 shadow-[0_8px_25px_rgba(74,21,33,0.12)] mb-6 text-center">
                <p className="font-hand text-base sm:text-lg text-[#6E1C32] leading-relaxed font-medium">
                  {content.finalScreen.message}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                <button
                  type="button"
                  onClick={restartExperience}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-[#FFF5F7] border border-[#E5B5C1] text-[#7A1E34] text-sm font-semibold shadow-xs hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <span>{content.finalScreen.replayButtonText}</span>
                </button>

                <button
                  type="button"
                  onClick={() => goToNextScreen(8)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <span>{content.finalScreen.nextButtonText || "Next →"}</span>
                </button>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              SCREEN 8: ONE LAST CHANCE ❤️ (Final Chapter of A Little More Love)
             ───────────────────────────────────────────────────────────── */}
          {currentScreen === 8 && (
            <div className="flex flex-col items-center justify-center w-full animate-fade-in max-w-lg mx-auto">
              {/* Cute Teddy Bear Emoji */}
              <div className="text-4xl sm:text-5xl mb-2 select-none animate-float drop-shadow-xs">
                🧸
              </div>

              {/* Screen Title */}
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3A1423] tracking-tight drop-shadow-xs mb-3">
                {content.screen8?.heading || "One Last Chance ❤️"}
              </h2>

              {/* Main Emotional Message Card */}
              <div className="w-full bg-white/80 border border-[#F0D5DA] rounded-2xl p-5 sm:p-6 shadow-[0_8px_25px_rgba(74,21,33,0.12)] mb-4 text-center">
                <p className="font-hand text-lg sm:text-xl text-[#6E1C32] leading-relaxed font-medium">
                  {content.screen8?.message ||
                    "One last chance, please... Will you forgive me and be happy like before?"}
                </p>
                <p className="font-sans font-bold text-xl sm:text-2xl text-[#7E2D4A] mt-3">
                  {content.screen8?.loveSignOff || "Love u ❤️"}
                </p>
              </div>

              {/* YES and NO Buttons */}
              <div className="flex items-center justify-center gap-3 w-full mb-3">
                <button
                  type="button"
                  onClick={() => setForgiveChoice("yes")}
                  className={`inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-base font-semibold transition-all duration-200 cursor-pointer ${forgiveChoice === "yes"
                    ? "bg-[#7E2D4A] text-white shadow-md ring-2 ring-[#7E2D4A]/50 scale-105"
                    : "bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white shadow-md hover:scale-105 active:scale-95"
                    }`}
                >
                  <span>{content.screen8?.yesButtonText || "YES ❤️"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setForgiveChoice("no")}
                  className={`inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-base font-semibold transition-all duration-200 cursor-pointer ${forgiveChoice === "no"
                    ? "bg-[#DDA4B3] text-[#4A1423] shadow-md ring-2 ring-[#7E2D4A]/40 scale-105"
                    : "bg-white hover:bg-[#FFF5F7] border border-[#E5B5C1] text-[#7A1E34] shadow-xs hover:scale-105 active:scale-95"
                    }`}
                >
                  <span>{content.screen8?.noButtonText || "NO 🥺"}</span>
                </button>
              </div>

              {/* Response Feedback for YES / NO */}
              {forgiveChoice === "yes" && (
                <div className="w-full bg-[#FFF5F7] border border-[#F2C2CF] rounded-2xl p-4 sm:p-5 shadow-xs mb-4 text-center animate-fade-in">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#7A1E34] mb-1">
                    {content.screen8?.yesHeading || "You clicked YES! ❤️"}
                  </h3>
                  <p className="font-hand text-base sm:text-lg text-[#5E182A] font-medium leading-relaxed">
                    {content.screen8?.yesMessage ||
                      "Please tell me on Snapchat that you clicked YES."}
                  </p>
                </div>
              )}

              {forgiveChoice === "no" && (
                <div className="w-full bg-white/85 border border-[#EAC8D2] rounded-2xl p-4 sm:p-5 shadow-xs mb-4 text-center animate-fade-in">
                  <p className="font-hand text-base sm:text-lg text-[#6E1C32] font-medium leading-relaxed">
                    {content.screen8?.noMessage ||
                      "I'll always cherish our memories. ❤️"}
                  </p>
                </div>
              )}

              {/* Section Divider */}
              <div className="w-full border-t border-[#F0DDE4]/80 my-4" />

              {/* Favourite Song Memories Section */}
              <div className="w-full">
                <h3 className="font-display font-bold text-base sm:text-lg text-[#3A1423] tracking-tight mb-3 text-center">
                  {content.screen8?.songsSectionTitle ||
                    "Our Favourite Song Memories 🎵"}
                </h3>

                <div className="w-full flex flex-col gap-2.5 mb-6">
                  {(
                    content.screen8?.songs || [
                      { id: "song-1", title: "Yaaradiyo", src: "/audio/yaaradiyo.mp3" },
                      { id: "song-2", title: "Marudaani", src: "/audio/marudaani.mp3" },
                      {
                        id: "song-3",
                        title: "Thaaramae Thaaramae",
                        src: "/audio/thaaramae-thaaramae.mp3",
                      },
                      {
                        id: "song-4",
                        title: "Kannaana Kanne",
                        src: "/audio/kannaana-kanne.mp3",
                      },
                    ]
                  ).map((song, index) => {
                    const isPlaying = playingSongId === song.id;
                    const progress = songProgress[song.id] || { current: 0, duration: 0 };
                    const progressPercent =
                      progress.duration > 0
                        ? (progress.current / progress.duration) * 100
                        : 0;

                    return (
                      <div
                        key={song.id}
                        className={`w-full rounded-2xl border transition-all duration-200 p-3 sm:p-3.5 ${isPlaying
                          ? "bg-[#FFF8FA] border-[#DDA4B3] shadow-sm"
                          : "bg-white/80 hover:bg-white border-[#F0DDE4] shadow-2xs"
                          }`}
                      >
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <div className="flex items-center gap-2.5 text-left truncate">
                            <span className="w-6 h-6 rounded-full bg-[#FAF0F3] text-[#7A1E34] text-xs font-bold flex items-center justify-center shrink-0">
                              {index + 1}
                            </span>
                            <span className="font-sans font-semibold text-sm sm:text-base text-[#3A1423] truncate">
                              {song.title}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => togglePlaySong(song.id, song.src)}
                            aria-label={isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
                            className="w-8 h-8 rounded-full bg-[#7E2D4A] hover:bg-[#5E182A] text-white flex items-center justify-center text-xs shadow-xs hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
                          >
                            {isPlaying ? "⏸" : "▶"}
                          </button>
                        </div>

                        {/* Interactive Progress Bar & Timers */}
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] sm:text-xs text-[#8E435E] w-8 text-right">
                            {formatTime(progress.current)}
                          </span>

                          <div
                            onClick={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              const fraction = Math.max(
                                0,
                                Math.min(1, (e.clientX - rect.left) / rect.width)
                              );
                              handleSeek(song.id, fraction);
                            }}
                            className="relative flex-1 h-2 bg-[#F3D5DE] rounded-full overflow-hidden cursor-pointer group"
                          >
                            <div
                              className="h-full bg-gradient-to-r from-[#7E2D4A] to-[#A33B5F] rounded-full transition-all duration-100"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>

                          <span className="font-mono text-[10px] sm:text-xs text-[#8E435E] w-8">
                            {formatTime(progress.duration)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Actions: Replay & Close */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                <button
                  type="button"
                  onClick={restartExperience}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-[#FFF5F7] border border-[#E5B5C1] text-[#7A1E34] text-sm font-semibold shadow-xs hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <span>{content.screen8?.replayButtonText || "Replay Experience ↺"}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#4E3166] via-[#432357] to-[#391B4D] hover:from-[#5C3B78] hover:to-[#452960] text-white text-base font-medium shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <span>{content.screen8?.closeButtonText || "Return to Scrapbook ♡"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
