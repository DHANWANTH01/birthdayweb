import { useCallback, useEffect, useRef, useState } from "react";
import { birthdayContent, type PolaroidPhotoConfig } from "@/data/birthdayContent";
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
  stickerPosition,
  flowerCorner,
  className = "",
  fallbackLabel,
}: {
  photo: PolaroidPhotoConfig;
  stickerPosition: "bottom-right" | "top-right";
  flowerCorner?: "bottom-right" | "bottom-left";
  className?: string;
  fallbackLabel: string;
}) {
  return (
    <figure
      className={`polaroid relative bg-white shadow-[0_10px_25px_rgba(61,45,39,0.14),0_2px_6px_rgba(61,45,39,0.08)] !p-3 sm:!p-4 !pb-4 sm:!pb-5 rounded-xs border border-white/80 ${className}`}
    >
      <GinghamWashiTape
        variant={photo.washiTape}
        className="-top-3.5 left-1/2 -translate-x-1/2 w-26 sm:w-30 h-6 sm:h-7"
      />
      {photo.image ? (
        <img
          src={photo.image}
          alt={photo.alt}
          width={768}
          height={576}
          className="aspect-[4/3] w-full object-cover rounded-xs"
        />
      ) : (
        <PhotoPlaceholder
          aspect="aspect-[4/3]"
          label="[ADD PHOTO HERE]"
          hint={fallbackLabel}
        />
      )}
      <figcaption className="mt-2 sm:mt-2.5 text-center font-hand text-sm sm:text-base lg:text-lg text-sepia leading-snug whitespace-nowrap">
        {photo.caption}
      </figcaption>
      <div
        className={`absolute z-30 ${
          stickerPosition === "bottom-right"
            ? "-bottom-2 -right-2"
            : "-top-2 -right-2"
        }`}
      >
        <GlossyHeartSticker
          size="w-6 h-6 sm:w-7 sm:h-7"
          className={stickerPosition === "bottom-right" ? "rotate-12" : "-rotate-12"}
        />
      </div>
      {flowerCorner && (
        <div
          className={`absolute z-35 pointer-events-none ${
            flowerCorner === "bottom-right"
              ? "-bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-12 sm:w-16"
              : "-bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-12 sm:w-16"
          }`}
        >
          <PolaroidFlowerSprig className="w-full h-auto drop-shadow-sm" />
        </div>
      )}
    </figure>
  );
}

function JohnyGoldenCollarTag({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute left-[48%] top-[57%] -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none select-none transition-transform hover:scale-110 ${className}`}
      style={{ filter: "drop-shadow(0 2px 4px rgba(74, 18, 31, 0.45))" }}
      aria-label="Golden name tag engraved with Johny"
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
          <JohnyGoldenCollarTag className="!top-[64%] !left-[49%]" />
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
      <JohnyGoldenCollarTag />
    </div>
  );
}

function HeroCornerHeartsAndFairyLights({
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
      } z-25 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 140"
        className={`w-36 sm:w-44 md:w-52 lg:w-60 h-auto ${
          isLeft ? "" : "-scale-x-100"
        }`}
        style={{ filter: "drop-shadow(0 2px 8px rgba(74, 18, 31, 0.15))" }}
      >
        <defs>
          <radialGradient id={`fairyGlow_${corner}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF9D2" stopOpacity="1" />
            <stop offset="40%" stopColor="#FFD269" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFAEC9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Draped golden ribbon/garland curve */}
        <path
          d="M 0 10 Q 50 15, 95 38 T 170 55"
          fill="none"
          stroke="#E5B247"
          strokeWidth="1.6"
          strokeDasharray="4 2"
          opacity="0.8"
        />

        {/* Warm Fairy Light Bulbs along the garland */}
        {[
          { cx: 30, cy: 13 },
          { cx: 70, cy: 24 },
          { cx: 115, cy: 45 },
          { cx: 155, cy: 53 },
        ].map((bulb, i) => (
          <g key={i}>
            <circle cx={bulb.cx} cy={bulb.cy} r="10" fill={`url(#fairyGlow_${corner})`} opacity="0.8" className="animate-pulse" />
            <circle cx={bulb.cx} cy={bulb.cy} r="3" fill="#FFFBE6" stroke="#D4AF37" strokeWidth="0.8" />
          </g>
        ))}

        {/* Hanging Golden String 1 with Glowing Ruby Heart */}
        <line x1="45" y1="18" x2="45" y2="55" stroke="#E5B247" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
        <g transform="translate(45, 60) scale(0.75)" style={{ filter: "drop-shadow(0 0 6px rgba(196, 56, 85, 0.6))" }}>
          <path d="M 0 0 C -12 -12, -24 0, 0 20 C 24 0, 12 -12, 0 0 Z" fill="#C43855" />
        </g>

        {/* Hanging Golden String 2 with Glowing Soft Pink Heart */}
        <line x1="90" y1="35" x2="90" y2="80" stroke="#E5B247" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
        <g transform="translate(90, 85) scale(0.9)" style={{ filter: "drop-shadow(0 0 8px rgba(255, 174, 201, 0.7))" }}>
          <path d="M 0 0 C -12 -12, -24 0, 0 20 C 24 0, 12 -12, 0 0 Z" fill="#FFAEC9" />
          <path d="M -2 4 C -6 -2, -10 2, -2 10" stroke="#FFF" strokeWidth="0.8" fill="none" opacity="0.7" />
        </g>

        {/* Hanging Golden String 3 with Miniature Gold Star */}
        <line x1="135" y1="50" x2="135" y2="72" stroke="#E5B247" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
        <text x="135" y="82" textAnchor="middle" fill="#D4AF37" fontSize="12" fontWeight="bold">✦</text>

        {/* Miniature Blush Flowers Cluster at Origin */}
        <g transform="translate(18, 14)">
          <circle cx="0" cy="0" r="4.5" fill="#FFAEC9" />
          <circle cx="-5" cy="-2" r="3.2" fill="#FFC1D3" />
          <circle cx="5" cy="-2" r="3.2" fill="#FFC1D3" />
          <circle cx="-3" cy="5" r="3.2" fill="#FFC1D3" />
          <circle cx="3" cy="5" r="3.2" fill="#FFC1D3" />
          <circle cx="0" cy="0" r="1.8" fill="#FFE082" />
        </g>

        {/* Dainty Satin Bow at Corner Origin */}
        <g transform="translate(25, 12) scale(0.55)">
          <path d="M 0 0 C -18 -18, -32 -8, -25 10 C -18 24, 0 4, 0 0 Z" fill="#E67590" stroke="#C44362" strokeWidth="1" />
          <path d="M 0 0 C 18 -18, 32 -8, 25 10 C 18 24, 0 4, 0 0 Z" fill="#E67590" stroke="#C44362" strokeWidth="1" />
          <circle cx="0" cy="0" r="4.5" fill="#B83253" stroke="#FFF" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   1. HERO / LANDING SECTION (Polished Romantic Scrapbook)
   - Centered burgundy serif heading framed by warm glowing heart ribbon
   - Tilted Polaroid frames upper-left & upper-right
   - German Shepherd on soft pink knitted blanket with crown & heart cushion (bottom-left)
   - Pink wrapped gift box with paw-print tag (bottom-right)
   - Warm ~50% reduced glow on fairy lights, heart outlines, sparkles & CTA
   - Responsive across desktop, laptop, tablet and mobile
   - Centralized editable content via src/data/birthdayContent.ts
───────────────────────────────────────────────────────────── */
export function Welcome({ onOpen }: { onOpen: () => void }) {
  const {
    recipientName,
    heading,
    introMessage,
    birthdayDescription,
    buttonText,
    footerMessage,
    stamp,
    giftBox,
    friendshipPhotos,
  } = birthdayContent;

  return (
    <section
      id="welcome"
      className="bg-dreamy-reference relative w-full h-[calc(100vh-48px)] min-h-[580px] max-h-[920px] lg:h-[calc(100dvh-48px)] overflow-hidden flex items-center justify-center select-none"
    >
      {/* 0. Outer Stitched Scrapbook Border in Dusty Rose */}
      <div className="absolute inset-2 sm:inset-3 lg:inset-4 rounded-2xl sm:rounded-3xl border-2 border-dashed border-[#E9A7B8]/45 pointer-events-none z-10" />

      {/* Warm Ambient Rosy Blushes */}
      <div className="pointer-events-none absolute inset-0 z-5 overflow-hidden select-none">
        {/* Center Heart Blush Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(255,182,193,0.36)_0%,rgba(244,197,208,0.20)_45%,transparent_75%)] blur-2xl" />
        {/* Bottom-Left Dog Warm Blush */}
        <div className="absolute bottom-0 left-0 w-[450px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,192,203,0.30)_0%,transparent_70%)] blur-2xl" />
        {/* Bottom-Right Gift Box Warm Blush */}
        <div className="absolute bottom-0 right-0 w-[420px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,182,193,0.30)_0%,transparent_70%)] blur-2xl" />
        {/* Top Garlands Rosy Shimmer */}
        <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-[#FFAEC9]/20 via-[#FFD0DD]/12 to-transparent" />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BEAUTIFUL BIRTHDAY-THEMED BACKGROUND DECORATIONS
          - Clearly visible small & medium-sized blush-pink hearts
          - Delicate outlined hearts & tiny floating edge hearts
          - Cute German Shepherd paw prints
          - Subtle sparkling stars & glitter particles
          - Delicate butterflies & small cherry blossoms
          - Naturally distributed with gentle floating & subtle soft glow
         ───────────────────────────────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 z-15 overflow-hidden select-none">
        {/* Outlined blush-rose hearts */}
        <div className="absolute left-[3%] top-[44%] text-[#D95B78] font-hand text-2xl sm:text-3xl rotate-[-12deg] animate-float drop-shadow-xs">♡</div>
        <div className="absolute left-[18%] top-[12%] text-[#D95B78] font-hand text-3xl sm:text-4xl rotate-[10deg] animate-float drop-shadow-xs" style={{ animationDelay: '1.2s' }}>♡</div>
        <div className="absolute left-[17%] top-[66%] text-[#D95B78] font-hand text-2xl sm:text-3xl rotate-[-8deg] animate-float drop-shadow-xs" style={{ animationDelay: '2.4s' }}>♡</div>
        <div className="absolute right-[18%] top-[12%] text-[#D95B78] font-hand text-3xl sm:text-4xl rotate-[-10deg] animate-float drop-shadow-xs" style={{ animationDelay: '0.8s' }}>♡</div>
        <div className="absolute right-[3%] top-[40%] text-[#D95B78] font-hand text-2xl sm:text-3xl rotate-[12deg] animate-float drop-shadow-xs" style={{ animationDelay: '1.8s' }}>♡</div>
        <div className="absolute right-[17%] top-[68%] text-[#D95B78] font-hand text-2xl sm:text-3xl rotate-[8deg] animate-float drop-shadow-xs" style={{ animationDelay: '2.8s' }}>♡</div>

        {/* Medium-sized filled blush-pink hearts with soft subtle glow */}
        <div className="absolute left-[5%] top-[22%] animate-float" style={{ animationDelay: '0.5s' }}>
          <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 fill-[#E87A90] drop-shadow-[0_2px_6px_rgba(200,60,90,0.35)]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <div className="absolute right-[5%] top-[24%] animate-float" style={{ animationDelay: '1.7s' }}>
          <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 fill-[#E87A90] drop-shadow-[0_2px_6px_rgba(200,60,90,0.35)]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* Small filled blush-pink hearts */}
        <div className="absolute left-[7%] top-[56%] animate-float" style={{ animationDelay: '2.1s' }}>
          <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-[#F08097] drop-shadow-[0_1.5px_4px_rgba(200,60,90,0.3)]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <div className="absolute right-[7%] top-[54%] animate-float" style={{ animationDelay: '1.1s' }}>
          <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-[#F08097] drop-shadow-[0_1.5px_4px_rgba(200,60,90,0.3)]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* Tiny floating hearts near page edges */}
        <div className="absolute left-[2%] bottom-[16%] text-[#E5738F] font-hand text-lg animate-float" style={{ animationDelay: '2.6s' }}>♡</div>
        <div className="absolute right-[2%] bottom-[16%] text-[#E5738F] font-hand text-lg animate-float" style={{ animationDelay: '0.9s' }}>♡</div>
        <div className="absolute left-[24%] bottom-[18%] text-[#E5738F] font-hand text-xl animate-float" style={{ animationDelay: '1.4s' }}>♡</div>
        <div className="absolute right-[24%] bottom-[19%] text-[#E5738F] font-hand text-xl animate-float" style={{ animationDelay: '2.2s' }}>♡</div>

        {/* Delicate Butterflies near sides */}
        <div className="hidden sm:block absolute left-[11%] top-[32%] animate-float pointer-events-none select-none" style={{ animationDelay: '1.1s' }}>
          <FlyingButterflyAccent direction="right" className="w-6 sm:w-7 h-auto opacity-80 drop-shadow-xs" />
        </div>
        <div className="hidden sm:block absolute right-[11%] top-[34%] animate-float pointer-events-none select-none" style={{ animationDelay: '2.5s' }}>
          <FlyingButterflyAccent direction="left" className="w-6 sm:w-7 h-auto opacity-80 drop-shadow-xs" />
        </div>

        {/* Small Decorative 5-Petal Cherry Blossom Flowers */}
        <div className="absolute left-[31%] top-[15%] animate-float pointer-events-none select-none" style={{ animationDelay: '0.4s' }}>
          <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-xs" fill="none">
            <circle cx="12" cy="7" r="3" fill="#F4A8B8" opacity="0.9" />
            <circle cx="16" cy="10" r="3" fill="#F8BBD0" opacity="0.9" />
            <circle cx="15" cy="15.5" r="3" fill="#F4A8B8" opacity="0.9" />
            <circle cx="9" cy="15.5" r="3" fill="#F8BBD0" opacity="0.9" />
            <circle cx="8" cy="10" r="3" fill="#F4A8B8" opacity="0.9" />
            <circle cx="12" cy="11.5" r="2.2" fill="#F59E0B" />
          </svg>
        </div>
        <div className="absolute right-[31%] top-[35%] animate-float pointer-events-none select-none" style={{ animationDelay: '1.7s' }}>
          <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-xs" fill="none">
            <circle cx="12" cy="7" r="3" fill="#F4A8B8" opacity="0.9" />
            <circle cx="16" cy="10" r="3" fill="#F8BBD0" opacity="0.9" />
            <circle cx="15" cy="15.5" r="3" fill="#F4A8B8" opacity="0.9" />
            <circle cx="9" cy="15.5" r="3" fill="#F8BBD0" opacity="0.9" />
            <circle cx="8" cy="10" r="3" fill="#F4A8B8" opacity="0.9" />
            <circle cx="12" cy="11.5" r="2.2" fill="#F59E0B" />
          </svg>
        </div>

        {/* Cute German Shepherd Paw prints near Johny */}
        <div className="hidden md:flex flex-col gap-2.5 absolute left-[18%] bottom-[12%] z-15 pointer-events-none select-none opacity-60 rotate-[22deg]">
          <PawPrint className="w-3.5 h-3.5 text-[#6A1B29]" />
          <PawPrint className="w-4 h-4 text-[#6A1B29]" />
          <PawPrint className="w-3.5 h-3.5 text-[#6A1B29]" />
        </div>
        <div className="hidden lg:flex items-center gap-2 absolute left-[23%] bottom-[6%] z-15 pointer-events-none select-none opacity-55 rotate-[10deg]">
          <PawPrint className="w-3.5 h-3.5 text-[#6A1B29]" />
          <PawPrint className="w-3 h-3 text-[#6A1B29]" />
        </div>
        <div className="hidden xl:flex items-center gap-2 absolute left-[12%] bottom-[4%] z-15 pointer-events-none select-none opacity-50 rotate-[-12deg]">
          <PawPrint className="w-3.5 h-3.5 text-[#6A1B29]" />
          <PawPrint className="w-3.5 h-3.5 text-[#6A1B29]" />
        </div>

        {/* Subtle sparkling stars & golden twinkle */}
        <span className="absolute left-[14%] top-[18%] text-[#C59B27] text-xs animate-twinkle">✦</span>
        <span className="absolute right-[14%] top-[18%] text-[#C59B27] text-xs animate-twinkle" style={{ animationDelay: '1.5s' }}>✦</span>
        <span className="absolute left-[6%] top-[34%] text-[#C59B27] text-xs animate-twinkle" style={{ animationDelay: '0.7s' }}>✦</span>
        <span className="absolute right-[6%] top-[34%] text-[#C59B27] text-xs animate-twinkle" style={{ animationDelay: '2.1s' }}>✦</span>
        <span className="absolute left-[27%] top-[28%] text-[#C59B27] text-[10px] animate-twinkle" style={{ animationDelay: '1.9s' }}>✦</span>
        <span className="absolute right-[27%] top-[38%] text-[#C59B27] text-[10px] animate-twinkle" style={{ animationDelay: '0.5s' }}>✦</span>
        <span className="absolute left-[21%] top-[22%] text-[#D4AF37] text-sm animate-twinkle pointer-events-none select-none">✨</span>
        <span className="absolute right-[21%] top-[24%] text-[#D4AF37] text-sm animate-twinkle pointer-events-none select-none" style={{ animationDelay: '1.4s' }}>✨</span>
        <span className="absolute left-[24%] bottom-[15%] text-[#D4AF37] text-sm animate-twinkle pointer-events-none select-none" style={{ animationDelay: '0.8s' }}>✨</span>
        <span className="absolute right-[24%] bottom-[16%] text-[#D4AF37] text-sm animate-twinkle pointer-events-none select-none" style={{ animationDelay: '2.2s' }}>✨</span>
      </div>

      {/* Full-Width Composition Canvas (No narrow containers, utilizes 100% of browser width on 1600px desktop) */}
      <div className="relative w-full h-full flex flex-col justify-between items-center py-1 sm:py-2 px-3 sm:px-6 lg:px-10 xl:px-14">
        
        {/* 1. TOP GARLAND (Fairy Lights + Center Blossoms Bow + Delicate Corner Sprigs + Stamp) */}
        <div className="absolute inset-x-0 top-0 pointer-events-none select-none z-25">
          {/* Hanging Golden Fairy Lights across full width */}
          <FairyLights className="top-0 z-20 opacity-90" />

          {/* Top-Center Ribbon Bow draped on garland with cherry blossoms */}
          <div className="absolute top-0.5 left-1/2 -translate-x-1/2 z-25 flex items-center justify-center">
            <div className="absolute -top-1 w-24 sm:w-32 h-auto opacity-85">
              <PolaroidFlowerSprig className="w-full h-auto" />
            </div>
            <SatinRibbonBowWithJewel className="relative z-10 w-20 sm:w-26 md:w-30 h-auto drop-shadow-xs" />
          </div>

          {/* Top-Left Delicate Corner Hearts & Fairy Lights (Replaced previous corner decoration) */}
          <HeroCornerHeartsAndFairyLights
            corner="top-left"
            className="absolute top-0 left-0 drop-shadow-xs"
          />

          {/* Top-Right Delicate Corner Hearts & Fairy Lights (Replaced previous corner decoration) */}
          <HeroCornerHeartsAndFairyLights
            corner="top-right"
            className="absolute top-0 right-0 drop-shadow-xs"
          />

          {/* Special Edition Postage Stamp (Top Right) with Ribbon Bow */}
          <div className="absolute top-2 right-3 sm:top-3 sm:right-6 md:top-4 md:right-10 lg:right-14 z-30 animate-rise origin-top-right">
            <div className="relative">
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-40">
                <SatinRibbonBowWithJewel className="w-8 sm:w-10 h-auto drop-shadow-xs" />
              </div>
              <SpecialEditionStamp title={stamp.title} subtitle={stamp.subtitle} />
            </div>
          </div>
        </div>

        {/* 2. UPPER-CENTER WHISPER MESSAGE (Slightly lower & plenty of breathing room) */}
        <div className="relative z-30 text-center mt-7 sm:mt-8 md:mt-10">
          <div className="animate-rise inline-flex items-center gap-2">
            <span className="font-hand text-[#642536] text-lg opacity-70">~</span>
            <p className="font-display italic text-xs sm:text-sm md:text-base lg:text-[17px] text-[#642536] tracking-wide leading-snug">
              {introMessage}
            </p>
            <span className="text-[#E9A7B8] text-base font-hand">♡</span>
            <span className="font-hand text-[#642536] text-lg opacity-70">~</span>
          </div>
        </div>

        {/* 3. TILTED LEFT POLAROID (Moderate scale: 260-285px, zero overlap with center heart) */}
        <div className="hidden md:block absolute left-[2%] lg:left-[3%] xl:left-[4%] top-[14%] lg:top-[16%] xl:top-[17%] w-[175px] sm:w-[200px] md:w-[230px] lg:w-[260px] xl:w-[285px] -rotate-[5deg] z-25 transition-transform hover:-rotate-[2deg] duration-300">
          <HeroPolaroid
            photo={friendshipPhotos.left}
            stickerPosition="bottom-right"
            flowerCorner="bottom-right"
            fallbackLabel="Left Polaroid"
          />
        </div>

        {/* Butterfly fluttering between left polaroid and heart */}
        <div className="hidden md:block absolute left-[22%] lg:left-[23%] xl:left-[24%] top-[27%] lg:top-[29%] xl:top-[30%] z-25 pointer-events-none select-none">
          <FlyingButterflyAccent direction="right" className="w-8 sm:w-10 lg:w-12 h-auto drop-shadow-xs" />
        </div>

        {/* 4. TILTED RIGHT POLAROID (Moderate scale: 260-285px, zero overlap with center heart) */}
        <div className="hidden md:block absolute right-[2%] lg:right-[3%] xl:right-[4%] top-[16%] lg:top-[18%] xl:top-[19%] w-[175px] sm:w-[200px] md:w-[230px] lg:w-[260px] xl:w-[285px] rotate-[5deg] z-25 transition-transform hover:rotate-[2deg] duration-300">
          <HeroPolaroid
            photo={friendshipPhotos.right}
            stickerPosition="bottom-right"
            flowerCorner="bottom-left"
            fallbackLabel="Right Polaroid"
          />
        </div>

        {/* Butterfly fluttering near right polaroid */}
        <div className="hidden md:block absolute right-[22%] lg:right-[23%] xl:right-[24%] top-[45%] lg:top-[47%] xl:top-[48%] z-25 pointer-events-none select-none">
          <FlyingButterflyAccent direction="left" className="w-8 sm:w-10 lg:w-12 h-auto drop-shadow-xs" />
        </div>

        {/* 5. CENTRAL HEART WIRE & CONTENT (Grand visual centerpiece, perfectly proportioned) */}
        <div className="relative z-30 mx-auto my-auto w-full max-w-[310px] sm:max-w-[350px] md:max-w-[400px] lg:max-w-[440px] xl:max-w-[480px] text-center flex flex-col items-center">
          {/* Main Birthday Heading inside Clean Rose-Pink Double Heart Frame */}
          <div className="relative mx-auto w-full aspect-[640/530] flex flex-col items-center justify-center">
            {/* Elegant Double-Line Heart Frame in Soft Rose-Pink with Satin Ribbon Bow */}
            <CentralDoubleHeartFrame className="absolute inset-0 w-full h-full pointer-events-none" />

            {/* Subtle Sparkling Stars directly along the inner heart area */}
            <Sparkle className="absolute left-[16%] top-[22%] h-3 w-3 text-[#D4AF37] animate-twinkle pointer-events-none" />
            <Sparkle className="absolute right-[16%] top-[22%] h-3 w-3 text-[#D4AF37] animate-twinkle pointer-events-none" style={{ animationDelay: '1s' }} />
            <Sparkle className="absolute left-[10%] top-[45%] h-2.5 w-2.5 text-[#E88298] animate-twinkle pointer-events-none" style={{ animationDelay: '0.5s' }} />
            <Sparkle className="absolute right-[10%] top-[45%] h-2.5 w-2.5 text-[#E88298] animate-twinkle pointer-events-none" style={{ animationDelay: '1.5s' }} />
            <Sparkle className="absolute left-[22%] bottom-[22%] h-3 w-3 text-[#D4AF37] animate-twinkle pointer-events-none" style={{ animationDelay: '1.8s' }} />
            <Sparkle className="absolute right-[22%] bottom-[22%] h-3 w-3 text-[#D4AF37] animate-twinkle pointer-events-none" style={{ animationDelay: '0.6s' }} />

            {/* Centered Heading per exact specification:
                Line 1: Happiest Birthday,
                Line 2: Kaavanya! 🌍 ♾️ (on the SAME line, no pink heart emoji, comfortable sizing) */}
            <h1 className="relative z-10 flex flex-col items-center justify-center text-center select-none pt-1 sm:pt-2 pb-6 sm:pb-8 md:pb-10 px-6 sm:px-10 max-w-[85%] leading-none">
              <span className="block font-display italic font-semibold text-sm sm:text-base md:text-lg lg:text-xl xl:text-[22px] text-[#4A121F] leading-tight drop-shadow-xs">
                {birthdayContent.home.headingLine1}
              </span>
              <span className="inline-flex items-center justify-center gap-1.5 sm:gap-2 font-display italic font-bold text-lg sm:text-xl md:text-2xl lg:text-[28px] xl:text-[32px] text-[#4A121F] leading-tight tracking-normal drop-shadow-xs mt-1 sm:mt-1.5">
                <span>{birthdayContent.home.headingRecipient}</span>
                <span className="inline-flex items-center gap-0.5 sm:gap-1 text-base sm:text-lg md:text-xl lg:text-2xl not-italic select-none align-middle" aria-label="world and infinity">
                  <span>{birthdayContent.home.headingEmojis}</span>
                </span>
              </span>
            </h1>
          </div>

          {/* Subtitle placed cleanly below the heart bow */}
          <p className="mx-auto mt-1 sm:mt-1.5 max-w-[320px] sm:max-w-sm md:max-w-md font-display text-xs sm:text-[13px] md:text-sm text-[#4A121F]/90 leading-snug font-normal">
            {birthdayDescription}
          </p>

          {/* Dedicated Sweet Birthday Message Line */}
          <p className="font-hand text-sm sm:text-base text-[#8A2B43] font-medium mt-1.5 mb-1">
            {birthdayContent.home.dedicatedMessage}
          </p>

          {/* Main Action Button */}
          <div className="mt-1.5 sm:mt-2">
            <button
              onClick={onOpen}
              className="group relative px-8 sm:px-10 md:px-12 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#4A121F] via-[#642536] to-[#4A121F] border border-[#D6B16D] shadow-[0_4px_18px_rgba(74,18,31,0.35)] hover:shadow-[0_6px_24px_rgba(74,18,31,0.5)] hover:border-[#F4C5D0] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Open your birthday surprise"
            >
              <span className="font-display italic font-semibold tracking-wide text-xs sm:text-sm md:text-base lg:text-lg text-white flex items-center gap-2">
                <span>{buttonText}</span>
              </span>
            </button>
          </div>

          {/* Footer Text with delicate dashes */}
          <div className="mt-1 sm:mt-1.5 flex items-center justify-center gap-2">
            <span className="w-6 sm:w-8 h-[1px] bg-[#E9A7B8]/50" />
            <span className="font-hand text-xs sm:text-sm md:text-base text-[#4A121F]/90 tracking-wide">
              {footerMessage}
            </span>
            <span className="w-6 sm:w-8 h-[1px] bg-[#E9A7B8]/50" />
          </div>
        </div>

        {/* 6. BOTTOM-LEFT GERMAN SHEPHERD (Positioned close to bottom-left corner with small safety margin) */}
        <div className="hidden md:block absolute bottom-1 sm:bottom-1.5 md:bottom-2 left-1 sm:left-1.5 md:left-2 lg:left-3 z-20 select-none pointer-events-none">
          <div className="relative w-[250px] sm:w-[290px] md:w-[330px] lg:w-[370px] xl:w-[410px]">
            <GermanShepherdShowcase />
          </div>
        </div>

        {/* Paw prints near dog */}
        <div className="hidden md:block absolute left-[26%] bottom-[6%] z-15 pointer-events-none select-none opacity-45">
          <div className="flex gap-2 -rotate-12">
            <PawPrint className="w-4 h-4 text-[#4A121F]" />
            <PawPrint className="w-3.5 h-3.5 text-[#4A121F] translate-y-1" />
          </div>
        </div>

        {/* 7. BOTTOM-RIGHT GIFT BOX (Positioned close to bottom-right corner, visually balanced with German Shepherd) */}
        <div className="hidden md:block absolute bottom-1 sm:bottom-1.5 md:bottom-2 right-1 sm:right-1.5 md:right-2 lg:right-3 z-20 select-none pointer-events-none">
          <div className="relative w-[210px] sm:w-[240px] md:w-[275px] lg:w-[310px] xl:w-[340px]">
            {/* Blooming floral sprig cluster nestled at base of gift box */}
            <div className="absolute -bottom-2 -left-6 z-10 pointer-events-none w-26 sm:w-34 opacity-85">
              <PolaroidFlowerSprig className="w-full h-auto rotate-45" />
            </div>
            <img
              src={giftBox.image}
              alt={giftBox.alt}
              width={284}
              height={191}
              className="relative z-20 w-full h-auto object-contain drop-shadow-[0_6px_16px_rgba(74,18,31,0.16)]"
            />
          </div>
        </div>

        {/* Paw prints near gift box */}
        <div className="hidden md:block absolute right-[25%] bottom-[6%] z-15 pointer-events-none select-none opacity-45">
          <div className="flex gap-2 rotate-12">
            <PawPrint className="w-3.5 h-3.5 text-[#4A121F]" />
            <PawPrint className="w-4 h-4 text-[#4A121F] -translate-y-1" />
          </div>
        </div>

        {/* 8. TABLET & MOBILE SCRAPBOOK COLLAGE (< 768px) */}
        <div className="md:hidden relative z-20 mt-2 w-full max-w-md pb-2">
          {/* Tilted Polaroids Row */}
          <div className="mx-auto grid grid-cols-2 items-start gap-3 px-2">
            <HeroPolaroid
              photo={friendshipPhotos.left}
              stickerPosition="bottom-right"
              flowerCorner="bottom-right"
              fallbackLabel="Left Polaroid"
              className="-rotate-3"
            />
            <HeroPolaroid
              photo={friendshipPhotos.right}
              stickerPosition="bottom-right"
              flowerCorner="bottom-left"
              fallbackLabel="Right Polaroid"
              className="rotate-3 mt-1"
            />
          </div>

          {/* Bottom Anchors: German Shepherd + Paw Prints + Gift Box */}
          <div className="relative mt-2 flex items-end justify-between gap-2 px-2">
            <div className="w-[50%] max-w-[200px] select-none pointer-events-none">
              <GermanShepherdShowcase />
            </div>

            <div className="w-[45%] max-w-[180px] select-none pointer-events-none">
              <img
                src={giftBox.image}
                alt={giftBox.alt}
                width={284}
                height={191}
                className="w-full h-auto object-contain drop-shadow-[0_4px_12px_rgba(100,37,54,0.12)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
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
    <section id="world" className="scroll-mt-16 bg-gradient-to-b from-[#FFF5F8] via-[#FCEAEF] to-[#FFF0F4] relative px-4 sm:px-8 py-16 sm:py-24 overflow-hidden select-none">
      {/* 0. Stitched Border & Ambient Warm Rosy Blushes */}
      <div className="absolute inset-2 sm:inset-4 rounded-3xl border-2 border-dashed border-[#E9A7B8]/45 pointer-events-none z-10" />
      <div className="absolute top-1/4 left-1/4 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,182,193,0.30)_0%,transparent_70%)] blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,200,210,0.30)_0%,transparent_70%)] blur-2xl pointer-events-none" />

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
              <div className="mt-6 rounded-2xl border-2 border-dashed border-[#F4A8B8] bg-gradient-to-br from-[#FFF5F8]/95 to-[#FFF0F4]/95 p-4 sm:p-5 shadow-xs">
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
              className="relative inline-flex items-center gap-1.5 px-5 py-2 -rotate-2 select-none shadow-xs border border-[#F4A8B8]/50 bg-gradient-to-r from-[#FFFDF9] to-[#FFF5F8] rounded-xs"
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
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const close = () => setActivePhoto(null);
  const step = useCallback(
    (dir: number) =>
      setActivePhoto((prev) =>
        prev === null ? null : (prev + dir + gallery.length) % gallery.length,
      ),
    [],
  );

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
    <section id="scrapbook" className="relative scroll-mt-16 overflow-x-clip bg-[#FDF0F4] px-4 pt-8 pb-14 sm:pt-10 sm:pb-18">
      <SectionTitle
        eyebrow="pinned with love"
        title="Our Scrapbook of Memories"
        subtitle="Polaroids, candid moments, and little snapshots frozen in time. Click any photo to view up close."
      />

      {/* Balanced Two-Page Scrapbook Album Frame */}
      <div className="relative mx-auto max-w-4xl xl:max-w-5xl rounded-3xl bg-[#FFFDFB] border border-[#F4DCE3] shadow-[0_10px_35px_rgba(74,18,31,0.07)] p-5 sm:p-8 md:p-10">
        {/* Scrapbook Album Spine/Crease Accent */}
        <div className="hidden md:block absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#EAD0D8] to-transparent pointer-events-none" />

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
          {gallery.map((item, index) => {
            const tiltClass = SPAN_CLASSES[index % SPAN_CLASSES.length];
            return (
              <Reveal
                key={item.id}
                delay={(index % 3) * 100}
                className={`flex justify-center ${tiltClass} transition-transform duration-300`}
              >
                <button
                  onClick={() => setActivePhoto(index)}
                  className="polaroid group relative block w-full max-w-[270px] text-left hover:-translate-y-1.5 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-rose transition-all cursor-pointer p-3 bg-white rounded-sm shadow-[0_4px_16px_rgba(74,18,31,0.08)]"
                  aria-label={`Open memory: ${item.caption}`}
                >
                  <WashiTape
                    variant={item.washiTape as any}
                    className="-top-2.5 left-1/2 -translate-x-1/2 scale-90"
                  />

                  {item.isDog && (
                    <div className="absolute top-2 right-2 z-20 flex items-center gap-1 rounded-full bg-peach/90 px-2 py-0.5 text-sepia text-[11px] font-hand">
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
                      aspect={
                        item.orientation === "portrait"
                          ? "aspect-[4/5]"
                          : "aspect-[5/4]"
                      }
                      label="[ ADD PHOTO HERE ]"
                      hint="Placeholder ready"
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
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto !== null && gallery[activePhoto] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Scrapbook photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-sepia/85 p-4 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={close}
        >
          <div
            className="polaroid relative max-h-[92vh] max-w-3xl w-full p-4 sm:p-6 animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="font-hand text-lg text-sepia-muted">
                Memory {activePhoto + 1} of {gallery.length}
              </span>
              <button
                onClick={close}
                autoFocus
                className="btn-secondary !text-sm !py-1 !px-3"
                aria-label="Close photo"
              >
                ✕ Close
              </button>
            </div>

            <div className="flex justify-center items-center overflow-hidden rounded-xs bg-cream/30">
              {gallery[activePhoto]!.src ? (
                <img
                  src={gallery[activePhoto]!.src!}
                  alt={gallery[activePhoto]!.alt}
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded-xs"
                />
              ) : (
                <div className="py-20 px-8 text-center">
                  <PhotoPlaceholder label="[ ADD PHOTO HERE ]" hint="Memory slot reserved" />
                </div>
              )}
            </div>

            <p className="mt-4 text-center font-hand text-2xl sm:text-3xl text-sepia">
              {gallery[activePhoto]!.caption}
            </p>
            {gallery[activePhoto]!.note && (
              <p className="text-center font-hand text-base text-rose">
                {gallery[activePhoto]!.note}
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
        className="relative scroll-mt-16 w-full px-4 sm:px-8 py-16 sm:py-24 bg-gradient-to-b from-[#FFF8FA] via-[#F8EBF0] to-[#F5E2E8] text-center select-none overflow-hidden"
      >
        {/* Outer Stitched Border & Ambient Glow */}
        <div className="absolute inset-2 sm:inset-4 rounded-3xl border-2 border-dashed border-[#DEABB7]/50 pointer-events-none z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-[radial-gradient(circle,rgba(248,187,208,0.28)_0%,transparent_70%)] blur-2xl pointer-events-none" />

        <Reveal className="relative z-20 mx-auto max-w-4xl text-center">
          {/* Vintage Open Storybook Icon */}
          <OpenBookIcon className="mx-auto w-14 sm:w-18 h-auto mb-3" />

          {/* Heading */}
          <h2 className="font-display italic font-bold text-3xl sm:text-5xl lg:text-[58px] text-[#4A0E17] tracking-tight drop-shadow-xs">
            {birthdayContent.timeline.title}
          </h2>

          {/* Subtitle Pill Banner */}
          <div className="mt-4 inline-block bg-[#FFFDF9] border border-[#DEB9C0] px-6 sm:px-10 py-2 rounded-full shadow-xs">
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#7B1832] font-medium tracking-wide">
              {birthdayContent.timeline.subtitle}
            </p>
          </div>

          {/* Top Anchor: Large Satin Ribbon Bow with Heart Jewel */}
          <div className="mt-8 flex justify-center">
            <SatinRibbonBowWithJewel className="w-24 sm:w-28 h-auto" />
          </div>

          {/* Scroll Down Indicator */}
          <button
            onClick={() => scrollTo("chapter-1")}
            className="mt-6 inline-flex items-center gap-2 bg-[#F7E1E8] hover:bg-[#F2D0DC] text-[#7B1832] font-sans text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full border border-[#DEABB7] shadow-xs cursor-pointer transition-all hover:scale-105"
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
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-16 sm:py-24 bg-gradient-to-br from-[#FFF8FA] via-[#F8EBF0] to-[#F5E4EC] overflow-hidden select-none flex items-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1380px] 2xl:max-w-[1520px]">
          <Reveal>
            <div className="torn-notebook relative bg-[#FFFDFB] shadow-[0_12px_36px_rgba(74,21,33,0.08)] border border-[#E8B8C2] px-6 sm:px-12 md:px-16 py-10 sm:py-14 rounded-xs">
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
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-16 sm:py-24 bg-gradient-to-br from-[#FFFBF7] via-[#F8EDE6] to-[#F5E6DF] overflow-hidden select-none flex items-center"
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
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-16 sm:py-24 bg-gradient-to-br from-[#FAF2F6] via-[#F4E6EE] to-[#EFE0EA] overflow-hidden select-none flex items-center"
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
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-16 sm:py-24 bg-gradient-to-br from-[#FAF1ED] via-[#F6E7E0] to-[#F1DED6] overflow-hidden select-none flex items-center"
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
        className="relative scroll-mt-16 w-full min-h-[580px] px-4 sm:px-8 md:px-14 py-16 sm:py-24 bg-gradient-to-br from-[#FCF4F7] via-[#F6E7EE] to-[#F0DBE5] overflow-hidden select-none flex items-center"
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
        className="relative scroll-mt-16 w-full px-4 sm:px-8 md:px-14 py-20 sm:py-28 bg-gradient-to-b from-[#FFF8FA] via-[#F8EBF0] to-[#F5E2EC] overflow-hidden select-none"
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
