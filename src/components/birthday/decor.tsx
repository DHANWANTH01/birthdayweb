import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e?.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 0c.6 6 2.4 9.6 12 12-9.6 2.4-11.4 6-12 12-.6-6-2.4-9.6-12-12C9.6 9.6 11.4 6 12 0z" />
    </svg>
  );
}

export function Flower({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="10" rx="6" ry="9" fill="currentColor" opacity="0.85" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="4.5" className="fill-butter" />
    </svg>
  );
}

export function Bow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 50" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M40 22 C28 4, 6 6, 10 22 C14 36, 30 30, 40 22Z" className="fill-blush" />
      <path d="M40 22 C52 4, 74 6, 70 22 C66 36, 50 30, 40 22Z" className="fill-blush" />
      <path d="M38 24 C34 34, 28 42, 22 48 M42 24 C46 34, 52 42, 58 48" />
      <circle cx="40" cy="22" r="4" className="fill-rose" />
    </svg>
  );
}

export function Butterfly({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 30" className={className} aria-hidden="true" fill="currentColor">
      <path d="M20 15 C12 0, 0 4, 4 14 C0 22, 12 28, 20 16Z" opacity=".8" />
      <path d="M20 15 C28 0, 40 4, 36 14 C40 22, 28 28, 20 16Z" opacity=".8" />
      <rect x="19.3" y="8" width="1.4" height="14" rx=".7" className="fill-berry" />
    </svg>
  );
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  size: 8 + ((i * 7) % 12),
  duration: 14 + ((i * 5) % 12),
  delay: -((i * 3.3) % 20),
  kind: i % 3,
}));

export function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="animate-float-up absolute bottom-[-40px] text-rose/50"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }}
        >
          {p.kind === 0 ? <Heart className="h-full w-full" /> : p.kind === 1 ? <Sparkle className="h-full w-full text-butter" /> : <span className="block h-1.5 w-1.5 rounded-full bg-paper" />}
        </span>
      ))}
    </div>
  );
}

export function Burst({ x, y, onDone }: { x: number; y: number; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 1000); return () => clearTimeout(t); }, [onDone]);
  return (
    <div className="pointer-events-none fixed z-50" style={{ left: x, top: y }} aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const d = 60 + (i % 3) * 30;
        return (
          <span
            key={i}
            className={`animate-burst absolute ${i % 2 ? "text-rose" : "text-butter"}`}
            style={{ ["--dx" as string]: `${Math.cos(a) * d}px`, ["--dy" as string]: `${Math.sin(a) * d}px` }}
          >
            {i % 2 ? <Heart className="h-4 w-4" /> : <Sparkle className="h-4 w-4" />}
          </span>
        );
      })}
    </div>
  );
}

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-14 text-center">
      <p className="font-hand text-2xl text-rose">{eyebrow}</p>
      <h2 className="mt-2 font-display text-4xl italic text-berry md:text-6xl">{title}</h2>
    </div>
  );
}

const PETALS = Array.from({ length: 9 }, (_, i) => ({ left: (i * 13 + 3) % 90, size: 10 + (i % 3) * 4, duration: 16 + (i % 4) * 4, delay: -i * 2.1 }));
/** Soft blush petals drifting diagonally — kept sparse so they never distract from reading. */
export function Petals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span key={i} className={`animate-petal absolute top-0 block rounded-[60%_0_60%_0] ${i % 2 ? "bg-blush/80" : "bg-rose/30"}`}
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.8, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }} />
      ))}
    </div>
  );
}

/** A wax seal with a heart, for envelopes and notes. */
export function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <span className={`wax-seal flex items-center justify-center rounded-full ${className}`} aria-hidden="true">
      <Heart className="h-[45%] w-[45%] text-blush" />
    </span>
  );
}

/** A dashed "cut here" divider with scissors and a tiny heart — separates scrapbook chapters. */
export function ScissorsDivider() {
  return (
    <div className="relative mx-auto flex max-w-3xl items-center gap-4 px-6 py-4" aria-hidden="true">
      <span className="h-px flex-1 border-t-2 border-dashed border-rose/30" />
      <svg viewBox="0 0 24 24" className="h-5 w-5 -rotate-90 text-rose/50" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" />
        <path d="M8.2 7.8 20 19M8.2 16.2 20 5" />
      </svg>
      <Heart className="h-3.5 w-3.5 text-rose/40" />
      <span className="h-px flex-1 border-t-2 border-dashed border-rose/30" />
    </div>
  );
}

/** A small cluster of hand-drawn stars. */
export function StarDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M12 4v10M7 9h10" />
      <path d="M40 14v8M36 18h8" />
      <path d="M26 26v6M23 29h6" />
      <circle cx="52" cy="8" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18" cy="32" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A one-off shower of hearts rising from the bottom of the screen. */
export function HeartShower({ count = 28 }: { count?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={`animate-heart-rise absolute bottom-0 ${["text-rose", "text-blush", "text-gold", "text-paper"][i % 4]}`}
          style={{ left: `${(i * 29) % 96}%`, animationDuration: `${3 + (i % 5) * 0.6}s`, animationDelay: `${(i % 9) * 0.15}s` }}>
          <Heart className={i % 3 ? "h-5 w-5" : "h-8 w-8"} />
        </span>
      ))}
    </div>
  );
}
