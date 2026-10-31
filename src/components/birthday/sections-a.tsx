import { useCallback, useEffect, useState } from "react";
import { FRIEND_NAME, intro, note, gallery, timeline, notes, photos } from "@/content/birthday";
import { Bow, Burst, Butterfly, FloatingParticles, Petals, Flower, Heart, Reveal, SectionTitle, Sparkle, StarDoodle, WaxSeal } from "./decor";

/* ───────── Opening ───────── */
export function Welcome({ onOpen }: { onOpen: () => void }) {
  const [burst, setBurst] = useState<{ x: number; y: number } | null>(null);
  const clear = useCallback(() => setBurst(null), []);
  return (
    <section className="bg-dawn relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
      <FloatingParticles />
      <Petals />
      {[["top-[12%] left-[8%]", 0], ["top-[20%] right-[12%]", 1], ["bottom-[18%] left-[18%]", 2], ["bottom-[25%] right-[6%]", 0.5]].map(([pos], i) => (
        <Sparkle key={i} className={`animate-twinkle absolute ${pos} h-4 w-4 text-rose/60`} />
      ))}

      {/* polaroids */}
      <figure className="polaroid absolute left-[4%] top-[14%] hidden w-52 -rotate-[8deg] md:block lg:left-[9%] lg:w-60 animate-rise" style={{ animationDelay: "1.6s" }}>
        <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" />
        <img src={photos.m1} alt="Two friends laughing at sunset" width={768} height={960} className="aspect-[4/5] w-full object-cover" />
        <figcaption className="mt-2 text-center font-hand text-xl text-berry">us, obviously</figcaption>
      </figure>
      <figure className="polaroid absolute bottom-[10%] right-[4%] hidden w-56 rotate-[7deg] md:block lg:right-[9%] lg:w-64 animate-rise" style={{ animationDelay: "1.9s" }}>
        <Bow className="absolute -top-7 left-1/2 w-16 -translate-x-1/2 text-rose" />
        <img src={photos.m3} alt="Holding hands on the beach" width={960} height={768} className="aspect-[5/4] w-full object-cover" />
        <figcaption className="mt-2 text-center font-hand text-xl text-berry">golden hour ♡</figcaption>
      </figure>
      <figure className="polaroid absolute right-[16%] top-[9%] hidden w-36 rotate-[4deg] lg:block animate-rise" style={{ animationDelay: "2.2s" }}>
        <img src={photos.m4} alt="Birthday balloons selfie" width={768} height={960} className="aspect-square w-full object-cover" />
      </figure>
      <Flower className="absolute bottom-[12%] left-[10%] h-10 w-10 text-blush animate-sway" />
      <Butterfly className="absolute left-[28%] top-[18%] h-7 w-9 text-lavender animate-sway" />
      <StarDoodle className="absolute right-[22%] top-[30%] hidden w-14 text-rose/40 md:block" />
      <StarDoodle className="absolute bottom-[30%] left-[20%] hidden w-10 text-gold/60 lg:block" />

      <div className="relative z-10 max-w-2xl text-center">
        <div className="animate-rise mb-8 flex justify-center gap-3 md:hidden" style={{ animationDelay: "0.1s" }} aria-hidden="true">
          <img src={photos.m1} alt="" className="polaroid !pb-5 w-24 -rotate-6 object-cover aspect-[4/5]" />
          <img src={photos.m3} alt="" className="polaroid !pb-5 mt-4 w-24 rotate-3 object-cover aspect-[4/5]" />
        </div>
        <p className="animate-rise font-hand text-2xl text-rose md:text-3xl" style={{ animationDelay: "0.2s" }}>{intro.whisper}</p>
        <h1 className="animate-rise mt-6 font-display text-6xl leading-[0.95] text-berry md:text-8xl" style={{ animationDelay: "0.9s" }}>
          <span className="block italic font-normal">Happy Birthday,</span>
          <span className="relative inline-block font-semibold">
            {FRIEND_NAME}!
            <svg viewBox="0 0 220 14" className="absolute -bottom-2 left-0 w-full text-gold" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="M4 9 C40 3, 90 12, 130 7 S200 4, 216 8" opacity="0.9" />
              <path d="M30 12 C70 8, 140 13, 190 10" opacity="0.45" strokeWidth="2" />
            </svg>
          </span>
          <Sparkle className="animate-twinkle mx-auto mt-5 h-5 w-5 text-gold" />
        </h1>
        <p className="animate-rise mx-auto mt-8 max-w-md text-lg text-berry/80" style={{ animationDelay: "1.4s" }}>{intro.subtitle}</p>
        <div className="animate-rise mt-10" style={{ animationDelay: "2s" }}>
          <button
            className="btn-glow"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setBurst({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
              setTimeout(onOpen, 450);
            }}
          >
            {intro.button}
          </button>
        </div>
        <p className="animate-rise mt-6 font-hand text-lg text-muted-foreground" style={{ animationDelay: "2.4s" }}>made with love, just for you</p>
      </div>
      {burst && <Burst x={burst.x} y={burst.y} onDone={clear} />}
    </section>
  );
}

/* ───────── Note ───────── */
export function LittleNote() {
  return (
    <section id="world" className="px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="stationery shadow-paper relative -rotate-1 rounded-sm p-10 md:p-14">
            <span className="tape -top-3 left-10 -rotate-6" />
            <p className="font-hand text-2xl text-rose">a little note for you</p>
            <h2 className="mt-2 font-display text-4xl italic text-berry md:text-5xl">{note.heading}</h2>
            <p className="mt-6 text-lg leading-[2.1rem] text-berry/85">{note.body}</p>
            <WaxSeal className="absolute -bottom-4 -right-4 h-14 w-14 rotate-12" />
            <Flower className="pressed-flower absolute -left-5 -top-5 h-12 w-12 -rotate-12 text-blush" />
          </div>
        </Reveal>
        <Reveal delay={200} className="relative mx-auto w-full max-w-sm">
          <figure className="polaroid relative rotate-3 hover:rotate-0">
            <Bow className="absolute -top-8 right-6 w-20 text-rose" />
            <img src={note.photo} alt="A favourite photo together" loading="lazy" width={768} height={960} className="aspect-[4/5] w-full object-cover" />
          </figure>
          <p className="absolute -bottom-10 -left-6 -rotate-6 font-hand text-3xl text-rose">{note.annotation} ↗</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Scrapbook ───────── */
const LAYOUT = [
  "md:col-span-5 md:row-span-2 -rotate-3",
  "md:col-span-4 md:mt-16 rotate-2",
  "md:col-span-3 md:mt-4 -rotate-2",
  "md:col-span-3 md:col-start-6 rotate-3 md:-mt-10",
  "md:col-span-4 -rotate-1 md:mt-6",
  "md:col-span-4 md:col-start-5 rotate-2 md:-mt-4",
];

export function Scrapbook() {
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, step]);

  return (
    <section className="torn-top torn-bottom relative overflow-x-clip bg-muted/60 px-6 pb-32 pt-36">
      <SectionTitle eyebrow="pinned with love" title="Our little universe" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
        {gallery.map((g, i) => (
          <Reveal key={i} delay={(i % 3) * 120} className={LAYOUT[i % LAYOUT.length] ?? ""}>
            <button
              onClick={() => setOpen(i)}
              className="polaroid group relative block w-full text-left hover:-translate-y-2 hover:rotate-[inherit] hover:shadow-lift focus-visible:outline-2 focus-visible:outline-rose"
              aria-label={`Open photo: ${g.caption}`}
            >
              {i % 2 === 0 ? <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" /> : <span className="tape -right-6 top-2 rotate-45 w-16" />}
              <img src={g.src} alt={g.alt} loading="lazy" className={`w-full object-cover ${g.orientation === "portrait" ? "aspect-[4/5]" : "aspect-[5/4]"}`} />
              <span className="mt-3 block text-center font-hand text-xl text-berry md:text-2xl">{g.caption}</span>
              {i === 2 && <Heart className="absolute -bottom-3 -right-3 h-7 w-7 text-rose" />}
              {i === 4 && <Flower className="absolute -left-4 -top-4 h-10 w-10 text-lavender" />}
            </button>
          </Reveal>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex items-center justify-center bg-berry/80 p-4 backdrop-blur-sm animate-in fade-in" onClick={close}>
          <figure key={open} className="polaroid max-h-[90vh] max-w-3xl animate-in zoom-in-95 fade-in duration-300" onClick={(e) => e.stopPropagation()}>
            <img src={gallery[open]!.src} alt={gallery[open]!.alt} className="max-h-[70vh] w-auto object-contain" />
            <figcaption className="mt-3 text-center font-hand text-2xl text-berry">{gallery[open]!.caption}</figcaption>
          </figure>
          <button autoFocus onClick={close} className="btn-soft absolute right-4 top-4" aria-label="Close photo">✕ close</button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="btn-soft absolute left-3 top-1/2 -translate-y-1/2" aria-label="Previous photo">←</button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} className="btn-soft absolute right-3 top-1/2 -translate-y-1/2" aria-label="Next photo">→</button>
        </div>
      )}
    </section>
  );
}

/* ───────── Timeline ───────── */
export function Timeline() {
  return (
    <section className="px-6 py-28">
      <SectionTitle eyebrow="little moments, big memories" title="Our story so far" />
      <div className="relative mx-auto max-w-5xl">
        <div className="absolute bottom-0 left-5 top-0 border-l-2 border-dashed border-rose/40 md:left-1/2" aria-hidden="true" />
        <ol className="space-y-20">
          {timeline.map((t, i) => {
            const left = i % 2 === 0;
            return (
              <li key={i} className="relative grid items-center gap-8 pl-14 md:grid-cols-2 md:pl-0">
                <Flower className="absolute left-0 top-1 h-10 w-10 text-blush md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
                <Reveal className={left ? "md:pr-16 md:text-right" : "md:order-2 md:pl-16"}>
                  <p className="text-xs uppercase tracking-[0.3em] text-rose">{t.label}</p>
                  <h3 className="mt-2 font-display text-3xl italic text-berry">{t.title}</h3>
                  <p className="mt-3 text-berry/75">{t.text}</p>
                </Reveal>
                <Reveal delay={150} className={left ? "md:pl-16" : "md:order-1 md:pr-16 md:flex md:justify-end"}>
                  {t.photo ? (
                    <figure className={`polaroid relative w-56 ${left ? "rotate-3" : "-rotate-3"}`}>
                      <img src={t.photo} alt={t.title} loading="lazy" className="aspect-square w-full object-cover" />
                      <figcaption className="mt-2 text-center font-hand text-xl text-rose">{t.note}</figcaption>
                    </figure>
                  ) : (
                    <p className="font-hand text-3xl text-rose/80">( add a photo here ♡ )</p>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Sticky notes ───────── */
const ROT = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"];

export function StickyNotes() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const toggle = (i: number) => setFlipped((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  return (
    <section className="bg-lavender/40 px-6 py-28">
      <SectionTitle eyebrow="tap each note ♡" title="Things that make you, you" />
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((n, i) => {
          const isOpen = flipped.has(i);
          return (
            <Reveal key={i} delay={(i % 3) * 100} className={`${ROT[i]} ${i % 3 === 1 ? "lg:mt-10" : ""}`}>
              <button
                onClick={() => toggle(i)}
                aria-pressed={isOpen}
                aria-label={`${n.front}. ${isOpen ? n.back : "Tap to reveal"}`}
                className="group relative block h-56 w-full [perspective:1000px] focus-visible:outline-2 focus-visible:outline-rose"
              >
                <span className="tape -top-3 left-1/2 z-10 -translate-x-1/2" />
                <span className={`relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${isOpen ? "[transform:rotateY(180deg)]" : "group-hover:-translate-y-1"}`}>
                  <span className={`${n.color} shadow-paper absolute inset-0 flex flex-col items-center justify-center p-6 [backface-visibility:hidden]`}>
                    <span className="font-hand text-4xl leading-tight text-berry">{n.front}</span>
                    <span className="mt-4 text-xs uppercase tracking-widest text-berry/50">tap to open</span>
                  </span>
                  <span className="bg-paper shadow-paper absolute inset-0 flex items-center justify-center p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="font-hand text-2xl leading-snug text-berry">{n.back}</span>
                    <Heart className="absolute bottom-4 right-4 h-4 w-4 text-rose" />
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
