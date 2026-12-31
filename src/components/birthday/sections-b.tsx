import { useCallback, useEffect, useRef, useState } from "react";
import { Replace, Trash2 } from "lucide-react";
import { birthdayContent } from "@/data/birthdayContent";
import { useSharedData } from "@/lib/use-shared-data";
import { SharedPhotoUploadModal } from "./SharedScrapbookControls";
import {
  surprise,
  letter,
  finale,
  interactiveNotes,
  MUSIC_SRC,
  FRIEND_NAME,
} from "@/content/birthday";
import {
  Reveal,
  SectionTitle,
  WashiTape,
  GinghamWashiTape,
  WaxSeal,
  ConfettiShower,
  Sparkle,
  Heart,
  BotanicalDoodle,
  PawPrint,
  SmileySticker,
  SpiralBindingHoles,
  CrescentMoonStars,
  SatinRibbonBowWithJewel,
  CherryBlossomBranch,
  FairyAngel,
  GlowingHeartArch,
  WoodenClothespin,
  PinkWaxSeal,
  PolaroidFlowerSprig,
} from "./decor";
import { ALittleMoreLoveExperience } from "./ALittleMoreLoveExperience";

/* ─────────────────────────────────────────────────────────────
   5. INTERACTIVE NOTES (Reasons You're Loved - 3D Flip Notes)
───────────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────────
   5. LITTLE REASONS YOU'RE CHERISHED (Varied 3D Flip Notes)
   - Matches Reference Panel 4 exactly:
     1. Heart Card: "Your Laugh ♡" (with smiley sticker & ribbon)
     2. Spiral Notebook: "Your Kindness ♡" (with ring holes & dried flower)
     3. Envelope Note: "Our Inside Jokes ♡" (with scalloped flap & red seal)
     4. Polaroid Card: "Dog Mom Energy ♡" (with German Shepherd photo & paw doodle)
     5. Torn Parchment: "The Ordinary Days ♡" (with 3D latte art coffee cup)
     6. Scalloped Cloud: "All the Little Things ♡" (with crescent moon & gold stars)
   - Surrounded by hanging lantern, flower bouquet, and antique books
   - Smooth 3D interactive flip revealing heartfelt personal messages on reverse
───────────────────────────────────────────────────────────── */
export function StickyNotes() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  };

  const reasonsData = birthdayContent.reasons.notes;

  return (
    <section id="reasons" className="relative scroll-mt-16 px-4 sm:px-8 md:px-12 py-14 sm:py-18 bg-[#F4E6E6] bg-silk-paper overflow-hidden select-none">
      {/* Subtle Champagne Hairline Border */}
      <div className="absolute inset-2.5 sm:inset-4 rounded-2xl border border-[#C6A36A]/28 pointer-events-none z-10" />

      {/* Subtle Corner Botanical Sprigs (hidden on phones so headings never collide) */}
      <div className="hidden sm:block absolute top-4 left-4 sm:top-6 sm:left-8 pointer-events-none z-10 opacity-75">
        <PolaroidFlowerSprig className="w-16 sm:w-20 h-auto -rotate-12" />
      </div>
      <div className="hidden sm:block absolute top-4 right-4 sm:top-6 sm:right-8 pointer-events-none z-10 opacity-75 -scale-x-100">
        <PolaroidFlowerSprig className="w-16 sm:w-20 h-auto -rotate-12" />
      </div>

      {/* Section Container */}
      <div className="relative z-20 mx-auto w-full max-w-[1380px] 2xl:max-w-[1520px]">
        {/* Section Header: Title & Subtitle Banner */}
        <Reveal className="text-center mb-8 sm:mb-10">
          <div className="flex flex-col items-center justify-center">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="text-[#C9A97E] text-xl font-normal">✦</span>
              <h2 className="font-display italic font-medium text-3xl sm:text-5xl lg:text-[52px] text-[#2F2024] tracking-tight">
                Little Reasons You&apos;re Cherished
              </h2>
              <span className="text-[#C9A97E] text-xl font-normal">✦</span>
            </div>
            <div className="mt-4 inline-block bg-white/90 border border-[#E5D6CE] px-6 sm:px-9 py-2 rounded-full shadow-xs">
              <p className="font-sans text-xs sm:text-sm text-[#654F54] tracking-wide">
                Six little (but very big) reasons why you&apos;re so special.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 6 Visually Attractive Scrapbook Flip Cards in 2x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-8 xl:gap-10 items-stretch max-w-[1340px] mx-auto">
          {reasonsData.map((note, index) => {
            const isOpen = flipped.has(index);

            return (
              <Reveal key={note.id} delay={index * 80} className={`relative flex justify-center w-full h-full ${note.rotation}`}>
                <div
                  onClick={() => toggle(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(index);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isOpen}
                  aria-label={`${note.title}. ${isOpen ? note.backText : "Tap to flip and reveal personal note"}`}
                  className="group relative block w-full h-full min-h-[350px] sm:min-h-[375px] [perspective:1000px] cursor-pointer focus-visible:outline-2 focus-visible:outline-rose select-none"
                >
                  {/* 3D Flip Card Container */}
                  <div
                    className={`relative w-full h-full min-h-[350px] sm:min-h-[375px] transition-transform duration-700 [transform-style:preserve-3d] ${isOpen ? "[transform:rotateY(180deg)]" : "group-hover:-translate-y-2 group-hover:shadow-lg"
                      }`}
                  >
                    {/* ─────────────────────────────────────────────────────────────
                        FRONT OF NOTE (Coordinated Romantic Scrapbook Cards)
                    ───────────────────────────────────────────────────────────── */}
                    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden]">
                      {/* 1. Heart Note: "Your Laugh ♡" */}
                      {note.type === "heart" && (
                        <div className="relative w-full h-full p-6 sm:p-7 pt-9 rounded-[28px] bg-gradient-to-br from-[#FFF8F1] via-[#F7E8E8] to-[#F1DCE0] border border-[#C98791]/45 shadow-[0_14px_32px_-12px_rgba(100,45,61,0.16)] flex flex-col items-center justify-between text-center overflow-hidden">
                          {/* Top Washi Tape & Bow */}
                          <GinghamWashiTape variant="pink" className="-top-3 left-1/2 -translate-x-1/2 w-26 h-6 z-20" />
                          <div className="absolute top-1 left-1/2 -translate-x-1/2 z-25 pointer-events-none">
                            <SatinRibbonBowWithJewel className="w-16 h-auto drop-shadow-xs" />
                          </div>

                          {/* Decorative Heart watermark */}
                          <div className="absolute top-4 right-4 pointer-events-none text-[#F4A8B8]/20 select-none">
                            <Heart className="w-14 h-14" />
                          </div>

                          <div className="w-full mt-7">
                            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF0F4] border border-[#F4A8B8]/60 text-[#642536] text-xs font-sans font-medium mb-2.5">
                              {note.badge}
                            </span>
                            <h3 className="font-display italic font-bold text-2xl sm:text-[27px] text-[#4A0E17] mb-2.5">
                              {note.title}
                            </h3>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#3D2D27]/90 px-2">
                              {note.frontText}
                            </p>
                          </div>

                          {/* Bottom Bar: Smiley Face Sticker & Flip Prompt */}
                          <div className="mt-4 flex items-center justify-between w-full px-2 pt-3 border-t border-[#F0A8B8]/40">
                            <span className="font-hand text-sm text-[#642536]/75 tracking-wider">
                              tap to flip ↻
                            </span>
                            <div className="p-1 rounded-full bg-white shadow-2xs">
                              <SmileySticker className="w-8 h-8 rotate-6" />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 2. Spiral Notebook: "Your Kindness ♡" */}
                      {note.type === "spiral" && (
                        <div
                          className="relative w-full h-full p-6 sm:p-7 pt-5 rounded-2xl bg-gradient-to-br from-[#FFFDF9] via-[#FAF1EA] to-[#F4E6DA] border border-[#C6A36A]/55 shadow-[0_14px_32px_-12px_rgba(100,45,61,0.14)] flex flex-col items-start justify-between overflow-hidden"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(transparent, transparent 1.95rem, rgba(226, 140, 160, 0.16) 1.95rem, rgba(226, 140, 160, 0.16) 2.02rem)",
                          }}
                        >
                          <GinghamWashiTape variant="gold" className="-top-3 right-6 w-22 h-5.5 z-20" />
                          <SpiralBindingHoles count={9} className="mb-2" />

                          <div className="w-full mt-2">
                            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF8EB] border border-[#D6B16D]/50 text-[#642536] text-xs font-sans font-medium mb-2.5">
                              {note.badge}
                            </span>
                            <h3 className="font-display italic font-bold text-2xl sm:text-[27px] text-[#4A0E17] mb-2.5">
                              {note.title}
                            </h3>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#3D2D27]/90">
                              {note.frontText}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between w-full pt-3 border-t border-[#E8DED8]/60">
                            <span className="font-hand text-sm text-[#642536]/75 tracking-wider">
                              tap to flip ↻
                            </span>
                            <div className="text-2xl select-none filter drop-shadow-2xs" aria-hidden="true">
                              🌸
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 3. Folded Envelope Note: "Our Inside Jokes ♡" */}
                      {note.type === "envelope" && (
                        <div className="relative w-full h-full p-6 sm:p-7 pt-12 rounded-2xl bg-gradient-to-br from-[#FFF8F1] via-[#F9ECEA] to-[#F1DFE0] border border-[#C98791]/50 shadow-[0_14px_32px_-12px_rgba(100,45,61,0.14)] flex flex-col items-center justify-between text-center overflow-hidden">
                          <GinghamWashiTape variant="pink" className="-top-3 left-6 w-22 h-5.5 z-20" />
                          {/* Folded Envelope Flap with Heart Wax Seal */}
                          <div className="absolute top-0 inset-x-0 h-10 bg-[#F6E6DF] border-b border-[#B66D83]/45 rounded-t-2xl flex items-center justify-center pointer-events-none">
                            <div className="w-8 h-8 rounded-full bg-[#8A2B43] text-white flex items-center justify-center font-bold text-sm shadow-sm -mb-7 border-2 border-white">
                              ♡
                            </div>
                          </div>

                          <div className="w-full mt-6">
                            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF3F0] border border-[#F4A8B8]/60 text-[#642536] text-xs font-sans font-medium mb-2.5">
                              {note.badge}
                            </span>
                            <h3 className="font-display italic font-bold text-2xl sm:text-[27px] text-[#4A0E17] mb-2.5">
                              {note.title}
                            </h3>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#3D2D27]/90 px-2">
                              {note.frontText}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-center w-full pt-3 border-t border-[#E9A7B8]/40">
                            <span className="font-hand text-sm text-[#642536]/75 tracking-wider">
                              tap to open note ↻
                            </span>
                          </div>
                        </div>
                      )}

                      {/* 4. Framed Polaroid: "Dog Mom Energy ♡" */}
                      {note.type === "dog" && (
                        <div className="relative w-full h-full p-5 sm:p-6 pb-5 rounded-2xl bg-gradient-to-br from-[#FFF8F1] via-[#F7E8E8] to-[#EFE0E2] border border-[#C98791]/45 shadow-[0_14px_32px_-12px_rgba(100,45,61,0.14)] flex flex-col items-start justify-between overflow-hidden">
                          <GinghamWashiTape variant="pink" className="-bottom-3 right-6 w-24 h-5.5 z-20" />

                          {/* Decorative paw prints near Dog Mom card */}
                          <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-60 pointer-events-none">
                            <PawPrint className="w-3.5 h-3.5 text-[#8A2B43] -rotate-12" />
                            <PawPrint className="w-4 h-4 text-[#8A2B43] rotate-6" />
                          </div>

                          <div className="w-full mt-1">
                            <div className="flex items-center justify-between mb-3">
                              <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF8F1] border border-[#B66D83]/40 text-[#481E30] text-xs font-sans font-medium">
                                {note.badge}
                              </span>
                              <div className="text-[#8A2B43] flex items-center gap-1 pointer-events-none">
                                <PawPrint className="w-4 h-4 -rotate-12" />
                              </div>
                            </div>

                            <div className="flex items-center gap-3.5 mb-3">
                              <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-sm overflow-hidden border border-[#E9A7B8]/40 shrink-0 bg-[#FFFDF9] shadow-xs">
                                <img
                                  src="/images/placeholders/panel4-dog.jpg"
                                  alt="German Shepherd best friend"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 text-left">
                                <h3 className="font-display italic font-bold text-xl sm:text-2xl text-[#4A0E17] leading-tight">
                                  {note.title}
                                </h3>
                                <span className="inline-block mt-1 font-hand text-xs text-[#481E30] bg-[#F6E6DF] px-2 py-0.5 rounded-full">
                                  pure love ♡
                                </span>
                              </div>
                            </div>

                            <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#3D2D27]/90">
                              {note.frontText}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between w-full pt-2.5 border-t border-[#E8DED8]/60">
                            <span className="font-hand text-sm text-[#642536]/75 tracking-wider">
                              tap to flip ↻
                            </span>
                            <span className="text-lg">🐾</span>
                          </div>
                        </div>
                      )}

                      {/* 5. Torn Parchment with Latte: "The Ordinary Days ♡" */}
                      {note.type === "latte" && (
                        <div
                          className="torn-notebook relative w-full h-full p-6 sm:p-7 pt-7 rounded-2xl bg-gradient-to-br from-[#FFF8F1] via-[#FAF1EA] to-[#F4E6DA] border border-[#C6A36A]/50 shadow-[0_14px_32px_-12px_rgba(100,45,61,0.14)] flex flex-col items-start justify-between overflow-hidden"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(transparent, transparent 1.95rem, rgba(226, 140, 160, 0.14) 1.95rem, rgba(226, 140, 160, 0.14) 2.02rem)",
                          }}
                        >
                          <GinghamWashiTape variant="gold" className="-top-3 left-1/2 -translate-x-1/2 w-26 h-5.5 z-20" />

                          <div className="w-full mt-2">
                            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF8EB] border border-[#D6B16D]/50 text-[#642536] text-xs font-sans font-medium mb-2.5">
                              {note.badge}
                            </span>
                            <h3 className="font-display italic font-bold text-2xl sm:text-[27px] text-[#4A0E17] mb-2.5">
                              {note.title}
                            </h3>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#3D2D27]/90 max-w-[280px]">
                              {note.frontText}
                            </p>
                          </div>

                          <div className="mt-4 flex items-end justify-between w-full pt-3 border-t border-[#F0C8B8]/50">
                            <span className="font-hand text-sm text-[#642536]/75 tracking-wider">
                              tap to flip ↻
                            </span>
                            <div className="relative">
                              <img
                                src="/images/placeholders/panel4-latte.png"
                                alt="Latte art coffee cup"
                                className="w-14 sm:w-16 h-auto drop-shadow-2xs -mb-1"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 6. Scalloped Keepsake: "All the Little Things ♡" */}
                      {note.type === "cloud" && (
                        <div className="relative w-full h-full p-6 sm:p-7 pt-7 rounded-[28px] bg-gradient-to-br from-[#FFF8F1] via-[#F6E8E8] to-[#EEDCDD] border border-dashed border-[#C98791]/55 shadow-[0_14px_32px_-12px_rgba(100,45,61,0.14)] flex flex-col items-start justify-between overflow-hidden">
                          <GinghamWashiTape variant="pink" className="-top-3 right-6 w-24 h-5.5 z-20" />
                          <div className="absolute top-4 right-4 z-20 pointer-events-none select-none">
                            <CrescentMoonStars className="w-10 h-10" />
                          </div>

                          <div className="w-full pr-10 mt-2">
                            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF0F4] border border-[#F4A8B8]/60 text-[#642536] text-xs font-sans font-medium mb-2.5">
                              {note.badge}
                            </span>
                            <h3 className="font-display italic font-bold text-2xl sm:text-[27px] text-[#4A0E17] mb-2.5">
                              {note.title}
                            </h3>
                            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#3D2D27]/90">
                              {note.frontText}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between w-full pt-3 border-t border-[#F4A8B8]/50">
                            <span className="font-hand text-sm text-[#642536]/75 tracking-wider">
                              tap to flip ↻
                            </span>
                            <span className="text-xl select-none text-[#D6B16D]" aria-hidden="true">✨</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* ─────────────────────────────────────────────────────────────
                        BACK OF NOTE (Smooth 3D Flip with Heartfelt Personal Message)
                    ───────────────────────────────────────────────────────────── */}
                    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] p-6 sm:p-8 rounded-[28px] bg-[#FFFDF9] border-2 border-dashed border-[#F4A8B8] shadow-[0_12px_36px_rgba(74,21,33,0.12)] flex flex-col items-center justify-between text-center select-text">
                      <div className="w-full">
                        <div className="inline-block bg-[#F6E6DF] border border-[#B66D83]/50 px-4 py-1 rounded-full mb-3 shadow-2xs">
                          <span className="font-sans text-xs sm:text-sm font-bold text-[#642536]">
                            {note.title}
                          </span>
                        </div>
                        <p className="font-hand text-2xl sm:text-[27px] text-[#3D2D27] leading-relaxed mt-2">
                          "{note.backText}"
                        </p>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-[#8A2B43] text-sm select-none pt-3 border-t border-[#F0A8B8]/40 w-full">
                        <span>♡</span>
                        <span className="font-sans text-xs text-[#3D2D27]/70 tracking-widest uppercase">
                          tap again to flip back
                        </span>
                        <span>♡</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Keepsakes Bar (clean typographic signature, no cropped image box) */}
        <div className="relative z-20 flex items-center justify-center gap-3 pt-8 border-t border-[#C6A36A]/35 mt-10 sm:mt-12">
          <span className="h-px w-10 bg-[#C6A36A]/55" />
          <div className="flex items-center gap-2 text-[#642D3D] font-hand text-xl sm:text-2xl select-none">
            <span>{birthdayContent.reasons.bottomBarText}</span>
          </div>
          <span className="h-px w-10 bg-[#C6A36A]/55" />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   8. FINAL SURPRISE & MAKE A WISH (Cake, Fairy Angel & Magical Wish)
───────────────────────────────────────────────────────────── */
function CakeIllustration({ lit }: { lit: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px] select-none">
      <svg
        viewBox="0 0 320 290"
        className="w-full h-auto drop-shadow-lg"
        role="img"
        aria-label={lit ? "Birthday cake with glowing candles" : "Birthday cake with candles blown out"}
      >
        {/* Plate Shadow */}
        <ellipse cx="160" cy="268" rx="130" ry="14" fill="rgba(61, 45, 39, 0.1)" />
        {/* Scalloped Cake Stand / Plate */}
        <rect x="35" y="250" width="250" height="15" rx="7.5" fill="#FFFFFF" stroke="#E8DED8" strokeWidth="1.8" />
        <ellipse cx="160" cy="250" rx="125" ry="10" fill="#FFFDF9" stroke="#E8DED8" strokeWidth="1" />

        {/* Bottom Cake Tier */}
        <rect x="55" y="170" width="210" height="82" rx="10" fill="#FFDFE6" stroke="#F4A8B8" strokeWidth="1.2" />
        {/* White Cream Dripping Frosting */}
        <path
          d="M 55 188 Q 68 206, 80 188 T 106 188 T 132 188 T 158 188 T 184 188 T 210 188 T 236 188 T 265 188 V 172 H 55 Z"
          fill="#FFFFFF"
        />

        {/* Delicate Pink Satin Bow on Cake Front */}
        <g transform="translate(160, 215) scale(0.65)">
          <path d="M 0 0 C -25 -25, -45 -10, -35 15 C -25 35, 0 5, 0 0 Z" fill="#E67590" stroke="#C44362" strokeWidth="1.5" />
          <path d="M 0 0 C 25 -25, 45 -10, 35 15 C 25 35, 0 5, 0 0 Z" fill="#E67590" stroke="#C44362" strokeWidth="1.5" />
          <path d="M -8 8 Q -18 35, -24 45" stroke="#C44362" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 8 8 Q 18 35, 24 45" stroke="#C44362" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="0" cy="0" r="7" fill="#B83253" stroke="#FFF" strokeWidth="1.5" />
        </g>

        {/* Decorative Golden Edible Pearls */}
        {[75, 105, 135, 185, 215, 245].map((cx) => (
          <circle key={cx} cx={cx} cy="235" r="4.2" fill="#E5B247" stroke="#FFF" strokeWidth="0.8" />
        ))}

        {/* Top Cake Tier */}
        <rect x="85" y="112" width="150" height="64" rx="8" fill="#FFF0F4" stroke="#F0B8C5" strokeWidth="1" />
        <path
          d="M 85 125 Q 96 138, 108 125 T 132 125 T 156 125 T 180 125 T 204 125 T 235 125 V 114 H 85 Z"
          fill="#FFFFFF"
        />
        {/* Top Tier Rose Buds */}
        {[102, 160, 218].map((cx) => (
          <circle key={cx} cx={cx} cy="155" r="3.8" fill="#E67590" opacity="0.8" />
        ))}

        {/* 3 Birthday Candles */}
        {[120, 160, 200].map((cx, idx) => (
          <g key={cx}>
            {/* Striped Candle Body */}
            <rect x={cx - 3.5} y="72" width="7" height="42" rx="2.5" fill="#FFF8EB" stroke="#C59F59" strokeWidth="1" />
            <rect x={cx - 3.5} y="82" width="7" height="4" fill="#E67590" opacity="0.75" />
            <rect x={cx - 3.5} y="94" width="7" height="4" fill="#E67590" opacity="0.75" />

            {/* Candle Flame when lit */}
            <g
              style={{
                transformOrigin: `${cx}px 70px`,
                transition: "transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.6s ease",
                transform: lit ? "scale(1)" : "scale(0)",
                opacity: lit ? 1 : 0,
              }}
            >
              {/* Outer Golden Glow */}
              <circle cx={cx} cy="56" r="16" fill="#FFEAA7" opacity="0.55" className="animate-pulse" />
              {/* Outer Flame */}
              <path
                d={`M${cx} 42 C${cx + 7} 54, ${cx + 6} 66, ${cx} 68 C${cx - 6} 68, ${cx - 7} 54, ${cx} 42 Z`}
                fill="#FFD272"
              />
              {/* Inner Heart Flame */}
              <path
                d={`M${cx} 50 C${cx + 3.5} 56, ${cx + 2.5} 64, ${cx} 65 C${cx - 2.5} 64, ${cx - 3.5} 56, ${cx} 50 Z`}
                fill="#FF7675"
              />
            </g>

            {/* Gentle Rising Smoke Wisps when blown out */}
            {!lit && (
              <g className="animate-smoke" style={{ animationDelay: `${idx * 0.15}s` }}>
                <path
                  d={`M ${cx} 70 Q ${cx - 6} 54, ${cx + 3} 42 T ${cx - 3} 24`}
                  stroke="rgba(140, 110, 105, 0.6)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx={cx - 2} cy="20" r="2.5" fill="rgba(140, 110, 105, 0.3)" />
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function SecretSurprise() {
  const [wished, setWished] = useState(false);
  const [showFairyModal, setShowFairyModal] = useState(false);
  const [showGrandGiftModal, setShowGrandGiftModal] = useState(false);

  useEffect(() => {
    if (!wished) return;
    const timer = setTimeout(() => setShowFairyModal(true), 900);
    return () => clearTimeout(timer);
  }, [wished]);

  const resetWish = () => {
    setShowFairyModal(false);
    setShowGrandGiftModal(false);
    setWished(false);
  };

  return (
    <section id="surprise" className="relative scroll-mt-16 bg-editorial-rose bg-silk-paper px-4 sm:px-8 md:px-12 py-14 sm:py-18 text-center overflow-hidden select-none flex flex-col justify-center">
      {/* Delicate floral corner sprigs (hidden on narrow phones so text breathes cleanly) */}
      <div className="hidden sm:block absolute top-4 left-4 sm:top-6 sm:left-8 z-10 pointer-events-none select-none opacity-75">
        <PolaroidFlowerSprig className="w-16 sm:w-20 h-auto -rotate-12" />
      </div>
      <div className="hidden sm:block absolute top-4 right-4 sm:top-6 sm:right-8 z-10 pointer-events-none select-none opacity-75 -scale-x-100">
        <PolaroidFlowerSprig className="w-16 sm:w-20 h-auto -rotate-12" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px]">
        {/* Section Header: Title matching requirement */}
        <Reveal className="mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="text-[#C9A97E] text-xl">✦</span>
            <h2 className="font-display italic font-medium text-3xl sm:text-5xl lg:text-[50px] text-[#2F2024] tracking-tight max-w-3xl mx-auto leading-tight">
              {birthdayContent.secretSurprise.sectionTitle}
            </h2>
            <span className="text-[#C9A97E] text-xl">✦</span>
          </div>
          <div className="mt-4 inline-block bg-white border border-[#E5D6CE] px-6 sm:px-9 py-2 rounded-full shadow-xs">
            <p className="font-sans text-xs sm:text-sm text-[#654F54] tracking-wide">
              {wished
                ? birthdayContent.secretSurprise.wishedInstruction
                : birthdayContent.secretSurprise.instruction}
            </p>
          </div>
        </Reveal>

        {/* Cake with Glowing Heart Arch Backdrop */}
        <Reveal delay={150} className="relative mx-auto max-w-lg my-6 sm:my-8 flex items-center justify-center">
          {/* Glowing Arch Behind Cake */}
          <div className="absolute -top-12 inset-x-0 mx-auto w-72 sm:w-96 h-auto opacity-75 pointer-events-none">
            <GlowingHeartArch className="w-full h-auto" />
          </div>

          {/* Birthday Cake */}
          <div className="relative z-10">
            <CakeIllustration lit={!wished} />
          </div>
        </Reveal>

        {/* Action Button: Make a Wish */}
        <div className="mt-8 relative z-20">
          <button
            type="button"
            onClick={() => setWished(true)}
            disabled={wished}
            className={`btn-burgundy !px-10 !py-3.5 !text-lg sm:!text-xl shadow-lg transition-transform ${wished ? "opacity-60 cursor-default" : "hover:scale-105"
              }`}
          >
            <span>
              {wished
                ? birthdayContent.secretSurprise.wishMadeButtonText
                : birthdayContent.secretSurprise.makeWishButtonText}
            </span>
            <span className="text-xl">🕯️</span>
          </button>
        </div>

        {wished && <ConfettiShower />}

        {/* ─────────────────────────────────────────────────────────────
           FAIRY ANGEL ENTRANCE & REVEALED WISH MODAL
        ───────────────────────────────────────────────────────────── */}
        {showFairyModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Birthday Fairy Wish Reveal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-sepia/85 p-4 backdrop-blur-md animate-in fade-in duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-w-xl w-full p-8 sm:p-12 text-center rounded-[32px] bg-gradient-to-b from-[#FFF8F1] via-[#F6E6DF] to-[#F1DDE2] border-2 border-[#FFE2C5]/65 shadow-[0_24px_64px_rgba(12,3,8,0.68)] animate-in zoom-in-95 duration-500 overflow-hidden">
              {/* Top Satin Ribbon Bow */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <SatinRibbonBowWithJewel className="w-24 sm:w-28 h-auto drop-shadow-md" />
              </div>

              {/* Glowing Fairy Angel Flying In */}
              <div className="mx-auto w-36 sm:w-44 mb-3 -mt-2">
                <FairyAngel className="w-full h-auto" />
              </div>

              {/* Magical Fairy Whisper Badge */}
              <div className="inline-block bg-[#FCE3EC] border border-[#F0A8B8] px-4 py-1 rounded-full mb-4 shadow-2xs">
                <span className="font-hand text-base sm:text-lg font-bold text-[#8A2B43] flex items-center gap-1.5 justify-center">
                  <span>✨</span>
                  <span>{birthdayContent.secretSurprise.fairyModal.badge}</span>
                  <span>✨</span>
                </span>
              </div>

              {/* Exact Required Fairy Message */}
              <blockquote className="my-5 px-3 sm:px-6">
                <p className="font-display italic text-2xl sm:text-3xl text-burgundy font-bold leading-relaxed drop-shadow-xs">
                  "{birthdayContent.secretSurprise.fairyModal.whisperQuote}"
                </p>
              </blockquote>

              {/* Sparkle flourish */}
              <div className="flex items-center justify-center gap-2 text-[#C43855] text-lg select-none mb-6">
                <span>✦</span>
                <span className="font-hand text-base sm:text-lg text-sepia-muted">
                  {birthdayContent.secretSurprise.fairyModal.tagline}
                </span>
                <span>✦</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetWish}
                  className="btn-secondary !text-sm !py-2.5 !px-5"
                >
                  {birthdayContent.secretSurprise.fairyModal.makeAnotherWishButtonText}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowFairyModal(false);
                    setShowGrandGiftModal(true);
                  }}
                  className="btn-burgundy !text-sm sm:!text-base !py-2.5 !px-6 shadow-md flex items-center gap-2 group hover:scale-105 transition-transform"
                >
                  <span>{birthdayContent.secretSurprise.fairyModal.revealGrandGiftButtonText}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
           GRAND BIRTHDAY GIFT REVEAL MODAL (Revealed after fairy scene)
           - Entire attached image displayed as ONE single complete image
           - Large teddy bear, pink bouquet, chocolate hamper, jewelry, perfume
           - Golden magical glow, floating rose petals, tiny hearts & sparkles
           - Finished with: "A Little World of Happiness, Just for You! ♡"
        ───────────────────────────────────────────────────────────── */}
        {showGrandGiftModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="A Little World of Happiness - Grand Birthday Gift Reveal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md animate-in fade-in duration-500 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Soft ambient golden-pink magical glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,223,130,0.3)_0%,rgba(255,182,193,0.2)_45%,transparent_75%)] pointer-events-none" />

            {/* Floating rose petals, sparkles & delicate blush hearts */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
              <div className="absolute top-[8%] left-[6%] w-4 h-5 rounded-full bg-[#E88298]/65 rotate-45 blur-[0.2px] animate-float" />
              <div className="absolute top-[16%] right-[8%] w-4 h-5 rounded-full bg-[#E88298]/65 -rotate-30 blur-[0.2px] animate-float" style={{ animationDelay: '1.4s' }} />
              <div className="absolute bottom-[14%] left-[10%] w-4.5 h-6 rounded-full bg-[#E88298]/60 rotate-12 blur-[0.2px] animate-float" style={{ animationDelay: '2.1s' }} />
              <div className="absolute bottom-[12%] right-[12%] w-4.5 h-6 rounded-full bg-[#E88298]/60 -rotate-45 blur-[0.2px] animate-float" style={{ animationDelay: '0.8s' }} />
              <span className="absolute top-[10%] left-[18%] text-[#FFD700] text-xl animate-twinkle">✨</span>
              <span className="absolute top-[14%] right-[18%] text-[#FFD700] text-xl animate-twinkle" style={{ animationDelay: '1.2s' }}>✨</span>
              <span className="absolute bottom-[20%] left-[16%] text-[#D6B16D] text-lg animate-twinkle" style={{ animationDelay: '0.6s' }}>✦</span>
              <span className="absolute bottom-[22%] right-[16%] text-[#D6B16D] text-lg animate-twinkle" style={{ animationDelay: '1.8s' }}>✦</span>
              <span className="absolute top-[35%] left-[4%] text-[#E9A7B8] text-2xl font-hand animate-float" style={{ animationDelay: '1.6s' }}>♡</span>
              <span className="absolute top-[40%] right-[4%] text-[#E9A7B8] text-2xl font-hand animate-float" style={{ animationDelay: '2.4s' }}>♡</span>
            </div>

            {/* Modal Card */}
            <div className="relative max-w-4xl w-full p-5 sm:p-8 md:p-10 text-center rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#FFF8F1] via-[#F6E6DF] to-[#F1DDE2] border-2 border-[#FFE2C5]/65 shadow-[0_28px_72px_rgba(12,3,8,0.72)] animate-in zoom-in-95 duration-500 overflow-hidden my-auto">
              {/* Close Button (X) */}
              <button
                type="button"
                onClick={() => setShowGrandGiftModal(false)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 z-40 w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-[#FCE3EC] hover:bg-[#F8BBD0] text-[#8A2B43] flex items-center justify-center font-bold text-base transition-colors cursor-pointer shadow-xs"
                aria-label="Close grand gift reveal"
              >
                ✕
              </button>

              {/* Top Satin Ribbon Bow */}
              <div className="absolute -top-7 sm:-top-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <SatinRibbonBowWithJewel className="w-24 sm:w-30 h-auto drop-shadow-md" />
              </div>

              {/* Header Badge */}
              <div className="inline-block bg-[#FCE3EC] border border-[#F0A8B8] px-4 sm:px-6 py-1 rounded-full mb-3 mt-1 shadow-2xs">
                <span className="font-hand text-sm sm:text-base font-bold text-[#8A2B43] flex items-center gap-2 justify-center">
                  <span>✨</span>
                  <span>{birthdayContent.secretSurprise.grandGiftModal.badge}</span>
                  <span>✨</span>
                </span>
              </div>

              {/* Main Heading per specification */}
              <h2 className="font-display italic text-2xl sm:text-3xl md:text-4xl text-burgundy font-bold leading-tight drop-shadow-xs">
                {birthdayContent.secretSurprise.grandGiftModal.title}
              </h2>

              {/* Subtitle description */}
              <p className="mt-1.5 font-hand text-sm sm:text-base md:text-lg text-[#8A2B43]/90 max-w-2xl mx-auto leading-snug">
                {birthdayContent.secretSurprise.grandGiftModal.subtitle}
              </p>

              {/* ONE Complete Single Image Asset (No cropping, no splitting, no rearrangement) */}
              <div className="relative mx-auto my-3 sm:my-4 w-full overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-[#F4A8B8]/90 shadow-[0_12px_36px_rgba(74,21,33,0.22)] bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] group">
                <img
                  src={birthdayContent.secretSurprise.grandGiftModal.image}
                  alt={birthdayContent.secretSurprise.grandGiftModal.title}
                  className="w-full max-h-[56vh] sm:max-h-[62vh] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                  loading="eager"
                />
              </div>

              {/* Sweet bottom tag message */}
              <div className="flex items-center justify-center gap-2 text-[#C43855] text-base select-none my-2 sm:my-3">
                <span>✦</span>
                <span className="font-hand text-sm sm:text-base text-sepia-muted">
                  {birthdayContent.secretSurprise.grandGiftModal.bottomTagText}
                </span>
                <span>✦</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center gap-3 mt-1 sm:mt-2">
                <button
                  type="button"
                  onClick={resetWish}
                  className="btn-secondary !text-sm !py-2.5 !px-5"
                >
                  {birthdayContent.secretSurprise.grandGiftModal.makeAnotherWishButtonText}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGrandGiftModal(false)}
                  className="btn-burgundy !text-sm sm:!text-base !py-2.5 !px-7 shadow-md"
                >
                  {birthdayContent.secretSurprise.grandGiftModal.closeButtonText}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   9. FINALE — HAPPY BIRTHDAY ONCE AGAIN (Surprise Gift Box & Memories)
───────────────────────────────────────────────────────────── */
export function FinalScene() {
  const { photos: sharedPhotos, deletePhoto } = useSharedData();
  const [boxOpen, setBoxOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [heartsTriggered, setHeartsTriggered] = useState(0);
  const [isLittleMoreLoveOpen, setIsLittleMoreLoveOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [replaceTarget, setReplaceTarget] = useState<{ id: string; caption: string } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const initialMemories = birthdayContent.finale.memories;

  const extraMemories = sharedPhotos.map((p) => ({
    id: p.id,
    src: p.url,
    caption: p.caption || "New Memory ♡",
    date: p.uploadedBy || "Shared",
  }));

  const allPhotos = [
    ...initialMemories.map((m) => m.src),
    ...extraMemories.map((m) => m.src),
  ];

  const handleDeleteShared = async (id: string) => {
    setDeletingId(id);
    try {
      await deletePhoto(id);
      setActivePhoto(null);
    } finally {
      setDeletingId(null);
    }
  };

  const closeLightbox = () => setActivePhoto(null);
  const stepLightbox = useCallback(
    (dir: number) =>
      setActivePhoto((prev) =>
        prev === null ? null : (prev + dir + allPhotos.length) % allPhotos.length,
      ),
    [allPhotos.length],
  );

  useEffect(() => {
    if (activePhoto === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activePhoto, stepLightbox]);

  return (
    <section
      id="finale"
      className="relative scroll-mt-16 px-4 sm:px-8 md:px-12 py-16 sm:py-22 text-center overflow-hidden select-none flex flex-col justify-center text-[#FFF8F1]"
      style={{
        background:
          "radial-gradient(ellipse 68% 54% at 50% 42%, rgba(201,135,145,0.22) 0%, transparent 65%), radial-gradient(ellipse 52% 42% at 50% 95%, rgba(198,163,106,0.16) 0%, transparent 70%), linear-gradient(180deg, #5E2838 0%, #481B29 58%, #39131F 100%)",
      }}
    >
      {/* Delicate Champagne Gold Double Hairline Border */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 rounded-2xl border border-[#C6A36A]/45" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-4.5 sm:inset-7 rounded-xl border border-[#C6A36A]/20" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        {/* Section Header: Deep Burgundy & Champagne Gold Reveal */}
        <Reveal className="mb-8 sm:mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-8 bg-[#C6A36A]/65" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#E6CFA0]">
              The Grand Reveal
            </span>
            <span className="h-px w-8 bg-[#C6A36A]/65" />
          </div>
          <h2 className="font-display italic font-medium text-3xl sm:text-5xl lg:text-[54px] text-[#FFF8F1] tracking-tight">
            Happy Birthday Once Again, {birthdayContent.home.recipientName}
          </h2>
          <div className="mt-4 inline-block bg-[#FFF8F1]/10 border border-[#C6A36A]/40 px-6 sm:px-9 py-2 rounded-full backdrop-blur-xs">
            <p className="font-sans text-xs sm:text-sm text-[#F6E6DC] tracking-wide">
              {boxOpen
                ? birthdayContent.finale.subtitleOpened
                : birthdayContent.finale.subtitleClosed}
            </p>
          </div>
        </Reveal>

        {/* ─────────────────────────────────────────────────────────────
           MAIN ATTRACTION: LUXURY BURGUNDY & CHAMPAGNE GIFT BOX + CAMEO
        ───────────────────────────────────────────────────────────── */}
        <div className="relative my-6 sm:my-10 flex flex-col items-center justify-center">
          {/* Subtle golden halo behind gift box */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(198,163,106,0.22) 0%, transparent 68%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-20 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 w-full">
            {/* Main Interactive Gift Box */}
            <div className="relative flex flex-col items-center">
              {!boxOpen ? (
                /* CLOSED GIFT BOX: Warm Ivory & Blush Box wrapped in Champagne Gold Ribbon */
                <div
                  onClick={() => setBoxOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setBoxOpen(true);
                    }
                  }}
                  className="group relative cursor-pointer transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#C6A36A] p-4"
                  aria-label="Open your birthday surprise gift box"
                >
                  {/* Satin Bow Top */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                    <SatinRibbonBowWithJewel className="w-28 sm:w-36 h-auto drop-shadow-xl group-hover:scale-105 transition-transform" />
                  </div>

                  {/* Ivory-Blush Keepsake Gift Box Body */}
                  <div className="relative w-56 h-52 sm:w-76 sm:h-72 rounded-[22px] bg-gradient-to-b from-[#FFF8F1] via-[#F4E3E1] to-[#E8C4C5] border-2 border-[#C6A36A]/70 shadow-[0_24px_60px_rgba(20,6,12,0.5)] flex flex-col items-center justify-center overflow-hidden">
                    {/* Vertical & Horizontal Champagne Gold Satin Ribbon Stripes */}
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-[#A88246] via-[#E5C98E] to-[#A88246] shadow-sm" />
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 bg-gradient-to-b from-[#A88246] via-[#E5C98E] to-[#A88246] shadow-sm" />

                    {/* Monogram Medallion */}
                    <div className="relative z-10 w-16 h-16 rounded-full bg-[#642D3D] border-2 border-[#E5C98E] shadow-lg flex items-center justify-center font-display italic text-3xl text-[#FFF8F1]">
                      {birthdayContent.home.recipientName.charAt(0)}
                    </div>

                    <div className="relative z-10 mt-4 px-4 py-1 rounded-full bg-[#FFF8F1]/95 border border-[#C6A36A]/65 shadow-xs">
                      <span className="font-sans text-xs uppercase tracking-[0.18em] font-semibold text-[#642D3D]">
                        Tap to Open
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* OPENED GIFT BOX: Lid lifted with warm champagne interior */
                <div className="relative flex flex-col items-center animate-in zoom-in-95 duration-500 mb-6">
                  <div className="relative -mb-14 z-20 animate-lid-open">
                    <SatinRibbonBowWithJewel className="w-28 sm:w-36 h-auto drop-shadow-xl" />
                  </div>

                  <div className="relative w-56 h-44 sm:w-76 sm:h-56 rounded-[22px] bg-gradient-to-b from-[#FFF8F1] via-[#F2DEDE] to-[#E8C4C5] border-2 border-[#C6A36A] shadow-[0_24px_60px_rgba(198,163,106,0.3)] flex flex-col items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,201,142,0.55)_0%,transparent_70%)]" />
                    <span className="relative z-10 text-[#C6A36A] text-3xl mb-1">✦</span>
                    <span className="relative z-10 font-display italic text-2xl text-[#642D3D]">
                      Surprise Unlocked
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* German Shepherd Cameo inside Refined Champagne-Rimmed Ivory Frame */}
            <div className="relative flex flex-col items-center">
              <div className="relative bg-[#FFF8F1] p-2.5 pb-4 rounded-xl border border-[#C6A36A]/70 shadow-[0_22px_50px_rgba(18,5,10,0.45)] sm:rotate-2 max-w-[210px] sm:max-w-[260px]">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src="/images/placeholders/german-shepherd-lying.png"
                    alt="German Shepherd celebrating Maya's birthday"
                    className="w-full h-auto object-cover select-none"
                  />
                </div>
                <p className="mt-2.5 text-center font-hand text-xl text-[#642D3D]">
                  {birthdayContent.finale.dogTagText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
           PHOTO MEMORIES REVEALED INSIDE THE GIFT BOX EXPERIENCE
        ───────────────────────────────────────────────────────────── */}
        {boxOpen && (
          <div className="relative z-20 mt-12 sm:mt-14 pt-10 border-t border-[#C6A36A]/35 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center mb-8 sm:mb-10">
              <h3 className="font-display italic font-medium text-2xl sm:text-4xl text-[#FFF8F1]">
                {birthdayContent.finale.treasuredMemoriesTitle}
              </h3>
              <p className="mt-2 font-sans text-sm sm:text-base text-[#E8C4C5]">
                {birthdayContent.finale.treasuredMemoriesSubtitle}
              </p>
            </div>

            {/* 6-Item Photo Memories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-stretch max-w-[1340px] mx-auto">
              {initialMemories.map((item, idx) => (
                <div key={idx} className="relative flex flex-col items-center w-full h-full">
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8D6143]/35 to-transparent pointer-events-none z-10" />
                  <div className="absolute -top-4 z-30 pointer-events-none">
                    <WoodenClothespin />
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    className={`polaroid group relative flex flex-col justify-between w-full h-full text-left transition-all duration-300 hover:scale-[1.03] hover:z-40 cursor-pointer !p-4 sm:!p-5 !pb-6 sm:!pb-7 bg-white shadow-[0_8px_24px_rgba(61,45,39,0.1),0_18px_36px_rgba(61,45,39,0.12)] rounded-xs border border-[rgba(61,45,39,0.08)] ${item.tilt}`}
                    aria-label={`Open memory: ${item.caption}`}
                  >
                    <GinghamWashiTape variant={item.tape} className="-top-3.5 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />
                    <div className="absolute top-5 right-5 z-20 bg-white/85 px-2.5 py-0.5 rounded-full border border-sepia/10 pointer-events-none shadow-2xs">
                      <span className="font-hand text-xs text-sepia-muted">{item.date}</span>
                    </div>

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#FFFDF9]">
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <figcaption className="mt-4 text-center font-hand text-2xl sm:text-3xl text-sepia leading-snug">
                      {item.caption}
                    </figcaption>
                  </button>
                </div>
              ))}

              {extraMemories.map((item, idx) => {
                const photoIdx = initialMemories.length + idx;
                return (
                  <div key={item.id} className="relative flex flex-col items-center w-full h-full">
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8D6143]/35 to-transparent pointer-events-none z-10" />
                    <div className="absolute -top-4 z-30 pointer-events-none">
                      <WoodenClothespin />
                    </div>
                    <div className="polaroid group relative flex flex-col justify-between w-full h-full text-left transition-all duration-300 hover:scale-[1.03] hover:z-40 !p-4 sm:!p-5 !pb-6 sm:!pb-7 bg-white shadow-[0_8px_24px_rgba(61,45,39,0.1),0_18px_36px_rgba(61,45,39,0.12)] rounded-xs border border-[rgba(61,45,39,0.08)] rotate-1">
                      <GinghamWashiTape variant="pink" className="-top-3.5 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />
                      <div className="absolute top-3 right-3 z-30 flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setReplaceTarget({ id: item.id, caption: item.caption });
                            setUploadOpen(true);
                          }}
                          aria-label={`Replace photo: ${item.caption}`}
                          title="Replace photo"
                          className="w-7 h-7 rounded-full bg-white/95 hover:bg-[#FFF0F5] text-[#7B1832] border border-[#E9C4CF] flex items-center justify-center shadow-xs cursor-pointer"
                        >
                          <Replace className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDeleteShared(item.id);
                          }}
                          disabled={deletingId === item.id}
                          aria-label={`Delete photo: ${item.caption}`}
                          title="Delete photo"
                          className="w-7 h-7 rounded-full bg-white/95 hover:bg-red-50 text-[#9B2C47] border border-[#E9C4CF] flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActivePhoto(photoIdx)}
                        className="flex flex-col justify-between w-full h-full cursor-pointer text-left"
                        aria-label={`Open memory: ${item.caption}`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#FFFDF9]">
                          <img
                            src={item.src}
                            alt={item.caption}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <figcaption className="mt-4 text-center font-hand text-2xl sm:text-3xl text-sepia leading-snug">
                          {item.caption}
                        </figcaption>
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Slot: "Add More Memories ♡" Card */}
              <div className="relative flex flex-col items-center w-full h-full">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8D6143]/35 to-transparent pointer-events-none z-10" />
                <div className="absolute -top-4 z-30 pointer-events-none">
                  <WoodenClothespin />
                </div>

                <div
                  onClick={() => {
                    setReplaceTarget(null);
                    setUploadOpen(true);
                  }}
                  className="group relative block w-full h-full text-left transition-all duration-300 hover:scale-[1.03] hover:z-40 cursor-pointer p-6 sm:p-8 bg-[#FFF9F2] shadow-[0_8px_24px_rgba(61,45,39,0.1),0_18px_36px_rgba(61,45,39,0.12)] rounded-xs border-2 border-dashed border-[#E67590]/60 rotate-1 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[420px]"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setReplaceTarget(null);
                      setUploadOpen(true);
                    }
                  }}
                  aria-label="Upload photo to add more memories"
                >
                  <GinghamWashiTape variant="pink" className="-top-3.5 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />

                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <div className="w-18 h-18 rounded-full bg-[#FCE3EC] flex items-center justify-center text-[#8A2B43] mb-4 group-hover:scale-110 transition-transform shadow-xs">
                      <svg viewBox="0 0 40 32" className="w-10 h-10 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="5" width="36" height="25" rx="4" />
                        <path d="M12 5 L15 1 L25 1 L28 5" />
                        <circle cx="20" cy="17" r="6" />
                      </svg>
                    </div>

                    <span className="font-hand font-bold text-2xl sm:text-3xl text-[#8A2B43] tracking-wide mb-2">
                      {birthdayContent.finale.addMoreMemoriesTitle}
                    </span>
                    <p className="font-sans text-sm text-sepia-muted leading-relaxed max-w-[220px]">
                      {birthdayContent.finale.addMoreMemoriesDescription}
                    </p>

                    <div className="mt-5 w-10 h-10 rounded-full bg-[#8A2B43] text-white flex items-center justify-center font-bold text-2xl shadow-xs group-hover:bg-[#68182D] transition-colors">
                      +
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
           HEARTFELT CLOSING MESSAGE AFTER PHOTO REVEAL
        ───────────────────────────────────────────────────────────── */}
        <Reveal delay={200} className="mt-10 sm:mt-12">
          <p className="font-hand text-3xl sm:text-4xl text-[#F4E1C1] font-medium">
            {birthdayContent.finale.closingSweetMessage}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setHeartsTriggered((prev) => prev + 1)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C6A36A] hover:bg-[#B89256] text-[#39131F] font-sans font-semibold px-8 py-3 text-base shadow-[0_12px_28px_rgba(18,5,10,0.4)] transition-all hover:-translate-y-0.5 cursor-pointer"
              aria-label="Send birthday love"
            >
              <span>{birthdayContent.finale.sendLoveButtonText}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsLittleMoreLoveOpen(true)}
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#FFF8F1] hover:bg-[#F7E8E8] border border-[#C6A36A]/70 text-[#642D3D] text-base font-medium shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
              aria-label="A Little More Love"
            >
              <span>{birthdayContent.finale.littleMoreLoveButtonText}</span>
              <span className="text-[#C98791] text-lg">♡</span>
            </button>

            {boxOpen && (
              <button
                type="button"
                onClick={() => setBoxOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-[#FFF8F1]/45 bg-transparent hover:bg-[#FFF8F1]/10 text-[#FFF8F1] font-sans text-sm font-medium px-6 py-2.5 transition cursor-pointer"
              >
                {birthdayContent.finale.closeBoxButtonText}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                document.getElementById("welcome")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center justify-center rounded-full border border-[#FFF8F1]/45 bg-transparent hover:bg-[#FFF8F1]/10 text-[#FFF8F1] font-sans text-sm font-medium px-6 py-2.5 transition cursor-pointer"
            >
              {birthdayContent.finale.backToTopButtonText}
            </button>
          </div>

          {heartsTriggered > 0 && (
            <p
              key={heartsTriggered}
              role="status"
              className="animate-rise mx-auto mt-6 max-w-md font-display text-xl sm:text-2xl italic text-[#E8C4C5] font-medium"
            >
              {birthdayContent.finale.sendLoveFeedback}
            </p>
          )}

          {heartsTriggered > 0 && <ConfettiShower key={String(heartsTriggered)} />}
        </Reveal>
      </div>

      {/* Full-Screen Lightbox Modal for Revealed Photos */}
      {activePhoto !== null && allPhotos[activePhoto] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Scrapbook photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18070F]/90 p-4 backdrop-blur-md animate-in fade-in duration-300"
          onClick={closeLightbox}
        >
          <div
            className="polaroid relative max-h-[92vh] max-w-3xl w-full p-4 sm:p-6 animate-in zoom-in-95 duration-300 bg-white rounded-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="font-hand text-lg text-sepia-muted">
                Memory {activePhoto + 1} of {allPhotos.length}
              </span>
              <button
                onClick={closeLightbox}
                className="btn-secondary !text-xs !py-1 !px-3"
                aria-label="Close photo view"
              >
                close ✕
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[65vh] w-full overflow-hidden rounded-xs bg-[#FFFDF9] flex items-center justify-center">
              <img
                src={allPhotos[activePhoto]}
                alt="Selected memory"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between px-2">
              <button
                onClick={() => stepLightbox(-1)}
                className="btn-secondary !text-sm !py-1 !px-4"
                aria-label="Previous photo"
              >
                ← previous
              </button>
              <button
                onClick={() => stepLightbox(1)}
                className="btn-secondary !text-sm !py-1 !px-4"
                aria-label="Next photo"
              >
                next →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Personalized Emotional Animated Experience Modal: A Little More Love ♡ */}
      <ALittleMoreLoveExperience
        isOpen={isLittleMoreLoveOpen}
        onClose={() => setIsLittleMoreLoveOpen(false)}
      />

      {/* Shared Photo Upload / Replace Modal */}
      <SharedPhotoUploadModal
        isOpen={uploadOpen}
        onClose={() => {
          setUploadOpen(false);
          setReplaceTarget(null);
        }}
        replaceTarget={replaceTarget}
      />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   10. MUSIC CONTROL (Audio Player without 404 Console Errors)
───────────────────────────────────────────────────────────── */
export function MusicControl() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // If no song has been configured yet, render nothing cleanly without throwing 404s
  if (!MUSIC_SRC || MUSIC_SRC.trim() === "") return null;

  const toggleMusic = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-paper/90 py-2 pl-4 pr-2 shadow-lift backdrop-blur-md border border-rose/20">
      <span className="hidden font-hand text-lg text-sepia sm:inline">
        {isPlaying ? "playing our song ♪" : "play our song"}
      </span>
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        aria-pressed={isPlaying}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-sepia text-ivory shadow-sm transition hover:bg-rose cursor-pointer"
      >
        {isPlaying ? "❚❚" : "▶"}
      </button>
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}
