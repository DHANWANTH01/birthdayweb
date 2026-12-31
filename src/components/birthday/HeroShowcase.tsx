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
      className="relative w-full overflow-x-clip bg-[#FFF8F1] select-none animate-cinema-reveal"
    >
      {/* ── DESKTOP (lg+): Locked 1672×941 artwork container so text & hotspots NEVER shift across screen sizes ── */}
      <div className="hidden lg:block relative w-full aspect-[1672/941] [container-type:inline-size] overflow-hidden bg-[#FFF8F1]">
        <img
          src="/assets/hero-scrapbook-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-fill select-none"
        />

        {/* LEFT COLUMN — Exact % coordinates locked to artwork (center X = 27.75%) */}
        {/* Swallowtail ribbon pill */}
        <div
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex justify-center"
          style={{ left: "27.75%", top: "14%" }}
        >
          <div className="ribbon-swallowtail !py-[0.35cqw] !px-[1.5cqw] whitespace-nowrap">
            <span className="text-[#C6A36A] text-[0.75cqw]">★</span>
            <span className="font-sans text-[0.8cqw] font-semibold uppercase tracking-[0.2em] text-[#642D3D]">
              Birthday Keepsake · 2026
            </span>
            <span className="text-[#C6A36A] text-[0.75cqw]">★</span>
          </div>
        </div>

        {/* Heading: Happiest / Birthday, / Maya! — Maya! aligned dead-center on blush brush (Y = 53%–59%) */}
        <h1
          className="absolute z-20 -translate-x-1/2 flex flex-col items-center text-center pointer-events-none"
          style={{ left: "27.75%", top: "22.2%", width: "36%" }}
        >
          <span className="font-display font-medium text-[5.1cqw] leading-[1.06] tracking-[-0.02em] text-[#642D3D]">
            Happiest
          </span>
          <span className="font-script text-[7.5cqw] leading-[1.08] text-[#642D3D] mt-[0.15cqw] pr-[0.25cqw]">
            Birthday,
          </span>
          <span className="font-display font-medium text-[4.5cqw] leading-[1.05] text-[#4A2832] mt-[0.35cqw]">
            {recipientName}!
          </span>
        </h1>

        {/* Warm Emotional Friendship Subtitle — sits cleanly BETWEEN the two botanical sprigs (X = 12.4%..43.1%, below bow Y = 63.7%) */}
        <p
          className="absolute z-20 -translate-x-1/2 text-center font-display italic text-[1.18cqw] leading-[1.52] text-[#642D3D]"
          style={{ left: "27.75%", top: "67.8%", width: "26.8%" }}
        >
          A little world of our favourite memories, laughter, heartfelt notes, and surprises — crafted just for you on your special day.
        </p>

        {/* Primary & Secondary Action Buttons — cleanly below sprigs above torn burgundy paper */}
        <div
          className="absolute z-20 -translate-x-1/2 flex items-center justify-center gap-[1cqw] whitespace-nowrap"
          style={{ left: "27.75%", top: "82.6%" }}
        >
          <button
            type="button"
            onClick={onOpen}
            className="btn-burgundy !bg-[#642D3D] hover:!bg-[#4F202E] !px-[1.8cqw] !py-[0.72cqw] !text-[1.02cqw] !gap-[0.45cqw] shadow-[0_10px_24px_-8px_rgba(100,45,61,0.45)]"
            aria-label="Explore Your Surprise"
          >
            <Gift className="w-[1.1cqw] h-[1.1cqw]" />
            <span>Explore Your Surprise</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            onClick={() => jumpTo("world")}
            className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#642D3D]/60 bg-[#FFF8F1]/92 hover:bg-[#FFF8F1] px-[1.55cqw] py-[0.7cqw] font-sans text-[0.98cqw] font-medium text-[#642D3D] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            Read Memories
          </button>
        </div>

        {/* 3 invisible clickable hotspots matching the 3 Polaroid slots on the background artwork */}
        <button
          type="button"
          onClick={() => setActivePhoto(0)}
          aria-label={`Open memory photo: ${items[0]!.caption}`}
          title="Click to view photo"
          className="absolute z-20 left-[48%] top-[18%] w-[21%] h-[38%] -rotate-[6deg] rounded-xs cursor-pointer transition hover:ring-2 hover:ring-[#C6A36A]/70 focus-visible:outline-2 focus-visible:outline-[#642D3D]"
        />
        <button
          type="button"
          onClick={() => setActivePhoto(1)}
          aria-label={`Open memory photo: ${items[1]!.caption}`}
          title="Click to view photo"
          className="absolute z-20 left-[69%] top-[17%] w-[21%] h-[38%] rotate-[9deg] rounded-xs cursor-pointer transition hover:ring-2 hover:ring-[#C6A36A]/70 focus-visible:outline-2 focus-visible:outline-[#642D3D]"
        />
        <button
          type="button"
          onClick={() => setActivePhoto(2)}
          aria-label={`Open memory photo: ${items[2]!.caption}`}
          title="Click to view photo"
          className="absolute z-20 left-[57%] top-[49%] w-[23%] h-[40%] rotate-[4deg] rounded-xs cursor-pointer transition hover:ring-2 hover:ring-[#C6A36A]/70 focus-visible:outline-2 focus-visible:outline-[#642D3D]"
        />
      </div>

      {/* ── MOBILE & TABLET (<lg): Handcrafted phone-first scrapbook hero matching reference ── */}
      <div
        className="lg:hidden relative w-full min-h-[calc(100svh-64px)] flex flex-col items-center justify-between px-4 sm:px-8 pt-6 pb-10 sm:pt-10 sm:pb-14 gap-5 sm:gap-6 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 52% at 50% 24%, rgba(232,196,197,0.48) 0%, transparent 66%), radial-gradient(ellipse 75% 48% at 15% 82%, rgba(198,163,106,0.22) 0%, transparent 70%), linear-gradient(180deg, #FDF7F2 0%, #FAF0EA 55%, #F6E6E4 100%)",
        }}
      >
        {/* Subtle left/right botanical accent sprigs */}
        <svg
          viewBox="0 0 80 120"
          className="pointer-events-none absolute top-2 left-0 w-12 sm:w-16 h-auto text-[#C98791]/45 select-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 112 C18 76, 30 42, 46 10" />
          <path d="M20 74 C8 66, 4 56, 14 52 C22 50, 22 64, 20 74 Z" fill="currentColor" fillOpacity="0.22" />
          <path d="M28 52 C38 42, 50 40, 50 50 C48 58, 36 56, 28 52 Z" fill="currentColor" fillOpacity="0.22" />
          <path d="M36 30 C26 20, 26 10, 34 10 C42 12, 40 24, 36 30 Z" fill="currentColor" fillOpacity="0.22" />
        </svg>
        <svg
          viewBox="0 0 80 120"
          className="pointer-events-none absolute bottom-10 right-0 w-12 sm:w-16 h-auto text-[#C98791]/40 -scale-x-100 select-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 112 C18 76, 30 42, 46 10" />
          <path d="M20 74 C8 66, 4 56, 14 52 C22 50, 22 64, 20 74 Z" fill="currentColor" fillOpacity="0.2" />
          <path d="M28 52 C38 42, 50 40, 50 50 C48 58, 36 56, 28 52 Z" fill="currentColor" fillOpacity="0.2" />
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center mx-auto w-full max-w-[440px]">
          <div className="ribbon-swallowtail !py-1 !px-4 mb-3">
            <span className="text-[#C6A36A] text-[9px]">★</span>
            <span className="font-sans text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#642D3D] whitespace-nowrap">
              Birthday Keepsake · 2026
            </span>
            <span className="text-[#C6A36A] text-[9px]">★</span>
          </div>

          <h1 className="flex flex-col items-center text-center">
            <span className="font-display font-medium text-[40px] sm:text-[54px] leading-[1.06] tracking-[-0.02em] text-[#642D3D]">
              Happiest
            </span>
            <span className="font-script text-[58px] sm:text-[78px] leading-[1.1] text-[#642D3D] pr-1.5">
              Birthday,
            </span>
            <span className="font-display font-medium text-[36px] sm:text-[50px] leading-[1.06] text-[#4A2832] brush-blush px-2.5 mt-0.5">
              {recipientName}!
            </span>
          </h1>

          {/* Delicate Hairline Bow Divider */}
          <div className="my-3.5 flex items-center justify-center gap-2.5 w-full max-w-[210px] text-[#642D3D]" aria-hidden="true">
            <span className="h-px flex-1 bg-[#642D3D]/35" />
            <svg viewBox="0 0 36 18" className="w-7 h-3.5 fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 9 C11 2, 4 4, 6 10 C8 14, 14 12, 18 9 Z" />
              <path d="M18 9 C25 2, 32 4, 30 10 C28 14, 22 12, 18 9 Z" />
              <circle cx="18" cy="9" r="1.6" fill="currentColor" />
            </svg>
            <span className="h-px flex-1 bg-[#642D3D]/35" />
          </div>

          <p className="max-w-[300px] sm:max-w-[380px] font-display italic text-[14.5px] sm:text-[16.5px] leading-[1.52] text-[#642D3D]">
            A little world of our favourite memories, laughter, heartfelt notes, and surprises — crafted just for you on your special day.
          </p>
        </div>

        {/* Overlapping 3-Polaroid Collage (real clickable project photos matching mobile reference) */}
        <div className="relative z-10 mx-auto w-full max-w-[300px] sm:max-w-[380px] aspect-[1.28/1]">
          {/* Top-Left Polaroid */}
          <button
            type="button"
            onClick={() => setActivePhoto(0)}
            aria-label={`Open photo: ${items[0]!.caption}`}
            className="absolute left-[1%] top-[4%] w-[48%] bg-white p-1.5 pb-4 sm:p-2 sm:pb-5 rounded-[2px] border border-[#E8C4C5]/75 shadow-[0_10px_24px_-8px_rgba(100,45,61,0.24)] -rotate-[6deg] z-10 cursor-pointer transition-transform active:scale-95 hover:scale-[1.03]"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#F3DFE0]">
              <img src={items[0]!.src} alt={items[0]!.alt} className="h-full w-full object-cover" />
            </div>
          </button>

          {/* Top-Right Polaroid with Burgundy Tape */}
          <button
            type="button"
            onClick={() => setActivePhoto(1)}
            aria-label={`Open photo: ${items[1]!.caption}`}
            className="absolute right-[1%] top-[2%] w-[48%] bg-white p-1.5 pb-4 sm:p-2 sm:pb-5 rounded-[2px] border border-[#E8C4C5]/75 shadow-[0_10px_24px_-8px_rgba(100,45,61,0.24)] rotate-[7deg] z-10 cursor-pointer transition-transform active:scale-95 hover:scale-[1.03]"
          >
            <span
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#642D3D]/85 shadow-xs rounded-[1px]"
              aria-hidden="true"
            />
            <div className="aspect-square w-full overflow-hidden bg-[#F3DFE0]">
              <img src={items[1]!.src} alt={items[1]!.alt} className="h-full w-full object-cover" />
            </div>
          </button>

          {/* Bottom-Center Overlapping Polaroid */}
          <button
            type="button"
            onClick={() => setActivePhoto(2)}
            aria-label={`Open photo: ${items[2]!.caption}`}
            className="absolute left-1/2 -translate-x-1/2 bottom-[0%] w-[52%] bg-white p-1.5 pb-4 sm:p-2 sm:pb-5 rounded-[2px] border border-[#E8C4C5]/80 shadow-[0_16px_34px_-10px_rgba(100,45,61,0.3)] rotate-[2deg] z-20 cursor-pointer transition-transform active:scale-95 hover:scale-[1.03]"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#F3DFE0]">
              <img src={items[2]!.src} alt={items[2]!.alt} className="h-full w-full object-cover" />
            </div>
          </button>
        </div>

        {/* Full-Width Touch-Friendly Stacked CTAs */}
        <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 w-full max-w-[290px] sm:max-w-none pt-1">
          <button
            type="button"
            onClick={onOpen}
            className="btn-burgundy !bg-[#642D3D] hover:!bg-[#4F202E] !min-h-[48px] !px-6 !py-3 !text-[14.5px] shadow-[0_10px_24px_-8px_rgba(100,45,61,0.45)] w-full sm:w-auto justify-center"
            aria-label="Explore Your Surprise"
          >
            <Gift className="w-4 h-4 shrink-0" />
            <span>Explore Your Surprise</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            onClick={() => jumpTo("world")}
            className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#642D3D]/60 bg-[#FFF8F1]/92 hover:bg-[#FFF8F1] min-h-[48px] px-6 py-3 font-sans text-[14px] font-medium text-[#642D3D] transition-all active:scale-[0.98] cursor-pointer w-full sm:w-auto"
          >
            Read Memories
          </button>
        </div>

        {/* Torn Burgundy Paper Bottom Edge connecting seamlessly into #world */}
        <svg
          viewBox="0 0 390 28"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 sm:h-7 w-full select-none"
          aria-hidden="true"
        >
          <path
            d="M0 10 Q28 4 56 12 T116 14 T178 18 T242 15 T306 10 T362 12 L390 8 L390 28 L0 28 Z"
            fill="#FFF8F1"
            opacity="0.85"
          />
          <path
            d="M0 14 Q26 8 54 16 T112 18 T176 22 T246 19 T310 14 T364 16 L390 12 L390 28 L0 28 Z"
            fill="#642D3D"
          />
        </svg>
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
