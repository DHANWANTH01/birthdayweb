import { useCallback, useEffect, useRef, useState } from "react";
import { ImagePlus, RefreshCw, Replace, Trash2 } from "lucide-react";
import { birthdayContent, type PolaroidPhotoConfig } from "@/data/birthdayContent";
import { useSharedData } from "@/lib/use-shared-data";
import { SharedPhotoUploadModal } from "./SharedScrapbookControls";
import { HeroShowcase } from "./HeroShowcase";
import {
  note,
  gallery,
  timeline,
  type GalleryItem,
} from "@/content/birthday";
import {
  Reveal,
  SectionTitle,
  WashiTape,
  WaxSeal,
  Sparkle,
  Heart,
  PhotoPlaceholder,
  FairyLights,
  PawPrint,
  FloatingHearts,
  GoldenCrown,
  HeartPlushToy,
  GlowingHeartOutline,
  GlossyHeartSticker,
  DualHeadingHeartRibbon,
  CentralDoubleHeartFrame,
  TornPaperBorder,
  GinghamWashiTape,
  StripedWashiTape,
  IntroUnderlineFlourish,
  DogPawTrailFloor,
  SpecialEditionStamp,
  CherryBlossomBranch,
  DelicateTopCornerSprig,
  KnittedBlanketFloor,
  PinkWaxSeal,
  PolaroidFlowerSprig,
  ScrapbookHeartDoodle,
  ScrapbookFrameBorder,
  HangingPawTag,
  HangingHeartTag,
  ButterflyWithEnvelopeTrail,
  VintagePinkInstantCamera,
  PuffyRedHeart,
  WoodenClothespin,
  GermanShepherdLineArtDoodle,
  EnvelopeWithHeartSeal,
  TornCornerFoldWithHeart,
  ScrapbookCameraIcon,
  HangingClotheslineWithBows,
  CherryBlossomSprigBottomNote,
  FlyingButterflyAccent,
  OpenBookIcon,
  TimelineNodeBadge,
  SatinRibbonBowWithJewel,
  VintageTicketBadge,
  FlyingBatDoodles,
  ScrapbookNavbar,
  PineForestMistySilhouette,
  PaperAirplaneWithTrail,
  SmileySticker,
  CrescentMoonStars,
  HeartLockBadge,
  FeatherQuillPen,
} from "./decor";

export { ScrapbookNavbar };

function HeroPolaroid({
  photo,
  className = "",
  fallbackLabel,
}: {
  photo: PolaroidPhotoConfig;
  stickerPosition?: "bottom-right" | "top-right";
  flowerCorner?: "bottom-right" | "bottom-left";
  className?: string;
  fallbackLabel: string;
}) {
  return (
    <figure
      className={`polaroid relative bg-[#FFFDFB] !p-2.5 sm:!p-3.5 !pb-4 sm:!pb-5 rounded-[3px] border border-[#EEDCE2] shadow-[0_14px_34px_-10px_rgba(74,21,33,0.22),0_4px_10px_-2px_rgba(74,21,33,0.08)] transition-all duration-500 hover:shadow-[0_20px_42px_-10px_rgba(74,21,33,0.28)] ${className}`}
    >
      <GinghamWashiTape
        variant={photo.washiTape}
        className="-top-3 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-5.5 sm:h-6 opacity-90"
      />
      {photo.image ? (
        <div className="overflow-hidden rounded-[2px] bg-[#FCEEF2]">
          <img
            src={photo.image}
            alt={photo.alt}
            width={640}
            height={800}
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      ) : (
        <PhotoPlaceholder
          aspect="aspect-[4/5]"
          label="[ADD PHOTO HERE]"
          hint={fallbackLabel}
        />
      )}
      <figcaption className="mt-2 sm:mt-3 text-center font-hand text-[14px] sm:text-lg xl:text-[21px] text-[#53192A] leading-tight sm:whitespace-nowrap">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

function BuddyGoldenCollarTag({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute left-[48%] top-[57%] -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none select-none transition-transform hover:scale-110 ${className}`}
      style={{ filter: "drop-shadow(0 2px 4px rgba(74, 18, 31, 0.45))" }}
      aria-label={`Golden name tag engraved with ${birthdayContent.home.germanShepherd.collarTagText}`}
    >
      <svg
        viewBox="0 0 100 68"
        className="w-13 sm:w-15 md:w-17 lg:w-19 h-auto"
      >
        <defs>
          <linearGradient id="goldTagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3B0" />
            <stop offset="25%" stopColor="#F5D061" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="75%" stopColor="#AA7C11" />
            <stop offset="100%" stopColor="#F5D061" />
          </linearGradient>
          <linearGradient id="goldChainGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#FFF3B0" />
            <stop offset="100%" stopColor="#AA7C11" />
          </linearGradient>
          <linearGradient id="collarLeatherGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3E1A22" />
            <stop offset="50%" stopColor="#5C2533" />
            <stop offset="100%" stopColor="#3E1A22" />
          </linearGradient>
        </defs>

        {/* Realistic Collar Strap Arc (Hanging naturally around neck line) */}
        <path
          d="M 12 10 Q 50 20, 88 10"
          fill="none"
          stroke="url(#collarLeatherGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Golden collar stitching/trim */}
        <path
          d="M 14 10 Q 50 20, 86 10"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />

        {/* Dainty Hanging Loop / Ring */}
        <circle cx="50" cy="18" r="4.5" fill="none" stroke="url(#goldChainGrad)" strokeWidth="2.2" />
        <circle cx="50" cy="18" r="2.5" fill="#5A2E12" opacity="0.3" />

        {/* Golden Bone-Shaped Tag Body */}
        <path
          d="M 28 26 C 23 26, 19 30, 19 35 C 19 37, 20 38.5, 21.5 40 C 20 41.5, 19 43, 19 45 C 19 50, 23 54, 28 54 C 31 54, 33 52.5, 34.5 51 C 39 53, 61 53, 65.5 51 C 67 52.5, 69 54, 72 54 C 77 54, 81 50, 81 45 C 81 43, 80 41.5, 78.5 40 C 80 38.5, 81 37, 81 35 C 81 30, 77 26, 72 26 C 69 26, 67 27.5, 65.5 29 C 61 27, 39 27, 34.5 29 C 33 27.5, 31 26, 28 26 Z"
          fill="url(#goldTagGrad)"
          stroke="#916400"
          strokeWidth="1.2"
        />

        {/* Inner Inset Rim */}
        <path
          d="M 30 29 C 26 29, 22 32, 22 35 C 22 37, 23 38.5, 24.5 40 C 23 41.5, 22 43, 22 45 C 22 48, 26 51, 30 51 C 33 51, 35 50, 36.5 49 C 41 50.5, 59 50.5, 63.5 49 C 65 50, 67 51, 70 51 C 74 51, 78 48, 78 45 C 78 43, 77 41.5, 75.5 40 C 77 38.5, 78 37, 78 35 C 78 32, 74 29, 70 29 C 67 29, 65 30, 63.5 31 C 59 29.5, 41 29.5, 36.5 31 C 35 30, 33 29, 30 29 Z"
          fill="none"
          stroke="#FFF8D6"
          strokeWidth="0.8"
          opacity="0.85"
        />

        {/* Realistic Metallic Sheen Highlight */}
        <path
          d="M 36 32 Q 50 30 64 32"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Engraved Name: Johny */}
        <text
          x="50"
          y="43"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#3D2000"
          fontWeight="bold"
          fontSize="12.5"
          fontFamily="'Playfair Display', Georgia, serif"
          letterSpacing="0.8px"
          style={{
            textShadow: "0 1px 0 rgba(255, 248, 220, 0.8)",
          }}
        >
          {birthdayContent.home.germanShepherd.collarTagText}
        </text>
      </svg>
    </div>
  );
}

function GermanShepherdShowcase() {
  const { germanShepherd } = birthdayContent;
  const isCustom =
    germanShepherd.isCustomPhoto ||
    (germanShepherd.image &&
      !germanShepherd.image.includes("-clean.png") &&
      !germanShepherd.image.includes("-exact.png"));

  if (!germanShepherd.image) {
    return (
      <div className="relative mx-auto w-full max-w-[280px] pb-4">
        <GoldenCrown className="mx-auto -mb-2 w-12 h-8" />
        <div className="knitted-blanket rounded-2xl p-3">
          <PhotoPlaceholder
            aspect="aspect-[4/3]"
            label="[ADD PHOTO HERE]"
            hint="German Shepherd"
          />
        </div>
        <HeartPlushToy
          text={germanShepherd.toyText}
          className="absolute -bottom-1 right-2 scale-90"
        />
      </div>
    );
  }

  if (isCustom) {
    return (
      <div className="relative mx-auto w-full max-w-[300px] pb-5">
        <GoldenCrown className="mx-auto -mb-2.5 w-14 h-9" />
        <div className="knitted-blanket rounded-2xl p-3 relative">
          <img
            src={germanShepherd.image}
            alt={germanShepherd.alt}
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm"
          />
          <BuddyGoldenCollarTag className="!top-[64%] !left-[49%]" />
        </div>
        <HeartPlushToy
          text={germanShepherd.toyText}
          className="absolute bottom-0 right-1"
        />
      </div>
    );
  }

  return (
    <div className="relative inline-block w-full">
      <img
        src={germanShepherd.image}
        alt={germanShepherd.alt}
        width={440}
        height={306}
        className="w-full h-auto object-contain drop-shadow-[0_6px_14px_rgba(74,21,33,0.12)]"
      />
      <BuddyGoldenCollarTag />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   1. HERO / LANDING SECTION (Premium Blush-Pink Scrapbook)
   - Full-viewport responsive composition (zero overflow, balanced)
   - Central glowing heart with breathing glow, gold edge & shimmer
   - Two symmetrical flanking Polaroids with slow float & soft depth
   - Properly proportioned German Shepherd & Gift Box anchored cleanly
   - Minimal tasteful accents (no random floating emoji clutter)
───────────────────────────────────────────────────────────── */
export function Welcome({ onOpen }: { onOpen: () => void }) {
  return (
    <HeroShowcase
      onOpen={onOpen}
      showMasthead={false}
      leftPhoto="/images/placeholders/hero-cosmos-flowers.jpg"
      rightPhoto="/images/placeholders/hero-sunset-ocean.jpg"
      thirdPhoto="/images/placeholders/dummy-birthday-dusk.jpg"
    />
  );
}

function DelicateHangingHeartsAndFlowers({
  corner,
  className = "",
}: {
  corner: "top-left" | "top-right";
  className?: string;
}) {
  const isLeft = corner === "top-left";
  return (
    <div
      className={`pointer-events-none absolute top-0 ${
        isLeft ? "left-0" : "right-0"
      } z-20 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 160 140"
        className={`w-28 sm:w-36 md:w-44 h-auto drop-shadow-xs ${
          isLeft ? "" : "-scale-x-100"
        }`}
      >
        {/* Delicate golden hanging string with miniature hearts */}
        <line x1="25" y1="0" x2="25" y2="45" stroke="#E5B247" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
        <g transform="translate(25, 48) scale(0.65)">
          <path d="M 0 0 C -12 -12, -24 0, 0 20 C 24 0, 12 -12, 0 0 Z" fill="#E67590" />
        </g>

        <line x1="60" y1="0" x2="60" y2="70" stroke="#E5B247" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
        <g transform="translate(60, 74) scale(0.85)">
          <path d="M 0 0 C -12 -12, -24 0, 0 20 C 24 0, 12 -12, 0 0 Z" fill="#C43855" />
        </g>

        <line x1="95" y1="0" x2="95" y2="35" stroke="#E5B247" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
        <g transform="translate(95, 38) scale(0.6)">
          <path d="M 0 0 C -12 -12, -24 0, 0 20 C 24 0, 12 -12, 0 0 Z" fill="#F48FB1" />
        </g>

        {/* Tiny Dainty Pink Flowers Cluster at corner origin */}
        <g transform="translate(18, 14)">
          <circle cx="0" cy="0" r="4.5" fill="#FFAEC9" opacity="0.9" />
          <circle cx="-5" cy="-2" r="3.5" fill="#FFC1D3" opacity="0.85" />
          <circle cx="5" cy="-2" r="3.5" fill="#FFC1D3" opacity="0.85" />
          <circle cx="-3" cy="5" r="3.5" fill="#FFC1D3" opacity="0.85" />
          <circle cx="3" cy="5" r="3.5" fill="#FFC1D3" opacity="0.85" />
          <circle cx="0" cy="0" r="2" fill="#FFE082" />
        </g>

        <g transform="translate(42, 12)">
          <circle cx="0" cy="0" r="3.5" fill="#F48FB1" />
          <circle cx="-4" cy="-2" r="2.8" fill="#F8BBD0" />
          <circle cx="4" cy="-2" r="2.8" fill="#F8BBD0" />
          <circle cx="0" cy="0" r="1.5" fill="#FFD54F" />
        </g>

        {/* Small Ribbon Bow Detail */}
        <g transform="translate(60, 12) scale(0.5)">
          <path d="M 0 0 C -18 -18, -32 -8, -25 10 C -18 24, 0 4, 0 0 Z" fill="#E67590" stroke="#C44362" strokeWidth="1" />
          <path d="M 0 0 C 18 -18, 32 -8, 25 10 C 18 24, 0 4, 0 0 Z" fill="#E67590" stroke="#C44362" strokeWidth="1" />
          <circle cx="0" cy="0" r="4" fill="#B83253" />
        </g>

        {/* Golden sparkles */}
        <text x="120" y="28" fill="#D4AF37" fontSize="11" opacity="0.85">✦</text>
        <text x="135" y="45" fill="#E5B247" fontSize="9" opacity="0.75">✨</text>
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   2. NOTE SECTION (Pinterest Scrapbook Page: Chapter Zero)
   - Recreated faithfully to match the reference scrapbook layout
   - Removed large top branches; replaced with small elegant hanging hearts, tiny flowers, sparkles & bows
   - Large torn notebook paper on left with punch holes & ruled lines
   - Chapter zero eyebrow & elegant heading with soft brush highlight
   - Editable dashed note box with pencil icon
   - Pink wax seal with baby's breath & twine bow at bottom-left
   - Tilted Polaroid on right with pink striped washi tape & caption
   - "forever one of my favourites ↗ ♡" torn washi banner at bottom
───────────────────────────────────────────────────────────── */
export function LittleNote() {
  const content = birthdayContent.chapterZero || note;
  const photoSrc = content.photo || note.photo;
  const photoCaption = content.photoCaption || note.annotation;
  const footerText = content.footerBanner || note.footerBanner;

  return (
    <section id="world" className="scroll-mt-16 bg-editorial-rose relative px-4 sm:px-8 py-16 sm:py-24 overflow-hidden select-none">
      {/* 0. Subtle Champagne Hairline Border & Soft Light Wash */}
      <div className="absolute inset-2 sm:inset-4 rounded-2xl border border-[#C9A97E]/25 pointer-events-none z-10" />
      <div className="absolute top-1/4 left-1/4 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,251,247,0.55)_0%,transparent_70%)] blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(232,197,204,0.35)_0%,transparent_70%)] blur-2xl pointer-events-none" />

      {/* 1. Small Elegant Hanging Hearts & Tiny Flowers in Corners (Replaced large bulky branches) */}
      <DelicateHangingHeartsAndFlowers corner="top-left" />
      <DelicateHangingHeartsAndFlowers corner="top-right" />

      {/* Floating Blush Hearts, Petals & Sparkles for To My Fav Human */}
      <div className="pointer-events-none absolute inset-0 z-15 overflow-hidden select-none">
        {/* Floating blush hearts */}
        <div className="absolute left-[4%] top-[22%] text-[#E9A7B8]/75 font-hand text-2xl sm:text-3xl rotate-[-10deg] animate-float">♡</div>
        <div className="absolute left-[8%] bottom-[20%] text-[#E9A7B8]/70 font-hand text-xl sm:text-2xl rotate-[12deg] animate-float" style={{ animationDelay: '1.7s' }}>♡</div>
        <div className="absolute right-[6%] top-[30%] text-[#E9A7B8]/75 font-hand text-2xl sm:text-3xl rotate-[8deg] animate-float" style={{ animationDelay: '2.3s' }}>♡</div>
        <div className="absolute right-[10%] bottom-[16%] text-[#E9A7B8]/70 font-hand text-xl sm:text-2xl rotate-[-8deg] animate-float" style={{ animationDelay: '0.9s' }}>♡</div>

        {/* Golden Sparkles & Twinkles */}
        <span className="absolute left-[12%] top-[16%] text-[#D6B16D] text-xs animate-twinkle">✦</span>
        <span className="absolute right-[14%] top-[18%] text-[#D6B16D] text-xs animate-twinkle" style={{ animationDelay: '1.3s' }}>✦</span>
        <span className="absolute left-[46%] top-[8%] text-[#FFD700] text-sm animate-twinkle">✨</span>
        <span className="absolute right-[32%] bottom-[10%] text-[#FFD700] text-sm animate-twinkle" style={{ animationDelay: '1.9s' }}>✨</span>

        {/* Drifting soft rose petals */}
        <div className="absolute left-[18%] top-[14%] w-3 h-4 rounded-full bg-[#E88298]/55 rotate-45 blur-[0.2px] animate-float" style={{ animationDelay: '0.6s' }} />
        <div className="absolute right-[22%] top-[26%] w-3.5 h-4.5 rounded-full bg-[#E88298]/50 -rotate-30 blur-[0.2px] animate-float" style={{ animationDelay: '2.1s' }} />
        <div className="absolute left-[28%] bottom-[12%] w-3 h-4 rounded-full bg-[#E88298]/50 rotate-12 blur-[0.2px]" />
      </div>

      {/* 2. Soft Handcrafted Heart Doodles across the page */}
      {/* Top Center: Swirl Heart Doodle */}
      <div className="pointer-events-none absolute top-6 sm:top-10 left-[48%] -translate-x-1/2 z-10 select-none">
        <ScrapbookHeartDoodle variant="swirl" className="w-24 sm:w-32 text-rose/65" />
      </div>

      {/* Mid Left: Double Heart Doodle beside notebook paper */}
      <div className="pointer-events-none absolute left-4 sm:left-8 lg:left-14 top-[42%] z-10 select-none hidden sm:block">
        <ScrapbookHeartDoodle variant="double" className="w-10 sm:w-12 h-10 sm:h-12 text-rose/60 rotate-6" />
      </div>

      {/* Top Right: Sparkle Heart Doodle above Polaroid */}
      <div className="pointer-events-none absolute right-8 sm:right-16 lg:right-24 top-[14%] z-10 select-none hidden sm:block">
        <ScrapbookHeartDoodle variant="sparkle" className="w-10 sm:w-12 h-10 sm:h-12 text-rose/60 -rotate-8" />
      </div>

      {/* Between Letter & Polaroid: Delicate Curving Arrow Doodle */}
      <div className="pointer-events-none absolute left-[52%] lg:left-[54%] top-[28%] z-10 select-none hidden lg:block">
        <ScrapbookHeartDoodle variant="arrow" className="w-20 xl:w-24 text-rose/55 rotate-12" />
      </div>

      {/* Bottom-Right Dog Paw Prints */}
      <div className="pointer-events-none absolute bottom-8 right-12 z-10 select-none hidden sm:block opacity-65">
        <DogPawTrailFloor />
      </div>

      {/* Main Scrapbook Two-Column Grid */}
      <div className="mx-auto grid max-w-5xl xl:max-w-6xl items-center gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 xl:gap-12 relative z-20">
        {/* Left: Torn Notebook Paper Sheet */}
        <Reveal>
          <div className="relative filter drop-shadow-[0_2px_5px_rgba(61,45,39,0.07)] drop-shadow-[0_12px_24px_rgba(74,18,31,0.12)] drop-shadow-[0_24px_42px_rgba(74,18,31,0.08)]">
            {/* Top Washi Tapes: Golden Gingham & Pink Gingham */}
            <GinghamWashiTape variant="gold" className="-top-3.5 left-20 sm:left-28 -rotate-1 w-28 sm:w-32 h-6.5 sm:h-7 z-20" />
            <GinghamWashiTape variant="pink" className="-top-2.5 -left-2 sm:-left-3 -rotate-45 w-18 sm:w-20 h-5 sm:h-5.5 z-20 opacity-90" />

            {/* Torn Notebook Paper Card */}
            <div
              className="torn-notebook relative bg-[#FFFDF9] -rotate-1 pl-12 sm:pl-16 pr-6 sm:pr-10 pt-10 pb-14 select-text border border-[#F4C5D0]/60 rounded-xs"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(transparent, transparent 2.2rem, rgba(226, 140, 160, 0.20) 2.2rem, rgba(226, 140, 160, 0.20) 2.25rem)",
              }}
            >
              {/* Binder Punch Holes with Ribbon Weaving along Left Margin */}
              <div className="absolute left-3.5 sm:left-4.5 top-10 bottom-12 flex flex-col justify-between pointer-events-none" aria-hidden="true">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="relative flex items-center justify-center">
                    <div className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-[#F4CCC6] shadow-[inset_0_2px_4px_rgba(74,18,31,0.32)] border border-[#E0B2AB]/40" />
                    <div className="absolute w-1.5 h-6 bg-gradient-to-b from-[#FFAEC9] to-[#E8738D] opacity-75 rounded-full -rotate-12" />
                  </div>
                ))}
              </div>

              {/* Chapter Zero Eyebrow */}
              <div className="flex items-center gap-1.5 text-[#9B2C47] font-hand text-xl sm:text-2xl tracking-wide">
                <span>{content.eyebrow}</span>
                <span className="text-sm">♡</span>
              </div>

              {/* Main Title with soft brush highlight */}
              <div className="relative mt-2 inline-block">
                <h2 className="font-display italic font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#4A0E17] leading-tight tracking-tight">
                  {content.heading}
                </h2>
                {/* Soft pink watercolor brush underline */}
                <div
                  className="absolute -bottom-1.5 left-0 right-0 h-2 sm:h-2.5 bg-[#F4C5D0]/40 rounded-full -rotate-0.5 pointer-events-none -z-10"
                  aria-hidden="true"
                />
              </div>

              {/* Body Paragraph */}
              <p className="mt-6 font-sans text-base sm:text-lg lg:text-[18px] leading-[2.1rem] text-[#3D2D27]/95 font-normal">
                {content.body}
              </p>

              {/* Editable Personal Message Box with Pencil Icon */}
              <div className="mt-6 rounded-2xl border border-dashed border-[#B66D83]/60 bg-[#F6E6DF]/90 p-4 sm:p-5 shadow-xs">
                <div className="flex items-start gap-2.5 text-[#8A2B43]">
                  <span className="text-xl select-none">✎</span>
                  <p className="font-hand text-lg sm:text-xl italic leading-snug">
                    {content.messagePlaceholder || (content as any).bodyPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Vintage Handcrafted Pink Wax Seal with Baby's Breath & Twine Bow */}
            <div className="absolute bottom-2 -left-4 sm:bottom-3 sm:-left-5 w-30 sm:w-36 z-30 pointer-events-none select-none">
              <PinkWaxSeal className="w-full h-auto drop-shadow-[0_4px_14px_rgba(74,18,31,0.22)]" />
            </div>
          </div>
        </Reveal>

        {/* Right: Tilted Polaroid Photo & Footer Banner */}
        <Reveal delay={200} className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
          {/* Polaroid Frame with Neat Tape, Glossy Sticker & Refined Floral Detail */}
          <figure className="polaroid relative rotate-3 sm:rotate-4 transition-transform duration-500 hover:rotate-1 !p-3.5 sm:!p-4.5 !pb-5 sm:!pb-6 bg-white shadow-[0_3px_6px_rgba(74,18,31,0.06),0_12px_28px_-4px_rgba(74,18,31,0.14),0_24px_48px_-8px_rgba(74,18,31,0.10)] rounded-xs border border-white/95">
            {/* Small Pink Gingham Washi Tape on Top */}
            <GinghamWashiTape variant="pink" className="-top-3.5 left-1/2 -translate-x-1/2 -rotate-1 w-28 sm:w-32 h-6.5 sm:h-7 z-20" />

            {/* Glossy heart sticker on top-right */}
            <div className="absolute -top-2 -right-2 z-30 pointer-events-none">
              <GlossyHeartSticker size="w-7 h-7" className="rotate-12" />
            </div>

            {/* Photo or Placeholder */}
            <div className="relative overflow-hidden rounded-xs bg-[#FFFDF9]">
              {photoSrc ? (
                <img
                  src={photoSrc}
                  alt="A cherished photo together"
                  loading="lazy"
                  width={768}
                  height={960}
                  className="aspect-[4/3] w-full object-cover rounded-xs transition-transform duration-300 hover:scale-102"
                />
              ) : (
                <PhotoPlaceholder aspect="aspect-[4/3]" label="[ ADD PHOTO HERE ]" />
              )}
            </div>

            {/* Caption */}
            <figcaption className="mt-3 text-center font-hand text-2xl sm:text-3xl text-[#4A0E17] leading-snug flex items-center justify-center gap-1.5">
              <span>{photoCaption}</span>
              <span className="text-[#C43855] text-lg">♡</span>
            </figcaption>

            {/* Refined Floral Sprig on Bottom-Right Corner */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 w-20 sm:w-24 z-30 pointer-events-none select-none">
              <PolaroidFlowerSprig className="w-full h-auto drop-shadow-sm" />
            </div>
          </figure>

          {/* Footer Banner Strip with Small Golden Gingham Tape */}
          <div className="mt-8 flex justify-center lg:justify-end pr-2">
            <div
              className="relative inline-flex items-center gap-1.5 px-5 py-2 -rotate-2 select-none shadow-xs border border-[#FFE2C5]/60 bg-gradient-to-r from-[#FFF8F1] to-[#F6E6DF] rounded-xs"
              style={{
                clipPath: "polygon(0 4%, 96% 0, 100% 96%, 3% 100%)",
              }}
            >
              <GinghamWashiTape variant="gold" className="-top-2 -right-2 rotate-12 w-14 h-4.5 opacity-85 pointer-events-none" />
              <span className="font-hand text-xl sm:text-2xl text-[#4A0E17] italic tracking-wide">
                {footerText}
              </span>
              {/* Subtle rose brush underline */}
              <div className="absolute -bottom-0.5 left-4 right-4 h-1 bg-[#F4C5D0]/50 rounded-full" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   3. SCRAPBOOK PHOTO GALLERY (Pinterest Layout + Lightbox)
   - Left untouched to preserve other pages as requested
───────────────────────────────────────────────────────────── */
const SPAN_CLASSES = [
  "-rotate-1 hover:rotate-0",
  "rotate-1 hover:rotate-0",
  "-rotate-1 hover:rotate-0",
  "rotate-1 hover:rotate-0",
  "-rotate-2 hover:rotate-0",
  "rotate-2 hover:rotate-0",
];

export function Scrapbook() {
  const {
    photos: sharedPhotos,
    storageMode,
    isRefreshing,
    error: sharedError,
    refresh,
    deletePhoto,
  } = useSharedData();
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [replaceTarget, setReplaceTarget] = useState<{ id: string; caption: string } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const staticItems = gallery.filter((item) => item.src !== null);
  const addCardItem: GalleryItem = gallery.find((item) => item.src === null) || {
    id: "add-more",
    src: null,
    alt: "Add More Memories",
    caption: birthdayContent.scrapbook.addMemoriesCardLabel,
    orientation: "portrait",
    washiTape: "blush",
    rotation: "rotate-1",
    note: birthdayContent.scrapbook.addMemoriesCardSubtitle,
    isDog: false,
  };

  const displayItems = [
    ...staticItems.map((item) => ({ ...item, sharedId: null as string | null, uploadedBy: null as string | null })),
    ...sharedPhotos.map((p, i) => ({
      id: p.id,
      sharedId: p.id,
      uploadedBy: p.uploadedBy,
      src: p.url,
      alt: p.caption || "Shared birthday memory",
      caption: p.caption || "New Memory ♡",
      orientation: "portrait" as const,
      washiTape: (i % 2 === 0 ? "blush" : "gold") as "blush" | "gold",
      rotation: i % 2 === 0 ? "rotate-1" : "-rotate-1",
      note: p.uploadedBy ? `shared by ${p.uploadedBy} ♡` : "shared memory ♡",
      isDog: false,
    })),
    { ...addCardItem, sharedId: null as string | null, uploadedBy: null as string | null },
  ];

  const close = () => setActivePhoto(null);
  const step = useCallback(
    (dir: number) =>
      setActivePhoto((prev) =>
        prev === null ? null : (prev + dir + displayItems.length) % displayItems.length,
      ),
    [displayItems.length],
  );

  const handleDeleteShared = async (id: string) => {
    setDeletingId(id);
    try {
      await deletePhoto(id);
      setActivePhoto(null);
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    if (activePhoto === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activePhoto, step]);

  return (
    <section id="scrapbook" className="relative scroll-mt-16 overflow-x-clip bg-editorial-blush px-4 sm:px-8 pt-14 pb-18 sm:pt-18 sm:pb-24">
      <SectionTitle
        eyebrow="pinned with love"
        title="Our Scrapbook of Memories"
        subtitle="Polaroids, candid moments, and little snapshots frozen in time. Upload shared memories so both of us see them live!"
      />

      {/* Shared Gallery Action Bar */}
      <div className="mx-auto mb-6 flex max-w-4xl xl:max-w-5xl flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setReplaceTarget(null);
            setUploadOpen(true);
          }}
          className="btn-burgundy !text-sm !py-2 !px-5 inline-flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <ImagePlus className="w-4 h-4" />
          <span>Upload Shared Photos</span>
        </button>

        <button
          type="button"
          onClick={() => void refresh(false)}
          disabled={isRefreshing}
          className="btn-secondary !text-sm !py-2 !px-4 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
          <span>{isRefreshing ? "Syncing…" : "Refresh Gallery"}</span>
        </button>

        {sharedPhotos.length > 0 && (
          <span className="rounded-full bg-white border border-[#E5D6CE] px-3.5 py-1 font-sans text-xs font-medium text-[#6B283A]">
            {sharedPhotos.length} shared {sharedPhotos.length === 1 ? "photo" : "photos"} synced
          </span>
        )}
      </div>

      {sharedError && (
        <div className="mx-auto mb-5 max-w-xl rounded-xl border border-[#E57373]/40 bg-[#FFEBEE] px-4 py-2 text-center text-xs text-[#C62828] font-medium">
          {sharedError}
        </div>
      )}

      {storageMode === "local" && (
        <p className="mx-auto mb-5 max-w-xl text-center font-sans text-[11px] text-[#6E555B]">
          Local dev storage active (<code>.shared-data/</code>). Configure <code>GITHUB_TOKEN</code> on Vercel for cross-device online sync.
        </p>
      )}

      {/* Balanced Warm Ivory Album Frame */}
      <div className="relative mx-auto max-w-4xl xl:max-w-5xl rounded-2xl bg-white/88 border border-[#E5D6CE] shadow-[0_20px_54px_-18px_rgba(47,32,36,0.14)] p-5 sm:p-8 md:p-10">
        {/* Album Center Spine */}
        <div className="hidden md:block absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#E5D6CE] to-transparent pointer-events-none" />

        {/* Decorative album corners & washi tape */}
        <div className="absolute -top-3 left-8 rotate-[-6deg] pointer-events-none z-10">
          <GinghamWashiTape variant="blush" className="w-20 h-5 opacity-85" />
        </div>
        <div className="absolute -top-3 right-8 rotate-[6deg] pointer-events-none z-10">
          <GinghamWashiTape variant="gold" className="w-20 h-5 opacity-85" />
        </div>
        <div className="absolute top-3 left-4 text-[#E9A7B8] text-sm pointer-events-none font-hand select-none">♡</div>
        <div className="absolute top-3 right-4 text-[#E9A7B8] text-sm pointer-events-none font-hand select-none">♡</div>
        <div className="absolute bottom-3 left-6 text-[#D6B16D] text-xs pointer-events-none select-none">✨</div>
        <div className="absolute bottom-3 right-6 text-[#D6B16D] text-xs pointer-events-none select-none">✨</div>

        {/* Polaroid Memory Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 items-start">
          {displayItems.map((item, index) => {
            const tiltClass = SPAN_CLASSES[index % SPAN_CLASSES.length];
            const isAddCard = item.src === null;
            return (
              <Reveal
                key={`${item.id}-${index}`}
                delay={(index % 3) * 100}
                className={`flex justify-center ${tiltClass} transition-transform duration-300`}
              >
                <div className="polaroid group relative block w-full max-w-[270px] text-left hover:-translate-y-1.5 hover:shadow-lift transition-all p-3 bg-white rounded-sm shadow-[0_4px_16px_rgba(74,18,31,0.08)]">
                  <WashiTape
                    variant={item.washiTape as any}
                    className="-top-2.5 left-1/2 -translate-x-1/2 scale-90"
                  />

                  {item.sharedId && (
                    <div className="absolute top-2 right-2 z-20 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setReplaceTarget({ id: item.sharedId!, caption: item.caption });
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
                          void handleDeleteShared(item.sharedId!);
                        }}
                        disabled={deletingId === item.sharedId}
                        aria-label={`Delete photo: ${item.caption}`}
                        title="Delete photo"
                        className="w-7 h-7 rounded-full bg-white/95 hover:bg-red-50 text-[#9B2C47] border border-[#E9C4CF] flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (isAddCard) {
                        setReplaceTarget(null);
                        setUploadOpen(true);
                      } else {
                        setActivePhoto(index);
                      }
                    }}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-rose cursor-pointer"
                    aria-label={isAddCard ? "Upload shared photos" : `Open memory: ${item.caption}`}
                  >
                    {item.isDog && (
                      <div className="absolute top-2 left-2 z-20 flex items-center gap-1 rounded-full bg-peach/90 px-2 py-0.5 text-sepia text-[11px] font-hand">
                        <PawPrint className="h-2.5 w-2.5 text-rose-deep" />
                        <span>dog bestie</span>
                      </div>
                    )}

                    {item.src ? (
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className={`w-full object-cover rounded-xs ${
                          item.orientation === "portrait"
                            ? "aspect-[4/5]"
                            : item.orientation === "square"
                            ? "aspect-square"
                            : "aspect-[5/4]"
                        }`}
                      />
                    ) : (
                      <PhotoPlaceholder
                        aspect="aspect-[4/5]"
                        label="[ + UPLOAD PHOTOS ]"
                        hint="Shared with both of us ♡"
                      />
                    )}

                    <div className="mt-2.5 text-center">
                      <span className="block font-hand text-lg sm:text-xl text-sepia leading-snug">
                        {item.caption}
                      </span>
                      {item.note && (
                        <span className="mt-0.5 block font-hand text-xs sm:text-sm text-rose">
                          {item.note}
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto !== null && displayItems[activePhoto] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Scrapbook photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18070F]/90 p-4 backdrop-blur-md animate-in fade-in duration-300"
          onClick={close}
        >
          <div
            className="polaroid relative max-h-[92vh] max-w-3xl w-full p-4 sm:p-6 animate-in zoom-in-95 duration-300 border-[#F6D5B8]/65"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-2">
              <span className="font-hand text-lg text-sepia-muted">
                Memory {activePhoto + 1} of {displayItems.length}
              </span>
              <div className="flex items-center gap-2">
                {displayItems[activePhoto]!.sharedId && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const target = displayItems[activePhoto]!;
                        close();
                        setReplaceTarget({ id: target.sharedId!, caption: target.caption });
                        setUploadOpen(true);
                      }}
                      className="btn-secondary !text-xs !py-1 !px-3 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Replace className="w-3.5 h-3.5" />
                      <span>Replace</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteShared(displayItems[activePhoto]!.sharedId!)}
                      disabled={deletingId === displayItems[activePhoto]!.sharedId}
                      className="btn-secondary !text-xs !py-1 !px-3 inline-flex items-center gap-1 !text-[#C62828] cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </>
                )}
                <button
                  onClick={close}
                  autoFocus
                  className="btn-secondary !text-sm !py-1 !px-3 cursor-pointer"
                  aria-label="Close photo"
                >
                  ✕ Close
                </button>
              </div>
            </div>

            <div className="flex justify-center items-center overflow-hidden rounded-xs bg-cream/30">
              {displayItems[activePhoto]!.src ? (
                <img
                  src={displayItems[activePhoto]!.src!}
                  alt={displayItems[activePhoto]!.alt}
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded-xs"
                />
              ) : (
                <div className="py-20 px-8 text-center">
                  <PhotoPlaceholder label="[ ADD PHOTO HERE ]" hint="Memory slot reserved" />
                </div>
              )}
            </div>

            <p className="mt-4 text-center font-hand text-2xl sm:text-3xl text-sepia">
              {displayItems[activePhoto]!.caption}
            </p>
            {displayItems[activePhoto]!.note && (
              <p className="text-center font-hand text-base text-rose">
                {displayItems[activePhoto]!.note}
              </p>
            )}

            {/* Nav Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 btn-secondary !rounded-full !h-11 !w-11 !p-0"
              aria-label="Previous photo"
            >
              ←
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 btn-secondary !rounded-full !h-11 !w-11 !p-0"
              aria-label="Next photo"
            >
              →
            </button>
          </div>
        </div>
      )}

      {/* Multi-photo Upload / Replace Modal */}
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
   4. CHAPTERS OF OUR FRIENDSHIP
   - 5 Independent Full-Width Chapter Sections
   - Opening Section -> Chapter 01 -> Chapter 02 -> Chapter 03 -> Chapter 04 -> Chapter 05 -> Closing Scene
   - Natural vertical scrolling with gentle Reveal fade-in & slide-up
   - Scroll helper pills ("Scroll for the next chapter ↓") with smooth scrolling
───────────────────────────────────────────────────────────── */
export function Timeline() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const ch1 = birthdayContent.timeline.chapters[0];
  const ch2 = birthdayContent.timeline.chapters[1];
  const ch3 = birthdayContent.timeline.chapters[2];
  const ch4 = birthdayContent.timeline.chapters[3];
  const ch5 = birthdayContent.timeline.chapters[4];

  return (
    <div className="relative w-full">
      {/* ─────────────────────────────────────────────────────────────
          OPENING SECTION: "Chapters of Our Friendship ♡"
          - Refined Palette: Warm ivory, dusty rose & deep burgundy
      ───────────────────────────────────────────────────────────── */}
      <section
        id="chapters"
        className="relative scroll-mt-16 w-full px-4 sm:px-8 py-16 sm:py-24 bg-editorial-champagne text-center select-none overflow-hidden"
      >
        <div className="absolute inset-2 sm:inset-4 rounded-2xl border border-[#C9A97E]/25 pointer-events-none z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-[radial-gradient(circle,rgba(255,251,247,0.65)_0%,transparent_70%)] blur-2xl pointer-events-none" />

        <Reveal className="relative z-20 mx-auto max-w-4xl text-center">
          <OpenBookIcon className="mx-auto w-14 sm:w-18 h-auto mb-3 opacity-85" />

          <h2 className="font-display italic font-medium text-3xl sm:text-5xl lg:text-[54px] text-[#2F2024] tracking-tight">
            {birthdayContent.timeline.title}
          </h2>

          <div className="mt-4 inline-block bg-white border border-[#E5D6CE] px-6 sm:px-9 py-2 rounded-full shadow-xs">
            <p className="font-sans text-xs sm:text-sm text-[#654F54] font-medium tracking-wide">
              {birthdayContent.timeline.subtitle}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <SatinRibbonBowWithJewel className="w-20 sm:w-24 h-auto" />
          </div>

          <button
            onClick={() => scrollTo("chapter-1")}
            className="mt-6 btn-burgundy !text-xs sm:!text-sm !px-6 !py-2.5"
          >
            <span>Start {ch1?.chapter || "Chapter 01"}</span>
            <span>↓</span>
          </button>
        </Reveal>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 01: "How It All Began ♡"
          - Coordinated Palette: Soft blush pink & warm ivory
      ───────────────────────────────────────────────────────────── */}
      <section
        id="chapter-1"
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-14 sm:py-20 bg-editorial-rose overflow-hidden select-none flex items-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1380px] 2xl:max-w-[1520px]">
          <Reveal>
            <div className="torn-notebook relative bg-white shadow-[0_18px_46px_-18px_rgba(47,32,36,0.14)] border border-[#E5D6CE] px-6 sm:px-12 md:px-16 py-10 sm:py-14 rounded-2xl text-[#2F2024]">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.2fr] gap-8 lg:gap-14 items-center">
                {/* Left: Large Tilted Polaroid */}
                <div className="flex justify-center">
                  <figure className="polaroid relative -rotate-3 transition-transform duration-300 hover:rotate-0 !p-3 sm:!p-4 !pb-5 bg-white shadow-[0_8px_20px_rgba(61,45,39,0.12),0_18px_36px_rgba(61,45,39,0.14)] rounded-xs border border-[rgba(61,45,39,0.08)] w-full max-w-[360px] sm:max-w-[420px]">
                    <GinghamWashiTape variant="pink" className="-top-3 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#FFFDF9]">
                      <img
                        src={ch1?.photo || "/images/placeholders/panel3-ch1-hikers.jpg"}
                        alt={ch1?.title || "Chapter 01"}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-center font-hand text-xl sm:text-2xl text-[#7B1832] leading-snug">
                      {ch1?.note || "The day our adventure began ♡"}
                    </figcaption>
                  </figure>
                </div>

                {/* Right: Chapter Content */}
                <div className="relative flex flex-col items-start select-text">
                  {/* Vintage Postage Stamp at top right */}
                  <div className="absolute top-0 right-0 z-20 pointer-events-none select-none">
                    <div className="w-12 h-14 border border-dashed border-[#7B1832]/50 rounded-xs flex flex-col items-center justify-center p-1 text-[9px] text-[#7B1832]/80 font-sans rotate-6 bg-white/70">
                      <span>Memories</span>
                      <span className="text-sm">♡</span>
                      <span>No. 01</span>
                    </div>
                  </div>

                  {/* Chapter Badge */}
                  <div className="inline-block bg-[#5C1428] px-4 py-1.5 rounded-full mb-3 shadow-xs border border-[#D4AF37]/50">
                    <span className="font-sans text-xs sm:text-sm font-bold text-white tracking-wide">
                      ✦ {ch1?.chapter || "Chapter 01"}
                    </span>
                  </div>

                  {/* Chapter Title */}
                  <h3 className="font-display italic font-bold text-3xl sm:text-4xl lg:text-[46px] text-[#4A0E17] tracking-tight mb-4">
                    {ch1?.title || "How It All Began"}
                  </h3>

                  {/* Chapter Description */}
                  <p className="font-sans text-base sm:text-lg lg:text-[19px] leading-relaxed text-[#3D272C]/90 font-normal mb-6 max-w-xl">
                    {ch1?.text}
                  </p>

                  {/* Paper Airplane with looped trail */}
                  <div className="mb-6">
                    <PaperAirplaneWithTrail />
                  </div>

                  {/* Scroll to next chapter button */}
                  <button
                    onClick={() => scrollTo("chapter-2")}
                    className="inline-flex items-center gap-2 bg-[#F7E1E8] hover:bg-[#F2D0DC] text-[#7B1832] font-sans text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full border border-[#DEABB7] shadow-xs cursor-pointer transition-all hover:scale-105"
                  >
                    <span>Scroll for {ch2?.chapter || "Chapter 02"}</span>
                    <span>↓</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 02: "The Day We Couldn't Stop Laughing ♡"
          - Coordinated Palette: Warm ivory & delicate peach blush
      ───────────────────────────────────────────────────────────── */}
      <section
        id="chapter-2"
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-14 sm:py-20 bg-editorial-ivory overflow-hidden select-none flex items-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1380px] 2xl:max-w-[1520px]">
          <Reveal>
            <div className="torn-notebook relative bg-[#FFFDF9] shadow-[0_12px_36px_rgba(74,21,33,0.08)] border border-[#DEC0B4] px-6 sm:px-12 md:px-16 py-10 sm:py-14 rounded-xs">
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.1fr] gap-8 lg:gap-14 items-center">
                {/* Left: Chapter Content */}
                <div className="relative flex flex-col items-start select-text order-2 lg:order-1">
                  {/* Smiley Face Sticker */}
                  <div className="absolute top-0 right-4 z-20 pointer-events-none select-none">
                    <SmileySticker className="w-12 h-12 rotate-12 drop-shadow-xs" />
                  </div>

                  {/* Chapter Badge */}
                  <div className="inline-block bg-[#5C1428] px-4 py-1.5 rounded-full mb-3 shadow-xs border border-[#D4AF37]/50">
                    <span className="font-sans text-xs sm:text-sm font-bold text-white tracking-wide">
                      ✦ {ch2?.chapter || "Chapter 02"}
                    </span>
                  </div>

                  {/* Chapter Title */}
                  <h3 className="font-display italic font-bold text-3xl sm:text-4xl lg:text-[46px] text-[#4A0E17] tracking-tight mb-4">
                    {ch2?.title || "The Day We Couldn't Stop Laughing"}
                  </h3>

                  {/* Chapter Description */}
                  <p className="font-sans text-base sm:text-lg lg:text-[19px] leading-relaxed text-[#3D272C]/90 font-normal mb-6 max-w-xl">
                    {ch2?.text}
                  </p>

                  {/* Laughing Doodle Stars */}
                  <div className="flex items-center gap-3 text-[#B83855] text-2xl mb-6 select-none" aria-hidden="true">
                    <span>✨</span>
                    <span>😂</span>
                    <span>♡</span>
                    <span>✨</span>
                  </div>

                  {/* Scroll to next chapter button */}
                  <button
                    onClick={() => scrollTo("chapter-3")}
                    className="inline-flex items-center gap-2 bg-[#F8E6DE] hover:bg-[#F3D7CC] text-[#7B1832] font-sans text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full border border-[#DEC0B4] shadow-xs cursor-pointer transition-all hover:scale-105"
                  >
                    <span>Scroll for {ch3?.chapter || "Chapter 03"}</span>
                    <span>↓</span>
                  </button>
                </div>

                {/* Right: Large Tilted Polaroid */}
                <div className="flex justify-center order-1 lg:order-2">
                  <figure className="polaroid relative rotate-3 transition-transform duration-300 hover:rotate-0 !p-3 sm:!p-4 !pb-5 bg-white shadow-[0_8px_20px_rgba(61,45,39,0.12),0_18px_36px_rgba(61,45,39,0.14)] rounded-xs border border-[rgba(61,45,39,0.08)] w-full max-w-[360px] sm:max-w-[420px]">
                    <GinghamWashiTape variant="gold" className="-top-3 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#FFFDF9]">
                      <img
                        src={ch2?.photo || "/images/placeholders/timeline-ch2-latte.jpg"}
                        alt={ch2?.title || "Chapter 02"}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-center font-hand text-xl sm:text-2xl text-[#7B1832] leading-snug">
                      {ch2?.note || "couldn't stop laughing ♡"}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 03: "Little Adventures & Spontaneous Plans ♡"
          - Coordinated Palette: Muted mauve & dusty rose
      ───────────────────────────────────────────────────────────── */}
      <section
        id="chapter-3"
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-14 sm:py-20 bg-editorial-blush overflow-hidden select-none flex items-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1380px] 2xl:max-w-[1520px]">
          <Reveal>
            <div className="torn-notebook relative bg-[#FFFDFB] shadow-[0_12px_36px_rgba(74,21,33,0.08)] border border-[#D9B8C5] px-6 sm:px-12 md:px-16 py-10 sm:py-14 rounded-xs">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.2fr] gap-8 lg:gap-14 items-center">
                {/* Left: Large Tilted Polaroid with Boarding Pass */}
                <div className="flex justify-center">
                  <figure className="polaroid relative -rotate-2 transition-transform duration-300 hover:rotate-0 !p-3 sm:!p-4 !pb-5 bg-white shadow-[0_8px_20px_rgba(61,45,39,0.12),0_18px_36px_rgba(61,45,39,0.14)] rounded-xs border border-[rgba(61,45,39,0.08)] w-full max-w-[360px] sm:max-w-[420px]">
                    <GinghamWashiTape variant="pink" className="-top-3 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#FFFDF9]">
                      <img
                        src={ch3?.photo || "/images/placeholders/timeline-ch3-mountain.jpg"}
                        alt={ch3?.title || "Chapter 03"}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-center font-hand text-xl sm:text-2xl text-[#7B1832] leading-snug">
                      {ch3?.note || "spontaneous road trips ♡"}
                    </figcaption>
                    {/* Vintage Travel Ticket Stub Badge */}
                    <div className="absolute -bottom-3 -left-3 z-30">
                      <VintageTicketBadge />
                    </div>
                  </figure>
                </div>

                {/* Right: Chapter Content */}
                <div className="relative flex flex-col items-start select-text">
                  {/* Chapter Badge */}
                  <div className="inline-block bg-[#5C1428] px-4 py-1.5 rounded-full mb-3 shadow-xs border border-[#D4AF37]/50">
                    <span className="font-sans text-xs sm:text-sm font-bold text-white tracking-wide">
                      ✦ {ch3?.chapter || "Chapter 03"}
                    </span>
                  </div>

                  {/* Chapter Title */}
                  <h3 className="font-display italic font-bold text-3xl sm:text-4xl lg:text-[46px] text-[#4A0E17] tracking-tight mb-4">
                    {ch3?.title || "Little Adventures & Spontaneous Plans"}
                  </h3>

                  {/* Chapter Description */}
                  <p className="font-sans text-base sm:text-lg lg:text-[19px] leading-relaxed text-[#3D272C]/90 font-normal mb-6 max-w-xl">
                    {ch3?.text}
                  </p>

                  {/* Mini Map & Compass Icon Doodles */}
                  <div className="flex items-center gap-4 text-[#7B1832]/80 mb-6">
                    <span className="text-xl">✈️</span>
                    <span className="font-hand text-lg italic">boarding pass to anywhere with you</span>
                  </div>

                  {/* Scroll to next chapter button */}
                  <button
                    onClick={() => scrollTo("chapter-4")}
                    className="inline-flex items-center gap-2 bg-[#F4E0EB] hover:bg-[#ECCEDF] text-[#7B1832] font-sans text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full border border-[#D9B8C5] shadow-xs cursor-pointer transition-all hover:scale-105"
                  >
                    <span>Scroll for {ch4?.chapter || "Chapter 04"}</span>
                    <span>↓</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 04: "Our Halloween Fun 🎃"
          - Coordinated Palette: Warm amber-blush & ivory
      ───────────────────────────────────────────────────────────── */}
      <section
        id="chapter-4"
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-14 sm:py-20 bg-editorial-alabaster overflow-hidden select-none flex items-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1380px] 2xl:max-w-[1520px]">
          <Reveal>
            <div className="torn-notebook relative bg-[#FFFDF9] shadow-[0_12px_36px_rgba(74,21,33,0.08)] border border-[#D6B5A8] px-6 sm:px-12 md:px-16 py-10 sm:py-14 rounded-xs">
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.1fr] gap-8 lg:gap-14 items-center">
                {/* Left: Chapter Content */}
                <div className="relative flex flex-col items-start select-text order-2 lg:order-1">
                  {/* Flying Bats Accent */}
                  <div className="absolute -top-4 right-2 z-20 pointer-events-none select-none">
                    <FlyingBatDoodles className="w-16 sm:w-20 h-auto" />
                  </div>

                  {/* Chapter Badge */}
                  <div className="inline-block bg-[#5C1428] px-4 py-1.5 rounded-full mb-3 shadow-xs border border-[#D4AF37]/50">
                    <span className="font-sans text-xs sm:text-sm font-bold text-white tracking-wide">
                      ✦ {ch4?.chapter || "Chapter 04"}
                    </span>
                  </div>

                  {/* Chapter Title */}
                  <h3 className="font-display italic font-bold text-3xl sm:text-4xl lg:text-[46px] text-[#4A0E17] tracking-tight mb-4">
                    {ch4?.title || "Our Halloween Fun 🎃"}
                  </h3>

                  {/* Chapter Description */}
                  <p className="font-sans text-base sm:text-lg lg:text-[19px] leading-relaxed text-[#3D272C]/90 font-normal mb-6 max-w-xl">
                    {ch4?.text}
                  </p>

                  {/* Pumpkin Doodles */}
                  <div className="flex items-center gap-3 text-2xl mb-6 select-none" aria-hidden="true">
                    <span>🎃</span>
                    <span>✨</span>
                    <span>👻</span>
                    <span>🏮</span>
                  </div>

                  {/* Scroll to next chapter button */}
                  <button
                    onClick={() => scrollTo("chapter-5")}
                    className="inline-flex items-center gap-2 bg-[#F5E4DC] hover:bg-[#EDD4C9] text-[#7B1832] font-sans text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full border border-[#D6B5A8] shadow-xs cursor-pointer transition-all hover:scale-105"
                  >
                    <span>Scroll for {ch5?.chapter || "Chapter 05"}</span>
                    <span>↓</span>
                  </button>
                </div>

                {/* Right: Large Tilted Polaroid */}
                <div className="flex justify-center order-1 lg:order-2">
                  <figure className="polaroid relative rotate-3 transition-transform duration-300 hover:rotate-0 !p-3 sm:!p-4 !pb-5 bg-white shadow-[0_8px_20px_rgba(61,45,39,0.12),0_18px_36px_rgba(61,45,39,0.14)] rounded-xs border border-[rgba(61,45,39,0.08)] w-full max-w-[360px] sm:max-w-[420px]">
                    <GinghamWashiTape variant="pink" className="-top-3 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#FFFDF9]">
                      <img
                        src={ch4?.photo || "/images/placeholders/timeline-ch4-halloween.jpg"}
                        alt={ch4?.title || "Chapter 04"}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-center font-hand text-xl sm:text-2xl text-[#7B1832] leading-snug">
                      {ch4?.note || "spooky vibes & laughs 🎃"}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 05: "The Silent Support & Late-Night Talks ♡"
          - Coordinated Palette: Dusty rose serenity & warm ivory
      ───────────────────────────────────────────────────────────── */}
      <section
        id="chapter-5"
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-14 sm:py-20 bg-editorial-champagne overflow-hidden select-none flex items-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1380px] 2xl:max-w-[1520px]">
          <Reveal>
            <div className="torn-notebook relative bg-[#FFFDFB] shadow-[0_12px_36px_rgba(74,21,33,0.08)] border border-[#DDB9C8] px-6 sm:px-12 md:px-16 py-10 sm:py-14 rounded-xs">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.2fr] gap-8 lg:gap-14 items-center">
                {/* Left: Large Tilted Polaroid with Headphones */}
                <div className="flex justify-center">
                  <figure className="polaroid relative -rotate-2 transition-transform duration-300 hover:rotate-0 !p-3 sm:!p-4 !pb-5 bg-white shadow-[0_8px_20px_rgba(61,45,39,0.12),0_18px_36px_rgba(61,45,39,0.14)] rounded-xs border border-[rgba(61,45,39,0.08)] w-full max-w-[360px] sm:max-w-[420px]">
                    <GinghamWashiTape variant="pink" className="-top-3 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6.5 z-20" />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#FFFDF9]">
                      <img
                        src={ch5?.photo || "/images/placeholders/timeline-ch5-beachsunset.jpg"}
                        alt={ch5?.title || "Chapter 05"}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-center font-hand text-xl sm:text-2xl text-[#7B1832] leading-snug">
                      {ch5?.note || "always there for each other ♡"}
                    </figcaption>
                    {/* Retro Headphones Icon */}
                    <div className="absolute -bottom-4 -left-3 z-30 drop-shadow-md">
                      <svg viewBox="0 0 48 48" className="w-12 h-12 fill-[#A82845]">
                        <path d="M12 24 C12 14, 20 8, 28 8 C36 8, 44 14, 44 24 L44 34 A4 4 0 0 1 40 38 L36 38 A4 4 0 0 1 32 34 L32 26 A4 4 0 0 1 36 22 L40 22 C40 16, 34 12, 28 12 C22 12, 16 16, 16 22 L20 22 A4 4 0 0 1 24 26 L24 34 A4 4 0 0 1 20 38 L16 38 A4 4 0 0 1 12 34 Z" />
                      </svg>
                    </div>
                  </figure>
                </div>

                {/* Right: Chapter Content */}
                <div className="relative flex flex-col items-start select-text">
                  {/* Crescent Moon & Stars Accent */}
                  <div className="absolute top-0 right-2 z-20 pointer-events-none select-none">
                    <CrescentMoonStars className="w-12 h-12" />
                  </div>

                  {/* Chapter Badge */}
                  <div className="inline-block bg-[#5C1428] px-4 py-1.5 rounded-full mb-3 shadow-xs border border-[#D4AF37]/50">
                    <span className="font-sans text-xs sm:text-sm font-bold text-white tracking-wide">
                      ✦ {ch5?.chapter || "Chapter 05"}
                    </span>
                  </div>

                  {/* Chapter Title */}
                  <h3 className="font-display italic font-bold text-3xl sm:text-4xl lg:text-[46px] text-[#4A0E17] tracking-tight mb-4">
                    {ch5?.title || "The Silent Support & Late-Night Talks"}
                  </h3>

                  {/* Chapter Description */}
                  <p className="font-sans text-base sm:text-lg lg:text-[19px] leading-relaxed text-[#3D272C]/90 font-normal mb-6 max-w-xl">
                    {ch5?.text}
                  </p>

                  {/* Scroll to Closing button */}
                  <button
                    onClick={() => scrollTo("chapters-closing")}
                    className="inline-flex items-center gap-2 bg-[#F6E2EC] hover:bg-[#ECD0E0] text-[#7B1832] font-sans text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full border border-[#DDB9C8] shadow-xs cursor-pointer transition-all hover:scale-105"
                  >
                    <span>Scroll to the Closing Story</span>
                    <span>↓</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CLOSING SECTION: "All the Chapters Still Ahead ♡"
          - Full-width grand closing scene
          - Warm ivory, dusty rose & deep burgundy
      ───────────────────────────────────────────────────────────── */}
      <section
        id="chapters-closing"
        className="relative scroll-mt-16 w-full px-4 sm:px-8 md:px-14 py-18 sm:py-24 bg-editorial-ivory overflow-hidden select-none"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          <Reveal>
            {/* Lying German Shepherd Dog resting head on paws */}
            <div className="flex justify-end pr-4 sm:pr-14 md:pr-24 -mb-10 sm:-mb-14 z-30 relative select-none pointer-events-none">
              <div className="relative">
                <span className="absolute -top-3 -left-3 text-[#E0284F] text-2xl font-bold animate-pulse">
                  ♡
                </span>
                <img
                  src="/images/placeholders/german-shepherd-lying.png"
                  alt="Sweet German Shepherd friend"
                  className="w-52 sm:w-68 md:w-80 h-auto object-contain drop-shadow-md"
                />
              </div>
            </div>

            {/* Large Torn-Edge Parchment Banner */}
            <div className="torn-notebook relative mx-auto w-full bg-[#FFFDFB] shadow-[0_12px_36px_rgba(74,21,33,0.08)] border border-[#E8B8C2] px-6 sm:px-14 pt-14 pb-12 text-center rounded-xs select-text">
              {/* Top Satin Ribbon Bow with Heart Jewel */}
              <div className="absolute -top-6 sm:-top-7 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <SatinRibbonBowWithJewel className="w-28 sm:w-36 h-auto" />
              </div>

              {/* Left Corner Illustration: Books Stack + Glowing Lantern + Film Strip */}
              <div className="hidden md:block absolute -bottom-5 -left-6 z-30 pointer-events-none select-none">
                <img
                  src="/images/placeholders/timeline-books-lantern.png"
                  alt="Vintage leather books with glowing fairy lantern and film reel"
                  className="w-44 lg:w-52 h-auto object-contain drop-shadow-md"
                />
              </div>

              {/* Banner Heading */}
              <h3 className="font-display italic font-bold text-3xl sm:text-4xl lg:text-[48px] text-[#4A0E17] tracking-tight">
                {birthdayContent.timeline.closingBanner?.title || "All the Chapters Still Ahead ♡"}
              </h3>

              {/* Banner Subtitle */}
              <p className="mx-auto mt-4 max-w-2xl font-sans text-base sm:text-lg lg:text-[19px] text-[#3D272C]/90 leading-relaxed font-normal">
                {birthdayContent.timeline.closingBanner?.subtitle || "This isn't just a chapter, it's a story that's still being written — with more adventures, more laughter, and a million more memories to make together."}
              </p>

              {/* Sweet Closing Heart Doodle */}
              <div className="mt-4 flex justify-center text-[#C43855] text-3xl select-none" aria-hidden="true">
                ♡
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
