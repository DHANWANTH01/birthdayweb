import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { birthdayContent } from "@/data/birthdayContent";
import { checkSessionFn, logoutServerFn } from "@/lib/auth";
import { SitePasswordScreen } from "@/components/birthday/SitePasswordScreen";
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
  loader: async () => {
    try {
      const session = await checkSessionFn();
      return { authenticated: Boolean(session?.authenticated) };
    } catch {
      return { authenticated: false };
    }
  },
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
  const router = useRouter();
  const { authenticated } = Route.useLoaderData();
  const [isAuthed, setIsAuthed] = useState(authenticated);
  const [openingStage, setOpeningStage] = useState<OpeningStage>("pin");
  const [celebrated, setCelebrated] = useState(false);
  const [showChocolateHamper, setShowChocolateHamper] = useState(false);
  const [showIntroCake, setShowIntroCake] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    setIsAuthed(authenticated);
  }, [authenticated]);

  const handleLogout = async () => {
    await logoutServerFn();
    setIsAuthed(false);
    router.invalidate();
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

  // 1. Password Screen Gatekeeper: visitors must unlock the secret password first
  if (!isAuthed) {
    return (
      <SitePasswordScreen
        onSuccess={() => {
          setIsAuthed(true);
          router.invalidate();
        }}
      />
    );
  }

  return (
    <>
      {/* 4-Stage Opening Experience: PIN (1126) -> Heart & Arrow -> MP4 Video -> Landing Page */}
      {openingStage !== "revealed" && (
        <OpeningExperience
          stage={openingStage}
          onStageChange={setOpeningStage}
          onComplete={() => setOpeningStage("revealed")}
        />
      )}

      {/* Existing Landing Page and Scrapbook Sections - 100% Preserved */}
      <main
        className={`relative min-h-screen w-full overflow-x-hidden bg-[#FCE9E9] text-foreground selection:bg-rose/20 selection:text-sepia transition-opacity duration-700 ${openingStage === "revealed" ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
      >
        {/* Sticky Navigation Bar matching Reference Image 1 */}
        <ScrapbookNavbar />

        {/* 1. Hero Opening - The First Screen */}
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

        {/* Floating helpers: Lock website and Replay the opening surprise */}
        {hasScrolled && (
          <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
            <button
              onClick={handleLogout}
              aria-label="Lock birthday website"
              title="Lock website"
              className="group flex items-center gap-1.5 bg-[#45121F]/90 hover:bg-[#45121F] text-[#FFF9F2] text-xs sm:text-sm font-display italic px-3.5 py-2 rounded-full border border-[#FFD700]/40 shadow-[0_4px_16px_rgba(69,18,31,0.35)] backdrop-blur-md cursor-pointer transition-all hover:scale-105 active:scale-95"
            >
              <span>🔒</span>
              <span>Lock</span>
            </button>
            <button
              onClick={() => setOpeningStage("pin")}
              aria-label="Replay opening surprise"
              className="group flex items-center gap-2 bg-[#45121F]/90 hover:bg-[#45121F] text-[#FFF9F2] text-xs sm:text-sm font-display italic px-4 py-2 rounded-full border border-[#FFD700]/40 shadow-[0_4px_16px_rgba(69,18,31,0.35)] backdrop-blur-md cursor-pointer transition-all hover:scale-105 active:scale-95"
            >
              <span className="text-sm">✨</span>
              <span>Replay Intro</span>
              <span className="text-xs opacity-75 group-hover:rotate-180 transition-transform duration-500">↻</span>
            </button>
          </div>
        )}
      </main>
    </>
  );
}
