import React, { useCallback, useEffect, useState } from "react";
import { Gift } from "lucide-react";

export interface HeroPolaroidItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface HeroShowcaseProps {
  onOpen: () => void;
  recipientName?: string;
  leftPhoto?: string;
  rightPhoto?: string;
  thirdPhoto?: string;
  showMasthead?: boolean;
}

function HeroPhotoLightbox({
  items,
  activeIndex,
  onClose,
  onStep,
}: {
  items: HeroPolaroidItem[];
  activeIndex: number;
  onClose: () => void;
  onStep: (dir: number) => void;
}) {
  const item = items[activeIndex];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onStep]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Memory photo: ${item.caption}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#642D3D]/65 p-4 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-sm bg-[#FFF8F1] p-4 sm:p-6 shadow-[0_32px_72px_rgba(100,45,61,0.32)] border border-[#E8C4C5] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#80645D]">
            Memory {activeIndex + 1} of {items.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close photo viewer"
            className="rounded-full border border-[#E8C4C5] bg-white hover:bg-[#E8C4C5]/45 px-3.5 py-1 text-xs font-sans font-medium text-[#642D3D] transition cursor-pointer"
          >
            Close
          </button>
        </div>
        <div className="flex justify-center overflow-hidden rounded-[2px]">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[65vh] w-auto max-w-full rounded-[2px] object-contain"
          />
        </div>
        <p className="mt-4 text-center font-hand text-2xl sm:text-3xl text-[#642D3D]">
          {item.caption}
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-[#E8C4C5]/60 pt-3">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous hero photo"
            className="rounded-full border border-[#E8C4C5] bg-white hover:bg-[#E8C4C5]/45 px-4 py-1.5 text-xs font-sans font-medium text-[#642D3D] transition cursor-pointer"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next hero photo"
            className="rounded-full border border-[#E8C4C5] bg-white hover:bg-[#E8C4C5]/45 px-4 py-1.5 text-xs font-sans font-medium text-[#642D3D] transition cursor-pointer"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   LANDING HERO WITH SEPARATE DECORATIVE SCRAPBOOK BACKGROUND
   - Layer 1: Uploaded scrapbook background image (/assets/hero-scrapbook-bg.jpg)
   - Layer 2: Real HTML/CSS heading ("Happiest Birthday, Maya!"), subtitle, CTA buttons
   - Layer 3: Replaceable clickable friendship Polaroid overlays matching existing photos
   - Clean responsive fallback stack on tablet/mobile (zero overlap!)
───────────────────────────────────────────────────────────── */
export function HeroShowcase({
  onOpen,
  recipientName = "Maya",
  leftPhoto = "/images/placeholders/hero-cosmos-flowers.jpg",
  rightPhoto = "/images/placeholders/hero-sunset-ocean.jpg",
  thirdPhoto = "/images/placeholders/dummy-birthday-dusk.jpg",
}: HeroShowcaseProps) {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const items: HeroPolaroidItem[] = [
    {
      id: "hero-photo-1",
      src: leftPhoto,
      alt: "Warm sunlit pink cosmos flowers",
      caption: "Sweetest memories together",
    },
    {
      id: "hero-photo-2",
      src: rightPhoto,
      alt: "Golden hour sunset reflecting across calm water",
      caption: "Golden hour sunsets with you",
    },
    {
      id: "hero-photo-3",
      src: thirdPhoto,
      alt: "Birthday cupcake and candle under warm twilight fairy lights",
      caption: `Happy Birthday, ${recipientName}!`,
    },
  ];

  const handleClose = useCallback(() => setActivePhoto(null), []);
  const handleStep = useCallback(
    (dir: number) =>
      setActivePhoto((prev) =>
        prev === null ? null : (prev + dir + items.length) % items.length,
      ),
    [items.length],
  );

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="welcome"
      className="relative w-full min-h-[calc(100svh-64px)] lg:h-[calc(100dvh-64px)] lg:min-h-[620px] flex items-center justify-center overflow-x-clip overflow-y-hidden bg-[#FFF8F1] select-none animate-cinema-reveal"
    >
      {/* ── LAYER 1: Separate Decorative Scrapbook Background Image (Desktop) ── */}
      <img
        src="/assets/hero-scrapbook-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Clean light warm ivory & blush wash for mobile/tablet so zero ghost Polaroids sit behind text */}
      <div
        className="pointer-events-none lg:hidden absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 22% 18%, rgba(232,196,197,0.45) 0%, transparent 65%), radial-gradient(ellipse 70% 50% at 80% 85%, rgba(198,163,106,0.22) 0%, transparent 68%), #FFF8F1",
        }}
        aria-hidden="true"
      />

      {/* ── LAYER 2: Real HTML/CSS Typography, Subtitle & Buttons ── */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] h-full px-6 sm:px-10 lg:px-14 xl:px-20 py-12 lg:py-0 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] items-center gap-10 lg:gap-4">
        {/* LEFT HALF: Real HTML/CSS Heading + Subtitle + CTAs */}
        <div className="flex flex-col items-center text-center mx-auto max-w-[490px] lg:mt-14 xl:mt-16 lg:pr-6 xl:pr-10">
          {/* Swallowtail ribbon pill */}
          <div className="ribbon-swallowtail mb-3.5 sm:mb-4">
            <span className="text-[#C6A36A] text-[10px]">★</span>
            <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#642D3D]">
              Birthday Keepsake · 2026
            </span>
            <span className="text-[#C6A36A] text-[10px]">★</span>
          </div>

          {/* Non-overlapping Heading aligned above the bow divider */}
          <h1 className="flex flex-col items-center text-center">
            <span className="font-display font-medium text-[46px] sm:text-[58px] lg:text-[62px] xl:text-[72px] leading-[1.02] tracking-[-0.02em] text-[#642D3D]">
              Happiest
            </span>
            <span className="font-script text-[68px] sm:text-[86px] lg:text-[90px] xl:text-[106px] leading-[1.04] text-[#642D3D] -my-0.5 pr-2">
              Birthday,
            </span>
            <span className="font-display font-medium text-[44px] sm:text-[54px] lg:text-[54px] xl:text-[62px] leading-[1.04] text-[#4A2832] brush-blush lg:after:hidden px-2">
              {recipientName}!
            </span>
          </h1>

          {/* Warm Emotional Friendship Subtitle — sits cleanly BELOW the background bow divider */}
          <p className="mt-6 lg:mt-18 xl:mt-20 max-w-[360px] xl:max-w-[380px] font-display italic text-[15.5px] sm:text-[17px] leading-[1.55] text-[#642D3D]">
            A little world of our favourite memories, laughter, heartfelt notes, and surprises — crafted just for you on your special day.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-7 lg:mt-5 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpen}
              className="btn-burgundy !bg-[#642D3D] hover:!bg-[#4F202E] !px-7 !py-3 !text-[15px] shadow-[0_10px_24px_-8px_rgba(100,45,61,0.45)]"
              aria-label="Explore Your Surprise"
            >
              <Gift className="w-4 h-4" />
              <span>Explore Your Surprise</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={() => jumpTo("world")}
              className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#642D3D]/60 bg-[#FFF8F1]/90 hover:bg-[#FFF8F1] px-6 py-3 font-sans text-[14px] font-medium text-[#642D3D] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Read Memories
            </button>
          </div>
        </div>

        {/* ── LAYER 3: RIGHT HALF — 3 Replaceable Clickable Polaroids (Mobile/Tablet Clean Grid) ── */}
        <div className="lg:hidden mx-auto w-full max-w-[420px] grid grid-cols-3 items-center gap-2.5 sm:gap-4 pt-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(idx)}
              aria-label={`Open photo: ${item.caption}`}
              className={`bg-white p-1.5 pb-4 rounded-[2px] border border-[#E8C4C5]/70 shadow-md cursor-pointer transition-transform hover:scale-[1.03] ${
                idx === 0 ? "-rotate-3" : idx === 1 ? "rotate-2 -mt-3" : "rotate-3"
              }`}
            >
              <div className="aspect-square w-full overflow-hidden bg-[#F3DFE0]">
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
              </div>
            </button>
          ))}
        </div>

        {/* Desktop: invisible interactive hotspots matching the 3 Polaroid slots on the background artwork */}
        <div className="hidden lg:block relative h-full w-full">
          <button
            type="button"
            onClick={() => setActivePhoto(0)}
            aria-label={`Open memory photo: ${items[0]!.caption}`}
            title="Click to view photo"
            className="absolute left-[0%] top-[16%] w-[36%] h-[42%] -rotate-[6deg] rounded-xs cursor-pointer transition hover:ring-2 hover:ring-[#C6A36A]/70 focus-visible:outline-2 focus-visible:outline-[#642D3D]"
          />
          <button
            type="button"
            onClick={() => setActivePhoto(1)}
            aria-label={`Open memory photo: ${items[1]!.caption}`}
            title="Click to view photo"
            className="absolute left-[38%] top-[16%] w-[38%] h-[40%] rotate-[8deg] rounded-xs cursor-pointer transition hover:ring-2 hover:ring-[#C6A36A]/70 focus-visible:outline-2 focus-visible:outline-[#642D3D]"
          />
          <button
            type="button"
            onClick={() => setActivePhoto(2)}
            aria-label={`Open memory photo: ${items[2]!.caption}`}
            title="Click to view photo"
            className="absolute left-[14%] bottom-[12%] w-[42%] h-[42%] rotate-[4deg] rounded-xs cursor-pointer transition hover:ring-2 hover:ring-[#C6A36A]/70 focus-visible:outline-2 focus-visible:outline-[#642D3D]"
          />
        </div>
      </div>

      {activePhoto !== null && (
        <HeroPhotoLightbox
          items={items}
          activeIndex={activePhoto}
          onClose={handleClose}
          onStep={handleStep}
        />
      )}
    </section>
  );
}
