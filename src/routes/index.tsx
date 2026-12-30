import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { birthdayContent } from "@/data/birthdayContent";
import { SharedDataProvider } from "@/lib/use-shared-data";
import { SharedMessagesBoard } from "@/components/birthday/SharedMessagesBoard";
import {
  Welcome,
  LittleNote,
  Scrapbook,
  Timeline,
  ScrapbookNavbar,
} from "@/components/birthday/sections-a";
import {
  StickyNotes,
  BirthdayLetter,
  SecretSurprise,
  FinalScene,
  MusicControl,
} from "@/components/birthday/sections-b";
import { ScrapbookPageDivider, ScissorsDivider, ConfettiShower } from "@/components/birthday/decor";
import { IntroCakeSurprise } from "@/components/birthday/IntroCakeSurprise";
import { ChocolateHamper } from "@/components/birthday/ChocolateHamper";
import {
  OpeningExperience,
  type OpeningStage,
} from "@/components/birthday/OpeningExperience";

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
  const [openingStage, setOpeningStage] = useState<OpeningStage>("pin");
  const [celebrated, setCelebrated] = useState(false);
  const [showChocolateHamper, setShowChocolateHamper] = useState(false);
  const [showIntroCake, setShowIntroCake] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const handleLock = () => {
    setOpeningStage("pin");
    window.scrollTo({ top: 0 });
  };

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

  return (
    <SharedDataProvider>
      {/* PIN Screen (1126) -> Immediately Opens Main Landing Page */}
      {openingStage !== "revealed" ? (
        <OpeningExperience
          stage={openingStage}
          onStageChange={setOpeningStage}
          onComplete={() => setOpeningStage("revealed")}
        />
      ) : (
      /* Existing Landing Page and Scrapbook Sections - 100% Preserved */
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

        <ScrapbookPageDivider />

        {/* 2. Chapter 2 – To My Fav Human */}
        <LittleNote />

        <ScrapbookPageDivider />

        {/* 3. Chapter 3 – Scrapbook of Memories */}
        <Scrapbook />

        <ScrapbookPageDivider />

        {/* 3.5 Shared Birthday Wishes & Messages Guestbook */}
        <SharedMessagesBoard />

        <ScrapbookPageDivider />

        {/* 4. Chapters of Our Friendship (Chapters 1–5) */}
        <Timeline />

        <ScrapbookPageDivider />

        {/* 5. Reasons to Cherish (6 Interactive Flip Notes) */}
        <StickyNotes />

        <ScrapbookPageDivider />

        {/* 6. A Birthday Letter Just for You (PIN 0226 protected) */}
        <BirthdayLetter />

        <ScrapbookPageDivider />

        {/* 7. Close Your Eyes, Make a Wish (Cake & Fairy Angel) */}
        <SecretSurprise />

        <ScrapbookPageDivider />

        {/* 8. Happy Birthday Once Again (Finale: Surprise Gift Box with Memories) */}
        <FinalScene />

        {/* 10. Background Music (safe without 404s) */}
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
      )}
    </SharedDataProvider>
  );
}
