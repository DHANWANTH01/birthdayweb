import { useEffect, useRef, useState } from "react";
import { surprise, letter, finale, littleSurprises, MUSIC_SRC } from "@/content/birthday";
import { Bow, Butterfly, FloatingParticles, HeartShower, Flower, Heart, Reveal, SectionTitle, Sparkle, StarDoodle, WaxSeal } from "./decor";

/* ───────── Cake ───────── */
const CONFETTI_COLORS = ["bg-blush", "bg-rose", "bg-butter", "bg-lavender", "bg-mint", "bg-peach"];

function Confetti() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden" aria-hidden="true">
      {Array.from({ length: 80 }).map((_, i) => (
        <span
          key={i}
          className={`animate-confetti absolute top-0 block ${CONFETTI_COLORS[i % 6]} ${i % 3 === 0 ? "rounded-full" : ""}`}
          style={{ left: `${(i * 37) % 100}%`, width: 6 + (i % 4) * 2, height: 10 + (i % 3) * 3, animationDuration: `${2.5 + (i % 5) * 0.5}s`, animationDelay: `${(i % 10) * 0.08}s` }}
        />
      ))}
    </div>
  );
}

function Cake({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-sm" role="img" aria-label={lit ? "Birthday cake with lit candles" : "Birthday cake, candles blown out"}>
      <ellipse cx="150" cy="272" rx="125" ry="14" className="fill-berry/10" />
      <rect x="40" y="250" width="220" height="14" rx="7" className="fill-paper" />
      <rect x="55" y="170" width="190" height="85" rx="12" className="fill-blush" />
      <path d="M55 185 q12 18 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 V172 a12 12 0 0 0 -12 -12 H67 a12 12 0 0 0 -12 12z" className="fill-paper" />
      <rect x="85" y="110" width="130" height="65" rx="10" className="fill-lavender" />
      <path d="M85 122 q10 14 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t10 0 V118 a10 10 0 0 0 -10 -8 H95 a10 10 0 0 0 -10 8z" className="fill-paper" />
      {[75, 115, 155, 195, 225].map((x, i) => (
        <circle key={x} cx={x} cy={225} r="6" className={i % 2 ? "fill-rose" : "fill-butter"} />
      ))}
      {[110, 150, 190].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="72" width="8" height="40" rx="3" className="fill-butter" />
          <rect x={x - 4} y="80" width="8" height="5" className="fill-rose/60" />
          <g style={{ transformOrigin: `${x}px 72px`, transition: "transform .6s, opacity .6s", transform: lit ? "scale(1)" : "scale(0)", opacity: lit ? 1 : 0 }}>
            <g className="animate-flicker" style={{ transformOrigin: `${x}px 72px` }}>
              <ellipse cx={x} cy="58" rx="12" ry="18" className="fill-butter/40" />
              <path d={`M${x} 44 C${x + 8} 56, ${x + 6} 70, ${x} 70 C${x - 6} 70, ${x - 8} 56, ${x} 44Z`} className="fill-peach" />
              <path d={`M${x} 54 C${x + 4} 60, ${x + 3} 68, ${x} 68 C${x - 3} 68, ${x - 4} 60, ${x} 54Z`} className="fill-butter" />
            </g>
          </g>
          {!lit && <path d={`M${x} 70 q-6 -10 0 -18 q6 -8 0 -18`} className="stroke-muted-foreground/40" fill="none" strokeWidth="2" />}
        </g>
      ))}
      <g transform="translate(205 145) scale(.5)"><circle r="14" className="fill-rose" /><circle r="6" className="fill-butter" /></g>
      <g transform="translate(95 145) scale(.4)"><circle r="14" className="fill-blush" /><circle r="6" className="fill-butter" /></g>
    </svg>
  );
}

export function SecretSurprise() {
  const [wished, setWished] = useState(false);
  const [showMsg, setShowMsg] = useState(false);
  useEffect(() => {
    if (!wished) return;
    const t = setTimeout(() => setShowMsg(true), 900);
    return () => clearTimeout(t);
  }, [wished]);
  const replay = () => { setShowMsg(false); setWished(false); };

  return (
    <section className="bg-dawn relative px-6 py-28 text-center">
      <Reveal>
        <p className="font-hand text-3xl text-rose">{surprise.teaser}</p>
        <h2 className="mt-3 font-display text-4xl italic text-berry md:text-6xl">{surprise.instruction}</h2>
      </Reveal>
      <Reveal delay={200} className="relative mt-10">
        <Bow className="absolute left-1/2 top-0 w-14 -translate-x-[180px] -rotate-12 text-rose" />
        <Cake lit={!wished} />
      </Reveal>
      <button className="btn-glow mt-6" onClick={() => setWished(true)} disabled={wished}>
        {wished ? "wish sent ✨" : surprise.button}
      </button>

      {wished && <Confetti key={String(showMsg)} />}
      {showMsg && (
        <div role="dialog" aria-modal="true" aria-label="Birthday message" className="bg-dawn fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 text-center animate-in fade-in duration-700">
          <FloatingParticles />
          <Sparkle className="animate-twinkle h-8 w-8 text-butter" />
          <h3 className="animate-rise mt-4 font-display text-5xl italic text-berry md:text-7xl">{surprise.reveal}</h3>
          <p className="animate-rise mt-6 max-w-md font-hand text-3xl text-rose" style={{ animationDelay: ".4s" }}>{surprise.revealSub}</p>
          <div className="animate-rise mt-10 flex flex-wrap justify-center gap-3" style={{ animationDelay: ".8s" }}>
            <button autoFocus className="btn-soft" onClick={replay}>↺ replay</button>
            <button className="btn-soft" onClick={() => setShowMsg(false)}>keep exploring ↓</button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ───────── Letter ───────── */
export function LetterEnvelope() {
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const letterRef = useRef<HTMLDivElement>(null);
  const open = () => {
    setStage("opening");
    setTimeout(() => { setStage("open"); setTimeout(() => letterRef.current?.focus(), 50); }, 1300);
  };

  return (
    <section className="px-6 py-28">
      <SectionTitle eyebrow="open this when you need a smile" title="A letter, just for you" />
      {stage !== "open" ? (
        <div className="mx-auto max-w-md text-center">
          <div className="relative mx-auto aspect-[3/2] w-full max-w-md [perspective:1200px]">
            {/* letter peeking */}
            <div className={`stationery shadow-paper absolute inset-x-6 top-4 h-[85%] rounded-sm transition-transform duration-1000 delay-500 ${stage === "opening" ? "-translate-y-24" : ""}`}>
              <p className="p-6 text-left font-hand text-xl text-berry/60">{letter.greeting}</p>
            </div>
            {/* body */}
            <div className="absolute inset-0 z-10 rounded-md bg-blush shadow-lift" style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }} />
            {/* flap */}
            <div
              className="absolute inset-x-0 top-0 z-20 h-[58%] origin-top bg-rose/80 transition-transform duration-700"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transform: stage === "opening" ? "rotateX(180deg)" : "none", zIndex: stage === "opening" ? 0 : 20 }}
            />
            {stage === "closed" && (
              <WaxSeal className="absolute left-1/2 top-[52%] z-30 h-14 w-14 -translate-x-1/2 -translate-y-1/2" />
            )}
            <Bow className="pointer-events-none absolute -bottom-6 -right-6 z-30 w-20 rotate-12 text-rose" />
            <p className="absolute bottom-4 left-6 z-30 -rotate-3 font-hand text-2xl text-berry">{letter.envelopeNote}</p>
          </div>
          <button className="btn-glow mt-14" onClick={open} disabled={stage !== "closed"}>{letter.button}</button>
        </div>
      ) : (
        <div ref={letterRef} tabIndex={-1} className="stationery shadow-lift relative mx-auto max-w-2xl rounded-sm p-8 outline-none md:p-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="tape -top-3 left-1/2 -translate-x-1/2" />
          <Flower className="pressed-flower absolute -right-5 -top-5 h-12 w-12 rotate-12 text-blush" />
          <Flower className="pressed-flower absolute -bottom-6 -left-5 h-10 w-10 -rotate-45 text-lavender" />
          <StarDoodle className="absolute -left-8 top-16 hidden w-12 text-gold/50 md:block" />
          <p className="font-hand text-3xl text-rose">{letter.greeting}</p>
          {letter.paragraphs.map((p, i) => (
            <p key={i} className={`animate-rise mt-6 font-display text-lg leading-[2.1rem] ${p.startsWith("[") ? "rounded-sm border border-dashed border-gold bg-butter/40 px-3 italic text-berry/60" : "text-berry/90"}`} style={{ animationDelay: `${0.3 + i * 0.35}s` }}>{p}</p>
          ))}
          <p className="animate-rise mt-10 text-berry/70" style={{ animationDelay: "2.2s" }}>{letter.signoff}</p>
          <p className="animate-rise font-hand text-4xl text-rose" style={{ animationDelay: "2.5s" }}>{letter.signature}</p>
          <button className="btn-soft mt-8" onClick={() => setStage("closed")}>fold it back up</button>
        </div>
      )}
    </section>
  );
}

/* ───────── Finale ───────── */
export function FinalScene() {
  const [hearts, setHearts] = useState(0);
  return (
    <section className="bg-sunset relative overflow-hidden px-6 py-32 text-center">
      <FloatingParticles />
      <Butterfly className="animate-sway absolute left-[12%] top-[15%] h-8 w-10 text-paper/70" />
      <Flower className="absolute bottom-10 right-[10%] h-14 w-14 text-paper/60" />
      <Reveal className="relative mx-auto w-full max-w-sm">
        <figure className="polaroid relative -rotate-2">
          <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" />
          <img src={finale.photo} alt="Our favourite photo together" loading="lazy" width={960} height={768} className="aspect-[5/4] w-full object-cover" />
          <figcaption className="mt-2 font-hand text-2xl text-berry">forever my favourite ♡</figcaption>
        </figure>
      </Reveal>
      <Reveal delay={200}>
        <h2 className="mt-16 font-display text-5xl italic text-paper md:text-7xl">{finale.heading}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-paper/90">{finale.text}</p>
      </Reveal>
      <Reveal delay={600}>
        <p className="mt-12 font-hand text-4xl text-butter md:text-5xl">{finale.last}</p>
        <div className="mt-12">
          <button className="btn-glow" onClick={() => setHearts((h) => h + 1)}>{finale.heartsButton}</button>
          {hearts > 0 && <p key={hearts} role="status" className="animate-rise mx-auto mt-6 max-w-md font-display text-2xl italic text-paper">{finale.heartsMessage}</p>}
        </div>
        {hearts > 0 && <HeartShower key={hearts} />}
        <button className="btn-soft mt-10" onClick={() => document.getElementById("world")?.scrollIntoView({ behavior: "smooth" })}>
          Back to our memories ↑
        </button>
      </Reveal>
    </section>
  );
}

/* ───────── Little surprises ───────── */
export function LittleSurprises() {
  const [envOpen, setEnvOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  return (
    <section className="torn-top torn-bottom bg-muted/60 px-6 pb-32 pt-36">
      <SectionTitle eyebrow="tap to peek ♡" title="A few little surprises" />
      <div className="mx-auto grid max-w-4xl items-start gap-16 md:grid-cols-2">
        <Reveal className="mx-auto mt-16 w-full max-w-xs -rotate-2 md:mt-20">
          <button onClick={() => setEnvOpen((o) => !o)} aria-expanded={envOpen} aria-label={envOpen ? "Close the tiny note" : "Open the tiny note"}
            className="relative block aspect-[4/3] w-full [perspective:900px] focus-visible:outline-2 focus-visible:outline-rose">
            <span className={`bg-paper shadow-paper absolute inset-x-4 top-3 flex h-[88%] items-center justify-center rounded-sm p-5 text-center font-hand text-2xl leading-snug text-berry transition-transform duration-700 ${envOpen ? "-translate-y-[38%]" : ""}`}>{littleSurprises.envelopeNote}</span>
            <span className="absolute inset-0 z-10 rounded-md bg-blush shadow-lift" style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }} />
            <span className="absolute inset-x-0 top-0 h-[58%] origin-top bg-rose/80 transition-transform duration-500"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transform: envOpen ? "rotateX(180deg)" : "none", zIndex: envOpen ? 0 : 20 }} />
            <span className="absolute bottom-3 left-4 z-30 font-hand text-xl text-berry">{envOpen ? "tap to close" : littleSurprises.envelopeLabel}</span>
          </button>
        </Reveal>
        <Reveal delay={150} className="mx-auto w-full max-w-xs rotate-2">
          <button onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={flipped ? littleSurprises.cardBack : "Flip the memory card"}
            className="relative block aspect-[4/5] w-full [perspective:1000px] focus-visible:outline-2 focus-visible:outline-rose">
            <span className="tape -top-3 left-1/2 z-10 -translate-x-1/2" />
            <span className={`relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
              <span className="polaroid absolute inset-0 flex flex-col [backface-visibility:hidden]">
                <img src={littleSurprises.cardPhoto} alt="" loading="lazy" className="min-h-0 w-full flex-1 object-cover" />
                <span className="mt-2 text-center font-hand text-xl text-berry">{littleSurprises.cardFront} ↻</span>
              </span>
              <span className="stationery shadow-paper absolute inset-0 flex items-center justify-center p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span className="font-hand text-2xl leading-snug text-berry">{littleSurprises.cardBack}</span>
                <Sparkle className="absolute right-4 top-4 h-5 w-5 text-gold" />
              </span>
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Music ───────── */
export function MusicControl() {
  const audio = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    // Only show the button if a real audio file has been added.
    fetch(MUSIC_SRC, { method: "HEAD" })
      .then((r) => setAvailable(r.ok && (r.headers.get("content-type") ?? "").startsWith("audio")))
      .catch(() => setAvailable(false));
  }, []);
  if (!available) return null;
  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) { a.pause(); return; }
    try { await a.play(); } catch { setPlaying(false); }
  };
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-paper/95 py-2 pl-4 pr-2 shadow-lift backdrop-blur-sm">
      <div className="flex items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`block w-[3px] rounded-full bg-rose ${playing ? "animate-eq" : "scale-y-[0.3]"} origin-bottom`}
            style={{ height: 14, animationDelay: `${i * 0.15}s`, animationDuration: `${0.7 + i * 0.12}s` }}
          />
        ))}
      </div>
      <span className="hidden font-hand text-lg leading-none text-berry sm:inline">{playing ? "our song ♪" : "play our song"}</span>
      <button
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        className={`relative flex h-11 w-11 items-center justify-center rounded-full bg-berry text-ivory shadow-paper transition hover:scale-105 hover:bg-rose focus-visible:outline-2 focus-visible:outline-rose ${playing ? "ring-2 ring-rose ring-offset-2 ring-offset-background" : ""}`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
        )}
      </button>
      <audio ref={audio} src={MUSIC_SRC} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setAvailable(false)} />
    </div>
  );
}
