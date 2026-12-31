import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { birthdayContent } from "@/data/birthdayContent";
import {
  Welcome,
  LittleNote,
  Timeline,
  ScrapbookNavbar,
} from "@/components/birthday/sections-a";
import {
  StickyNotes,
  SecretSurprise,
  FinalScene,
  MusicControl,
} from "@/components/birthday/sections-b";
import { ScrapbookPageDivider, ConfettiShower } from "@/components/birthday/decor";
import { IntroCakeSurprise } from "@/components/birthday/IntroCakeSurprise";
import { ChocolateHamper } from "@/components/birthday/ChocolateHamper";
import {
  OpeningExperience,
  type OpeningStage,
} from "@/components/birthday/OpeningExperience";
import { isSiteUnlocked, setSiteUnlocked } from "@/lib/opening-state";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: birthdayContent.website.browserTitle,
      },
      {
        name: "description",
        content: birthdayContent.website.metaDescription,
      },
      { property: "og:title", content: birthdayContent.website.ogTitle },
      {
        property: "og:description",
        content: birthdayContent.website.ogDescription,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [openingStage, setOpeningStage] = useState<OpeningStage>(() =>
    isSiteUnlocked() ? "revealed" : "pin",
  );
  const [celebrated, setCelebrated] = useState(false);
  const [showChocolateHamper, setShowChocolateHamper] = useState(false);
  const [showIntroCake, setShowIntroCake] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const handleLock = () => {
    setSiteUnlocked(false);
    setOpeningStage("pin");
    window.scrollTo({ top: 0 });
  };

  const handleUnlockComplete = () => {
    setSiteUnlocked(true);
    setOpeningStage("revealed");
  };

  useEffect(() => {
    if (openingStage !== "revealed") return;
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [openingStage]);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpen = () => {
    setCelebrated(true);
    setShowChocolateHamper(true);
  };

  const handleProceedToCake = () => {
    setShowChocolateHamper(false);
    setShowIntroCake(true);
  };

  const handleIntroCakeComplete = () => {
    setShowIntroCake(false);
    setTimeout(() => {
      document.getElementById("world")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  if (openingStage !== "revealed") {
    return (
      <OpeningExperience
        stage={openingStage}
        onStageChange={setOpeningStage}
        onComplete={handleUnlockComplete}
      />
    );
  }

  return (
      /* Main Home Page — Memories (/memories) & Messages (/messages) are now independent pages */
      <main
        className="relative min-h-screen w-full overflow-x-hidden bg-[#FFF8F1] pt-16 text-[#4A2832] selection:bg-[#E8C4C5]/60 selection:text-[#4A2832]"
      >
        {/* Sticky Navigation Bar matching Reference Image 1 */}
        <ScrapbookNavbar />

        {/* 1. Hero Opening - The First Screen (inside revealed keepsake) */}
        <Welcome onOpen={handleOpen} />

        {/* Celebration flourish when opened via button */}
        {celebrated && <ConfettiShower />}

        {/* Interactive Luxury Chocolate Hamper (Triggered from Open Your Surprise) */}
        <ChocolateHamper
          isOpen={showChocolateHamper}
          onProceedToCake={handleProceedToCake}
          onClose={() => setShowChocolateHamper(false)}
        />

        {/* Introductory 3-Candle Cake Surprise */}
        {showIntroCake && (
          <IntroCakeSurprise onComplete={handleIntroCakeComplete} />
        )}

        {/* 2. Opening Note – To My Fav Human (starts flush below hero torn burgundy edge) */}
        <LittleNote />

        <ScrapbookPageDivider />

        {/* 3. Chapters of Our Friendship (Chapters 1–5) */}
        <Timeline />

        <ScrapbookPageDivider />

        {/* 4. Reasons to Cherish (6 Interactive Flip Notes) */}
        <StickyNotes />

        <ScrapbookPageDivider />

        {/* 5. Close Your Eyes, Make a Wish (Cake & Fairy Angel) */}
        <SecretSurprise />

        <ScrapbookPageDivider />

        {/* 6. Happy Birthday Once Again (Finale: Surprise Gift Box with Memories) */}
        <FinalScene />

        {/* Background Music (safe without 404s) */}
        <MusicControl />

        {/* Floating helper: Lock website */}
        {hasScrolled && (
          <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
            <button
              onClick={handleLock}
              aria-label="Lock birthday website"
              title="Lock website"
              className="group flex items-center gap-1.5 bg-white/92 hover:bg-[#F3E4E6] text-[#4F2331] text-xs sm:text-sm font-sans font-medium px-3.5 py-2 rounded-full border border-[#DFCEC9] shadow-[0_6px_18px_rgba(47,32,36,0.12)] backdrop-blur-md cursor-pointer transition-all hover:scale-105 active:scale-95"
            >
              <span>🔒</span>
              <span>Lock</span>
            </button>
          </div>
        )}
      </main>
  );
}
