import { useState, useEffect, useRef, useCallback } from "react";
import { birthdayContent } from "@/data/birthdayContent";
import {
  FloatingHearts,
  SatinRibbonBowWithJewel,
  ConfettiShower,
} from "./decor";

interface IntroCakeSurpriseProps {
  onComplete: () => void;
}

export function IntroCakeSurprise({ onComplete }: IntroCakeSurpriseProps) {
  const [lit, setLit] = useState(true);
  const [wished, setWished] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  const extinguishedRef = useRef(false);
  const completedRef = useRef(false);
  const autoTimerRef = useRef<NodeJS.Timeout | null>(null);
  const navTimerRef = useRef<NodeJS.Timeout | null>(null);
  const fadeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Extinguish candles function with double-execution protection
  const extinguish = useCallback(() => {
    if (extinguishedRef.current) return;
    extinguishedRef.current = true;

    // Clear auto-blow timer if user clicked manually
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }

    setLit(false);
    setWished(true);

    // After letting user enjoy the smoke wisps and "May all your wishes come true! ♡", transition to To My Fav Human
    navTimerRef.current = setTimeout(() => {
      setFadingOut(true);
      fadeTimerRef.current = setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }, 700);
    }, 2800);
  }, [onComplete]);

  // Auto-extinguish after exactly 5 seconds if not blown manually
  useEffect(() => {
    autoTimerRef.current = setTimeout(() => {
      extinguish();
    }, 5000);

    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [extinguish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md px-3 sm:px-6 py-4 select-none transition-opacity duration-700 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Luxury 3-tier birthday cake surprise for Kaavanya"
    >
      {/* Background Floating Hearts */}
      <FloatingHearts count={16} />

      {/* Confetti burst when candles are blown */}
      {wished && <ConfettiShower />}

      {/* Floating Rose Petals & Golden Shimmer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { left: "10%", delay: "0s", dur: "3.5s" },
          { left: "26%", delay: "0.8s", dur: "4s" },
          { left: "48%", delay: "0.2s", dur: "3.8s" },
          { left: "70%", delay: "1.2s", dur: "4.2s" },
          { left: "86%", delay: "0.6s", dur: "3.6s" },
        ].map((petal, i) => (
          <div
            key={i}
            className="absolute -top-6 w-4 h-5 rounded-[50%_0_50%_50%] bg-gradient-to-br from-[#FFA8BA]/75 to-[#F26D85]/65 shadow-xs blur-[0.3px] animate-float-slow"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.dur,
              transform: `rotate(${i * 65}deg)`,
            }}
          />
        ))}

        {/* Ambient Golden Particles */}
        <span className="absolute left-[15%] top-[25%] text-[#FFD700] text-sm animate-twinkle">✦</span>
        <span className="absolute right-[18%] top-[28%] text-[#FFD700] text-sm animate-twinkle" style={{ animationDelay: '1.2s' }}>✦</span>
        <span className="absolute left-[22%] bottom-[20%] text-[#FFD700] text-xs animate-twinkle" style={{ animationDelay: '0.7s' }}>✨</span>
        <span className="absolute right-[24%] bottom-[22%] text-[#FFD700] text-xs animate-twinkle" style={{ animationDelay: '1.9s' }}>✨</span>
      </div>

      {/* Central Interactive Luxury Cake Stage Card */}
      <div
        className={`relative w-full max-w-[540px] bg-gradient-to-b from-[#FFFDFB] via-[#FFF8F5] to-[#FFF0F3] border-2 border-[#F4C5D0] rounded-[36px] p-5 sm:p-8 shadow-[0_25px_70px_rgba(74,21,33,0.4)] text-center transition-all duration-600 ${
          fadingOut ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Soft Background Spotlight Glow behind the cake */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-[#FFE5EC]/30 via-[#FFF3D1]/40 to-[#FFD6E0]/20 blur-2xl pointer-events-none" />

        {/* Top Satin Ribbon Bow with Jewel */}
        <div className="absolute -top-7 sm:-top-8 left-1/2 -translate-x-1/2 pointer-events-none drop-shadow-md z-30">
          <SatinRibbonBowWithJewel className="w-24 sm:w-28 h-auto" />
        </div>

        {/* Corner Sparkle Flourishes */}
        <div className="absolute top-5 left-6 text-[#E68A2E] text-xl animate-pulse pointer-events-none">✨</div>
        <div className="absolute top-5 right-6 text-[#C43855] text-xl animate-pulse pointer-events-none" style={{ animationDelay: "0.5s" }}>✦</div>
        <div className="absolute bottom-6 left-6 text-[#C43855] text-lg pointer-events-none font-hand">♡</div>
        <div className="absolute bottom-6 right-6 text-[#E68A2E] text-xl animate-pulse pointer-events-none">✨</div>

        {/* Dynamic Title / Wish Header */}
        <div className="mt-4 mb-2 relative z-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFE5EC] border border-[#F4A8B8] text-[#8A2B43] text-xs font-hand tracking-wider uppercase mb-1 shadow-xs">
            <span>🕯️</span>
            <span>{birthdayContent.introCake.badge}</span>
            <span>🕯️</span>
          </div>
          <h3
            className={`font-display italic font-bold text-2xl sm:text-3xl md:text-[34px] text-[#4A121F] tracking-tight transition-all duration-500 ${
              wished ? "text-[#8A2B43] scale-105" : ""
            }`}
          >
            {wished
              ? birthdayContent.introCake.blownHeading
              : birthdayContent.introCake.litHeading}
          </h3>
          <p className="mt-1 font-hand text-sm sm:text-base text-[#8A2B43]/85">
            {wished
              ? birthdayContent.introCake.blownSubtitle
              : birthdayContent.introCake.litSubtitle}
          </p>
        </div>

        {/* ══════════ THE LUXURY 3-TIER BIRTHDAY CAKE WITH STAND & 3 CANDLES ══════════ */}
        <div className="relative mx-auto my-3 w-full max-w-[360px] sm:max-w-[400px] select-none z-20">
          <svg
            viewBox="0 0 400 360"
            className="w-full h-auto drop-shadow-[0_12px_24px_rgba(74,18,31,0.2)]"
            role="img"
            aria-label={lit ? "Luxury 3-tier birthday cake for Kaavanya with 3 lit glowing candles" : "Luxury 3-tier birthday cake with candles extinguished and curls of smoke"}
          >
            <defs>
              {/* Gold Pedestal Gradient */}
              <linearGradient id="luxGoldStand" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7D6" />
                <stop offset="25%" stopColor="#F5D061" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="75%" stopColor="#AA7C11" />
                <stop offset="100%" stopColor="#F5D061" />
              </linearGradient>

              {/* Gold Ribbon / Trim Gradient */}
              <linearGradient id="luxGoldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#FFF8DC" />
                <stop offset="100%" stopColor="#AA7C11" />
              </linearGradient>

              {/* Bottom Tier Frosting: Blush Pink */}
              <linearGradient id="tierBottomGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F48FB1" />
                <stop offset="25%" stopColor="#FFCCD8" />
                <stop offset="50%" stopColor="#FFE4EC" />
                <stop offset="75%" stopColor="#F8A5BA" />
                <stop offset="100%" stopColor="#E06D8A" />
              </linearGradient>
              <linearGradient id="tierBottomTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF0F5" />
                <stop offset="100%" stopColor="#FAD2DE" />
              </linearGradient>

              {/* Middle Tier Frosting: Warm Ivory & Soft Mauve */}
              <linearGradient id="tierMiddleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F8BBD0" />
                <stop offset="25%" stopColor="#FFF3E0" />
                <stop offset="50%" stopColor="#FFFDF7" />
                <stop offset="75%" stopColor="#FFE0B2" />
                <stop offset="100%" stopColor="#EC407A" />
              </linearGradient>
              <linearGradient id="tierMiddleTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FFF3E0" />
              </linearGradient>

              {/* Top Tier Frosting: Delicate Rose-Gold Fondant */}
              <linearGradient id="tierTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F48FB1" />
                <stop offset="25%" stopColor="#FFE4EC" />
                <stop offset="50%" stopColor="#FFF5F8" />
                <stop offset="75%" stopColor="#FFCCD8" />
                <stop offset="100%" stopColor="#D81B60" />
              </linearGradient>
              <linearGradient id="tierTopTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FFE4EC" />
              </linearGradient>

              {/* Candle Body Spiral Gradient */}
              <linearGradient id="candleSpiral" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="50%" stopColor="#FFD1DC" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>

              {/* Flame Glow Radial Gradient */}
              <radialGradient id="flameHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="35%" stopColor="#FFE57F" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#FF9100" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#FF3D00" stopOpacity="0" />
              </radialGradient>

              {/* Candle Glow Filter */}
              <filter id="candleGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
              </filter>
            </defs>

            {/* ── 1. ORNATE GOLDEN CAKE STAND ── */}
            {/* Stand Pedestal Base */}
            <ellipse cx="200" cy="335" rx="90" ry="15" fill="url(#luxGoldStand)" stroke="#8C6200" strokeWidth="1" />
            <ellipse cx="200" cy="334" rx="82" ry="12" fill="none" stroke="#FFF7D6" strokeWidth="1.2" opacity="0.8" />
            {/* Fluted Center Column */}
            <path
              d="M 188 285 Q 185 308, 172 328 L 228 328 Q 215 308, 212 285 Z"
              fill="url(#luxGoldStand)"
              stroke="#8C6200"
              strokeWidth="0.8"
            />
            {/* Decorative Gold Rings on Column */}
            <ellipse cx="200" cy="298" rx="16" ry="4" fill="url(#luxGoldTrim)" stroke="#AA7C11" strokeWidth="0.5" />
            <ellipse cx="200" cy="314" rx="20" ry="4" fill="url(#luxGoldTrim)" stroke="#AA7C11" strokeWidth="0.5" />
            
            {/* Main Cake Plate Tray */}
            <ellipse cx="200" cy="285" rx="135" ry="20" fill="url(#luxGoldStand)" stroke="#7A5200" strokeWidth="1.2" />
            <ellipse cx="200" cy="283" rx="128" ry="17" fill="#FFFDF8" stroke="#D4AF37" strokeWidth="1" />
            
            {/* Scalloped Gold & Pearl Lace Border along cake stand rim */}
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i / 24) * Math.PI;
              const x = 200 + Math.cos(angle - Math.PI) * 128;
              const y = 283 + Math.sin(angle) * 16;
              return (
                <circle key={i} cx={x} cy={y} r="2.8" fill="#FFFDF9" stroke="#D4AF37" strokeWidth="0.8" />
              );
            })}

            {/* ── 2. TIER 3 (BOTTOM GRAND TIER - 210px wide) ── */}
            <g id="bottomTier">
              {/* Drop shadow on plate */}
              <ellipse cx="200" cy="280" rx="105" ry="16" fill="#601826" opacity="0.18" />
              
              {/* Cylinder Body */}
              <path
                d="M 95 220 L 95 264 Q 200 292, 305 264 L 305 220 Z"
                fill="url(#tierBottomGrad)"
              />
              
              {/* Bottom Rim Scallop Piping */}
              <path
                d="M 95 264 Q 200 292, 305 264"
                fill="none"
                stroke="#FFF9FB"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="2 7"
              />
              
              {/* Rose-Gold Satin Ribbon Band */}
              <path
                d="M 95 252 Q 200 280, 305 252 L 305 258 Q 200 286, 95 258 Z"
                fill="url(#luxGoldTrim)"
                opacity="0.9"
              />

              {/* Gold Leaf Accents / Foil Flecks */}
              <circle cx="130" cy="238" r="2.2" fill="#FFE57F" opacity="0.9" />
              <polygon points="170,248 174,250 172,253 168,251" fill="#FFD700" opacity="0.95" />
              <polygon points="235,236 239,237 238,241 234,239" fill="#FFD700" opacity="0.9" />
              <circle cx="270" cy="246" r="2" fill="#FFE57F" opacity="0.85" />

              {/* Top Oval Surface of Tier 3 */}
              <ellipse cx="200" cy="220" rx="105" ry="16" fill="url(#tierBottomTopGrad)" stroke="#FFEBF0" strokeWidth="1" />

              {/* Buttercream Pearl Bead Garland along top edge */}
              <ellipse cx="200" cy="220" rx="105" ry="16" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />

              {/* Edible Pink Sugar Roses & Leaves on Tier 3 flanks */}
              {/* Left Rose Bouquet */}
              <g transform="translate(102, 214)">
                <ellipse cx="-4" cy="2" rx="6" ry="3" fill="#689F38" transform="rotate(-30)" />
                <circle cx="0" cy="0" r="6" fill="#F06292" stroke="#C2185B" strokeWidth="0.8" />
                <path d="M -3 0 Q 0 -3, 3 0 Q 0 3, -3 0" fill="#FFF0F5" />
              </g>
              {/* Right Rose Bouquet */}
              <g transform="translate(296, 216)">
                <ellipse cx="4" cy="2" rx="6" ry="3" fill="#689F38" transform="rotate(30)" />
                <circle cx="0" cy="0" r="6" fill="#F06292" stroke="#C2185B" strokeWidth="0.8" />
                <path d="M -3 0 Q 0 -3, 3 0 Q 0 3, -3 0" fill="#FFF0F5" />
              </g>
            </g>

            {/* ── 3. TIER 2 (MIDDLE ELEGANT TIER - 156px wide) ── */}
            <g id="middleTier">
              {/* Cylinder Body */}
              <path
                d="M 122 155 L 122 205 Q 200 228, 278 205 L 278 155 Z"
                fill="url(#tierMiddleGrad)"
              />

              {/* Bottom Scallop Trim */}
              <path
                d="M 122 205 Q 200 228, 278 205"
                fill="none"
                stroke="#FFFDF9"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="2 6"
              />

              {/* Draped Pearl Swags across the middle tier facade */}
              <path
                d="M 130 170 Q 155 190, 180 172 Q 205 192, 230 172 Q 255 190, 270 170"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="1 4.5"
                filter="drop-shadow(0 1px 2px rgba(74,18,31,0.15))"
              />

              {/* Gold Ribbon Belt */}
              <path
                d="M 122 194 Q 200 216, 278 194 L 278 198 Q 200 220, 122 198 Z"
                fill="url(#luxGoldTrim)"
                opacity="0.85"
              />

              {/* Top Oval Surface of Tier 2 */}
              <ellipse cx="200" cy="155" rx="78" ry="13" fill="url(#tierMiddleTopGrad)" stroke="#FFF5F8" strokeWidth="1" />

              {/* Piped Shell Border along top edge */}
              <ellipse cx="200" cy="155" rx="78" ry="13" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeDasharray="1 5" strokeLinecap="round" />

              {/* Edible Sugar Rose Clusters on Tier 2 */}
              <g transform="translate(132, 150)">
                <circle cx="0" cy="0" r="5" fill="#EC407A" stroke="#AD1457" strokeWidth="0.7" />
                <path d="M -2 0 Q 0 -2, 2 0 Q 0 2, -2 0" fill="#FFF0F5" />
              </g>
              <g transform="translate(268, 151)">
                <circle cx="0" cy="0" r="5" fill="#EC407A" stroke="#AD1457" strokeWidth="0.7" />
                <path d="M -2 0 Q 0 -2, 2 0 Q 0 2, -2 0" fill="#FFF0F5" />
              </g>
            </g>

            {/* ── 4. TIER 1 (TOP CROWN TIER - 110px wide) ── */}
            <g id="topTier">
              {/* Cylinder Body */}
              <path
                d="M 145 98 L 145 142 Q 200 160, 255 142 L 255 98 Z"
                fill="url(#tierTopGrad)"
              />

              {/* Bottom Scallop Trim */}
              <path
                d="M 145 142 Q 200 160, 255 142"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="2 5"
              />

              {/* Gold Ribbon Belt */}
              <path
                d="M 145 133 Q 200 151, 255 133 L 255 137 Q 200 155, 145 137 Z"
                fill="url(#luxGoldTrim)"
                opacity="0.9"
              />

              {/* Top Oval Surface of Tier 1 */}
              <ellipse cx="200" cy="98" rx="55" ry="10" fill="url(#tierTopTopGrad)" stroke="#FFEBF0" strokeWidth="1" />

              {/* Rosette Piping around the crown */}
              <ellipse cx="200" cy="98" rx="55" ry="10" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="1 4.5" strokeLinecap="round" />

              {/* Center Sugar Rose Cluster & Gold Pearls */}
              <g transform="translate(200, 97)">
                <circle cx="-14" cy="2" r="3" fill="#FFF8DC" stroke="#D4AF37" strokeWidth="0.6" />
                <circle cx="14" cy="2" r="3" fill="#FFF8DC" stroke="#D4AF37" strokeWidth="0.6" />
                <circle cx="0" cy="3" r="5.5" fill="#E91E63" stroke="#880E4F" strokeWidth="0.8" />
                <path d="M -2 3 Q 0 0, 2 3 Q 0 5, -2 3" fill="#FFF0F5" />
              </g>
            </g>

            {/* ── 5. GOLDEN CAKE TOPPER: "Happy Birthday Kaavanya ♡" ── */}
            <g transform="translate(200, 38)">
              {/* Wire Topper Posts */}
              <line x1="-35" y1="20" x2="-35" y2="58" stroke="#D4AF37" strokeWidth="1.5" />
              <line x1="35" y1="20" x2="35" y2="58" stroke="#D4AF37" strokeWidth="1.5" />

              {/* Arched Topper Badge */}
              <rect x="-85" y="-12" width="170" height="28" rx="14" fill="#FFFDF8" stroke="url(#luxGoldStand)" strokeWidth="1.8" filter="drop-shadow(0 2px 6px rgba(74,18,31,0.2))" />
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fill="#4A121F"
                fontSize="11"
                fontWeight="bold"
                fontFamily="'Playfair Display', Georgia, serif"
                fontStyle="italic"
                letterSpacing="0.3px"
              >
                Happy Birthday Kaavanya ♡
              </text>
            </g>

            {/* ── 6. THREE LUXURY BIRTHDAY CANDLES ── */}
            {[
              { id: 1, cx: 168, baseCy: 96, height: 32 },
              { id: 2, cx: 200, baseCy: 93, height: 38 },
              { id: 3, cx: 232, baseCy: 96, height: 32 },
            ].map((candle) => {
              const tipY = candle.baseCy - candle.height;
              const wickY = tipY - 6;

              return (
                <g key={candle.id} id={`candle-${candle.id}`}>
                  {/* Candle Wax Body */}
                  <rect
                    x={candle.cx - 3.5}
                    y={tipY}
                    width={7}
                    height={candle.height}
                    rx={2}
                    fill="url(#candleSpiral)"
                    stroke="#D4AF37"
                    strokeWidth="0.6"
                    filter="drop-shadow(0 2px 4px rgba(74,18,31,0.25))"
                  />
                  {/* Gold Stripe Bands around Candle */}
                  <line x1={candle.cx - 3} y1={tipY + 8} x2={candle.cx + 3} y2={tipY + 11} stroke="#D4AF37" strokeWidth="1.2" />
                  <line x1={candle.cx - 3} y1={tipY + 18} x2={candle.cx + 3} y2={tipY + 21} stroke="#D4AF37" strokeWidth="1.2" />
                  
                  {/* Candle Wick */}
                  <line
                    x1={candle.cx}
                    y1={tipY}
                    x2={candle.cx}
                    y2={wickY}
                    stroke="#3E2723"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />

                  {/* ── LIT STATE: ANIMATED FLICKERING FLAME ── */}
                  {lit && (
                    <g className="animate-pulse origin-bottom">
                      {/* Outer Glow Halo */}
                      <circle
                        cx={candle.cx}
                        cy={wickY - 8}
                        r="18"
                        fill="url(#flameHalo)"
                        filter="url(#candleGlow)"
                        opacity="0.85"
                      />
                      
                      {/* Teardrop Flame Body */}
                      <path
                        d={`M ${candle.cx} ${wickY - 18} Q ${candle.cx + 6} ${wickY - 8}, ${candle.cx} ${wickY} Q ${candle.cx - 6} ${wickY - 8}, ${candle.cx} ${wickY - 18} Z`}
                        fill="#FFB300"
                      />
                      
                      {/* Inner Bright Flame Core */}
                      <path
                        d={`M ${candle.cx} ${wickY - 13} Q ${candle.cx + 3} ${wickY - 6}, ${candle.cx} ${wickY - 1} Q ${candle.cx - 3} ${wickY - 6}, ${candle.cx} ${wickY - 13} Z`}
                        fill="#FFFDE7"
                      />
                      
                      {/* Blue Base */}
                      <ellipse
                        cx={candle.cx}
                        cy={wickY - 1}
                        rx="2"
                        ry="1"
                        fill="#40C4FF"
                        opacity="0.8"
                      />
                    </g>
                  )}

                  {/* ── EXTINGUISHED STATE: REALISTIC CURLING SMOKE WISPS ── */}
                  {!lit && (
                    <g className="transition-all duration-1000">
                      {/* Sparkle burst at wick */}
                      <circle cx={candle.cx} cy={wickY} r="1.5" fill="#FF5722" />
                      
                      {/* Curling Smoke Wisp 1 */}
                      <path
                        d={`M ${candle.cx} ${wickY} Q ${candle.cx - 6} ${wickY - 12}, ${candle.cx + 4} ${wickY - 24} T ${candle.cx - 8} ${wickY - 40}`}
                        fill="none"
                        stroke="#B0BEC5"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        opacity="0.75"
                        filter="blur(0.5px)"
                      />

                      {/* Curling Smoke Wisp 2 */}
                      <path
                        d={`M ${candle.cx + 1} ${wickY - 2} Q ${candle.cx + 8} ${wickY - 16}, ${candle.cx - 3} ${wickY - 30} T ${candle.cx + 6} ${wickY - 46}`}
                        fill="none"
                        stroke="#CFD8DC"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        opacity="0.6"
                        filter="blur(0.8px)"
                      />

                      {/* Golden Dust Flecks */}
                      <circle cx={candle.cx - 4} cy={wickY - 16} r="1" fill="#FFD54F" opacity="0.9" />
                      <circle cx={candle.cx + 5} cy={wickY - 28} r="1" fill="#FFD54F" opacity="0.9" />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* ══════════ CANDLE INTERACTION / BLOW BUTTON ══════════ */}
        <div className="mt-3 relative z-20">
          {lit ? (
            <button
              onClick={extinguish}
              className="group px-8 sm:px-11 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#D81B60] via-[#E91E63] to-[#880E4F] hover:from-[#C2185B] hover:to-[#AD1457] text-white font-display italic font-semibold text-base sm:text-lg shadow-[0_6px_25px_rgba(216,27,96,0.5)] hover:shadow-[0_8px_32px_rgba(216,27,96,0.65)] hover:scale-105 active:scale-95 transition-all cursor-pointer border border-[#FFD1DC] flex items-center justify-center gap-2 mx-auto"
              aria-label="Blow out the birthday candles"
            >
              <span>{birthdayContent.introCake.blowButtonText}</span>
              <span className="text-xl group-hover:scale-125 transition-transform">💨🕯️</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E8F5E9] border border-[#A5D6A7] text-[#2E7D32] font-hand font-bold text-base shadow-xs animate-in zoom-in-95 duration-400">
              <span>✨</span>
              <span>Wishes Made! Heading to your story...</span>
              <span>🌸</span>
            </div>
          )}

          {lit && (
            <p className="mt-2 font-hand text-xs text-[#8A2B43]/70">
              (Will automatically extinguish and continue in 5 seconds ♡)
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
