import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Camera } from "lucide-react";
import { birthdayContent } from "@/data/birthdayContent";
import { ScrapbookNavbar } from "@/components/birthday/sections-a";
import { SharedMessagesBoard } from "@/components/birthday/SharedMessagesBoard";
import {
  OpeningExperience,
  type OpeningStage,
} from "@/components/birthday/OpeningExperience";
import { isSiteUnlocked, setSiteUnlocked } from "@/lib/opening-state";

export const Route = createFileRoute("/messages")({
  head: () => ({
    meta: [
      { title: `Birthday Wishes — ${birthdayContent.home.recipientName}'s Birthday` },
      {
        name: "description",
        content: "Our standalone cream guestbook of heartfelt birthday wishes.",
      },
    ],
  }),
  component: MessagesPage,
});

function MessagesPage() {
  const [openingStage, setOpeningStage] = useState<OpeningStage>(() =>
    isSiteUnlocked() ? "revealed" : "pin",
  );

  const handleUnlocked = () => {
    setSiteUnlocked(true);
    setOpeningStage("revealed");
  };

  if (openingStage !== "revealed") {
    return (
      <OpeningExperience
        stage={openingStage}
        onStageChange={setOpeningStage}
        onComplete={handleUnlocked}
      />
    );
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#FAF1EA] pt-16 text-[#4A2832] flex flex-col">
      <ScrapbookNavbar />

      <div className="flex-1 flex flex-col justify-between">
        <SharedMessagesBoard />

        {/* Clean Page Ending Footer — completely separate from Memories */}
        <footer className="border-t border-[#C6A36A]/35 bg-[#FFF8F1] px-6 py-10 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="font-display italic text-xl sm:text-2xl text-[#642D3D]">
              Thank you for adding your words to Maya&apos;s keepsake.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="btn-secondary !text-sm !px-5 !py-2.5 inline-flex items-center gap-2 no-underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>
              <Link
                to="/memories"
                className="btn-burgundy !text-sm !px-6 !py-2.5 inline-flex items-center gap-2 no-underline"
              >
                <Camera className="h-4 w-4" />
                <span>Explore Memories</span>
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
