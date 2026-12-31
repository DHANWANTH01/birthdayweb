import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { birthdayContent } from "@/data/birthdayContent";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Delicate Fairy Lights Garland across the top with warm golden stars & bulbs */
export function FairyLights({ className = "" }: { className?: string }) {
  const bulbs = [
    { x: 42, y: 18, type: "star", delay: "0s" },
    { x: 108, y: 38, type: "bulb", delay: "0.7s" },
    { x: 176, y: 48, type: "star", delay: "1.4s" },
    { x: 246, y: 40, type: "bulb", delay: "0.4s" },
    { x: 312, y: 20, type: "star", delay: "1.9s" },
    { x: 384, y: 36, type: "bulb", delay: "1.1s" },
    { x: 456, y: 42, type: "star", delay: "0.5s" },
    { x: 528, y: 30, type: "bulb", delay: "1.6s" },
    { x: 600, y: 16, type: "star", delay: "0.9s" },
    { x: 672, y: 30, type: "bulb", delay: "2.1s" },
    { x: 744, y: 42, type: "star", delay: "0.3s" },
    { x: 816, y: 36, type: "bulb", delay: "1.3s" },
    { x: 888, y: 20, type: "star", delay: "0.8s" },
    { x: 954, y: 40, type: "bulb", delay: "1.8s" },
    { x: 1024, y: 48, type: "star", delay: "1.2s" },
    { x: 1092, y: 38, type: "bulb", delay: "0.6s" },
    { x: 1158, y: 18, type: "star", delay: "1.5s" },
  ];

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden select-none z-20 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 76"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-16 sm:h-20 fill-none"
      >
        <defs>
          <radialGradient id="warmBulbHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6C9" stopOpacity="0.45" />
            <stop offset="42%" stopColor="#FFE082" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
          </radialGradient>
          <filter id="fairyGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.0" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Natural bronze string wire draped in gentle swags */}
        <path
          d="M0 10 Q156 66, 312 18 Q456 54, 600 14 Q744 54, 888 18 Q1044 66, 1200 10"
          stroke="#754D3C"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.48"
        />

        {/* Warm stars and glass bulbs */}
        {bulbs.map((bulb, i) => (
          <g key={i} className="animate-twinkle" style={{ animationDelay: bulb.delay }}>
            {/* Soft ~50% reduced golden halo */}
            <circle cx={bulb.x} cy={bulb.y + 3} r="17" fill="url(#warmBulbHalo)" />

            {/* Tiny brass socket */}
            <rect
              x={bulb.x - 1.6}
              y={bulb.y - 5.5}
              width="3.2"
              height="3.2"
              rx="0.6"
              fill="#8D6143"
              opacity="0.8"
            />

            {bulb.type === "star" ? (
              <g filter="url(#fairyGlow)">
                <path
                  d={`M ${bulb.x} ${bulb.y - 5.5} L ${bulb.x + 2} ${bulb.y - 0.5} L ${bulb.x + 7.2} ${bulb.y} L ${bulb.x + 3} ${bulb.y + 3.4} L ${bulb.x + 4.4} ${bulb.y + 8.5} L ${bulb.x} ${bulb.y + 5.5} L ${bulb.x - 4.4} ${bulb.y + 8.5} L ${bulb.x - 3} ${bulb.y + 3.4} L ${bulb.x - 7.2} ${bulb.y} L ${bulb.x - 2} ${bulb.y - 0.5} Z`}
                  fill="#FFE68C"
                />
                <circle cx={bulb.x} cy={bulb.y + 1.5} r="2.2" fill="#FFFDF4" />
              </g>
            ) : (
              <g filter="url(#fairyGlow)">
                <circle cx={bulb.x} cy={bulb.y + 2} r="4.3" fill="#FFD96E" />
                <circle cx={bulb.x} cy={bulb.y + 1.6} r="2.2" fill="#FFFDF5" />
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Hand-drawn Paw Print for German Shepherd feature */
export function PawPrint({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pointer-events-none fill-current ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* 4 Toes */}
      <ellipse cx="6.5" cy="8" rx="2" ry="2.6" transform="rotate(-20 6.5 8)" />
      <ellipse cx="10.5" cy="5.5" rx="2" ry="2.8" transform="rotate(-7 10.5 5.5)" />
      <ellipse cx="14.5" cy="5.5" rx="2" ry="2.8" transform="rotate(7 14.5 5.5)" />
      <ellipse cx="18.5" cy="8" rx="2" ry="2.6" transform="rotate(20 18.5 8)" />
      {/* Main Heart-shaped Pad */}
      <path d="M12 11.5 C9.2 11.5, 6.8 13.5, 7.2 16.5 C7.5 19, 10.2 21, 12 21 C13.8 21, 16.5 19, 16.8 16.5 C17.2 13.5, 14.8 11.5, 12 11.5 Z" />
    </svg>
  );
}

/** Paw Prints Trail decoration */
export function PawPrintTrail({ className = "" }: { className?: string }) {
  const steps = [
    { x: 0, y: 0, rot: -15, scale: 0.9, delay: "0s" },
    { x: 22, y: 16, rot: 18, scale: 0.85, delay: "0.2s" },
    { x: 46, y: 4, rot: -10, scale: 0.95, delay: "0.4s" },
    { x: 70, y: 20, rot: 15, scale: 0.8, delay: "0.6s" },
  ];

  return (
    <div
      className={`pointer-events-none inline-flex items-center gap-1.5 select-none ${className}`}
      aria-hidden="true"
    >
      {steps.map((st, i) => (
        <PawPrint
          key={i}
          className="h-4 w-4 text-rose/50 drop-shadow-xs transition-transform"
          style={{
            transform: `rotate(${st.rot}deg) scale(${st.scale}) translateY(${st.y * 0.4}px)`,
          }}
        />
      ))}
    </div>
  );
}

/** Elegant Silk Bow in dusty rose / blush */
export function SilkBow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 65"
      className={`pointer-events-none drop-shadow-sm select-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Left Loop */}
      <path
        d="M48 24 C32 4, 8 8, 12 26 C16 42, 36 34, 48 25 Z"
        className="fill-blush stroke-rose-deep/70"
      />
      {/* Left loop interior fold */}
      <path d="M22 20 C28 24, 38 25, 46 25" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />

      {/* Right Loop */}
      <path
        d="M52 24 C68 4, 92 8, 88 26 C84 42, 64 34, 52 25 Z"
        className="fill-blush stroke-rose-deep/70"
      />
      {/* Right loop interior fold */}
      <path d="M78 20 C72 24, 62 25, 54 25" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />

      {/* Ribbon Tails */}
      <path
        d="M45 28 C40 40, 32 50, 22 58 M55 28 C60 40, 68 50, 78 58"
        className="stroke-rose-deep/70"
        strokeWidth="2.6"
      />

      {/* Knot Center */}
      <ellipse
        cx="50"
        cy="25"
        rx="5.5"
        ry="4.5"
        className="fill-rose stroke-rose-deep"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Vintage Washi Tape Strip */
export function WashiTape({
  className = "",
  variant = "cream",
}: {
  className?: string;
  variant?: "cream" | "blush" | "lavender" | "peach" | "gold";
}) {
  const variantStyles = {
    cream: "bg-butter/80 text-gold/25",
    blush: "bg-blush/85 text-rose/25",
    lavender: "bg-lavender/85 text-rose-deep/20",
    peach: "bg-peach/85 text-gold/30",
    gold: "bg-[#F0DEB4] text-[#A67C2E]/30",
  };

  return (
    <div
      className={`absolute z-20 h-7 w-24 pointer-events-none shadow-sm ${variantStyles[variant]} ${className}`}
      style={{
        clipPath: "polygon(3% 0%, 97% 2%, 100% 98%, 97% 100%, 2% 97%, 0% 50%)",
        backgroundImage:
          "repeating-linear-gradient(45deg, transparent, transparent 4px, currentColor 4px, currentColor 6px)",
      }}
      aria-hidden="true"
    />
  );
}

/** Brass / Rose Gold Push Pin */
export function PushPin({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute z-30 pointer-events-none flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div className="relative">
        <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-sepia/25 blur-[1px]" />
        <div className="h-4 w-4 rounded-full bg-gradient-to-tr from-gold to-[#F3E2B8] border border-[#B3873B]/40 shadow-sm flex items-center justify-center">
          <div className="h-1.5 w-1.5 rounded-full bg-white/70" />
        </div>
      </div>
    </div>
  );
}

/** Handcrafted Paperclip */
export function Paperclip({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 40"
      className={`absolute z-20 pointer-events-none h-10 w-6 text-gold/80 drop-shadow-sm ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 10v18a5 5 0 0 0 10 0V8a3.5 3.5 0 0 0-7 0v20a2 2 0 0 0 4 0V11" />
    </svg>
  );
}

/** Wax Seal with Heart Emblem */
export function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <div
      className={`wax-seal relative flex items-center justify-center rounded-full pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[46%] w-[46%] text-blush drop-shadow-sm"
        fill="currentColor"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </div>
  );
}

/** Vintage Postal Stamp with Cancellation Marks */
export function PostageStamp({
  label = "AIR MAIL",
  date = "NOV • 2026",
  className = "",
}: {
  label?: string;
  date?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center gap-2 select-none pointer-events-none opacity-90 ${className}`}
      aria-hidden="true"
    >
      {/* Stamp */}
      <div className="relative border-2 border-dashed border-rose/50 bg-cream/90 p-2 shadow-sm rounded-xs text-center">
        <div className="border border-rose/30 px-2 py-1">
          <p className="text-[9px] font-sans tracking-widest text-rose-deep font-semibold uppercase">
            {label}
          </p>
          <div className="my-0.5 flex justify-center text-rose/70">
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
            </svg>
          </div>
          <p className="font-hand text-xs text-sepia-muted">{date}</p>
        </div>
      </div>
      {/* Wavy Postmark Cancellation */}
      <svg
        viewBox="0 0 70 30"
        className="h-8 w-16 text-sepia-muted/40 stroke-current fill-none"
        strokeWidth="1.2"
      >
        <path d="M0 8 Q10 2, 20 8 T40 8 T60 8 T70 8" />
        <path d="M0 15 Q10 9, 20 15 T40 15 T60 15 T70 15" />
        <path d="M0 22 Q10 16, 20 22 T40 22 T60 22 T70 22" />
      </svg>
    </div>
  );
}

/** Delicate Botanical Flower Doodle */
export function BotanicalDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 80"
      className={`pointer-events-none fill-none stroke-current ${className}`}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M30 75 C30 50, 32 30, 30 15" />
      <path d="M30 45 C20 40, 15 30, 20 26 C25 22, 29 35, 30 45 Z" />
      <path d="M30 35 C40 30, 45 20, 40 16 C35 12, 31 25, 30 35 Z" />
      <circle cx="30" cy="15" r="4" className="fill-current" />
      <circle cx="24" cy="11" r="3" />
      <circle cx="36" cy="11" r="3" />
      <circle cx="30" cy="7" r="3" />
    </svg>
  );
}

/** Hand-drawn Celestial Sparkle */
export function Sparkle({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pointer-events-none fill-current ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 0c.5 6 2.5 9.5 12 12-9.5 2.5-11.5 6-12 12-.5-6-2.5-9.5-12-12C9.5 9.5 11.5 6 12 0z" />
    </svg>
  );
}

/** Hand-drawn Tiny Heart */
export function Heart({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pointer-events-none fill-current ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

/** Subtle Floating Hearts in Background */
export function FloatingHearts({ count = 12 }: { count?: number }) {
  const items = Array.from({ length: count }, (_, i) => ({
    left: (i * 29) % 94,
    size: 10 + ((i * 7) % 12),
    duration: 12 + ((i * 3) % 8),
    delay: -((i * 2.5) % 15),
  }));

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {items.map((it, idx) => (
        <span
          key={idx}
          className="animate-float absolute bottom-[-30px] text-rose/35"
          style={{
            left: `${it.left}%`,
            width: it.size,
            height: it.size,
            animationDuration: `${it.duration}s`,
            animationDelay: `${it.delay}s`,
          }}
        >
          <Heart className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}

/** Subtle Editorial Section Header (Maison Rose Light System) */
export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 sm:mb-10 text-center">
      <div className="inline-flex items-center gap-3">
        <span className="h-px w-8 bg-[#C9A97E]/75" />
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#8E5B66]">
          {eyebrow}
        </p>
        <span className="h-px w-8 bg-[#C9A97E]/75" />
      </div>
      <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-[52px] italic font-medium text-[#2F2024] leading-tight tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-xl font-sans text-sm sm:text-base text-[#654F54] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Zero-height Seamless Section Boundary Ornament (No Blank Horizontal Gap) */
export function ScrapbookPageDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative z-30 h-0 w-full flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div className="flex w-full max-w-4xl items-center justify-center gap-3 px-6">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C6A36A]/45 to-[#C6A36A]/65" />
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF8F1] border border-[#C6A36A]/45 text-[9px] text-[#C6A36A] shadow-[0_1px_4px_rgba(100,45,61,0.08)]">
          ✦
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C6A36A]/45 to-[#C6A36A]/65" />
      </div>
    </div>
  );
}

/** Dashed Scrapbook Cutting Divider */
export function ScissorsDivider() {
  return (
    <div
      className="relative mx-auto my-5 sm:my-7 flex max-w-3xl items-center gap-4 px-6 select-none"
      aria-hidden="true"
    >
      <span className="h-px flex-1 border-t border-dashed border-[#DFCEC9]" />
      <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#8E5B66] bg-white px-3 py-0.5 rounded-full border border-[#E5D7CF]">
        keepsake
      </span>
      <span className="h-px flex-1 border-t border-dashed border-[#DFCEC9]" />
    </div>
  );
}

/** Artistic Photo Placeholder Component when no photo or for future photos */
export function PhotoPlaceholder({
  aspect = "aspect-[4/5]",
  label = "[ ADD PHOTO HERE ]",
  hint = "Replace in src/assets/",
}: {
  aspect?: string;
  label?: string;
  hint?: string;
}) {
  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center rounded-xs border border-dashed border-[#B87B89]/45 bg-[#FBF6F0] p-4 text-center select-none ${aspect}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 text-[#B87B89] mb-2 stroke-current fill-none"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
      <p className="font-hand text-lg text-[#6B283A] font-medium tracking-wide">
        {label}
      </p>
      {hint && (
        <p className="mt-1 font-sans text-[11px] uppercase tracking-wider text-[#6E555B]">
          {hint}
        </p>
      )}
    </div>
  );
}

/** Decorative Golden Crown */
export function GoldenCrown({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={`pointer-events-none drop-shadow-md select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 34 L12 12 L24 22 L30 6 L36 22 L48 12 L54 34 Z"
        fill="#DFC390"
        stroke="#A67C2E"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="11" r="3" fill="#FFFFFF" stroke="#A67C2E" strokeWidth="0.8" />
      <circle cx="30" cy="5" r="3.5" fill="#C47A7E" stroke="#A67C2E" strokeWidth="0.8" />
      <circle cx="48" cy="11" r="3" fill="#FFFFFF" stroke="#A67C2E" strokeWidth="0.8" />
      <rect
        x="6"
        y="32"
        width="48"
        height="5"
        rx="2.5"
        fill="#C59F59"
        stroke="#A67C2E"
        strokeWidth="0.8"
      />
      <circle cx="20" cy="34.5" r="1.2" fill="#FFFFFF" />
      <circle cx="30" cy="34.5" r="1.2" fill="#FFFFFF" />
      <circle cx="40" cy="34.5" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

/** Pink Heart Plush Toy with Paw Print Embroidery */
export function HeartPlushToy({
  text = "Best Pup ♡",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center select-none pointer-events-none drop-shadow-md ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 90"
        className="w-16 h-14 text-blush drop-shadow-sm"
        fill="currentColor"
      >
        <path d="M50 82 L42 74 C18 52 4 38 4 24 C4 11 14 2 27 2 C35 2 44 6 50 13 C56 6 65 2 73 2 C86 2 96 11 96 24 C96 38 82 52 58 74 Z" />
      </svg>
      {/* Plush stitching outline */}
      <svg
        viewBox="0 0 100 90"
        className="absolute inset-0 w-16 h-14 stroke-rose/40 fill-none"
        strokeWidth="1.2"
        strokeDasharray="2 1.5"
      >
        <path d="M50 78 C28 58 8 44 8 24 C8 14 16 6 27 6 C34 6 42 10 50 17 C58 10 66 6 73 6 C84 6 92 14 92 24 C92 44 72 58 50 78 Z" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pt-1">
        <PawPrint className="h-4 w-4 text-rose-deep mb-0.5" />
        <span className="font-hand text-[10.5px] leading-none text-rose-deep font-semibold">
          {text}
        </span>
      </div>
    </div>
  );
}

/** Wrapped Birthday Gift Box */
export function WrappedGiftBox({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none drop-shadow-md select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="14"
        y="32"
        width="52"
        height="42"
        rx="4"
        className="fill-blush stroke-rose/50"
        strokeWidth="1.5"
      />
      <rect
        x="10"
        y="24"
        width="60"
        height="12"
        rx="3"
        className="fill-peach stroke-rose/50"
        strokeWidth="1.5"
      />
      <rect x="36" y="24" width="8" height="50" className="fill-rose/80" />
      <path
        d="M40 24 C32 10, 18 12, 24 22 C30 30, 38 25, 40 24 Z"
        className="fill-rose/70 stroke-rose-deep/50"
        strokeWidth="1"
      />
      <path
        d="M40 24 C48 10, 62 12, 56 22 C50 30, 42 25, 40 24 Z"
        className="fill-rose/70 stroke-rose-deep/50"
        strokeWidth="1"
      />
      <circle cx="40" cy="24" r="3.5" className="fill-gold" />
    </svg>
  );
}

/** Soft Glowing Heart Outline (~50% reduced glow, warm golden-pink luminescence) */
export function GlowingHeartOutline({
  className = "",
  tone = "warm",
}: {
  className?: string;
  tone?: "warm" | "rose";
}) {
  const strokeColor = tone === "warm" ? "#FFF1D0" : "#F8BBD0";
  const haloColor = tone === "warm" ? "rgba(255, 224, 150, 0.28)" : "rgba(244, 143, 177, 0.24)";

  return (
    <svg
      viewBox="0 0 120 110"
      className={`pointer-events-none fill-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <filter id={`heartOutlineGlow-${tone}`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Subtle outer halo (~30% reduced glow) */}
      <path
        d="M60 95 C40 76, 12 55, 12 31 C12 16, 24 8, 38 8 C48 8, 56 14, 60 22 C64 14, 72 8, 82 8 C96 8, 108 16, 108 31 C108 55, 80 76, 60 95 Z"
        stroke={haloColor}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#heartOutlineGlow-${tone})`}
      />
      {/* Crisp luminous inner outline */}
      <path
        d="M60 95 C40 76, 12 55, 12 31 C12 16, 24 8, 38 8 C48 8, 56 14, 60 22 C64 14, 72 8, 82 8 C96 8, 108 16, 108 31 C108 55, 80 76, 60 95 Z"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      {/* Tiny sparkle at bottom point */}
      <path
        d="M60 90 Q60 95 65 95 Q60 95 60 100 Q60 95 55 95 Q60 95 60 90 Z"
        fill="#FFFDF5"
        opacity="0.85"
      />
    </svg>
  );
}

/** 3D Glossy Romantic Heart Sticker (warm rose-pink, natural shadow, soft glow) */
export function GlossyHeartSticker({
  className = "",
  size = "w-7 h-7",
}: {
  className?: string;
  size?: string;
}) {
  return (
    <div
      className={`relative inline-block select-none pointer-events-none ${size} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        className="w-full h-full drop-shadow-[0_2px_6px_rgba(158,83,87,0.28)]"
      >
        <defs>
          <radialGradient id="glossyGrad" cx="35%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFF2F5" />
            <stop offset="28%" stopColor="#F589A6" />
            <stop offset="72%" stopColor="#D64870" />
            <stop offset="100%" stopColor="#9E2B4D" />
          </radialGradient>
        </defs>
        {/* Cream-white outer sticker rim */}
        <path
          d="M20 36 C8 24 2 17 2 9 C2 4 6 1 11 1 C15 1 18 3 20 7 C22 3 25 1 29 1 C34 1 38 4 38 9 C38 17 32 24 20 36 Z"
          fill="#FFFDFB"
        />
        {/* Glossy rose heart body */}
        <path
          d="M20 33.8 C9.5 23 4.2 16.2 4.2 9.2 C4.2 5.2 7.2 2.4 11.2 2.4 C15 2.4 17.5 4.4 20 8.2 C22.5 4.4 25 2.4 28.8 2.4 C32.8 2.4 35.8 5.2 35.8 9.2 C35.8 16.2 30.5 23 20 33.8 Z"
          fill="url(#glossyGrad)"
        />
        {/* Soft glossy reflection highlight */}
        <ellipse
          cx="12.5"
          cy="7.5"
          rx="3.2"
          ry="1.8"
          fill="#FFFFFF"
          opacity="0.78"
          transform="rotate(-25 12.5 7.5)"
        />
      </svg>
    </div>
  );
}

/**
 * Two Large Hand-Drawn Glowing Heart Outlines surrounding the Heading
 * - Left heart loop: warm golden-yellow glow with sparkles
 * - Right heart loop: warm rose-pink glow with sparkles
 * - Reduced ~50% glow intensity (soft warm radiance without neon or excessive bloom)
 */
/**
 * Dark rose deckled torn paper border along top or bottom
 * Matches reference image media_1794735355737_434c7a7d.jpg
 */
export function TornPaperBorder({ position }: { position: "top" | "bottom" }) {
  if (position === "top") {
    return (
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 select-none overflow-hidden h-10 sm:h-12 lg:h-14" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full block">
          <defs>
            <linearGradient id="tornTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4A0D1B" />
              <stop offset="60%" stopColor="#6C1628" />
              <stop offset="88%" stopColor="#7F1C30" />
              <stop offset="100%" stopColor="#92253B" />
            </linearGradient>
            <filter id="tornTopShadow" x="0%" y="0%" width="100%" height="160%">
              <feDropShadow dx="0" dy="2.8" stdDeviation="3.0" floodColor="#350A14" floodOpacity="0.45" />
            </filter>
          </defs>
          {/* Main dark rose deckled torn paper strip */}
          <path
            d="M 0 0 L 1440 0 L 1440 36 C 1420 35, 1405 38, 1390 36 C 1375 34, 1360 40, 1345 37 C 1330 35, 1315 41, 1300 38 C 1285 34, 1270 39, 1255 36 C 1240 33, 1225 40, 1210 37 C 1195 35, 1180 41, 1165 39 C 1150 37, 1135 42, 1120 38 C 1105 35, 1090 40, 1075 37 C 1060 34, 1045 41, 1030 39 C 1015 36, 1000 40, 985 38 C 970 35, 955 42, 940 39 C 925 36, 910 41, 895 37 C 880 34, 865 40, 850 38 C 835 35, 820 41, 805 39 C 790 36, 775 42, 760 38 C 745 35, 730 40, 715 37 C 700 34, 685 41, 670 39 C 655 36, 640 42, 625 38 C 610 35, 595 40, 580 37 C 565 34, 550 41, 535 39 C 520 36, 505 41, 490 38 C 475 35, 460 40, 445 37 C 430 34, 415 41, 400 39 C 385 36, 370 42, 355 38 C 340 35, 325 40, 310 37 C 295 34, 280 41, 265 39 C 250 36, 235 41, 220 38 C 205 35, 190 40, 175 37 C 160 34, 145 41, 130 39 C 115 36, 100 42, 85 38 C 70 35, 55 40, 40 37 C 25 34, 10 39, 0 36 Z"
            fill="url(#tornTopGrad)"
            filter="url(#tornTopShadow)"
          />
          {/* Deckled pale fibrous highlight line along the tear */}
          <path
            d="M 0 36 C 10 39, 25 34, 40 37 C 55 40, 70 35, 85 38 C 100 42, 115 36, 130 39 C 145 41, 160 34, 175 37 C 190 40, 205 35, 220 38 C 235 41, 250 36, 265 39 C 280 41, 295 34, 310 37 C 325 40, 340 35, 355 38 C 370 42, 385 36, 400 39 C 415 41, 430 34, 445 37 C 460 40, 475 35, 490 38 C 505 41, 520 36, 535 39 C 550 41, 565 34, 580 37 C 595 40, 610 35, 625 38 C 640 42, 655 36, 670 39 C 685 41, 700 34, 715 37 C 730 40, 745 35, 760 38 C 775 42, 790 36, 805 39 C 820 41, 835 35, 850 38 C 865 40, 880 34, 895 37 C 910 41, 925 36, 940 39 C 955 42, 970 35, 985 38 C 1000 40, 1015 36, 1030 39 C 1045 41, 1060 34, 1075 37 C 1090 40, 1105 35, 1120 38 C 1135 42, 1150 37, 1165 39 C 1180 41, 1195 35, 1210 37 C 1225 40, 1240 33, 1255 36 C 1270 39, 1285 34, 1300 38 C 1315 41, 1330 35, 1345 37 C 1360 40, 1375 34, 1390 36 C 1405 38, 1420 35, 1440 36"
            stroke="rgba(255, 238, 245, 0.82)"
            strokeWidth="1.4"
            strokeDasharray="14 3 5 2 22 3"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  // Bottom torn paper border
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none overflow-hidden h-12 sm:h-16 lg:h-20" aria-hidden="true">
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-full block">
        <defs>
          <linearGradient id="tornBottomGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#4A0D1B" />
            <stop offset="60%" stopColor="#6C1628" />
            <stop offset="88%" stopColor="#7F1C30" />
            <stop offset="100%" stopColor="#92253B" />
          </linearGradient>
          <filter id="tornBottomShadow" x="0%" y="-40%" width="100%" height="140%">
            <feDropShadow dx="0" dy="-2.8" stdDeviation="3.0" floodColor="#350A14" floodOpacity="0.4" />
          </filter>
        </defs>
        {/* Main dark rose deckled torn paper strip */}
        <path
          d="M 0 70 L 1440 70 L 1440 32 C 1420 34, 1405 29, 1390 32 C 1375 35, 1360 28, 1345 31 C 1330 33, 1315 27, 1300 30 C 1285 34, 1270 29, 1255 32 C 1240 35, 1225 28, 1210 31 C 1195 33, 1180 27, 1165 29 C 1150 31, 1135 26, 1120 30 C 1105 33, 1090 28, 1075 31 C 1060 34, 1045 27, 1030 29 C 1015 32, 1000 28, 985 30 C 970 33, 955 26, 940 29 C 925 32, 910 27, 895 31 C 880 34, 865 28, 850 30 C 835 33, 820 27, 805 29 C 790 32, 775 26, 760 30 C 745 33, 730 28, 715 31 C 700 34, 685 27, 670 29 C 655 32, 640 26, 625 30 C 610 33, 595 28, 580 31 C 565 34, 550 27, 535 29 C 520 32, 505 27, 490 30 C 475 33, 460 28, 445 31 C 430 34, 415 27, 400 29 C 385 32, 370 26, 355 30 C 340 33, 325 28, 310 31 C 295 34, 280 27, 265 29 C 250 32, 235 27, 220 30 C 205 33, 190 28, 175 31 C 160 34, 145 27, 130 29 C 115 32, 100 26, 85 30 C 70 33, 55 28, 40 31 C 25 34, 10 29, 0 32 Z"
          fill="url(#tornBottomGrad)"
          filter="url(#tornBottomShadow)"
        />
        {/* Deckled pale fibrous highlight line along the tear */}
        <path
          d="M 0 32 C 10 29, 25 34, 40 31 C 55 28, 70 33, 85 30 C 100 26, 115 32, 130 29 C 145 27, 160 34, 175 31 C 190 28, 205 33, 220 30 C 235 27, 250 32, 265 29 C 280 27, 295 34, 310 31 C 325 28, 340 33, 355 30 C 370 26, 385 32, 400 29 C 415 27, 430 34, 445 31 C 460 28, 475 33, 490 30 C 505 27, 520 32, 535 29 C 550 27, 565 34, 580 31 C 595 28, 610 33, 625 30 C 640 26, 655 32, 670 29 C 685 27, 700 34, 715 31 C 730 28, 745 33, 760 30 C 775 26, 790 32, 805 29 C 820 27, 835 33, 850 30 C 865 28, 880 34, 895 31 C 910 27, 925 32, 940 29 C 955 26, 970 33, 985 30 C 1000 28, 1015 32, 1030 29 C 1045 27, 1060 34, 1075 31 C 1090 28, 1105 33, 1120 30 C 1135 26, 1150 31, 1165 29 C 1180 27, 1195 33, 1210 31 C 1225 28, 1240 35, 1255 32 C 1270 29, 1285 34, 1300 30 C 1315 27, 1330 33, 1345 31 C 1360 28, 1375 35, 1390 32 C 1405 29, 1420 34, 1440 32"
          stroke="rgba(255, 238, 245, 0.82)"
          strokeWidth="1.4"
          strokeDasharray="14 3 5 2 22 3"
          fill="none"
        />
      </svg>
    </div>
  );
}

/**
 * Large Elegant Double-Outline Heart Framing the Headline
 * Matches reference image media_1794735355737_434c7a7d.jpg:
 * - Concentric double-outline symmetrical Valentine heart
 * - Thin rose-pink wire with subtle warm golden glow
 * - Upper curves have slightly more visible golden illumination
 * - Lower curves and sides are softer
 * - Botanical pink cherry blossom clusters nestled on upper-left shoulder and lower-right waist
 * - Three 3D glossy red puffy heart stickers attached to the wire
 * - Luxurious pink satin ribbon bow at the bottom tip
 */
export function CentralDoubleHeartFrame({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none select-none ${className ? className : "absolute inset-0 w-full h-full"}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Elegant Rose-Pink & Dusty-Rose Gradient */}
        <linearGradient id="symHeartRosePink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6809A" />
          <stop offset="35%" stopColor="#CE5373" />
          <stop offset="70%" stopColor="#DE6D8A" />
          <stop offset="100%" stopColor="#B84363" />
        </linearGradient>

        <linearGradient id="innerSymHeartRose" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5F7" />
          <stop offset="40%" stopColor="#F8BDCA" />
          <stop offset="80%" stopColor="#EFA0B4" />
          <stop offset="100%" stopColor="#DF7C95" />
        </linearGradient>

        {/* Subtle Shimmer Gradient */}
        <linearGradient id="heartShimmerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFF7DE" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFDCE6" stopOpacity="0" />
        </linearGradient>

        {/* Soft Translucent Interior Blush */}
        <radialGradient id="heartFillGlow" cx="50%" cy="44%" r="55%">
          <stop offset="0%" stopColor="#FFF9FB" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#FFEBF0" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FAD6E0" stopOpacity="0.28" />
        </radialGradient>

        {/* Soft Pink Outline Glow */}
        <filter id="subtleLineGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Pink Satin Ribbon Bow Gradients & Depth Shadow */}
        <linearGradient id="bowSatinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FCE9E9" />
          <stop offset="30%" stopColor="#F4C5D0" />
          <stop offset="70%" stopColor="#E9A7B8" />
          <stop offset="100%" stopColor="#9E3E58" />
        </linearGradient>

        <filter id="bowDepthShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="3" floodColor="#642536" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* Soft translucent blush-pink fill inside heart */}
      <path
        d="M 320 500 C 190 430, 45 330, 40 215 C 35 110, 145 45, 245 58 C 285 64, 310 102, 320 134 C 330 102, 355 64, 395 58 C 495 45, 605 110, 600 215 C 595 330, 450 430, 320 500 Z"
        fill="url(#heartFillGlow)"
      />

      {/* Outer elegant outlined heart with soft pink glow */}
      <path
        d="M 320 500 C 190 430, 45 330, 40 215 C 35 110, 145 45, 245 58 C 285 64, 310 102, 320 134 C 330 102, 355 64, 395 58 C 495 45, 605 110, 600 215 C 595 330, 450 430, 320 500 Z"
        stroke="url(#symHeartRosePink)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#subtleLineGlow)"
      />

      {/* Inner parallel delicate heart wire */}
      <path
        d="M 320 482 C 198 416, 62 320, 58 215 C 54 120, 152 60, 245 72 C 282 78, 310 110, 320 144 C 330 110, 358 78, 395 72 C 488 60, 586 120, 582 215 C 578 320, 442 416, 320 482 Z"
        stroke="url(#innerSymHeartRose)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />

      {/* Subtle golden glow accents along upper curves */}
      <path
        d="M 185 62 C 208 55, 228 56, 245 58 C 285 64, 310 102, 320 134 C 330 102, 355 64, 395 58 C 412 56, 432 55, 455 62"
        stroke="#E4C178"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Occasional smooth light shimmer sweeping along the outer edge */}
      <path
        d="M 320 500 C 190 430, 45 330, 40 215 C 35 110, 145 45, 245 58 C 285 64, 310 102, 320 134 C 330 102, 355 64, 395 58 C 495 45, 605 110, 600 215 C 595 330, 450 430, 320 500 Z"
        stroke="url(#heartShimmerGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-heart-shimmer"
      />

      {/* Symmetrical delicate lobe highlights */}
      <g className="animate-twinkle" style={{ animationDelay: "0.4s" }}>
        <path d="M 245 49 Q 245 58 254 58 Q 245 58 245 67 Q 245 58 236 58 Q 245 58 245 49 Z" fill="#FFFDF9" />
        <circle cx="245" cy="58" r="1.6" fill="#E4C178" />
      </g>
      <g className="animate-twinkle" style={{ animationDelay: "2.1s" }}>
        <path d="M 395 49 Q 395 58 404 58 Q 395 58 395 67 Q 395 58 386 58 Q 395 58 395 49 Z" fill="#FFFDF9" />
        <circle cx="395" cy="58" r="1.6" fill="#E4C178" />
      </g>

      {/* ─────────────────────────────────────────────────────────────
          3. SYMMETRICAL PINK SATIN RIBBON BOW ATTACHED AT HEART TIP
         ───────────────────────────────────────────────────────────── */}
      <g transform="translate(320, 499) scale(1.18)" filter="url(#bowDepthShadow)">
        {/* Left Ribbon Tail (Flowing wavy swallowtail from reference) */}
        <path
          d="M -6 6 C -20 20, -50 25, -92 40 L -78 30 C -55 18, -30 14, -12 6 Z"
          fill="url(#bowSatinGrad)"
          stroke="#9E3E58"
          strokeWidth="0.8"
        />
        <path
          d="M -14 10 C -28 18, -52 24, -80 34"
          stroke="#FFF7F3"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Right Ribbon Tail (Symmetrical flowing swallowtail from reference) */}
        <path
          d="M 6 6 C 20 20, 50 25, 92 40 L 78 30 C 55 18, 30 14, 12 6 Z"
          fill="url(#bowSatinGrad)"
          stroke="#9E3E58"
          strokeWidth="0.8"
        />
        <path
          d="M 14 10 C 28 18, 52 24, 80 34"
          stroke="#FFF7F3"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Left Satin Loop */}
        <path
          d="M -4 2 C -24 -20, -68 -16, -76 6 C -80 24, -46 26, -6 6 Z"
          fill="url(#bowSatinGrad)"
          stroke="#9E3E58"
          strokeWidth="0.8"
        />
        <path
          d="M -18 -6 C -38 -14, -62 -10, -68 4"
          stroke="#FFF7F3"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Right Satin Loop (Symmetrical) */}
        <path
          d="M 4 2 C 24 -20, 68 -16, 76 6 C 80 24, 46 26, 6 6 Z"
          fill="url(#bowSatinGrad)"
          stroke="#9E3E58"
          strokeWidth="0.8"
        />
        <path
          d="M 18 -6 C 38 -14, 62 -10, 68 4"
          stroke="#FFF7F3"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Center Satin Knot with champagne-gold jewel highlight */}
        <ellipse cx="0" cy="2" rx="10" ry="8" fill="url(#bowSatinGrad)" stroke="#9E3E58" strokeWidth="0.8" />
        <ellipse cx="-2" cy="-1" rx="5" ry="2.5" fill="#FFF7F3" opacity="0.8" />
        <circle cx="0" cy="2" r="3" fill="#D6B16D" stroke="#FFF7F3" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

/** 3D Puffy Ruby-Red Heart Sticker with Glossy Specular Sheen */
export function PuffyRedHeart({
  className = "",
  size = "w-6 h-6",
}: {
  className?: string;
  size?: string;
}) {
  return (
    <div
      className={`relative inline-block select-none pointer-events-none ${size} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        className="w-full h-full drop-shadow-[0_4px_10px_rgba(180,25,50,0.35)]"
      >
        <defs>
          <radialGradient id="puffyRedGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF7A8E" />
            <stop offset="30%" stopColor="#F03358" />
            <stop offset="75%" stopColor="#C4183C" />
            <stop offset="100%" stopColor="#7D0922" />
          </radialGradient>
        </defs>
        {/* Plump 3D heart body */}
        <path
          d="M20 35 C10 24 3.5 17 3.5 9.5 C3.5 4.8 7 1.5 11.8 1.5 C15.5 1.5 18.2 3.5 20 7 C21.8 3.5 24.5 1.5 28.2 1.5 C33 1.5 36.5 4.8 36.5 9.5 C36.5 17 30 24 20 35 Z"
          fill="url(#puffyRedGrad)"
        />
        {/* Soft specular glossy curved highlight */}
        <path
          d="M 9 6.5 C 10.5 4 13.5 3.5 15.5 4.5 C 14 5.5 12 7 11 9.5 C 9.8 9.5 9.2 8.5 9 6.5 Z"
          fill="#FFFFFF"
          opacity="0.82"
        />
        <ellipse
          cx="27.5"
          cy="5.5"
          rx="2.4"
          ry="1.4"
          fill="#FFFFFF"
          opacity="0.55"
          transform="rotate(15 27.5 5.5)"
        />
      </svg>
    </div>
  );
}

/** Backward compatible alias */
export const DualHeadingHeartRibbon = CentralDoubleHeartFrame;

/** Light, airy & elegant corner floral sprig with delicate cherry blossoms, tiny hanging buds & golden sparkles */
export function DelicateTopCornerSprig({
  corner = "top-left",
  className = "",
}: {
  corner?: "top-left" | "top-right";
  className?: string;
}) {
  const flipClass = corner === "top-right" ? "-scale-x-100" : "";
  return (
    <svg
      viewBox="0 0 200 160"
      className={`pointer-events-none select-none ${flipClass} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate wispy twigs */}
      <path
        d="M-4 6 C32 16, 75 38, 125 72"
        stroke="#8B5E52"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M28 20 C48 48, 54 82, 44 120"
        stroke="#8B5E52"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M72 40 C100 32, 132 28, 160 38"
        stroke="#8B5E52"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Tiny dangling stems with buds */}
      <path d="M46 75 C42 90, 48 105, 46 114" stroke="#8B5E52" strokeWidth="0.9" opacity="0.5" />
      <circle cx="46" cy="116" r="3.5" fill="#F8B4C2" stroke="#E88298" strokeWidth="0.5" />
      <path d="M96 58 C98 72, 106 82, 104 92" stroke="#8B5E52" strokeWidth="0.9" opacity="0.5" />
      <circle cx="104" cy="94" r="3" fill="#FAD0DC" stroke="#E88298" strokeWidth="0.5" />

      {/* Dainty olive leaves */}
      <ellipse cx="58" cy="28" rx="6" ry="3" fill="#A9B89A" opacity="0.6" transform="rotate(-20 58 28)" />
      <ellipse cx="108" cy="52" rx="7" ry="3" fill="#A9B89A" opacity="0.55" transform="rotate(18 108 52)" />
      <ellipse cx="36" cy="82" rx="6" ry="2.8" fill="#A9B89A" opacity="0.55" transform="rotate(38 36 82)" />

      {/* Dainty Blossom #1 */}
      <g transform="translate(24, 24) scale(0.65)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-11" rx="8" ry="11" fill="#FDE2EA" stroke="#EE9DB4" strokeWidth="0.6" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="4" fill="#E893A8" />
        <circle cx="0" cy="0" r="1.5" fill="#FFE79E" />
      </g>

      {/* Dainty Blossom #2 */}
      <g transform="translate(76, 42) scale(0.55)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-11" rx="8" ry="11" fill="#FFF0F4" stroke="#EE9DB4" strokeWidth="0.6" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="3.5" fill="#E893A8" />
        <circle cx="0" cy="0" r="1.3" fill="#FFE79E" />
      </g>

      {/* Dainty Blossom #3 */}
      <g transform="translate(124, 70) scale(0.48)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-11" rx="8" ry="11" fill="#FAD0DC" stroke="#EE9DB4" strokeWidth="0.6" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="3.5" fill="#E893A8" />
        <circle cx="0" cy="0" r="1.3" fill="#FFE79E" />
      </g>

      {/* Dainty Blossom #4 */}
      <g transform="translate(42, 114) scale(0.45)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-11" rx="8" ry="11" fill="#FDE2EA" stroke="#EE9DB4" strokeWidth="0.6" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="3.5" fill="#E893A8" />
        <circle cx="0" cy="0" r="1.3" fill="#FFE79E" />
      </g>

      {/* Golden sparkle stars */}
      <path d="M 60 16 Q 60 22 66 22 Q 60 22 60 28 Q 60 22 54 22 Q 60 22 60 16 Z" fill="#FFE79E" opacity="0.85" />
      <path d="M 135 48 Q 135 53 140 53 Q 135 53 135 58 Q 135 53 130 53 Q 135 53 135 48 Z" fill="#FFE79E" opacity="0.85" />
    </svg>
  );
}

/** Delicate Cherry Blossom & Baby's Breath Corner Branch */
export function CherryBlossomBranch({
  corner = "top-left",
  className = "",
}: {
  corner?: "top-left" | "top-right" | "bottom-right";
  className?: string;
}) {
  const flipClass =
    corner === "top-right"
      ? "-scale-x-100"
      : corner === "bottom-right"
      ? "-scale-x-100 -scale-y-100"
      : "";

  return (
    <svg
      viewBox="0 0 260 220"
      className={`pointer-events-none select-none ${flipClass} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate organic twigs */}
      <path
        d="M-8 14 C48 28, 108 58, 178 106"
        stroke="#7D5547"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M42 29 C72 68, 78 112, 64 166"
        stroke="#7D5547"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.68"
      />
      <path
        d="M95 56 C132 42, 172 34, 212 46"
        stroke="#7D5547"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M66 96 C96 108, 118 128, 134 150"
        stroke="#7D5547"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Soft sage-olive leaves */}
      <ellipse cx="78" cy="40" rx="10" ry="4.5" fill="#A9B89A" opacity="0.65" transform="rotate(-28 78 40)" />
      <ellipse cx="148" cy="72" rx="11" ry="4.5" fill="#A9B89A" opacity="0.6" transform="rotate(18 148 72)" />
      <ellipse cx="52" cy="116" rx="9" ry="4" fill="#A9B89A" opacity="0.58" transform="rotate(42 52 116)" />

      {/* Large Cherry Blossom #1 (top-left cluster) */}
      <g transform="translate(34, 34)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-13"
            rx="9"
            ry="13"
            fill="#FAD0DC"
            stroke="#EE9DB4"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="5" fill="#E893A8" />
        <circle cx="-2" cy="-2" r="1.4" fill="#FFE79E" />
        <circle cx="2.5" cy="-1.5" r="1.3" fill="#FFE79E" />
        <circle cx="0" cy="2.5" r="1.3" fill="#FFE79E" />
      </g>

      {/* Medium Cherry Blossom #2 */}
      <g transform="translate(106, 54) scale(0.84)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-12"
            rx="8.5"
            ry="12"
            fill="#FDE2EA"
            stroke="#F1ACC0"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#E389A0" />
        <circle cx="-1.5" cy="-1.5" r="1.2" fill="#FFE79E" />
        <circle cx="2" cy="1" r="1.2" fill="#FFE79E" />
      </g>

      {/* Medium Cherry Blossom #3 (lower twig) */}
      <g transform="translate(64, 134) scale(0.76)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-12"
            rx="8.5"
            ry="12"
            fill="#F8C2D2"
            stroke="#EB96AE"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#DC7D97" />
        <circle cx="0" cy="-1.5" r="1.3" fill="#FFE79E" />
      </g>

      {/* Small Cherry Blossom #4 */}
      <g transform="translate(174, 96) scale(0.62)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-11"
            rx="8"
            ry="11"
            fill="#FCE4EC"
            stroke="#F0AFC3"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4" fill="#E58EA5" />
      </g>

      {/* Delicate Baby's Breath Ivory Clusters */}
      {[
        { cx: 146, cy: 36, r: 4.5 },
        { cx: 158, cy: 29, r: 3.5 },
        { cx: 164, cy: 42, r: 4 },
        { cx: 196, cy: 48, r: 4.2 },
        { cx: 208, cy: 40, r: 3.4 },
        { cx: 118, cy: 132, r: 4 },
        { cx: 130, cy: 144, r: 3.5 },
        { cx: 56, cy: 168, r: 3.8 },
        { cx: 68, cy: 174, r: 3.2 },
        { cx: 22, cy: 84, r: 4.2 },
      ].map((b, i) => (
        <g key={i}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill="#FFFDF9" opacity="0.92" />
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.36} fill="#F3D089" opacity="0.85" />
        </g>
      ))}

      {/* Soft pink buds */}
      <circle cx="216" cy="48" r="3.5" fill="#F29EB6" />
      <circle cx="192" cy="112" r="3" fill="#F29EB6" />
      <circle cx="72" cy="184" r="3" fill="#F29EB6" />
    </svg>
  );
}

/**
 * Plush Knitted Pink Blanket Grounding & Fairy Light Strand across the bottom canvas
 * Seamlessly connects the German Shepherd mat to the Gift Box, with fairy lights and delicate floral sprigs
 */
export function KnittedBlanketFloor({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden select-none z-10 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="w-full h-24 sm:h-28 md:h-36 block"
      >
        <defs>
          <linearGradient id="blanketGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F9D4CD" stopOpacity="0" />
            <stop offset="28%" stopColor="#F6C3BC" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#F0ADA5" stopOpacity="0.85" />
            <stop offset="88%" stopColor="#E99990" stopOpacity="1" />
            <stop offset="100%" stopColor="#F8D1CC" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="blanketGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E7958C" stopOpacity="0.65" />
            <stop offset="85%" stopColor="#E7958C" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#F8D1CC" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="knitFairyHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4D0" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#FFE082" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFCA28" stopOpacity="0" />
          </radialGradient>
          <filter id="bottomFairyGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft sculpted waves of the knitted blanket extending across the floor */}
        <path
          d="M0 120 Q240 70, 520 105 T1020 100 Q1240 85, 1440 115 L1440 180 L0 180 Z"
          fill="url(#blanketGrad)"
        />
        <path
          d="M0 135 Q280 98, 560 125 T1080 120 Q1260 108, 1440 130 L1440 180 L0 180 Z"
          fill="url(#blanketGrad2)"
        />

        {/* Fairy light strand draped across the folds of the blanket */}
        <path
          d="M340 125 Q540 155, 740 132 T1120 130"
          stroke="#7A4F3E"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.5"
          fill="none"
        />

        {/* Warm star lights and bulbs along the blanket strand (~50% reduced glow) */}
        {[
          { x: 420, y: 138, delay: "0.2s" },
          { x: 520, y: 147, delay: "1.1s" },
          { x: 630, y: 141, delay: "1.8s" },
          { x: 740, y: 132, delay: "0.6s" },
          { x: 860, y: 133, delay: "2.3s" },
          { x: 970, y: 131, delay: "1.4s" },
          { x: 1070, y: 130, delay: "0.9s" },
        ].map((bulb, i) => (
          <g key={i} className="animate-twinkle" style={{ animationDelay: bulb.delay }}>
            <circle cx={bulb.x} cy={bulb.y} r="13" fill="url(#knitFairyHalo)" />
            {/* 4-point star sparkle */}
            <path
              d={`M ${bulb.x} ${bulb.y - 6} Q ${bulb.x} ${bulb.y} ${bulb.x + 6} ${bulb.y} Q ${bulb.x} ${bulb.y} ${bulb.x} ${bulb.y + 6} Q ${bulb.x} ${bulb.y} ${bulb.x - 6} ${bulb.y} Q ${bulb.x} ${bulb.y} ${bulb.x} ${bulb.y - 6} Z`}
              fill="#FFFDF0"
              filter="url(#bottomFairyGlow)"
            />
            <circle cx={bulb.x} cy={bulb.y} r="1.5" fill="#FFFFFF" />
          </g>
        ))}

        {/* Delicate baby's breath sprigs resting on the blanket between dog & gift */}
        {[
          { cx: 680, cy: 150 },
          { cx: 692, cy: 146 },
          { cx: 702, cy: 154 },
          { cx: 805, cy: 148 },
          { cx: 818, cy: 142 },
          { cx: 828, cy: 150 },
        ].map((pt, i) => (
          <g key={`bb-${i}`}>
            <circle cx={pt.cx} cy={pt.cy} r="3.2" fill="#FFFDF8" opacity="0.88" />
            <circle cx={pt.cx} cy={pt.cy} r="1.1" fill="#F4D288" opacity="0.8" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Checkered Gingham Washi Tape */
export function GinghamWashiTape({
  variant = "pink",
  className = "",
}: {
  variant?: "pink" | "orange" | "blush" | "cream" | "gold" | "lavender" | "peach";
  className?: string;
}) {
  const bgClass =
    variant === "orange"
      ? "washi-gingham-orange"
      : variant === "gold" || variant === "cream" || variant === "peach"
      ? "washi-gingham-gold"
      : "washi-gingham-pink";
  return (
    <div
      className={`absolute h-6 w-24 shadow-xs z-20 pointer-events-none select-none opacity-92 border-t border-b border-white/60 ${bgClass} ${className}`}
      style={{
        clipPath:
          "polygon(0 0, 96% 2%, 100% 5%, 98% 95%, 95% 100%, 3% 98%, 0 95%, 2% 5%)",
      }}
      aria-hidden="true"
    />
  );
}

/** Pink and White Diagonal Striped Washi Tape */
export function StripedWashiTape({
  className = "",
  variant = "pink",
}: {
  className?: string;
  variant?: "pink" | "gold";
}) {
  const stripeStyle =
    variant === "pink"
      ? "repeating-linear-gradient(45deg, #FF8EA8 0, #FF8EA8 8px, #FFFFFF 8px, #FFFFFF 16px)"
      : "repeating-linear-gradient(45deg, #F0C46B 0, #F0C46B 8px, #FFFFFF 8px, #FFFFFF 16px)";

  return (
    <div
      className={`absolute h-7 w-28 shadow-xs z-20 pointer-events-none select-none opacity-90 border-t border-b border-white/70 ${className}`}
      style={{
        clipPath:
          "polygon(0 0, 97% 2%, 100% 97%, 96% 100%, 2% 98%, 0% 95%)",
        backgroundImage: stripeStyle,
      }}
      aria-hidden="true"
    />
  );
}

/** Two delicate handwritten flourish underlines beneath the intro text */
export function IntroUnderlineFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 18"
      className={`pointer-events-none w-48 sm:w-56 text-burgundy/60 fill-none ${className}`}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        d="M10 6 C60 14, 160 14, 230 6"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M35 12 C80 18, 150 18, 205 12"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

/** Trail of warm rose-sepia paw prints across the lower scrapbook canvas matching reference */
export function DogPawTrailFloor({ className = "" }: { className?: string }) {
  const prints = [
    { x: "65.5%", y: "54.5%", rot: "35deg", scale: "0.85" },
    { x: "67%", y: "61%", rot: "30deg", scale: "0.9" },
    { x: "71.5%", y: "70%", rot: "40deg", scale: "0.88" },
    { x: "73.5%", y: "76%", rot: "28deg", scale: "0.95" },
    { x: "69.5%", y: "81%", rot: "20deg", scale: "0.88" },
    { x: "35.5%", y: "61.5%", rot: "15deg", scale: "0.8" },
    { x: "38.5%", y: "65.5%", rot: "24deg", scale: "0.85" },
  ];

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-10 ${className}`}
      aria-hidden="true"
    >
      {prints.map((p, i) => (
        <div
          key={i}
          className="absolute text-[#9B505B]/38"
          style={{
            left: p.x,
            top: p.y,
            transform: `rotate(${p.rot}) scale(${p.scale})`,
          }}
        >
          <PawPrint className="w-5 h-5 drop-shadow-xs" />
        </div>
      ))}
    </div>
  );
}

/** Special Edition Postage Stamp (Top Right) */
export function SpecialEditionStamp({
  title = "SPECIAL EDITION",
  subtitle = "EST. MEMORIES",
  className = "",
}: {
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center p-1.5 sm:p-2 bg-[#FFF7F3]/95 border-2 border-dashed border-[#A84355]/55 rounded-xs select-none pointer-events-none rotate-2 ${className}`}
      style={{
        boxShadow: "0 4px 12px rgba(74, 21, 33, 0.1)",
      }}
      aria-hidden="true"
    >
      <div className="border border-[#A84355]/30 px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-center flex flex-col items-center">
        <span className="font-sans text-[8px] sm:text-[10px] font-bold tracking-[0.14em] text-[#7D2234] uppercase whitespace-nowrap">
          {title}
        </span>
        <span className="text-[#B83850] text-[11px] sm:text-xs leading-none my-0.5 sm:my-1">
          ♡
        </span>
        <span className="font-sans text-[7px] sm:text-[8.5px] italic tracking-[0.12em] text-[#7D2234]/80 uppercase whitespace-nowrap">
          {subtitle}
        </span>
      </div>
    </div>
  );
}

/** Gentle drifting confetti effect for celebrations */
export function ConfettiShower() {
  const colors = [
    "bg-blush",
    "bg-rose",
    "bg-butter",
    "bg-lavender",
    "bg-peach",
    "bg-[#DFC390]",
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: 60 }).map((_, i) => (
        <span
          key={i}
          className={`animate-confetti absolute top-0 block ${colors[i % colors.length]} ${
            i % 2 === 0 ? "rounded-full" : "rounded-xs"
          }`}
          style={{
            left: `${(i * 17) % 98}%`,
            width: `${6 + (i % 4) * 3}px`,
            height: `${8 + (i % 3) * 4}px`,
            animationDuration: `${3.2 + (i % 5) * 0.4}s`,
            animationDelay: `${(i % 12) * 0.08}s`,
            opacity: 0.9,
          }}
        />
      ))}
    </div>
  );
}

/** Handcrafted realistic Pink Wax Seal with Jute Twine Bow & Baby's Breath */
export function PinkWaxSeal({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 145"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxBaseGrad" cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#F8ACB6" />
          <stop offset="35%" stopColor="#E57A88" />
          <stop offset="75%" stopColor="#C95362" />
          <stop offset="100%" stopColor="#A83948" />
        </radialGradient>
        <radialGradient id="waxInnerGrad" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#EE8795" />
          <stop offset="60%" stopColor="#D25C6C" />
          <stop offset="100%" stopColor="#B34251" />
        </radialGradient>
        <filter id="waxShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#3D2D27" floodOpacity="0.25" />
        </filter>
        <filter id="embossBevel" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="-1" dy="-1" stdDeviation="0.6" floodColor="#FFAFBA" floodOpacity="0.8" result="hi" />
          <feDropShadow dx="1.2" dy="1.4" stdDeviation="0.8" floodColor="#6E1E28" floodOpacity="0.6" result="sh" />
          <feMerge>
            <feMergeNode in="sh" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="hi" />
          </feMerge>
        </filter>
      </defs>

      {/* 1. Baby's Breath floral sprigs fanning out behind the seal */}
      <g opacity="0.95">
        <path d="M78 80 C60 55, 38 42, 22 28" stroke="#7A8D6E" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M50 48 C42 40, 32 38, 18 42" stroke="#7A8D6E" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M62 62 C55 52, 50 40, 44 26" stroke="#7A8D6E" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M40 38 C34 26, 28 18, 16 14" stroke="#7A8D6E" strokeWidth="1.2" strokeLinecap="round" />
        
        {[
          { cx: 20, cy: 26, r: 4 },
          { cx: 28, cy: 22, r: 3.2 },
          { cx: 16, cy: 40, r: 4.2 },
          { cx: 24, cy: 44, r: 3.5 },
          { cx: 42, cy: 24, r: 4 },
          { cx: 48, cy: 18, r: 3.2 },
          { cx: 14, cy: 12, r: 3.8 },
          { cx: 22, cy: 8, r: 3 },
          { cx: 34, cy: 34, r: 3.6 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r={pt.r} fill="#FFFDF8" />
            <circle cx={pt.cx} cy={pt.cy} r={pt.r * 0.32} fill="#F3D488" opacity="0.9" />
          </g>
        ))}
      </g>

      {/* 2. Jute Twine Ribbon Bow tied under the wax seal */}
      <g stroke="#9C7753" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M82 86 C58 92, 34 82, 38 68 C42 56, 68 72, 82 85" stroke="#B08963" strokeWidth="3.2" />
        <path d="M82 86 C58 92, 34 82, 38 68 C42 56, 68 72, 82 85" stroke="#7D5838" strokeWidth="1" strokeDasharray="3 2" />

        <path d="M86 86 C110 92, 134 82, 130 68 C126 56, 100 72, 86 85" stroke="#B08963" strokeWidth="3.2" />
        <path d="M86 86 C110 92, 134 82, 130 68 C126 56, 100 72, 86 85" stroke="#7D5838" strokeWidth="1" strokeDasharray="3 2" />

        <path d="M80 88 C70 105, 54 120, 48 132" stroke="#B08963" strokeWidth="2.8" />
        <path d="M88 88 C98 106, 116 122, 126 135" stroke="#B08963" strokeWidth="2.8" />
      </g>

      {/* 3. The Pink Wax Seal */}
      <g filter="url(#waxShadow)">
        <path
          d="M84 40 C98 39, 109 43, 118 52 C127 61, 130 73, 128 85 C125 98, 118 108, 106 116 C94 124, 78 126, 66 121 C54 116, 44 107, 41 94 C38 82, 42 70, 50 60 C58 50, 70 41, 84 40 Z"
          fill="url(#waxBaseGrad)"
        />

        <path
          d="M62 52 C72 45, 88 43, 102 46 C112 48, 120 54, 124 64"
          stroke="#FFC2CB"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M48 88 C46 98, 54 108, 64 114 C76 120, 92 120, 102 114"
          stroke="#7A222E"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.4"
        />

        <circle cx="84" cy="82" r="28" fill="url(#waxInnerGrad)" stroke="#B54453" strokeWidth="1.5" />
        <circle cx="84" cy="82" r="27" stroke="#FFAAB6" strokeWidth="0.8" opacity="0.6" fill="none" />

        <path
          d="M84 94 C80 90, 68 78, 68 72 C68 67, 72 63, 78 63 C81 63, 83 65, 84 67 C85 65, 87 63, 90 63 C96 63, 100 67, 100 72 C100 78, 88 90, 84 94 Z"
          fill="#D96373"
          stroke="#B03A4A"
          strokeWidth="1.2"
          filter="url(#embossBevel)"
        />
      </g>
    </svg>
  );
}

/** Delicate Cherry Blossom sprig with twine ribbon tied to Polaroid corner */
export function PolaroidFlowerSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 110"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="petalPinkGrad" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFF0F5" />
          <stop offset="50%" stopColor="#FBB9C9" />
          <stop offset="100%" stopColor="#EB88A0" />
        </radialGradient>
        <filter id="sprigShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#3D2D27" floodOpacity="0.18" />
        </filter>
      </defs>

      <g filter="url(#sprigShadow)">
        <path d="M25 85 C38 68, 52 48, 68 28" stroke="#754E40" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M42 60 C52 50, 60 44, 76 42" stroke="#754E40" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M34 72 C42 78, 48 84, 54 94" stroke="#754E40" strokeWidth="1.4" strokeLinecap="round" />

        <ellipse cx="48" cy="48" rx="8" ry="3.5" fill="#A4B594" opacity="0.8" transform="rotate(-35 48 48)" />
        <ellipse cx="62" cy="58" rx="7" ry="3.2" fill="#A4B594" opacity="0.75" transform="rotate(25 62 58)" />

        <g transform="translate(70, 26)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-9"
              rx="6.5"
              ry="9.5"
              fill="url(#petalPinkGrad)"
              stroke="#E8829C"
              strokeWidth="0.5"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="3.2" fill="#D86782" />
          <circle cx="-1" cy="-1" r="1" fill="#FFE28A" />
          <circle cx="1.2" cy="0.8" r="1" fill="#FFE28A" />
        </g>

        <g transform="translate(80, 42) scale(0.75)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-8"
              rx="5.8"
              ry="8.5"
              fill="url(#petalPinkGrad)"
              stroke="#E8829C"
              strokeWidth="0.5"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="2.8" fill="#D86782" />
          <circle cx="0" cy="-0.8" r="0.9" fill="#FFE28A" />
        </g>

        <g stroke="#9C7753" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M28 82 C16 76, 12 66, 20 62 C26 60, 32 72, 30 82" stroke="#B08963" strokeWidth="2.4" />
          <path d="M30 82 C42 76, 46 66, 38 62 C32 60, 26 72, 28 82" stroke="#B08963" strokeWidth="2.4" />
          <path d="M26 84 C22 92, 16 100, 12 106" stroke="#B08963" strokeWidth="2" />
          <path d="M32 84 C36 94, 40 102, 44 108" stroke="#B08963" strokeWidth="2" />
          <ellipse cx="29" cy="83" rx="2.5" ry="2" fill="#8C6542" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

/** Natural handcrafted heart doodle variants for scrapbook pages */
export function ScrapbookHeartDoodle({
  variant = "swirl",
  className = "",
}: {
  variant?: "swirl" | "double" | "sparkle" | "arrow" | "open";
  className?: string;
}) {
  if (variant === "swirl") {
    return (
      <svg
        viewBox="0 0 120 50"
        className={`pointer-events-none fill-none stroke-current select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M12 28 C28 20, 42 32, 54 26 M66 26 C78 20, 92 32, 108 26"
          strokeWidth="1.4"
          strokeDasharray="3 3.5"
          strokeLinecap="round"
        />
        <path
          d="M60 34 C52 26, 44 14, 60 7 C76 14, 68 26, 60 34 Z"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="18" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  if (variant === "double") {
    return (
      <svg
        viewBox="0 0 60 55"
        className={`pointer-events-none fill-none stroke-current select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M26 38 C18 30, 8 18, 16 10 C24 2, 28 12, 26 16 C24 12, 28 2, 36 10 C44 18, 34 30, 26 38 Z"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38 48 C32 42, 24 32, 30 26 C36 20, 40 27, 38 30 C36 27, 40 20, 46 26 C52 32, 44 42, 38 48 Z"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (variant === "sparkle") {
    return (
      <svg
        viewBox="0 0 60 60"
        className={`pointer-events-none fill-none stroke-current select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M28 46 C20 38, 8 24, 16 14 C24 4, 30 16, 28 20 C26 16, 32 4, 40 14 C48 24, 36 38, 28 46 Z"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M48 20 Q48 26 54 26 Q48 26 48 32 Q48 26 42 26 Q48 26 48 20 Z"
          fill="currentColor"
          strokeWidth="0"
          opacity="0.8"
        />
        <circle cx="16" cy="42" r="1.2" fill="currentColor" opacity="0.6" />
      </svg>
    );
  }

  if (variant === "arrow") {
    return (
      <svg
        viewBox="0 0 90 40"
        className={`pointer-events-none fill-none stroke-current select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M8 20 C30 35, 55 12, 75 22"
          strokeWidth="1.6"
          strokeDasharray="3.5 3.5"
          strokeLinecap="round"
        />
        <path d="M68 18 L76 22 L70 28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M8 20 C6 17, 3 13, 6 10 C9 7, 10 11, 8 13 C7 11, 10 7, 13 10 C16 13, 11 17, 8 20 Z"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      className={`pointer-events-none fill-none stroke-current select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M20 34 C14 28, 4 17, 10 9 C16 1, 20 10, 20 13 C20 10, 24 1, 30 9 C36 17, 26 28, 20 34 Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   SCRAPBOOK CARD DOUBLE-LINE BORDER & FLOURISHES (IMAGE 3)
   - Distinct double-line rose-pink border with rounded corners
   - Inner stitched detail line
   - Top & bottom decorative flourishes (ribbon bows, heart flourishes, paw prints)
───────────────────────────────────────────────────────────── */
export function ScrapbookFrameBorder({
  topFlourish = "bow",
  bottomFlourish = "heart",
  cornerBow = "none",
  className = "",
}: {
  topFlourish?: "bow" | "clean";
  bottomFlourish?: "heart" | "paw-heart" | "none";
  cornerBow?: "top-right" | "none";
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 select-none overflow-visible z-10 ${className}`}
      aria-hidden="true"
    >
      {/* Responsive Double-Line Rose-Pink Border with Rounded Corners */}
      <div className="absolute inset-2.5 sm:inset-3.5 rounded-[28px] border-[2px] border-[#E67590] shadow-[0_2px_6px_rgba(122,34,59,0.1)] pointer-events-none">
        {/* Inner Stitched Detail Line */}
        <div className="absolute inset-1.5 sm:inset-2 rounded-[22px] border border-dashed border-[#F08CA5]/80 pointer-events-none" />
      </div>

      {/* Top Center Flourish: Pink Satin Ribbon Bow */}
      {topFlourish === "bow" && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[45%] z-20">
          <svg viewBox="0 0 100 55" className="w-18 sm:w-22 h-auto drop-shadow-sm" fill="none">
            <defs>
              <linearGradient id="frameBowSatin" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFAEC2" />
                <stop offset="35%" stopColor="#F56F8E" />
                <stop offset="70%" stopColor="#E23E62" />
                <stop offset="100%" stopColor="#A81938" />
              </linearGradient>
            </defs>
            {/* Tails */}
            <path
              d="M 44 26 C 34 38, 22 46, 10 52 C 18 50, 26 44, 30 36 C 36 26, 42 22, 46 22 Z"
              fill="url(#frameBowSatin)"
              opacity="0.95"
            />
            <path
              d="M 56 26 C 66 38, 78 46, 90 52 C 82 50, 74 44, 70 36 C 64 26, 58 22, 54 22 Z"
              fill="url(#frameBowSatin)"
              opacity="0.95"
            />
            {/* Left loop */}
            <path
              d="M 48 20 C 35 6, 8 6, 12 24 C 15 36, 38 32, 48 24 Z"
              fill="url(#frameBowSatin)"
              stroke="#B52544"
              strokeWidth="0.8"
            />
            <path d="M 22 16 C 30 20, 38 21, 44 21" stroke="#FFE2EA" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            {/* Right loop */}
            <path
              d="M 52 20 C 65 6, 92 6, 88 24 C 85 36, 62 32, 52 24 Z"
              fill="url(#frameBowSatin)"
              stroke="#B52544"
              strokeWidth="0.8"
            />
            <path d="M 78 16 C 70 20, 62 21, 56 21" stroke="#FFE2EA" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            {/* Center knot */}
            <ellipse cx="50" cy="22" rx="6.5" ry="5.5" fill="url(#frameBowSatin)" stroke="#B52544" strokeWidth="0.8" />
            <ellipse cx="48.5" cy="20" rx="3" ry="1.8" fill="#FFF0F4" opacity="0.65" />
          </svg>
        </div>
      )}

      {/* Corner Bow (Upper-Right for Memories Gallery) */}
      {cornerBow === "top-right" && (
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-20 pointer-events-none">
          <svg viewBox="0 0 110 90" className="w-20 sm:w-26 md:w-30 h-auto drop-shadow-sm" fill="none">
            <defs>
              <linearGradient id="cornerBowSatin" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFAEC2" />
                <stop offset="35%" stopColor="#F56F8E" />
                <stop offset="70%" stopColor="#E23E62" />
                <stop offset="100%" stopColor="#A81938" />
              </linearGradient>
            </defs>
            {/* Long flowing ribbon streamers */}
            <path
              d="M 46 32 C 30 50, 16 66, 6 86 C 14 80, 24 70, 32 58 C 40 44, 46 36, 50 32 Z"
              fill="url(#cornerBowSatin)"
              opacity="0.95"
            />
            <path
              d="M 58 32 C 72 48, 86 64, 98 84 C 92 76, 82 66, 76 54 C 68 42, 62 36, 58 32 Z"
              fill="url(#cornerBowSatin)"
              opacity="0.95"
            />
            {/* Left loop */}
            <path
              d="M 50 26 C 36 10, 12 12, 16 30 C 20 42, 42 38, 50 28 Z"
              fill="url(#cornerBowSatin)"
              stroke="#B52544"
              strokeWidth="0.8"
            />
            <path d="M 26 22 C 34 26, 42 27, 48 27" stroke="#FFE2EA" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            {/* Right loop */}
            <path
              d="M 54 26 C 68 10, 92 12, 88 30 C 84 42, 62 38, 54 28 Z"
              fill="url(#cornerBowSatin)"
              stroke="#B52544"
              strokeWidth="0.8"
            />
            <path d="M 78 22 C 70 26, 62 27, 56 27" stroke="#FFE2EA" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            {/* Center knot */}
            <ellipse cx="52" cy="28" rx="7" ry="6" fill="url(#cornerBowSatin)" stroke="#B52544" strokeWidth="0.8" />
            <ellipse cx="50" cy="26" rx="3.5" ry="2" fill="#FFF0F4" opacity="0.65" />
          </svg>
        </div>
      )}

      {/* Bottom Center Flourish: Heart with Wings */}
      {bottomFlourish === "heart" && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[50%] z-20 bg-[#FAD7E0] px-3 py-0.5 rounded-full border border-[#E67590]/50">
          <svg viewBox="0 0 90 28" className="w-18 sm:w-22 h-auto text-[#D64567]" fill="none" stroke="currentColor">
            <path d="M6 14 C18 10, 32 18, 40 14" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M84 14 C72 10, 58 18, 50 14" strokeWidth="1.6" strokeLinecap="round" />
            <path
              d="M45 22 C41 18, 35 12, 38 7 C41 2, 45 6, 45 8 C45 6, 49 2, 52 7 C55 12, 49 18, 45 22 Z"
              strokeWidth="1.8"
              fill="#F9D4DD"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* Bottom Center Flourish: Paw Print with Heart Wings */}
      {bottomFlourish === "paw-heart" && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[50%] z-20 bg-[#FAD7E0] px-4 py-0.5 rounded-full border border-[#E67590]/50 flex items-center gap-1.5 text-[#B83253]">
          <svg viewBox="0 0 32 20" className="w-7 h-auto" fill="none" stroke="currentColor">
            <path d="M4 10 C10 6, 18 14, 24 10" strokeWidth="1.4" strokeLinecap="round" />
            <path
              d="M26 12 C24 9, 21 6, 23 4 C25 2, 27 5, 27 6 C27 5, 29 2, 31 4 C33 6, 30 9, 28 12 Z"
              strokeWidth="1.2"
              fill="#F9D4DD"
            />
          </svg>
          <PawPrint className="w-4 h-4 text-[#8C233C]" />
          <svg viewBox="0 0 32 20" className="w-7 h-auto -scale-x-100" fill="none" stroke="currentColor">
            <path d="M4 10 C10 6, 18 14, 24 10" strokeWidth="1.4" strokeLinecap="round" />
            <path
              d="M26 12 C24 9, 21 6, 23 4 C25 2, 27 5, 27 6 C27 5, 29 2, 31 4 C33 6, 30 9, 28 12 Z"
              strokeWidth="1.2"
              fill="#F9D4DD"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

/**
 * Hanging Wooden Tag with Paw Print (Top-Left of Favourite Human)
 * Matches top-left of IMAGE 3
 */
export function HangingPawTag({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none z-20 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 70 120" className="w-14 sm:w-16 md:w-18 h-auto drop-shadow-sm" fill="none">
        <defs>
          <linearGradient id="woodTagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF9F2" />
            <stop offset="50%" stopColor="#F5E4D4" />
            <stop offset="100%" stopColor="#E8CDB8" />
          </linearGradient>
          <linearGradient id="tagBowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFAEC2" />
            <stop offset="50%" stopColor="#F06585" />
            <stop offset="100%" stopColor="#BA2444" />
          </linearGradient>
        </defs>

        {/* Twine String hanging down */}
        <path d="M 35 18 L 35 48" stroke="#8D6246" strokeWidth="1.4" strokeDasharray="3 1.5" />

        {/* Pink Ribbon Bow at top */}
        <g transform="translate(35, 16)">
          <path d="M -2 0 C -12 -8, -26 -6, -24 6 C -22 14, -8 10, -2 3 Z" fill="url(#tagBowGrad)" />
          <path d="M 2 0 C 12 -8, 26 -6, 24 6 C 22 14, 8 10, 2 3 Z" fill="url(#tagBowGrad)" />
          <path d="M -4 4 C -10 12, -14 20, -18 24" stroke="#BA2444" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 4 4 C 10 12, 14 20, 18 24" stroke="#BA2444" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="0" cy="1" rx="4" ry="3.5" fill="url(#tagBowGrad)" />
        </g>

        {/* Wooden Tag Body */}
        <g transform="translate(14, 46) rotate(4)">
          {/* Tag shape */}
          <path
            d="M 6 0 L 36 0 C 40 0, 42 2, 42 6 L 42 54 C 42 58, 38 62, 34 62 L 8 62 C 4 62, 0 58, 0 54 L 0 6 C 0 2, 2 0, 6 0 Z"
            fill="url(#woodTagGrad)"
            stroke="#9C7355"
            strokeWidth="1.4"
          />
          {/* Inner stitched border */}
          <path
            d="M 6 3 L 36 3 C 38 3, 39 4, 39 6 L 39 52 C 39 55, 36 58, 33 58 L 9 58 C 6 58, 3 55, 3 52 L 3 6 C 3 4, 4 3, 6 3 Z"
            fill="none"
            stroke="#B58D6E"
            strokeWidth="0.8"
            strokeDasharray="2.5 1.5"
            opacity="0.8"
          />
          {/* Tag hole */}
          <circle cx="21" cy="7" r="2.8" fill="#F4D2B8" stroke="#8D6246" strokeWidth="1.2" />

          {/* Burned dark burgundy/brown paw print in tag center */}
          <g transform="translate(21, 35) scale(0.95)" fill="#68251B">
            <ellipse cx="-7" cy="-9" rx="2.5" ry="3.2" transform="rotate(-18 -7 -9)" />
            <ellipse cx="-2.5" cy="-12" rx="2.4" ry="3.4" transform="rotate(-6 -2.5 -12)" />
            <ellipse cx="2.5" cy="-12" rx="2.4" ry="3.4" transform="rotate(6 2.5 -12)" />
            <ellipse cx="7" cy="-9" rx="2.5" ry="3.2" transform="rotate(18 7 -9)" />
            <path d="M 0 -3 C -4.5 -3, -8.5 0, -8 4.5 C -7.5 8, -3.5 11, 0 11 C 3.5 11, 7.5 8, 8 4.5 C 8.5 0, 4.5 -3, 0 -3 Z" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Hanging Wooden Heart Tag with Paw Print (Top-Right of Favourite Human)
 * Matches top-right of IMAGE 3
 */
export function HangingHeartTag({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none z-20 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 80 125" className="w-16 sm:w-18 md:w-20 h-auto drop-shadow-sm" fill="none">
        <defs>
          <linearGradient id="heartWoodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF9F2" />
            <stop offset="50%" stopColor="#F5E4D4" />
            <stop offset="100%" stopColor="#E8CDB8" />
          </linearGradient>
          <linearGradient id="tagBowGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFAEC2" />
            <stop offset="50%" stopColor="#F06585" />
            <stop offset="100%" stopColor="#BA2444" />
          </linearGradient>
        </defs>

        {/* Twine string */}
        <path d="M 40 18 L 40 45" stroke="#8D6246" strokeWidth="1.4" strokeDasharray="3 1.5" />

        {/* Pink Ribbon Bow */}
        <g transform="translate(40, 16)">
          <path d="M -2 0 C -12 -8, -26 -6, -24 6 C -22 14, -8 10, -2 3 Z" fill="url(#tagBowGrad2)" />
          <path d="M 2 0 C 12 -8, 26 -6, 24 6 C 22 14, 8 10, 2 3 Z" fill="url(#tagBowGrad2)" />
          <path d="M -4 4 C -10 12, -14 20, -18 24" stroke="#BA2444" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 4 4 C 10 12, 14 20, 18 24" stroke="#BA2444" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="0" cy="1" rx="4" ry="3.5" fill="url(#tagBowGrad2)" />
        </g>

        {/* Wooden Heart Tag */}
        <g transform="translate(40, 75) rotate(-3)">
          {/* Heart shape */}
          <path
            d="M 0 32 C -18 20, -32 4, -28 -14 C -24 -30, -4 -30, 0 -16 C 4 -30, 24 -30, 28 -14 C 32 4, 18 20, 0 32 Z"
            fill="url(#heartWoodGrad)"
            stroke="#9C7355"
            strokeWidth="1.4"
          />
          {/* Inner dashed line */}
          <path
            d="M 0 27 C -15 16, -27 3, -24 -11 C -20 -24, -4 -24, 0 -12 C 4 -24, 20 -24, 24 -11 C 27 3, 15 16, 0 27 Z"
            fill="none"
            stroke="#B58D6E"
            strokeWidth="0.8"
            strokeDasharray="2.5 1.5"
            opacity="0.8"
          />
          {/* Top hole */}
          <circle cx="0" cy="-22" r="2.6" fill="#F4D2B8" stroke="#8D6246" strokeWidth="1.1" />

          {/* Burned paw print in center */}
          <g transform="translate(0, 4) scale(0.85)" fill="#68251B">
            <ellipse cx="-6" cy="-8" rx="2.2" ry="2.8" transform="rotate(-18 -6 -8)" />
            <ellipse cx="-2.2" cy="-11" rx="2.2" ry="3" transform="rotate(-6 -2.2 -11)" />
            <ellipse cx="2.2" cy="-11" rx="2.2" ry="3" transform="rotate(6 2.2 -11)" />
            <ellipse cx="6" cy="-8" rx="2.2" ry="2.8" transform="rotate(18 6 -8)" />
            <path d="M 0 -3 C -4 -3, -7.5 0, -7 4 C -6.5 7, -3 9.5 0 9.5 C 3 9.5, 6.5 7, 7 4 C 7.5 0, 4 -3, 0 -3 Z" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Butterfly with Dotted Trail Looping to Cream Envelope with Heart Seal
 * Matches right side of Favourite Human in IMAGE 3
 */
export function ButterflyWithEnvelopeTrail({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none z-20 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 130" className="w-32 sm:w-40 md:w-44 h-auto drop-shadow-sm" fill="none">
        <defs>
          <linearGradient id="butterflyWing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFA6BD" />
            <stop offset="50%" stopColor="#F57291" />
            <stop offset="100%" stopColor="#D93658" />
          </linearGradient>
          <linearGradient id="envelopeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="100%" stopColor="#F5ECE1" />
          </linearGradient>
        </defs>

        {/* Dotted looping flight trail */}
        <path
          d="M 32 30 C 50 18, 68 28, 62 48 C 55 68, 25 64, 20 86 C 16 102, 38 108, 68 102"
          stroke="#E0708D"
          strokeWidth="1.4"
          strokeDasharray="3 3.5"
          strokeLinecap="round"
        />

        {/* Fluttering Pink Butterfly */}
        <g transform="translate(30, 26) rotate(-18)">
          {/* Left top wing */}
          <path d="M 0 0 C -8 -16, -26 -14, -22 0 C -18 10, -6 6, 0 0 Z" fill="url(#butterflyWing)" opacity="0.92" />
          {/* Left bottom wing */}
          <path d="M 0 2 C -8 6, -18 16, -12 22 C -6 26, -2 14, 0 2 Z" fill="url(#butterflyWing)" opacity="0.85" />
          {/* Right top wing */}
          <path d="M 0 0 C 8 -16, 26 -14, 22 0 C 18 10, 6 6, 0 0 Z" fill="url(#butterflyWing)" opacity="0.92" />
          {/* Right bottom wing */}
          <path d="M 0 2 C 8 6, 18 16, 12 22 C 6 26, 2 14, 0 2 Z" fill="url(#butterflyWing)" opacity="0.85" />
          {/* Body & Antennae */}
          <ellipse cx="0" cy="2" rx="1.5" ry="9" fill="#751A32" />
          <path d="M -0.5 -7 C -3 -12, -6 -14, -8 -13" stroke="#751A32" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M 0.5 -7 C 3 -12, 6 -14, 8 -13" stroke="#751A32" strokeWidth="0.9" strokeLinecap="round" />
        </g>

        {/* Cream Envelope with Red Heart Seal */}
        <g transform="translate(70, 72) rotate(10)">
          {/* Envelope Body */}
          <rect
            x="0"
            y="0"
            width="58"
            height="38"
            rx="3"
            fill="url(#envelopeGrad)"
            stroke="#D6C5B2"
            strokeWidth="1"
            filter="drop-shadow(0 2px 4px rgba(61,45,39,0.12))"
          />
          {/* Envelope back folds */}
          <path d="M 0 0 L 29 20 L 58 0" stroke="#E0CFC0" strokeWidth="1" fill="#FDF7EE" opacity="0.9" />
          <path d="M 0 38 L 22 17" stroke="#E0CFC0" strokeWidth="0.8" />
          <path d="M 58 38 L 36 17" stroke="#E0CFC0" strokeWidth="0.8" />

          {/* Red Heart Seal in Center */}
          <g transform="translate(29, 18) scale(1.1)">
            <path
              d="M 0 6 C -3.5 3, -7 -1, -7 -5 C -7 -8.5, -3.5 -10, 0 -7 C 3.5 -10, 7 -8.5, 7 -5 C 7 -1, 3.5 3, 0 6 Z"
              fill="#D4203D"
              stroke="#A81028"
              strokeWidth="0.6"
            />
            <circle cx="-2" cy="-5" r="1.1" fill="#FFAEC0" opacity="0.8" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Vintage Pink Instant Camera with Tiny Heart Detail (IMAGE 3 Bottom-Left)
 * Explicit requirement: Replaces book illustrations with a small, cute vintage pink instant camera!
 */
export function VintagePinkInstantCamera({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none z-20 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 145" className="w-20 sm:w-24 md:w-28 lg:w-30 h-auto drop-shadow-md" fill="none">
        <defs>
          <linearGradient id="cameraBodyPink" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFB3C6" />
            <stop offset="45%" stopColor="#F77D9B" />
            <stop offset="90%" stopColor="#EA5779" />
            <stop offset="100%" stopColor="#C93254" />
          </linearGradient>
          <linearGradient id="cameraFaceCream" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="60%" stopColor="#FBF2E6" />
            <stop offset="100%" stopColor="#F2DFCB" />
          </linearGradient>
          <radialGradient id="cameraLensRing" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#554448" />
            <stop offset="55%" stopColor="#2E1C22" />
            <stop offset="90%" stopColor="#1A0D11" />
            <stop offset="100%" stopColor="#0D0407" />
          </radialGradient>
          <radialGradient id="cameraGlassShine" cx="35%" cy="30%" r="55%">
            <stop offset="0%" stopColor="#7CD5F5" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#2E668A" stopOpacity="0.6" />
            <stop offset="85%" stopColor="#122533" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#050C12" />
          </radialGradient>
          <filter id="cameraDropShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#4A1220" floodOpacity="0.28" />
          </filter>
        </defs>

        <g transform="translate(18, 16) rotate(-2)" filter="url(#cameraDropShadow)">
          {/* Instant Photo emerging from top slot */}
          <g transform="translate(32, -8) rotate(3)">
            <rect x="0" y="0" width="56" height="34" rx="2" fill="#FFFFFF" stroke="#E2D2C2" strokeWidth="1" />
            <rect x="5" y="5" width="46" height="20" rx="1" fill="#FCE4EC" />
            <circle cx="28" cy="15" r="5" fill="#F48FB1" opacity="0.6" />
          </g>

          {/* Camera Main Body */}
          <rect
            x="0"
            y="12"
            width="122"
            height="96"
            rx="18"
            fill="url(#cameraBodyPink)"
            stroke="#B82848"
            strokeWidth="1.6"
          />

          {/* Shutter Button on top left */}
          <rect x="18" y="5" width="16" height="9" rx="3" fill="#D6385B" stroke="#A81A38" strokeWidth="1.2" />
          <ellipse cx="26" cy="7" rx="6" ry="2" fill="#FFAEC0" />

          {/* Flash / Sensor ridge on top right */}
          <rect x="88" y="7" width="20" height="7" rx="2.5" fill="#E8486D" stroke="#A81A38" strokeWidth="1" />

          {/* Cream Faceplate / Grip Section */}
          <rect
            x="8"
            y="20"
            width="106"
            height="80"
            rx="14"
            fill="url(#cameraFaceCream)"
            stroke="#DBC4AE"
            strokeWidth="1"
          />

          {/* Viewfinder Window on top right of faceplate */}
          <rect x="86" y="27" width="18" height="13" rx="3" fill="#3D272E" stroke="#26141A" strokeWidth="1.2" />
          <rect x="89" y="30" width="12" height="7" rx="1.5" fill="#60A5FA" opacity="0.85" />
          <path d="M 90 31 L 96 35" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

          {/* Flash Window with Prism Facets */}
          <circle cx="24" cy="34" r="7.5" fill="#FFEDB3" stroke="#CCA43B" strokeWidth="1" />
          <circle cx="24" cy="34" r="4.5" fill="#FFFBEA" />

          {/* Big Classic Center Lens */}
          <g transform="translate(61, 62)">
            {/* Outer metallic stepped bezel */}
            <circle cx="0" cy="0" r="29" fill="#E23E64" stroke="#9E1834" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="26" fill="#FAD1DC" />
            <circle cx="0" cy="0" r="24" fill="url(#cameraLensRing)" stroke="#1A0A0E" strokeWidth="1" />
            <circle cx="0" cy="0" r="19" fill="#180C10" />
            <circle cx="0" cy="0" r="15" fill="url(#cameraGlassShine)" />

            {/* Lens reflections */}
            <ellipse cx="-5" cy="-6" rx="6" ry="3" fill="#FFFFFF" opacity="0.75" transform="rotate(-35 -5 -6)" />
            <ellipse cx="6" cy="6" rx="3" ry="1.5" fill="#8CE0FF" opacity="0.6" transform="rotate(-35 6 6)" />
            <circle cx="0" cy="0" r="2.5" fill="#0A1822" />
          </g>

          {/* Tiny Red Heart Emblem on Front Body (User Requirement!) */}
          <g transform="translate(26, 78) scale(1.15)">
            <path
              d="M 0 5 C -2.5 2.5, -5 -0.5, -5 -3.5 C -5 -6.5, -2.5 -8, 0 -5.5 C 2.5 -8, 5 -6.5, 5 -3.5 C 5 -0.5, 2.5 2.5, 0 5 Z"
              fill="#E01D42"
              stroke="#A30E2A"
              strokeWidth="0.6"
            />
            <circle cx="-1.5" cy="-3.5" r="0.9" fill="#FFAEC0" />
          </g>

          {/* Subtle Vintage Serif Typography on faceplate */}
          <text x="20" y="58" fontFamily="serif" fontSize="7" fontStyle="italic" fill="#8F5E4B" opacity="0.8">
            memories
          </text>
        </g>

        {/* Two Mini Polaroid Prints overlapping on the floor next to camera base matching reference */}
        <g transform="translate(110, 88) rotate(14)">
          {/* Mini Polaroid Underneath */}
          <g transform="translate(-8, -4) rotate(-18)">
            <rect x="0" y="0" width="28" height="34" rx="1.5" fill="#FFFFFF" stroke="#D8C2AA" strokeWidth="0.8" />
            <rect x="2.5" y="2.5" width="23" height="23" fill="#FCE4EC" />
            <circle cx="14" cy="14" r="4" fill="#F48FB1" opacity="0.6" />
          </g>
          {/* Mini Polaroid On Top with Cute Pink Heart */}
          <rect x="0" y="0" width="30" height="36" rx="1.5" fill="#FFFFFF" stroke="#D8C2AA" strokeWidth="0.8" />
          <rect x="3" y="3" width="24" height="24" fill="#FFF5F7" />
          {/* Heart icon inside mini photo */}
          <path
            d="M 15 20 C 11.5 16.5, 8 13, 8 9.5 C 8 6.5, 11 5, 13.5 5 C 15 5, 15 7, 15 7 C 15 7, 15 5, 16.5 5 C 19 5, 22 6.5, 22 9.5 C 22 13, 18.5 16.5, 15 20 Z"
            fill="#E0284F"
            opacity="0.85"
          />
        </g>

        {/* Delicate Cherry Blossom Sprig beside the camera base */}
        <g transform="translate(132, 116)">
          <ellipse cx="12" cy="-4" rx="7" ry="3" fill="#8FA87F" transform="rotate(25 12 -4)" />
          {/* Main Blossom */}
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-8"
              rx="5"
              ry="8.5"
              fill="#FDE4EB"
              stroke="#E87D96"
              strokeWidth="0.5"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="3" fill="#D64869" />
          <circle cx="-0.8" cy="-0.8" r="0.9" fill="#FFE28A" />
        </g>
      </svg>
    </div>
  );
}

/** Realistic Wooden Clothespin / Peg for Hanging Polaroids */
export function WoodenClothespin({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 52"
      className={`w-4 sm:w-5 h-auto drop-shadow-[0_2px_5px_rgba(61,45,39,0.32)] select-none pointer-events-none ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id="woodGrainClip" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E6BA8E" />
          <stop offset="30%" stopColor="#D9A876" />
          <stop offset="65%" stopColor="#C89562" />
          <stop offset="100%" stopColor="#AD7B47" />
        </linearGradient>
        <linearGradient id="metalSpringClip" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="50%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
      {/* Left Wooden Leg */}
      <path
        d="M 5 0 L 10 0 L 9 20 L 10 52 L 6 52 L 4 20 Z"
        fill="url(#woodGrainClip)"
        stroke="#8A5A2B"
        strokeWidth="0.8"
      />
      {/* Right Wooden Leg */}
      <path
        d="M 14 0 L 19 0 L 20 20 L 18 52 L 14 52 L 15 20 Z"
        fill="url(#woodGrainClip)"
        stroke="#8A5A2B"
        strokeWidth="0.8"
      />
      {/* Inner Gap Shadow */}
      <line x1="12" y1="2" x2="12" y2="48" stroke="#683E15" strokeWidth="0.6" opacity="0.6" />
      {/* Metal Spring Coil */}
      <rect x="7" y="16" width="10" height="9" rx="2" fill="url(#metalSpringClip)" stroke="#334155" strokeWidth="0.8" />
      <circle cx="12" cy="20.5" r="3.2" stroke="#1E293B" strokeWidth="1" fill="none" />
      <path d="M 6 18 L 18 23" stroke="#F1F5F9" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

/** Cute Sitting German Shepherd Line-Art Doodle matching reference image */
export function GermanShepherdLineArtDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={`select-none pointer-events-none drop-shadow-xs ${className}`}
      fill="none"
      stroke="#7B1A30"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Excitement ticks above head */}
      <line x1="58" y1="20" x2="52" y2="12" strokeWidth="2.2" />
      <line x1="72" y1="16" x2="72" y2="7" strokeWidth="2.2" />
      <line x1="86" y1="20" x2="92" y2="12" strokeWidth="2.2" />

      {/* Floating Red Hearts with white gloss highlight */}
      {/* Heart above dog */}
      <g transform="translate(114, 34) scale(0.95) rotate(14)">
        <path
          d="M 0 7 C -4 3, -8 -1, -8 -6 C -8 -10, -3 -12, 0 -8 C 3 -12, 8 -10, 8 -6 C 8 -1, 4 3, 0 7 Z"
          fill="#E0284F"
          stroke="#991532"
          strokeWidth="1"
        />
        <circle cx="-2.5" cy="-6" r="1.3" fill="#FFFFFF" opacity="0.8" />
      </g>
      {/* Heart near chest */}
      <g transform="translate(40, 96) scale(0.75) rotate(-15)">
        <path
          d="M 0 7 C -4 3, -8 -1, -8 -6 C -8 -10, -3 -12, 0 -8 C 3 -12, 8 -10, 8 -6 C 8 -1, 4 3, 0 7 Z"
          fill="#E0284F"
          stroke="#991532"
          strokeWidth="1"
        />
        <circle cx="-2.5" cy="-6" r="1.3" fill="#FFFFFF" opacity="0.8" />
      </g>

      {/* Tail dashed motion line */}
      <path
        d="M 124 105 C 136 98, 142 86, 138 72"
        stroke="#D94E6E"
        strokeWidth="1.8"
        strokeDasharray="3 3"
        fill="none"
      />

      {/* Dog Body Fill for soft contrast against background */}
      <path
        d="M 52 46 C 46 30, 48 16, 55 14 C 62 12, 66 26, 68 38 C 76 34, 88 34, 94 38 C 96 26, 100 12, 107 14 C 114 16, 116 30, 110 46 C 116 54, 118 64, 116 74 C 114 84, 118 100, 126 108 C 132 114, 134 126, 128 132 C 122 138, 108 136, 104 130 C 100 124, 98 114, 96 108 L 94 134 L 82 134 L 84 98 L 74 134 L 62 134 L 66 94 C 58 92, 52 82, 52 74 C 44 70, 36 62, 38 52 C 40 44, 48 44, 52 46 Z"
        fill="#FFFFFF"
        opacity="0.95"
        stroke="none"
      />

      {/* Left Perky German Shepherd Ear */}
      <path
        d="M 52 46 C 46 30, 48 16, 55 14 C 62 12, 66 26, 68 38"
        strokeWidth="2.5"
      />
      <path d="M 53 38 C 53 26, 56 19, 58 19 C 60 19, 64 27, 64 36" fill="#FCE4EC" stroke="#E87D96" strokeWidth="1" />

      {/* Right Perky German Shepherd Ear */}
      <path
        d="M 94 38 C 96 26, 100 12, 107 14 C 114 16, 116 30, 110 46"
        strokeWidth="2.5"
      />
      <path d="M 98 36 C 98 27, 102 19, 104 19 C 106 19, 110 25, 110 38" fill="#FCE4EC" stroke="#E87D96" strokeWidth="1" />

      {/* Head Top & Crown Curve */}
      <path d="M 68 38 C 76 34, 86 34, 94 38" strokeWidth="2.4" />
      <path d="M 66 44 C 54 44, 38 48, 38 56 C 38 64, 46 68, 54 70" strokeWidth="2.4" />
      <path d="M 94 44 C 102 46, 110 54, 112 66 C 114 76, 112 86, 108 94" strokeWidth="2.4" />

      {/* Dark German Shepherd Muzzle / Nose Patch */}
      <path
        d="M 38 54 C 42 50, 48 52, 50 58 C 48 63, 42 65, 38 62 Z"
        fill="#661324"
        stroke="#661324"
        strokeWidth="1.6"
      />
      {/* Smiling Mouth */}
      <path d="M 46 62 C 48 65, 52 67, 56 64" strokeWidth="2.2" strokeLinecap="round" />

      {/* Sweet Eye */}
      <ellipse cx="62" cy="50" rx="3.5" ry="4.5" fill="#661324" stroke="none" />
      <circle cx="61" cy="48.5" r="1.4" fill="#FFFFFF" />

      {/* Neck & Red Collar */}
      <path d="M 52 70 C 58 74, 82 74, 94 70" stroke="#E0284F" strokeWidth="3.4" strokeLinecap="round" />
      {/* Gold Collar Charm Tag */}
      <circle cx="72" cy="75" r="3.2" fill="#FFC107" stroke="#B8860B" strokeWidth="0.9" />

      {/* Front Left Leg */}
      <path d="M 66 74 L 64 134 C 64 137, 74 137, 74 134 L 76 96" strokeWidth="2.5" />
      {/* Front Right Leg */}
      <path d="M 80 84 L 82 134 C 82 137, 92 137, 92 134 L 92 98" strokeWidth="2.5" />

      {/* Chest Curve & Back */}
      <path d="M 54 70 C 50 82, 54 96, 64 102" strokeWidth="2.4" />
      <path d="M 94 70 C 104 78, 108 92, 106 106" strokeWidth="2.5" />

      {/* Hind Leg (Sitting) */}
      <path
        d="M 106 104 C 114 106, 126 114, 126 124 C 126 132, 116 136, 106 134 C 98 132, 94 126, 94 120"
        strokeWidth="2.5"
      />

      {/* Bushy Wagging Tail */}
      <path
        d="M 118 114 C 128 112, 142 106, 146 94 C 148 86, 144 84, 138 88 C 132 92, 122 106, 114 116"
        fill="#FCE4EC"
        strokeWidth="2.5"
      />

      {/* German Shepherd Saddle / Spot Accent on Back */}
      <path
        d="M 96 74 C 102 82, 104 94, 100 102 C 94 100, 88 94, 86 86 Z"
        fill="#7B1A30"
        opacity="0.32"
        stroke="none"
      />
    </svg>
  );
}

/** Folded Love Envelope with 3D Red Heart Seal */
export function EnvelopeWithHeartSeal({ className = "" }: { className?: string }) {
  return (
    <div className={`select-none pointer-events-none drop-shadow-[0_4px_12px_rgba(61,45,39,0.16)] ${className}`}>
      <svg viewBox="0 0 110 75" className="w-24 sm:w-28 md:w-32 h-auto" fill="none">
        <defs>
          <linearGradient id="envBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="50%" stopColor="#FBF2E6" />
            <stop offset="100%" stopColor="#F5E4D3" />
          </linearGradient>
          <linearGradient id="envFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF8F0" />
            <stop offset="100%" stopColor="#F0DCB8" />
          </linearGradient>
          <radialGradient id="envSealGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF7A8E" />
            <stop offset="30%" stopColor="#F03358" />
            <stop offset="75%" stopColor="#C4183C" />
            <stop offset="100%" stopColor="#7D0922" />
          </radialGradient>
        </defs>
        {/* Envelope Body */}
        <rect x="4" y="6" width="102" height="64" rx="5" fill="url(#envBodyGrad)" stroke="#D8C2AA" strokeWidth="1.2" />
        {/* Interior Fold Lines */}
        <path d="M 4 70 L 48 38 L 4 6" stroke="#D8C2AA" strokeWidth="1" opacity="0.6" />
        <path d="M 106 70 L 62 38 L 106 6" stroke="#D8C2AA" strokeWidth="1" opacity="0.6" />
        <path d="M 4 70 L 106 70 L 55 34 Z" fill="#F8ECE0" stroke="#D8C2AA" strokeWidth="1" />
        {/* Top Folded Flap */}
        <path d="M 4 6 L 106 6 L 55 42 Z" fill="url(#envFlapGrad)" stroke="#D8C2AA" strokeWidth="1.2" />
        {/* 3D Red Heart Wax Seal */}
        <g transform="translate(55, 38)">
          <path
            d="M 0 14 C -9 7, -15 0, -15 -6 C -15 -13, -7 -16, 0 -10 C 7 -16, 15 -13, 15 -6 C 15 0, 9 7, 0 14 Z"
            fill="url(#envSealGrad)"
            stroke="#9E1231"
            strokeWidth="1"
            filter="drop-shadow(0 2px 4px rgba(74,21,33,0.3))"
          />
          <path
            d="M -7 -10 C -11 -7, -12 -3, -11 0"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>
      </svg>
    </div>
  );
}

/** Torn/Folded Paper Corner with Peek-a-boo Pink Heart */
export function TornCornerFoldWithHeart({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none z-20 ${className}`}>
      <svg viewBox="0 0 70 70" className="w-14 sm:w-16 h-14 sm:h-16" fill="none">
        <defs>
          <linearGradient id="curlShadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(61,45,39,0.22)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <linearGradient id="flapPaper" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="70%" stopColor="#F7E6D8" />
            <stop offset="100%" stopColor="#ECCFBD" />
          </linearGradient>
        </defs>
        {/* Underneath exposed corner area */}
        <path d="M 0 0 L 70 0 L 70 70 Z" fill="#FFFDF9" opacity="0.95" />
        {/* Little Heart inside the exposed corner */}
        <g transform="translate(48, 22) scale(0.9) rotate(15)">
          <path
            d="M 0 8 C -6 3, -10 -2, -10 -7 C -10 -12, -5 -14, 0 -9 C 5 -14, 10 -12, 10 -7 C 10 -2, 6 3, 0 8 Z"
            fill="none"
            stroke="#D64869"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
        {/* Curled flap with deckled edge and shadow */}
        <path d="M 0 0 Q 32 38, 70 70 L 0 70 Z" fill="url(#curlShadow)" opacity="0.4" />
        <path
          d="M 0 0 C 14 8, 26 24, 38 38 C 50 50, 62 60, 70 70 L 6 68 Z"
          fill="url(#flapPaper)"
          stroke="#D8C2AA"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/** Illustrated Pink Retro Camera with Heart Lens */
export function ScrapbookCameraIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 48"
      className={`inline-block select-none pointer-events-none align-middle ${className}`}
      fill="none"
      stroke="#B83253"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Top shutter bump */}
      <path d="M 18 10 L 22 4 L 38 4 L 42 10" fill="#FCE4EC" />
      {/* Flash / Viewfinder */}
      <circle cx="46" cy="18" r="2.5" fill="#B83253" />
      {/* Camera Body */}
      <rect x="4" y="10" width="52" height="34" rx="8" fill="#FFF0F5" stroke="#B83253" strokeWidth="2.2" />
      {/* Outer Lens */}
      <circle cx="28" cy="27" r="11" fill="#FFFFFF" stroke="#B83253" strokeWidth="2" />
      {/* Inner Heart in Lens */}
      <path
        d="M 28 32 C 24 29, 21 26, 21 23 C 21 20, 24 18, 28 21 C 32 18, 35 20, 35 23 C 35 26, 32 29, 28 32 Z"
        fill="#E0284F"
        stroke="#B83253"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Delicate Cherry Blossom Floral Sprig for bottom of Note Paper */
export function CherryBlossomSprigBottomNote({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 45" className={`select-none pointer-events-none drop-shadow-xs ${className}`} fill="none">
      {/* Curved green stem */}
      <path d="M 10 32 Q 50 18, 90 28 Q 115 34, 132 20" stroke="#7E9670" strokeWidth="1.8" strokeLinecap="round" />
      {/* Small side leaf sprigs */}
      <path d="M 32 24 C 28 16, 36 12, 42 18 C 38 22, 34 24, 32 24 Z" fill="#98B289" stroke="#68805B" strokeWidth="0.8" />
      <path d="M 76 22 C 78 12, 90 12, 92 20 C 86 24, 80 24, 76 22 Z" fill="#98B289" stroke="#68805B" strokeWidth="0.8" />
      <path d="M 112 28 C 118 20, 126 22, 124 30 C 118 32, 114 30, 112 28 Z" fill="#98B289" stroke="#68805B" strokeWidth="0.8" />
      {/* Blossom 1 (Left) */}
      <g transform="translate(48, 22)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-6.5" rx="4" ry="6.5" fill="#FFE2EC" stroke="#E87D96" strokeWidth="0.6" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="2.4" fill="#D63A5E" />
        <circle cx="-0.6" cy="-0.6" r="0.8" fill="#FFE58F" />
      </g>
      {/* Blossom 2 (Center-Right - slightly larger) */}
      <g transform="translate(86, 24) scale(1.15)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-6.5" rx="4" ry="6.5" fill="#FFF0F5" stroke="#E87D96" strokeWidth="0.6" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="2.4" fill="#D63A5E" />
        <circle cx="-0.6" cy="-0.6" r="0.8" fill="#FFE58F" />
      </g>
      {/* Tiny bud */}
      <circle cx="120" cy="20" r="3" fill="#F48FB1" stroke="#E87D96" strokeWidth="0.6" />
    </svg>
  );
}

/** Delicate Pink Flying Butterfly with Dotted Trail */
export function FlyingButterflyAccent({
  className = "",
  direction = "right",
}: {
  className?: string;
  direction?: "left" | "right";
}) {
  return (
    <svg
      viewBox="0 0 70 50"
      className={`select-none pointer-events-none drop-shadow-xs ${className} ${direction === "left" ? "-scale-x-100" : ""}`}
      fill="none"
    >
      {/* Dotted motion trail */}
      <path
        d="M 6 42 Q 18 15, 34 28 Q 42 35, 48 24"
        stroke="#E66585"
        strokeWidth="1.5"
        strokeDasharray="2.5 3"
        strokeLinecap="round"
      />
      {/* Butterfly */}
      <g transform="translate(48, 22) rotate(15)">
        {/* Upper Wing */}
        <path
          d="M 0 0 C 4 -14, 16 -16, 18 -8 C 20 -2, 12 4, 0 0 Z"
          fill="#FFB3C6"
          stroke="#C22E54"
          strokeWidth="0.9"
        />
        {/* Lower Wing */}
        <path
          d="M 0 0 C 6 2, 14 6, 12 12 C 10 16, 2 10, 0 0 Z"
          fill="#FFCCD8"
          stroke="#C22E54"
          strokeWidth="0.8"
        />
        {/* Antennae */}
        <path d="M 0 -2 C -2 -6, -4 -7, -6 -7" stroke="#8A1838" strokeWidth="0.8" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="0" cy="0" rx="1.4" ry="4" fill="#8A1838" transform="rotate(-15)" />
      </g>
    </svg>
  );
}

/** Hanging Twine Clothesline with Satin Ribbon Bows at Ends and Center Heart Clip */
export function HangingClotheslineWithBows({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 overflow-visible z-20 select-none ${className}`} aria-hidden="true">
      {/* Hanging Twine Cord spanning across */}
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="w-full h-16 sm:h-20 drop-shadow-xs"
        fill="none"
      >
        <defs>
          <linearGradient id="twineFiber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A67C52" />
            <stop offset="30%" stopColor="#C49B71" />
            <stop offset="70%" stopColor="#A67C52" />
            <stop offset="100%" stopColor="#8C6239" />
          </linearGradient>
        </defs>
        {/* Sagging twine cord */}
        <path
          d="M 30 20 Q 300 48, 600 52 Q 900 48, 1170 20"
          stroke="url(#twineFiber)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Twisted cord texture */}
        <path
          d="M 30 20 Q 300 48, 600 52 Q 900 48, 1170 20"
          stroke="#68472B"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          opacity="0.5"
        />
      </svg>

      {/* Left Satin Ribbon Bow Anchor */}
      <div className="absolute -top-3 left-1 sm:left-3 z-30">
        <svg viewBox="0 0 100 85" className="w-16 sm:w-22 md:w-26 h-auto drop-shadow-md" fill="none">
          <defs>
            <linearGradient id="leftAnchorBowSatin" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFAEC2" />
              <stop offset="35%" stopColor="#F56F8E" />
              <stop offset="70%" stopColor="#E23E62" />
              <stop offset="100%" stopColor="#A81938" />
            </linearGradient>
          </defs>
          {/* Streamers */}
          <path d="M 46 32 C 30 50, 16 66, 6 82 C 14 76, 24 66, 32 54 C 40 42, 46 34, 50 32 Z" fill="url(#leftAnchorBowSatin)" />
          <path d="M 58 32 C 70 48, 82 64, 94 80 C 88 72, 80 62, 74 52 C 66 40, 62 34, 58 32 Z" fill="url(#leftAnchorBowSatin)" />
          {/* Loops */}
          <path d="M 50 26 C 36 10, 12 12, 16 30 C 20 42, 42 38, 50 28 Z" fill="url(#leftAnchorBowSatin)" stroke="#B52544" strokeWidth="0.8" />
          <path d="M 54 26 C 68 10, 92 12, 88 30 C 84 42, 62 38, 54 28 Z" fill="url(#leftAnchorBowSatin)" stroke="#B52544" strokeWidth="0.8" />
          <ellipse cx="52" cy="28" rx="6.5" ry="5.5" fill="url(#leftAnchorBowSatin)" stroke="#B52544" strokeWidth="0.8" />
          <ellipse cx="50.5" cy="26" rx="3.2" ry="1.8" fill="#FFF0F4" opacity="0.65" />
        </svg>
      </div>

      {/* Right Satin Ribbon Bow Anchor */}
      <div className="absolute -top-3 right-1 sm:right-3 z-30">
        <svg viewBox="0 0 100 85" className="w-16 sm:w-22 md:w-26 h-auto drop-shadow-md" fill="none">
          <defs>
            <linearGradient id="rightAnchorBowSatin" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFAEC2" />
              <stop offset="35%" stopColor="#F56F8E" />
              <stop offset="70%" stopColor="#E23E62" />
              <stop offset="100%" stopColor="#A81938" />
            </linearGradient>
          </defs>
          {/* Streamers */}
          <path d="M 46 32 C 30 50, 16 66, 6 82 C 14 76, 24 66, 32 54 C 40 42, 46 34, 50 32 Z" fill="url(#rightAnchorBowSatin)" />
          <path d="M 58 32 C 70 48, 82 64, 94 80 C 88 72, 80 62, 74 52 C 66 40, 62 34, 58 32 Z" fill="url(#rightAnchorBowSatin)" />
          {/* Loops */}
          <path d="M 50 26 C 36 10, 12 12, 16 30 C 20 42, 42 38, 50 28 Z" fill="url(#rightAnchorBowSatin)" stroke="#B52544" strokeWidth="0.8" />
          <path d="M 54 26 C 68 10, 92 12, 88 30 C 84 42, 62 38, 54 28 Z" fill="url(#rightAnchorBowSatin)" stroke="#B52544" strokeWidth="0.8" />
          <ellipse cx="52" cy="28" rx="6.5" ry="5.5" fill="url(#rightAnchorBowSatin)" stroke="#B52544" strokeWidth="0.8" />
          <ellipse cx="50.5" cy="26" rx="3.2" ry="1.8" fill="#FFF0F4" opacity="0.65" />
        </svg>
      </div>

      {/* Center Heart Pin / Clip */}
      <div className="absolute top-8 sm:top-10 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
        <svg viewBox="0 0 32 36" className="w-6 sm:w-7 h-auto drop-shadow-sm" fill="none">
          <defs>
            <radialGradient id="pinHeartGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FF7A8E" />
              <stop offset="30%" stopColor="#F03358" />
              <stop offset="75%" stopColor="#C4183C" />
              <stop offset="100%" stopColor="#7D0922" />
            </radialGradient>
          </defs>
          {/* Metal pin */}
          <line x1="16" y1="14" x2="16" y2="34" stroke="#8E9AA8" strokeWidth="2.2" strokeLinecap="round" />
          {/* 3D Red Heart Head */}
          <path
            d="M 16 22 C 11 17, 5 11, 5 6 C 5 1.5, 9.5 0, 13.5 0 C 16 0, 16 3, 16 3 C 16 3, 16 0, 18.5 0 C 22.5 0, 27 1.5, 27 6 C 27 11, 21 17, 16 22 Z"
            fill="url(#pinHeartGrad)"
            stroke="#9E1231"
            strokeWidth="0.8"
          />
          <ellipse cx="11.5" cy="3.5" rx="2.5" ry="1.2" fill="#FFFFFF" opacity="0.75" />
        </svg>
      </div>
    </div>
  );
}

/** Open Storybook Icon with Heart in pages for Timeline Header */
export function OpenBookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 45" className={`inline-block select-none pointer-events-none drop-shadow-sm ${className}`} fill="none">
      <defs>
        <linearGradient id="bookCoverGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9E2A45" />
          <stop offset="100%" stopColor="#631325" />
        </linearGradient>
        <linearGradient id="bookPageGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F7EADB" />
        </linearGradient>
      </defs>
      {/* Book Cover Base */}
      <path d="M 6 36 Q 35 44, 64 36 L 64 34 Q 35 42, 6 34 Z" fill="#D4AF37" />
      <path d="M 4 34 Q 35 42, 66 34 L 66 31 Q 35 39, 4 31 Z" fill="url(#bookCoverGrad)" />
      {/* Left Page Leaf */}
      <path d="M 35 12 Q 20 8, 7 14 L 7 32 Q 20 26, 35 30 Z" fill="url(#bookPageGrad)" stroke="#D8C2AA" strokeWidth="1" />
      {/* Right Page Leaf */}
      <path d="M 35 12 Q 50 8, 63 14 L 63 32 Q 50 26, 35 30 Z" fill="url(#bookPageGrad)" stroke="#D8C2AA" strokeWidth="1" />
      {/* Book Spine Center */}
      <line x1="35" y1="12" x2="35" y2="30" stroke="#B83850" strokeWidth="1.6" />
      {/* Little Red Heart in Center */}
      <path
        d="M 35 22 C 32 19, 28 17, 28 14 C 28 11.5, 30.5 10, 32.5 10 C 34 10, 35 11, 35 11 C 35 11, 36 10, 37.5 10 C 39.5 10, 42 11.5, 42 14 C 42 17, 38 19, 35 22 Z"
        fill="#E0284F"
        stroke="#9E1231"
        strokeWidth="0.6"
      />
    </svg>
  );
}

/** Timeline Circular Node Badge with Golden Rim & Icon */
export function TimelineNodeBadge({
  icon,
  className = "",
}: {
  icon: "heart" | "coffee" | "pin" | "pumpkin" | "headphones";
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-full shadow-[0_4px_12px_rgba(74,21,33,0.22)] select-none pointer-events-none ${className}`}
      style={{
        background: "radial-gradient(circle at 35% 30%, #C43855, #8A1A32 70%, #5E0D20 100%)",
        border: "2.5px solid #E6C587",
      }}
    >
      {/* Gold Inner Ring */}
      <div className="absolute inset-0.5 rounded-full border border-[#FFF0D0]/50 pointer-events-none" />

      {icon === "heart" && (
        <svg viewBox="0 0 24 24" className="w-5 sm:w-6 h-5 sm:h-6 fill-white drop-shadow-xs">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )}

      {icon === "coffee" && (
        <svg viewBox="0 0 24 24" className="w-5 sm:w-6 h-5 sm:h-6 fill-none stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" fill="white" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      )}

      {icon === "pin" && (
        <svg viewBox="0 0 24 24" className="w-5 sm:w-6 h-5 sm:h-6 fill-white drop-shadow-xs">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      )}

      {icon === "pumpkin" && (
        <svg viewBox="0 0 24 24" className="w-5 sm:w-6 h-5 sm:h-6 fill-[#FFA040] stroke-[#FFF0D0]" strokeWidth="1">
          <path d="M12 2 C13 1, 14 3, 14 5 C15 5, 20 7, 20 13 C20 19, 15 22, 12 22 C9 22, 4 19, 4 13 C4 7, 9 5, 10 5 C10 3, 11 1, 12 2 Z" />
          <circle cx="9" cy="11" r="1.5" fill="#4A101A" />
          <circle cx="15" cy="11" r="1.5" fill="#4A101A" />
          <path d="M 8 16 Q 12 19, 16 16" stroke="#4A101A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {icon === "headphones" && (
        <svg viewBox="0 0 24 24" className="w-5 sm:w-6 h-5 sm:h-6 fill-none stroke-white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" fill="white" />
        </svg>
      )}
    </div>
  );
}

/** Satin Ribbon Bow with Heart Jewel for Banner Top */
export function SatinRibbonBowWithJewel({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 70" className={`select-none pointer-events-none drop-shadow-md ${className}`} fill="none">
      <defs>
        <linearGradient id="bowSatinRuby" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF9EB5" />
          <stop offset="35%" stopColor="#E6587A" />
          <stop offset="70%" stopColor="#BF2E50" />
          <stop offset="100%" stopColor="#7E152E" />
        </linearGradient>
        <radialGradient id="heartJewelRuby" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFA6B8" />
          <stop offset="40%" stopColor="#EB2F56" />
          <stop offset="85%" stopColor="#A81534" />
          <stop offset="100%" stopColor="#5E091B" />
        </radialGradient>
      </defs>
      {/* Streamers */}
      <path d="M 64 28 C 48 44, 30 56, 12 66 C 24 62, 38 52, 48 40 C 56 30, 62 26, 66 26 Z" fill="url(#bowSatinRuby)" />
      <path d="M 76 28 C 92 44, 110 56, 128 66 C 116 62, 102 52, 92 40 C 84 30, 78 26, 74 26 Z" fill="url(#bowSatinRuby)" />
      {/* Loops */}
      <path d="M 68 24 C 48 6, 16 10, 24 30 C 30 44, 56 38, 68 26 Z" fill="url(#bowSatinRuby)" stroke="#A01D3B" strokeWidth="1" />
      <path d="M 72 24 C 92 6, 124 10, 116 30 C 110 44, 84 38, 72 26 Z" fill="url(#bowSatinRuby)" stroke="#A01D3B" strokeWidth="1" />
      {/* Faceted Heart Jewel in Center */}
      <g transform="translate(70, 24)">
        <path
          d="M 0 16 C -12 8, -18 0, -18 -8 C -18 -16, -9 -19, 0 -12 C 9 -19, 18 -16, 18 -8 C 18 0, 12 8, 0 16 Z"
          fill="url(#heartJewelRuby)"
          stroke="#E6C587"
          strokeWidth="2.2"
          filter="drop-shadow(0 2px 5px rgba(74,21,33,0.35))"
        />
        <path d="M -8 -12 C -13 -8, -14 -4, -13 0" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>
  );
}

/** Vintage Travel Airline Ticket Stub for Chapter 3 */
export function VintageTicketBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FFF9EE] border border-dashed border-[#B8860B]/60 rounded-xs shadow-xs rotate-[-8deg] select-none pointer-events-none ${className}`}
    >
      <span className="text-[#8B5A2B] text-xs font-bold tracking-widest font-sans">BOARDING PASS</span>
      <span className="text-[#B83850] text-sm">✈</span>
      <span className="text-[10px] text-[#8B5A2B]/75 font-mono">№ 777</span>
    </div>
  );
}

/** Flying Bat Silhouette Doodles for Halloween Chapter 4 */
export function FlyingBatDoodles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 25" className={`inline-block select-none pointer-events-none drop-shadow-xs fill-[#5A1525] ${className}`}>
      {/* Bat 1 */}
      <path d="M 12 14 C 8 8, 0 10, 2 15 C 6 15, 8 18, 12 18 C 14 18, 15 16, 16 14 C 17 16, 18 18, 20 18 C 24 18, 26 15, 30 15 C 32 10, 24 8, 20 14 C 18 11, 14 11, 12 14 Z" />
      {/* Bat 2 (smaller) */}
      <path d="M 42 8 C 39 4, 33 5, 34 9 C 37 9, 39 11, 42 11 C 43 11, 44 9.5, 45 8 C 46 9.5, 47 11, 48 11 C 51 11, 53 9, 56 9 C 57 5, 51 4, 48 8 C 47 6, 43 6, 42 8 Z" opacity="0.85" />
    </svg>
  );
}

/** Sticky Navigation Bar across Home (/), Memories (/memories), and Messages (/messages) */
export function ScrapbookNavbar({
  activeSection = "home",
}: {
  activeSection?: string;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;
  const [scrollSection, setScrollSection] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentSection =
    pathname === "/memories"
      ? "Memories"
      : pathname === "/messages"
        ? "Messages"
        : scrollSection;

  useEffect(() => {
    if (pathname !== "/") return;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 260) {
        setScrollSection("Home");
        return;
      }
      const sections = [
        { label: "Home", id: "world" },
        { label: "Chapters", id: "chapters" },
        { label: "Reasons", id: "reasons" },
        { label: "Surprise", id: "surprise" },
        { label: "Surprise", id: "finale" },
      ];
      for (let i = sections.length - 1; i >= 0; i--) {
        const item = sections[i];
        if (!item) continue;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setScrollSection(item.label);
          return;
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const navItems = [
    { label: "Home", href: "/", sectionId: "welcome" },
    { label: "Memories", href: "/memories", sectionId: null },
    { label: "Messages", href: "/messages", sectionId: null },
    { label: "Chapters", href: "/#chapters", sectionId: "chapters" },
    { label: "Reasons", href: "/#reasons", sectionId: "reasons" },
    { label: "Surprise", href: "/#surprise", sectionId: "surprise" },
  ];

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string,
    sectionId: string | null,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (!sectionId) {
      void navigate({ to: href as "/memories" | "/messages" });
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    void navigate({ to: "/" }).then(() => {
      if (sectionId === "welcome") {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full bg-[#FFF8F1]/94 backdrop-blur-md border-b border-[#642D3D]/18 shadow-[0_4px_20px_rgba(100,45,61,0.08)] select-none">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Monogram + Maya's Birthday */}
        <a
          href="/"
          onClick={(e) => handleNav(e, "/", "welcome")}
          className="group flex items-center gap-2.5 shrink-0 whitespace-nowrap transition-opacity hover:opacity-85"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#642D3D] text-[#FFF8F1] font-display italic text-sm font-medium border border-[#C6A36A]/60 shadow-[0_2px_8px_rgba(100,45,61,0.22)] transition-transform duration-300 group-hover:scale-105">
            {birthdayContent.home.recipientName.charAt(0)}
          </span>
          <span className="font-display italic text-[19px] sm:text-[21px] font-medium tracking-tight text-[#642D3D]">
            {birthdayContent.home.recipientName}&apos;s Birthday
          </span>
        </a>

        {/* Center Desktop Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const isActive = currentSection === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNav(e, item.href, item.sectionId)}
                className={`relative whitespace-nowrap rounded-full px-4 py-1.5 font-sans text-[13.5px] font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? "bg-[#642D3D] text-[#FFF8F1] shadow-[0_3px_12px_rgba(100,45,61,0.26)]"
                    : "text-[#80645D] hover:text-[#642D3D] hover:bg-[#E8C4C5]/45"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Surprise Box Heart Shortcut + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <a
            href="/#finale"
            onClick={(e) => handleNav(e, "/#finale", "finale")}
            aria-label="Jump to Final Surprise"
            title="Final Surprise"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#642D3D]/45 bg-[#FFF8F1] text-[#642D3D] transition-all hover:scale-105 hover:bg-[#642D3D] hover:text-[#FFF8F1]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M12 20.5s-7-4.5-9.2-8.8C1 8.1 3.3 4.5 7 4.5c2 0 3.7 1.1 5 2.8 1.3-1.7 3-2.8 5-2.8 3.7 0 6 3.6 4.2 7.2C19 16 12 20.5 12 20.5z" />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#642D3D]/40 bg-[#FFF8F1] text-[#642D3D] transition hover:bg-[#E8C4C5]/50 cursor-pointer"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" strokeWidth="2" fill="none" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" strokeWidth="2" fill="none" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Responsive Hamburger Menu Drawer (Mobile / Tablet) */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#C6A36A]/35 bg-[#FFF8F1]/98 px-4 py-3.5 shadow-lg"
        >
          <div className="mx-auto flex max-w-xl flex-wrap items-center justify-center gap-2">
            {navItems.map((item) => {
              const isActive = currentSection === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href, item.sectionId)}
                  className={`rounded-full px-4 py-2 text-center font-sans text-xs sm:text-sm font-medium transition-colors min-w-[96px] ${
                    isActive
                      ? "bg-[#642D3D] text-[#FFF8F1]"
                      : "bg-white text-[#642D3D] border border-[#E8C4C5] hover:bg-[#E8C4C5]/40"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

/** Layered Misty Pine Forest Silhouettes for Chapter sections */
export function PineForestMistySilhouette({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none w-full overflow-hidden select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        className="w-full h-24 sm:h-36 md:h-44 fill-current text-[#7B243B]/25"
      >
        {/* Distant mountain ridges */}
        <path d="M0 160 L0 80 Q160 30, 320 70 T640 40 T960 65 T1200 50 L1200 160 Z" opacity="0.3" />
        <path d="M0 160 L0 95 Q200 60, 420 90 T800 65 T1200 85 L1200 160 Z" opacity="0.5" />
        {/* Layered pine trees */}
        <g opacity="0.85">
          {/* Row of stylized pines */}
          {[15, 45, 80, 115, 150, 185, 230, 275, 320, 360, 410, 460, 510, 560, 610, 660, 710, 760, 810, 860, 910, 960, 1010, 1060, 1110, 1155, 1185].map((x, i) => {
            const h = 45 + (i % 5) * 12;
            const y = 160 - h;
            return (
              <polygon
                key={i}
                points={`${x},${y} ${x + 16},${160} ${x - 16},${160}`}
                className="fill-[#64172B]/35"
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}

/** Folded paper airplane with looped dashed trail */
export function PaperAirplaneWithTrail({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 140 60" className="w-28 sm:w-36 h-auto">
        <path
          d="M 5 45 Q 40 55, 70 35 T 105 30"
          fill="none"
          stroke="#B83855"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        {/* Paper airplane */}
        <g transform="translate(105, 18) rotate(15)">
          <polygon points="0,12 28,0 20,24" fill="#FCE3EC" stroke="#8A2B43" strokeWidth="1.5" />
          <polygon points="0,12 28,0 12,14" fill="#FFF9F2" stroke="#8A2B43" strokeWidth="1.5" />
          <polygon points="12,14 28,0 20,24" fill="#F4B8C5" stroke="#8A2B43" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

/** Retro Smiley Face Sticker */
export function SmileySticker({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center rounded-full bg-[#FFD54F] border-2 border-[#E6A817] shadow-xs select-none ${className}`}>
      <svg viewBox="0 0 32 32" className="w-full h-full p-1">
        {/* Eyes */}
        <ellipse cx="11" cy="12" rx="2" ry="3" fill="#4A1521" />
        <ellipse cx="21" cy="12" rx="2" ry="3" fill="#4A1521" />
        {/* Blush Cheeks */}
        <ellipse cx="8" cy="18" rx="2.5" ry="1.5" fill="#FF8A80" opacity="0.8" />
        <ellipse cx="24" cy="18" rx="2.5" ry="1.5" fill="#FF8A80" opacity="0.8" />
        {/* Smile */}
        <path d="M 10 18 Q 16 26, 22 18" fill="none" stroke="#4A1521" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/** Spiral Notebook Perforated Ring Binding Holes */
export function SpiralBindingHoles({ count = 8, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`flex items-center justify-around w-full px-4 select-none pointer-events-none ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="w-2.5 h-3.5 rounded-full bg-[#756A63] border border-[#524842] shadow-inner" />
          <div className="w-1.5 h-2 -mt-1 bg-gradient-to-b from-transparent to-[#423933]/30" />
        </div>
      ))}
    </div>
  );
}

/** Golden Crescent Moon with glittering stars */
export function CrescentMoonStars({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" className="w-10 sm:w-12 h-auto drop-shadow-xs">
        {/* Moon */}
        <path
          d="M 22 4 C 13 4, 6 11, 6 20 C 6 29, 13 36, 22 36 C 26 36, 30 34, 33 31 C 25 31, 18 24, 18 16 C 18 11, 20 7, 23 4 C 22.6 4, 22.3 4, 22 4 Z"
          fill="#FFD54F"
          stroke="#E6A817"
          strokeWidth="1.2"
        />
        {/* Star 1 */}
        <path
          d="M 28 8 L 29.5 12 L 33.5 13.5 L 29.5 15 L 28 19 L 26.5 15 L 22.5 13.5 L 26.5 12 Z"
          fill="#FFF4C2"
          stroke="#E6A817"
          strokeWidth="0.8"
        />
        {/* Star 2 */}
        <path
          d="M 33 22 L 34 24.5 L 36.5 25.5 L 34 26.5 L 33 29 L 32 26.5 L 29.5 25.5 L 32 24.5 Z"
          fill="#FFF4C2"
          stroke="#E6A817"
          strokeWidth="0.6"
        />
      </svg>
    </div>
  );
}

/** Golden Heart Padlock Badge for PIN-protected Letter */
export function HeartLockBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="w-full h-auto drop-shadow-md">
        {/* Shackle */}
        <path
          d="M 16 20 C 16 11, 32 11, 32 20"
          fill="none"
          stroke="#D4A745"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Heart Body */}
        <path
          d="M 24 44 C 14 36, 8 28, 8 22 C 8 16, 14 14, 18 17 C 22 20, 24 23, 24 23 C 24 23, 26 20, 30 17 C 34 14, 40 16, 40 22 C 40 28, 34 36, 24 44 Z"
          fill="url(#heartLockGrad)"
          stroke="#C59F59"
          strokeWidth="1.8"
        />
        {/* Keyhole */}
        <circle cx="24" cy="26" r="3.2" fill="#5A1525" />
        <path d="M 22.5 27 L 25.5 27 L 26 33 L 22 33 Z" fill="#5A1525" />
        {/* Gradients */}
        <defs>
          <linearGradient id="heartLockGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="45%" stopColor="#E5B247" />
            <stop offset="100%" stopColor="#B57B22" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** Vintage Feather Quill Pen */
export function FeatherQuillPen({ className = "" }: { className?: string }) {
  return (
    <div className={`select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 80 200" className="w-full h-auto drop-shadow-md">
        {/* Feather Quill Vane */}
        <path
          d="M 40 10 C 65 30, 75 80, 58 135 C 50 155, 42 165, 38 180 C 37 165, 25 140, 20 100 C 16 65, 28 25, 40 10 Z"
          fill="url(#quillGrad)"
          stroke="#D98A9E"
          strokeWidth="1.2"
        />
        {/* Feather Spine / Shaft */}
        <path
          d="M 40 8 Q 42 80, 38 188"
          fill="none"
          stroke="#B84A64"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Gold Nib */}
        <polygon points="38,188 35,198 41,198" fill="#E5B247" stroke="#9E6E1A" strokeWidth="0.8" />
        <line x1="38" y1="192" x2="38" y2="198" stroke="#5A1525" strokeWidth="0.8" />
        <defs>
          <linearGradient id="quillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0F3" />
            <stop offset="50%" stopColor="#F7C4D0" />
            <stop offset="100%" stopColor="#E292A6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** Fairy Angel with Translucent Glowing Wings, Wand & Magic Sparkles */
export function FairyAngel({ className = "" }: { className?: string }) {
  return (
    <div className={`relative select-none pointer-events-none animate-fairy-float ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 220" className="w-full h-auto drop-shadow-[0_0_20px_rgba(255,182,193,0.85)]">
        {/* Left Translucent Glowing Wing */}
        <g className="animate-wing-left">
          <path
            d="M 85 90 C 45 40, 10 65, 20 105 C 28 135, 60 120, 85 105 Z"
            fill="url(#wingGrad)"
            stroke="rgba(255, 230, 240, 0.9)"
            strokeWidth="1.5"
            opacity="0.88"
          />
          <path
            d="M 85 105 C 50 115, 25 140, 35 165 C 45 185, 75 155, 88 120 Z"
            fill="url(#wingGrad)"
            stroke="rgba(255, 230, 240, 0.85)"
            strokeWidth="1.2"
            opacity="0.8"
          />
        </g>

        {/* Right Translucent Glowing Wing */}
        <g className="animate-wing-right">
          <path
            d="M 115 90 C 155 40, 190 65, 180 105 C 172 135, 140 120, 115 105 Z"
            fill="url(#wingGrad)"
            stroke="rgba(255, 230, 240, 0.9)"
            strokeWidth="1.5"
            opacity="0.88"
          />
          <path
            d="M 115 105 C 150 115, 175 140, 165 165 C 155 185, 125 155, 112 120 Z"
            fill="url(#wingGrad)"
            stroke="rgba(255, 230, 240, 0.85)"
            strokeWidth="1.2"
            opacity="0.8"
          />
        </g>

        {/* Golden Halo */}
        <ellipse cx="100" cy="45" rx="18" ry="5.5" fill="none" stroke="#FFD700" strokeWidth="2.2" opacity="0.9" />

        {/* Fairy Body & Blush-Pink Dress */}
        <path
          d="M 92 100 Q 100 102, 108 100 L 126 175 C 115 184, 85 184, 74 175 Z"
          fill="url(#dressGrad)"
          stroke="#E28CA0"
          strokeWidth="1.2"
        />
        {/* Dress Frills */}
        <path
          d="M 74 175 Q 82 170, 90 176 T 106 176 T 122 175"
          fill="none"
          stroke="#FFF0F5"
          strokeWidth="2.5"
        />

        {/* Fairy Head & Hair */}
        <circle cx="100" cy="62" r="14" fill="#FDE3D8" />
        {/* Soft Golden/Auburn Hair */}
        <path
          d="M 88 58 C 88 44, 112 44, 112 58 C 114 68, 108 72, 100 70 C 92 72, 86 68, 88 58 Z"
          fill="#D98A55"
        />
        <path d="M 88 64 Q 84 80, 88 92" stroke="#D98A55" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 112 64 Q 116 80, 112 92" stroke="#D98A55" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Gentle Face Details */}
        <circle cx="96" cy="63" r="1.2" fill="#5A2E20" />
        <circle cx="104" cy="63" r="1.2" fill="#5A2E20" />
        <path d="M 98 67 Q 100 69, 102 67" stroke="#E26A80" strokeWidth="1" fill="none" />
        <circle cx="94" cy="66" r="2" fill="#FFB6C1" opacity="0.6" />
        <circle cx="106" cy="66" r="2" fill="#FFB6C1" opacity="0.6" />

        {/* Slender Arms */}
        <path d="M 92 98 Q 78 112, 70 115" stroke="#FDE3D8" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 108 98 Q 124 105, 138 96" stroke="#FDE3D8" strokeWidth="3.2" strokeLinecap="round" fill="none" />

        {/* Magic Wand in Right Hand */}
        <g className="animate-wand-glow">
          <line x1="135" y1="98" x2="162" y2="70" stroke="#E5B247" strokeWidth="2.4" strokeLinecap="round" />
          {/* Wand Star Tip */}
          <polygon
            points="162,64 164,68 168,70 164,72 162,76 160,72 156,70 160,68"
            fill="#FFF8DC"
            stroke="#FFD700"
            strokeWidth="1.2"
          />
          {/* Fairy Dust Particles from Wand */}
          <circle cx="168" cy="62" r="2" fill="#FFE082" />
          <circle cx="176" cy="72" r="1.8" fill="#FFF8DC" />
          <circle cx="172" cy="82" r="2.2" fill="#FF80AB" />
          <circle cx="184" cy="68" r="1.5" fill="#FFE082" />
        </g>

        {/* Gradient Definitions */}
        <defs>
          <linearGradient id="wingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#FFE4E8" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#F8B4C8" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="dressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFDDE5" />
            <stop offset="60%" stopColor="#FCA8BB" />
            <stop offset="100%" stopColor="#E67590" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** Glowing Heart Fairy Lights Arch */
export function GlowingHeartArch({ className = "" }: { className?: string }) {
  // 18 fairy light bulb coordinates along heart curve
  const bulbs = [
    { cx: 100, cy: 38 },
    { cx: 80, cy: 26 },
    { cx: 58, cy: 28 },
    { cx: 40, cy: 40 },
    { cx: 30, cy: 60 },
    { cx: 30, cy: 84 },
    { cx: 42, cy: 110 },
    { cx: 62, cy: 138 },
    { cx: 82, cy: 165 },
    { cx: 100, cy: 188 },
    { cx: 118, cy: 165 },
    { cx: 138, cy: 138 },
    { cx: 158, cy: 110 },
    { cx: 170, cy: 84 },
    { cx: 170, cy: 60 },
    { cx: 160, cy: 40 },
    { cx: 142, cy: 28 },
    { cx: 120, cy: 26 },
  ];

  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="w-full h-auto">
        {/* Subtle golden wire path */}
        <path
          d="M 100 42 C 75 14, 20 28, 24 82 C 28 126, 75 162, 100 188 C 125 162, 172 126, 176 82 C 180 28, 125 14, 100 42 Z"
          fill="none"
          stroke="rgba(235, 170, 75, 0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        {/* Soft Ambient Heart Glow */}
        <path
          d="M 100 42 C 75 14, 20 28, 24 82 C 28 126, 75 162, 100 188 C 125 162, 172 126, 176 82 C 180 28, 125 14, 100 42 Z"
          fill="none"
          stroke="rgba(255, 215, 130, 0.25)"
          strokeWidth="10"
        />
        {/* Glowing Bulbs */}
        {bulbs.map((b, i) => (
          <g key={i}>
            <circle cx={b.cx} cy={b.cy} r="6" fill="#FFEAA7" opacity="0.4" />
            <circle cx={b.cx} cy={b.cy} r="2.8" fill="#FFFBE6" stroke="#F1C40F" strokeWidth="0.8" />
          </g>
        ))}
      </svg>
    </div>
  );
}

